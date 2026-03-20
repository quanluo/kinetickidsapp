package com.kinetickids.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.kinetickids.entity.Attendance;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import java.util.List;
import java.util.Map;

/**
 * 签到 Mapper
 */
@Mapper
public interface AttendanceMapper extends BaseMapper<Attendance> {

    /**
     * 查询指定排课的签到名单（关联学生信息）
     */
    @Select("""
        SELECT a.id, a.schedule_id, a.student_id, a.status, a.check_in_time, a.late_minutes, a.deducted,
               st.name AS student_name, st.remaining_hours, st.avatar AS student_avatar
        FROM attendance a
        LEFT JOIN student st ON a.student_id = st.id
        WHERE a.schedule_id = #{scheduleId}
        ORDER BY a.status ASC
    """)
    List<Map<String, Object>> findAttendanceBySchedule(Long scheduleId);

    /**
     * 查询今日签到统计（已签到/缺勤）
     */
    @Select("""
        SELECT
            COUNT(CASE WHEN a.status = 'CHECKED_IN' THEN 1 END) AS checked_in,
            COUNT(CASE WHEN a.status = 'ABSENT' THEN 1 END) AS absent,
            COUNT(CASE WHEN a.status = 'LATE' THEN 1 END) AS late_count,
            COUNT(*) AS total
        FROM attendance a
        INNER JOIN schedule s ON a.schedule_id = s.id
        WHERE s.schedule_date = #{date}
    """)
    Map<String, Object> getTodayAttendanceStats(String date);
}
