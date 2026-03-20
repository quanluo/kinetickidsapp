package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 勋章实体
 */
@Data
@TableName("badge")
public class Badge {
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long studentId;
    private String name;
    private String description;
    private String iconType;
    private String colorFrom;
    private String colorTo;
    private LocalDateTime earnedAt;
    private Integer isUnlocked;
}
