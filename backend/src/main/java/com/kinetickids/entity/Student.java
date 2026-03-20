package com.kinetickids.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 学生实体
 */
@Data
@TableName("student")
public class Student {
    @TableId(type = IdType.AUTO)
    private Long id;

    private String name;
    private Integer age;
    private String gender;
    private String level;
    private String status;      // ACTIVE / TRIAL / EXPIRED
    private Long parentUserId;
    private String avatar;
    private BigDecimal totalHours;
    private Integer remainingHours;
    private Integer totalPurchased;
    private LocalDate joinDate;
    private String motto;
    private String phone;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;

    @TableLogic
    private Integer deleted;
}
