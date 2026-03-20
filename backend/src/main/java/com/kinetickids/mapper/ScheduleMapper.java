package com.kinetickids.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.kinetickids.entity.Schedule;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import java.util.List;
import java.util.Map;

/**
 * 排课 Mapper
 */
@Mapper
public interface ScheduleMapper extends BaseMapper<Schedule> {

    /**
     * 查询指定日期的课程安排（关联课程模板和教练信息），支持按教练ID过滤
     */
    @Select("""
        <script>
        SELECT s.id, s.schedule_date, s.start_time, s.end_time, s.enrolled_count, s.status,
               c.title, c.capacity, c.location, c.color, c.type AS course_type, c.category,
               co.name AS coach_name, co.avatar AS coach_avatar
        FROM schedule s
        LEFT JOIN course c ON s.course_id = c.id
        LEFT JOIN coach co ON s.coach_id = co.id
        WHERE s.schedule_date = #{date}
        <if test="coachId != null">
            AND s.coach_id = #{coachId}
        </if>
        AND (s.deleted = 0 OR s.deleted IS NULL)
        ORDER BY s.start_time ASC
        </script>
    """)
    List<Map<String, Object>> findSchedulesByDate(@Param("date") String date, @Param("coachId") Long coachId);

    /**
     * 查询指定月份有课程的日期列表，支持按教练ID过滤
     */
    @Select("""
        <script>
        SELECT DISTINCT s.schedule_date
        FROM schedule s
        WHERE s.schedule_date LIKE CONCAT(#{yearMonth}, '%')
        <if test="coachId != null">
            AND s.coach_id = #{coachId}
        </if>
        AND (s.deleted = 0 OR s.deleted IS NULL)
        ORDER BY s.schedule_date
        </script>
    """)
    List<String> findDatesWithCourses(@Param("yearMonth") String yearMonth, @Param("coachId") Long coachId);
}
