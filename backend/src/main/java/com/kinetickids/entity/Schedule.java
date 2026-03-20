package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 排课实体
 */
@Data
@TableName("schedule")
public class Schedule {
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long courseId;
    private Long coachId;
    private LocalDate scheduleDate;
    private String startTime;
    private String endTime;
    private Integer enrolledCount;
    private String status;      // SCHEDULED / IN_PROGRESS / COMPLETED

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;

    @TableLogic
    private Integer deleted;
}
