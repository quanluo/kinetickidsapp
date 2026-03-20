package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 签到/消课控制器
 */
@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    /**
     * 获取某节课的签到名单
     */
    @GetMapping("/{scheduleId}")
    public Result<List<Map<String, Object>>> getAttendanceList(
            @PathVariable Long scheduleId) {
        return Result.success(attendanceService.getAttendanceList(scheduleId));
    }

    /**
     * 学员签到/更新签到状态
     */
    @PostMapping("/check-in")
    public Result<Void> checkIn(
            @RequestParam Long attendanceId,
            @RequestParam String status) {
        attendanceService.checkIn(attendanceId, status);
        return Result.success();
    }

    /**
     * 批量消课 - 扣减已签到学员的课时
     */
    @PostMapping("/deduct")
    public Result<Map<String, Object>> deductHours(@RequestParam Long scheduleId) {
        int count = attendanceService.deductHours(scheduleId);
        return Result.success(Map.of("deductedCount", count));
    }
}
