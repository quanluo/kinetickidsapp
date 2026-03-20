package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 体能评估实体
 */
@Data
@TableName("fitness_assessment")
public class FitnessAssessment {
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long studentId;
    private LocalDate assessmentDate;
    private Integer flexibility;       // 柔韧性
    private Integer strength;          // 力量素质
    private Integer endurance;         // 耐力水平
    private Integer cardio;            // 心肺功能
    private Integer agility;           // 灵敏协调
    private Integer balance;           // 平衡能力
    private Integer explosivePower;    // 爆发力
    private Integer overallScore;      // 综合评分

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
