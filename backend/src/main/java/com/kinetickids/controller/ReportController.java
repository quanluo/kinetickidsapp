package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Badge;
import com.kinetickids.entity.FitnessAssessment;
import com.kinetickids.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 报告/成长档案控制器
 */
@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    /**
     * 获取学员完整报告
     */
    @GetMapping("/student/{id}")
    public Result<Map<String, Object>> getStudentReport(@PathVariable Long id) {
        return Result.success(reportService.getStudentReport(id));
    }

    /**
     * 获取最新体能评估数据
     */
    @GetMapping("/student/{id}/fitness")
    public Result<FitnessAssessment> getLatestFitness(@PathVariable Long id) {
        return Result.success(reportService.getLatestFitness(id));
    }

    /**
     * 获取成长轨迹（多期评估数据列表）
     */
    @GetMapping("/student/{id}/trajectory")
    public Result<List<FitnessAssessment>> getTrajectory(@PathVariable Long id) {
        return Result.success(reportService.getTrajectory(id));
    }

    /**
     * 获取学员勋章列表
     */
    @GetMapping("/student/{id}/badges")
    public Result<List<Badge>> getBadges(@PathVariable Long id) {
        return Result.success(reportService.getBadges(id));
    }
}
