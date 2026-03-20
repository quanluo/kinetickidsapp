package com.kinetickids.controller;

import com.kinetickids.dto.DashboardDTO;
import com.kinetickids.dto.Result;
import com.kinetickids.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 仪表盘控制器
 */
@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    /**
     * 获取仪表盘摘要（签到率、统计、今日课程）
     */
    @GetMapping("/summary")
    public Result<DashboardDTO> getSummary(@RequestParam(required = false) Long coachId) {
        return Result.success(dashboardService.getSummary(coachId));
    }

    /**
     * 获取指定日期课程列表
     */
    @GetMapping("/today-classes")
    public Result<List<Map<String, Object>>> getTodayClasses(
            @RequestParam(required = false) String date,
            @RequestParam(required = false) Long coachId) {
        return Result.success(dashboardService.getTodayClasses(date, coachId));
    }
}
