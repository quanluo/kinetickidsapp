package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.kinetickids.entity.Coach;
import com.kinetickids.mapper.CoachMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * 教练服务
 */
@Service
public class CoachService extends ServiceImpl<CoachMapper, Coach> {

    private final RedisTemplate<String, Object> redisTemplate;
    private static final String CACHE_KEY = "coaches:list";

    public CoachService(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    /**
     * 查询教练列表（支持搜索和筛选），使用 Redis 缓存
     */
    public List<Coach> listCoaches(String keyword, String rankLevel) {
        // 无筛选条件时尝试缓存
        if ((keyword == null || keyword.isEmpty()) && (rankLevel == null || rankLevel.isEmpty())) {
            Object cached = redisTemplate.opsForValue().get(CACHE_KEY);
            if (cached instanceof List<?> list) {
                return (List<Coach>) list;
            }
        }

        LambdaQueryWrapper<Coach> wrapper = new LambdaQueryWrapper<>();

        // 关键词搜索（姓名或专项）
        if (keyword != null && !keyword.isEmpty()) {
            wrapper.and(w -> w.like(Coach::getName, keyword)
                              .or()
                              .like(Coach::getSpecialties, keyword));
        }

        // 按职级筛选
        if (rankLevel != null && !rankLevel.isEmpty()) {
            wrapper.eq(Coach::getRankLevel, rankLevel);
        }

        wrapper.orderByDesc(Coach::getRating);
        List<Coach> coaches = this.list(wrapper);

        // 无筛选条件时缓存结果
        if ((keyword == null || keyword.isEmpty()) && (rankLevel == null || rankLevel.isEmpty())) {
            redisTemplate.opsForValue().set(CACHE_KEY, coaches, 30, TimeUnit.MINUTES);
        }

        return coaches;
    }

    /**
     * 新增教练后清除缓存
     */
    public boolean saveCoachAndClearCache(Coach coach) {
        boolean result = this.save(coach);
        if (result) {
            redisTemplate.delete(CACHE_KEY);
        }
        return result;
    }
}
