package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.kinetickids.dto.LoginRequest;
import com.kinetickids.dto.LoginResponse;
import com.kinetickids.entity.Coach;
import com.kinetickids.entity.User;
import com.kinetickids.mapper.CoachMapper;
import com.kinetickids.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

/**
 * 认证服务
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final CoachMapper coachMapper;

    /**
     * 用户登录
     */
    public LoginResponse login(LoginRequest request) {
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(User::getUsername, request.getUsername())
               .eq(User::getPassword, request.getPassword());

        User user = userMapper.selectOne(wrapper);
        if (user == null) {
            throw new RuntimeException("用户名或密码错误");
        }

        // 如果请求指定了角色，验证角色是否匹配
        if (request.getRole() != null && !user.getRole().equalsIgnoreCase(request.getRole())) {
            throw new RuntimeException("角色类型不匹配");
        }

        LoginResponse response = new LoginResponse();
        response.setUserId(user.getId());
        response.setUsername(user.getUsername());
        response.setName(user.getName());
        response.setRole(user.getRole());
        response.setAvatar(user.getAvatar());
        // 简单 token 生成（生产环境应使用 JWT）
        response.setToken(UUID.randomUUID().toString().replace("-", ""));
        
        // 绑定教练身份信息
        if ("COACH".equalsIgnoreCase(user.getRole())) {
            LambdaQueryWrapper<Coach> coachWrapper = new LambdaQueryWrapper<>();
            coachWrapper.eq(Coach::getUserId, user.getId());
            Coach coach = coachMapper.selectOne(coachWrapper);
            if (coach != null) {
                response.setCoachId(coach.getId());
            }
        }
        
        return response;
    }
}
