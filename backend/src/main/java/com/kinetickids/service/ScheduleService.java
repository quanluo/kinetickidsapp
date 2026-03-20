package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.kinetickids.entity.Attendance;
import com.kinetickids.entity.Schedule;
import com.kinetickids.mapper.AttendanceMapper;
import com.kinetickids.mapper.ScheduleMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 排课与报名管理核心业务层 (Admin Panel 支撑服务)
 */
@Service
@RequiredArgsConstructor
public class ScheduleService extends ServiceImpl<ScheduleMapper, Schedule> {

    private final AttendanceMapper attendanceMapper;

    /**
     * 向某次排课中添加一个学员 (报名)
     */
    @Transactional(rollbackFor = Exception.class)
    public void addStudentToSchedule(Long scheduleId, Long studentId) {
        // 检查是否已经存在
        LambdaQueryWrapper<Attendance> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Attendance::getScheduleId, scheduleId)
               .eq(Attendance::getStudentId, studentId);
        if (attendanceMapper.selectCount(wrapper) > 0) {
            throw new RuntimeException("该学员已在此节课的报名名单中");
        }

        Attendance attendance = new Attendance();
        attendance.setScheduleId(scheduleId);
        attendance.setStudentId(studentId);
        attendance.setStatus("ABSENT"); // 预设为缺勤或者也可以设置为 PENDING
        attendance.setDeducted(0); // 尚未正式消课
        
        attendanceMapper.insert(attendance);
        
        // 更新排课表中的报名人数冗余字段
        updateEnrolledCount(scheduleId);
    }

    /**
     * 将某个学员移出排课 (取消报名)
     */
    @Transactional(rollbackFor = Exception.class)
    public void removeStudentFromSchedule(Long scheduleId, Long studentId) {
        LambdaQueryWrapper<Attendance> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Attendance::getScheduleId, scheduleId)
               .eq(Attendance::getStudentId, studentId);
        
        // 如果已经消课，一般不允许直接移出，此处Admin后台有最高权限，先直接清理
        attendanceMapper.delete(wrapper);

        // 更新排课表中的报名人数
        updateEnrolledCount(scheduleId);
    }

    /**
     * 重新计算某节课的当前报名人数并更新
     */
    private void updateEnrolledCount(Long scheduleId) {
        LambdaQueryWrapper<Attendance> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Attendance::getScheduleId, scheduleId);
        long count = attendanceMapper.selectCount(wrapper);
        
        Schedule schedule = new Schedule();
        schedule.setId(scheduleId);
        schedule.setEnrolledCount((int) count);
        this.updateById(schedule);
    }
}
