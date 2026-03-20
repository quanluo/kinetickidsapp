package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 签到实体
 */
@Data
@TableName("attendance")
public class Attendance {
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long scheduleId;
    private Long studentId;
    private String status;      // PENDING / CHECKED_IN / ABSENT / LATE / LEAVE
    private LocalDateTime checkInTime;
    private Integer lateMinutes;
    private Integer deducted;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
