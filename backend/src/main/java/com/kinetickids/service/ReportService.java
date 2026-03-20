package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.kinetickids.entity.Badge;
import com.kinetickids.entity.FitnessAssessment;
import com.kinetickids.entity.Student;
import com.kinetickids.mapper.BadgeMapper;
import com.kinetickids.mapper.FitnessAssessmentMapper;
import com.kinetickids.mapper.StudentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

/**
 * 报告/成长档案服务
 */
@Service
@RequiredArgsConstructor
public class ReportService {

    private final StudentMapper studentMapper;
    private final FitnessAssessmentMapper fitnessAssessmentMapper;
    private final BadgeMapper badgeMapper;

    /**
     * 获取学员报告概览
     */
    public Map<String, Object> getStudentReport(Long studentId) {
        Student student = studentMapper.selectById(studentId);
        if (student == null) {
            throw new RuntimeException("学员不存在");
        }

        // 获取最新体能评估
        LambdaQueryWrapper<FitnessAssessment> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(FitnessAssessment::getStudentId, studentId)
               .orderByDesc(FitnessAssessment::getAssessmentDate)
               .last("LIMIT 1");
        FitnessAssessment latestAssessment = fitnessAssessmentMapper.selectOne(wrapper);

        // 获取勋章
        LambdaQueryWrapper<Badge> badgeWrapper = new LambdaQueryWrapper<>();
        badgeWrapper.eq(Badge::getStudentId, studentId)
                    .orderByDesc(Badge::getEarnedAt);
        List<Badge> badges = badgeMapper.selectList(badgeWrapper);

        Map<String, Object> report = new HashMap<>();
        report.put("student", student);
        report.put("latestAssessment", latestAssessment);
        report.put("badges", badges);

        return report;
    }

    /**
     * 获取体能评估雷达数据
     */
    public FitnessAssessment getLatestFitness(Long studentId) {
        LambdaQueryWrapper<FitnessAssessment> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(FitnessAssessment::getStudentId, studentId)
               .orderByDesc(FitnessAssessment::getAssessmentDate)
               .last("LIMIT 1");
        return fitnessAssessmentMapper.selectOne(wrapper);
    }

    /**
     * 获取成长轨迹（多期评估数据）
     */
    public List<FitnessAssessment> getTrajectory(Long studentId) {
        LambdaQueryWrapper<FitnessAssessment> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(FitnessAssessment::getStudentId, studentId)
               .orderByAsc(FitnessAssessment::getAssessmentDate);
        return fitnessAssessmentMapper.selectList(wrapper);
    }

    /**
     * 获取学员勋章列表
     */
    public List<Badge> getBadges(Long studentId) {
        LambdaQueryWrapper<Badge> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Badge::getStudentId, studentId)
               .orderByDesc(Badge::getEarnedAt);
        return badgeMapper.selectList(wrapper);
    }
}
