package com.kinetickids.service;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.kinetickids.entity.Course;
import com.kinetickids.mapper.CourseMapper;

import com.kinetickids.mapper.ScheduleMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * 课程/排课服务
 */
@Service
@RequiredArgsConstructor
public class CourseService extends ServiceImpl<CourseMapper, Course> {

    private final ScheduleMapper scheduleMapper;
    private final RedisTemplate<String, Object> redisTemplate;

    /**
     * 按日期查询课程安排，支持按教练过滤
     */
    public List<Map<String, Object>> getSchedulesByDate(String date, Long coachId) {
        String cacheKey = "courses:date:" + date + (coachId != null ? ":coach:" + coachId : "");

        Object cached = redisTemplate.opsForValue().get(cacheKey);
        if (cached instanceof List<?> list) {
            return (List<Map<String, Object>>) list;
        }

        List<Map<String, Object>> schedules = scheduleMapper.findSchedulesByDate(date, coachId);

        // 缓存 10 分钟
        redisTemplate.opsForValue().set(cacheKey, schedules, 10, TimeUnit.MINUTES);

        return schedules;
    }

    /**
     * 查询指定月份有课程的日期，支持按教练过滤
     */
    public List<String> getDatesWithCourses(String yearMonth, Long coachId) {
        return scheduleMapper.findDatesWithCourses(yearMonth, coachId);
    }
}
