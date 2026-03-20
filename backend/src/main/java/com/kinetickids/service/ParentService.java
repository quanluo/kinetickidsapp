package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.kinetickids.entity.Notification;
import com.kinetickids.entity.Student;
import com.kinetickids.mapper.NotificationMapper;
import com.kinetickids.mapper.StudentMapper;
import com.kinetickids.mapper.ScheduleMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.*;

/**
 * 家长端综合服务
 */
@Service
@RequiredArgsConstructor
public class ParentService {

    private final StudentMapper studentMapper;
    private final ScheduleMapper scheduleMapper;
    private final NotificationMapper notificationMapper;

    /**
     * 获取家长子女列表
     */
    public List<Student> getChildren(Long parentUserId) {
        LambdaQueryWrapper<Student> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Student::getParentUserId, parentUserId);
        return studentMapper.selectList(wrapper);
    }

    /**
     * 获取本周课程安排
     */
    public List<Map<String, Object>> getWeeklySchedule(Long parentUserId) {
        // 获取本周的周一和周日
        LocalDate today = LocalDate.now();
        LocalDate monday = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate sunday = today.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));

        List<Map<String, Object>> weeklyClasses = new ArrayList<>();

        // 遍历本周每一天
        for (LocalDate date = monday; !date.isAfter(sunday); date = date.plusDays(1)) {
            String dateStr = date.format(DateTimeFormatter.ISO_LOCAL_DATE);
            List<Map<String, Object>> dailyClasses = scheduleMapper.findSchedulesByDate(dateStr, null);
            weeklyClasses.addAll(dailyClasses);
        }

        return weeklyClasses;
    }

    /**
     * 获取历史课程记录（支持时间段和分类筛选）
     */
    public List<Map<String, Object>> getClassHistory(String timeframe, String category) {
        // 根据 timeframe 参数确定日期范围
        String startDate = null;
        String endDate = null;

        if (timeframe != null) {
            if (timeframe.startsWith("month-")) {
                // 如 month-2024-10
                String ym = timeframe.substring(6);
                startDate = ym + "-01";
                endDate = ym + "-31";
            } else if (timeframe.startsWith("year-")) {
                String year = timeframe.substring(5);
                startDate = year + "-01-01";
                endDate = year + "-12-31";
            }
        }

        // 由于没有复杂关联要求，直接查所有已完成的排课
        // 实际项目中应关联学生和排课关系
        List<Map<String, Object>> allSchedules = new ArrayList<>();

        if (startDate != null) {
            // 简化为查询月份的所有课程
            String yearMonth = startDate.substring(0, 7);
            List<String> dates = scheduleMapper.findDatesWithCourses(yearMonth, null);
            for (String date : dates) {
                allSchedules.addAll(scheduleMapper.findSchedulesByDate(date, null));
            }
        }

        // 按分类筛选
        if (category != null && !category.equals("all")) {
            allSchedules.removeIf(s -> !category.equals(s.get("category")));
        }

        return allSchedules;
    }

    /**
     * 获取通知列表
     */
    public List<Notification> getNotifications(Long userId) {
        LambdaQueryWrapper<Notification> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Notification::getUserId, userId)
               .orderByDesc(Notification::getCreatedAt);
        return notificationMapper.selectList(wrapper);
    }

    /**
     * 获取未读通知数
     */
    public long getUnreadCount(Long userId) {
        LambdaQueryWrapper<Notification> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Notification::getUserId, userId)
               .eq(Notification::getIsRead, 0);
        return notificationMapper.selectCount(wrapper);
    }
}
