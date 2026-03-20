package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Schedule;
import com.kinetickids.service.ScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 具体的排课管理以及报名调配控制器
 */
@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
public class ScheduleController {

    private final ScheduleService scheduleService;

    /**
     * 新增一条排课 (决定某天某教练上某课)
     */
    @PostMapping
    public Result<Schedule> add(@RequestBody Schedule schedule) {
        scheduleService.save(schedule);
        return Result.success(schedule);
    }

    /**
     * 更新排课信息
     */
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody Schedule schedule) {
        schedule.setId(id);
        scheduleService.updateById(schedule);
        return Result.success();
    }

    /**
     * 删除某节排课
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        scheduleService.removeById(id);
        return Result.success();
    }

    /**
     * 报名单：将学生拉入本节课
     */
    @PostMapping("/{scheduleId}/students/{studentId}")
    public Result<Void> enrollStudent(@PathVariable Long scheduleId, @PathVariable Long studentId) {
        scheduleService.addStudentToSchedule(scheduleId, studentId);
        return Result.success();
    }

    /**
     * 报名单：将学生移出本节课
     */
    @DeleteMapping("/{scheduleId}/students/{studentId}")
    public Result<Void> unenrollStudent(@PathVariable Long scheduleId, @PathVariable Long studentId) {
        scheduleService.removeStudentFromSchedule(scheduleId, studentId);
        return Result.success();
    }
}
