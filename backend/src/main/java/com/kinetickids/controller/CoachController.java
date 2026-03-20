package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Coach;
import com.kinetickids.service.CoachService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 教练管理控制器
 */
@RestController
@RequestMapping("/api/coaches")
@RequiredArgsConstructor
public class CoachController {

    private final CoachService coachService;

    /**
     * 查询教练列表（支持搜索和筛选）
     */
    @GetMapping
    public Result<List<Coach>> list(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String rankLevel) {
        return Result.success(coachService.listCoaches(keyword, rankLevel));
    }

    /**
     * 获取单个教练详情
     */
    @GetMapping("/{id}")
    public Result<Coach> getById(@PathVariable Long id) {
        Coach coach = coachService.getById(id);
        if (coach == null) {
            return Result.error(404, "教练不存在");
        }
        return Result.success(coach);
    }

    /**
     * 新增教练
     */
    @PostMapping
    public Result<Coach> add(@RequestBody Coach coach) {
        coachService.saveCoachAndClearCache(coach);
        return Result.success(coach);
    }

    /**
     * 更新教练信息 (Admin API)
     */
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody Coach coach) {
        coach.setId(id);
        coachService.updateById(coach);
        return Result.success();
    }

    /**
     * 删除教练 (Admin API)
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        coachService.removeById(id);
        return Result.success();
    }
}
