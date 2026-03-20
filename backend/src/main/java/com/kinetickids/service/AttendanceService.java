package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.kinetickids.entity.Attendance;
import com.kinetickids.entity.Student;
import com.kinetickids.mapper.AttendanceMapper;
import com.kinetickids.mapper.StudentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * 签到/消课服务
 */
@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceMapper attendanceMapper;
    private final StudentMapper studentMapper;

    /**
     * 获取某节课的签到名单
     */
    public List<Map<String, Object>> getAttendanceList(Long scheduleId) {
        return attendanceMapper.findAttendanceBySchedule(scheduleId);
    }

    /**
     * 学员签到
     */
    public void checkIn(Long attendanceId, String status) {
        Attendance attendance = attendanceMapper.selectById(attendanceId);
        if (attendance == null) {
            throw new RuntimeException("签到记录不存在");
        }

        attendance.setStatus(status);
        attendance.setCheckInTime(LocalDateTime.now());

        if ("LATE".equals(status)) {
            // 计算迟到分钟数（简化处理）
            attendance.setLateMinutes(15);
        }

        attendanceMapper.updateById(attendance);
    }

    /**
     * 批量消课 - 将该排课中所有已签到/迟到的学员扣减课时
     */
    @Transactional
    public int deductHours(Long scheduleId) {
        // 查找该课程所有未消课且已签到或迟到的记录
        LambdaQueryWrapper<Attendance> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Attendance::getScheduleId, scheduleId)
               .in(Attendance::getStatus, "CHECKED_IN", "LATE")
               .eq(Attendance::getDeducted, 0);

        List<Attendance> attendances = attendanceMapper.selectList(wrapper);

        int count = 0;
        for (Attendance a : attendances) {
            // 标记为已消课
            a.setDeducted(1);
            attendanceMapper.updateById(a);

            // 扣减学生课时
            Student student = studentMapper.selectById(a.getStudentId());
            if (student != null && student.getRemainingHours() > 0) {
                student.setRemainingHours(student.getRemainingHours() - 1);
                student.setTotalHours(student.getTotalHours().add(java.math.BigDecimal.valueOf(1.5)));
                studentMapper.updateById(student);
            }
            count++;
        }

        return count;
    }
}
