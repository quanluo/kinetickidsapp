package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Course;
import com.kinetickids.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 课程/排课控制器
 */
@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    /**
     * 按日期查询课程安排
     */
    @GetMapping("/schedule")
    public Result<List<Map<String, Object>>> getScheduleByDate(
            @RequestParam String date,
            @RequestParam(required = false) Long coachId) {
        return Result.success(courseService.getSchedulesByDate(date, coachId));
    }

    /**
     * 查询指定月份有课程的日期列表
     */
    @GetMapping("/dates")
    public Result<List<String>> getDatesWithCourses(
            @RequestParam String yearMonth,
            @RequestParam(required = false) Long coachId) {
        return Result.success(courseService.getDatesWithCourses(yearMonth, coachId));
    }

    /**
     * 新增课程模板 (Admin API)
     */
    @PostMapping
    public Result<Course> add(@RequestBody Course course) {
        courseService.save(course);
        return Result.success(course);
    }

    /**
     * 更新课程模板 (Admin API)
     */
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody Course course) {
        course.setId(id);
        courseService.updateById(course);
        return Result.success();
    }

    /**
     * 删除课程模板 (Admin API)
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        courseService.removeById(id);
        return Result.success();
    }
}
