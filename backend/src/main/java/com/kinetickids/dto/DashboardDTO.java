package com.kinetickids.dto;

import lombok.Data;
import java.util.List;
import java.util.Map;

/**
 * 仪表盘数据 DTO
 */
@Data
public class DashboardDTO {
    private int checkInRate;         // 今日签到率
    private int checkedIn;           // 已到人数
    private int absent;              // 缺勤人数
    private int lateCount;           // 迟到人数
    private int total;               // 总人数
    private int renewalAlertCount;   // 待续费学员数
    private List<Map<String, Object>> todayClasses;  // 今日课程列表
}
