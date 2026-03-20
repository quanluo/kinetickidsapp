package com.kinetickids.dto;

import lombok.Data;

/**
 * 登录响应 DTO
 */
@Data
public class LoginResponse {
    private Long userId;
    private String username;
    private String name;
    private String role;
    private String avatar;
    private String token;  // 简单 token（后续可替换为 JWT）
    private Long coachId;  // 如果是教练，返回关联的教练ID
}
