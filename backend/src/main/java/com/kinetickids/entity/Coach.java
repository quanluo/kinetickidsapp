package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 教练实体
 */
@Data
@TableName("coach")
public class Coach {
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;
    private String name;
    private String title;
    private String avatar;
    private BigDecimal rating;
    private Integer reviewCount;
    private Integer experienceYears;
    private String rankLevel;
    private String specialties;
    private String phone;
    private Integer isLead;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;

    @TableLogic
    private Integer deleted;
}
