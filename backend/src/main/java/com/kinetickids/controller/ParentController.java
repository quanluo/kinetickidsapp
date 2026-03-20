package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Notification;
import com.kinetickids.entity.Student;
import com.kinetickids.service.ParentService;
import com.kinetickids.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 家长端控制器
 */
@RestController
@RequestMapping("/api/parent")
@RequiredArgsConstructor
public class ParentController {

    private final ParentService parentService;
    private final ReportService reportService;

    /**
     * 获取家长子女列表
     */
    @GetMapping("/children")
    public Result<List<Student>> getChildren(@RequestParam Long parentUserId) {
        return Result.success(parentService.getChildren(parentUserId));
    }

    /**
     * 获取本周课表
     */
    @GetMapping("/weekly-schedule")
    public Result<List<Map<String, Object>>> getWeeklySchedule(
            @RequestParam Long parentUserId) {
        return Result.success(parentService.getWeeklySchedule(parentUserId));
    }

    /**
     * 获取历史课程记录
     */
    @GetMapping("/class-history")
    public Result<List<Map<String, Object>>> getClassHistory(
            @RequestParam(required = false) String timeframe,
            @RequestParam(required = false) String category) {
        return Result.success(parentService.getClassHistory(timeframe, category));
    }

    /**
     * 获取成长档案
     */
    @GetMapping("/growth/{studentId}")
    public Result<Map<String, Object>> getGrowth(@PathVariable Long studentId) {
        return Result.success(reportService.getStudentReport(studentId));
    }

    /**
     * 获取通知列表
     */
    @GetMapping("/notifications")
    public Result<List<Notification>> getNotifications(@RequestParam Long userId) {
        return Result.success(parentService.getNotifications(userId));
    }

    /**
     * 获取未读通知数
     */
    @GetMapping("/notifications/unread-count")
    public Result<Long> getUnreadCount(@RequestParam Long userId) {
        return Result.success(parentService.getUnreadCount(userId));
    }
}
