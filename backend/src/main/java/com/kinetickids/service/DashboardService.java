package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.kinetickids.dto.DashboardDTO;
import com.kinetickids.entity.Student;
import com.kinetickids.mapper.AttendanceMapper;
import com.kinetickids.mapper.ScheduleMapper;
import com.kinetickids.mapper.StudentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * 仪表盘服务
 */
@Service
@RequiredArgsConstructor
public class DashboardService {

    private final AttendanceMapper attendanceMapper;
    private final ScheduleMapper scheduleMapper;
    private final StudentMapper studentMapper;
    private final RedisTemplate<String, Object> redisTemplate;

    private static final String CACHE_KEY_SUMMARY = "dashboard:summary";
    private static final String CACHE_KEY_TODAY_CLASSES = "dashboard:today-classes:";

    /**
     * 获取仪表盘摘要数据
     */
    public DashboardDTO getSummary(Long coachId) {
        String cacheKey = CACHE_KEY_SUMMARY + (coachId != null ? ":" + coachId : "");
        // 尝试从 Redis 缓存获取
        Object cached = redisTemplate.opsForValue().get(cacheKey);
        if (cached instanceof DashboardDTO dto) {
            return dto;
        }

        String today = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
        DashboardDTO dto = new DashboardDTO();

        // 获取签到统计
        Map<String, Object> stats = attendanceMapper.getTodayAttendanceStats(today);
        if (stats != null) {
            dto.setCheckedIn(toInt(stats.get("checked_in")));
            dto.setAbsent(toInt(stats.get("absent")));
            dto.setLateCount(toInt(stats.get("late_count")));
            dto.setTotal(toInt(stats.get("total")));
            int total = dto.getTotal();
            dto.setCheckInRate(total > 0 ? (dto.getCheckedIn() + dto.getLateCount()) * 100 / total : 0);
        }

        // 获取待续费学员数（剩余课时 <= 3）
        LambdaQueryWrapper<Student> renewalWrapper = new LambdaQueryWrapper<>();
        renewalWrapper.le(Student::getRemainingHours, 3)
                      .eq(Student::getStatus, "ACTIVE");
        long renewalCount = studentMapper.selectCount(renewalWrapper);
        dto.setRenewalAlertCount((int) renewalCount);

        // 获取今日课程
        List<Map<String, Object>> todayClasses = scheduleMapper.findSchedulesByDate(today, coachId);
        dto.setTodayClasses(todayClasses);

        // 写入 Redis 缓存，5分钟过期
        redisTemplate.opsForValue().set(cacheKey, dto, 5, TimeUnit.MINUTES);

        return dto;
    }

    /**
     * 获取指定日期的课程列表
     */
    public List<Map<String, Object>> getTodayClasses(String date, Long coachId) {
        if (date == null || date.isEmpty()) {
            date = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
        }

        String cacheKey = CACHE_KEY_TODAY_CLASSES + date + (coachId != null ? ":" + coachId : "");
        Object cached = redisTemplate.opsForValue().get(cacheKey);
        if (cached instanceof List<?> list) {
            return (List<Map<String, Object>>) list;
        }

        List<Map<String, Object>> classes = scheduleMapper.findSchedulesByDate(date, coachId);

        // 写入 Redis 缓存，10分钟过期
        redisTemplate.opsForValue().set(cacheKey, classes, 10, TimeUnit.MINUTES);

        return classes;
    }

    private int toInt(Object obj) {
        if (obj == null) return 0;
        if (obj instanceof Number num) return num.intValue();
        return Integer.parseInt(obj.toString());
    }
}
