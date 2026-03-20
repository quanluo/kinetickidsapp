-- =====================================================
-- Kinetic Kids 少儿体适能管理系统 - 数据库初始化脚本
-- =====================================================

-- 创建数据库（如不存在）
CREATE DATABASE IF NOT EXISTS kinetic_kids
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE kinetic_kids;

-- ---------------------------------------------------
-- 1. 用户表 (sys_user)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS sys_user (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    username    VARCHAR(50)  NOT NULL UNIQUE COMMENT '登录用户名',
    password    VARCHAR(100) NOT NULL COMMENT '密码',
    role        VARCHAR(20)  NOT NULL COMMENT '角色: COACH / PARENT',
    name        VARCHAR(50)  NOT NULL COMMENT '真实姓名',
    phone       VARCHAR(20)  DEFAULT NULL COMMENT '联系电话',
    avatar      VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at  DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted     TINYINT      DEFAULT 0 COMMENT '逻辑删除'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- ---------------------------------------------------
-- 2. 教练表 (coach)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS coach (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    user_id          BIGINT       DEFAULT NULL COMMENT '关联用户ID',
    name             VARCHAR(50)  NOT NULL COMMENT '教练姓名',
    title            VARCHAR(100) DEFAULT NULL COMMENT '头衔/简介',
    avatar           VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
    rating           DECIMAL(3,1) DEFAULT 0.0 COMMENT '评分',
    review_count     INT          DEFAULT 0 COMMENT '评价数',
    experience_years INT          DEFAULT 0 COMMENT '教龄(年)',
    rank_level       VARCHAR(20)  DEFAULT NULL COMMENT '职级: 初级教练/中级教练/高级教练/主教练',
    specialties      VARCHAR(200) DEFAULT NULL COMMENT '擅长专项(逗号分隔)',
    phone            VARCHAR(20)  DEFAULT NULL COMMENT '联系电话',
    is_lead          TINYINT      DEFAULT 0 COMMENT '是否主教练',
    created_at       DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at       DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted          TINYINT      DEFAULT 0 COMMENT '逻辑删除'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='教练表';

-- ---------------------------------------------------
-- 3. 学生表 (student)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS student (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    name             VARCHAR(50)  NOT NULL COMMENT '学员姓名',
    age              INT          DEFAULT NULL COMMENT '年龄',
    gender           VARCHAR(10)  DEFAULT NULL COMMENT '性别: 男/女',
    level            VARCHAR(50)  DEFAULT NULL COMMENT '课程级别: L1 启蒙班/L2 进阶班/体验训练课',
    status           VARCHAR(20)  DEFAULT 'ACTIVE' COMMENT '状态: ACTIVE/TRIAL/EXPIRED',
    parent_user_id   BIGINT       DEFAULT NULL COMMENT '家长用户ID',
    avatar           VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
    total_hours      DECIMAL(10,1) DEFAULT 0 COMMENT '累计训练课时',
    remaining_hours  INT          DEFAULT 0 COMMENT '剩余课时',
    total_purchased  INT          DEFAULT 0 COMMENT '购买总课时',
    join_date        DATE         DEFAULT NULL COMMENT '加入日期',
    motto            VARCHAR(200) DEFAULT NULL COMMENT '个人格言',
    phone            VARCHAR(20)  DEFAULT NULL COMMENT '家长联系电话',
    created_at       DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at       DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted          TINYINT      DEFAULT 0 COMMENT '逻辑删除'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学生表';

-- ---------------------------------------------------
-- 4. 课程模板表 (course)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS course (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    title       VARCHAR(100) NOT NULL COMMENT '课程名称',
    type        VARCHAR(50)  DEFAULT NULL COMMENT '课程类型代码',
    category    VARCHAR(50)  DEFAULT NULL COMMENT '分类: football/fitness/swimming',
    color       VARCHAR(20)  DEFAULT '#0a5c15' COMMENT '主题颜色',
    capacity    INT          DEFAULT 15 COMMENT '满员人数',
    location    VARCHAR(100) DEFAULT NULL COMMENT '上课地点',
    description VARCHAR(500) DEFAULT NULL COMMENT '课程描述',
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at  DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted     TINYINT      DEFAULT 0 COMMENT '逻辑删除'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='课程模板表';

-- ---------------------------------------------------
-- 5. 排课表 (schedule)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS schedule (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    course_id       BIGINT       NOT NULL COMMENT '课程模板ID',
    coach_id        BIGINT       NOT NULL COMMENT '教练ID',
    schedule_date   DATE         NOT NULL COMMENT '上课日期',
    start_time      VARCHAR(10)  NOT NULL COMMENT '开始时间',
    end_time        VARCHAR(10)  NOT NULL COMMENT '结束时间',
    enrolled_count  INT          DEFAULT 0 COMMENT '已报名人数',
    status          VARCHAR(20)  DEFAULT 'SCHEDULED' COMMENT '状态: SCHEDULED/IN_PROGRESS/COMPLETED',
    created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at      DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted         TINYINT      DEFAULT 0 COMMENT '逻辑删除'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='排课表';

-- ---------------------------------------------------
-- 6. 签到表 (attendance)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    schedule_id     BIGINT       NOT NULL COMMENT '排课ID',
    student_id      BIGINT       NOT NULL COMMENT '学生ID',
    status          VARCHAR(20)  DEFAULT 'PENDING' COMMENT '签到状态: PENDING/CHECKED_IN/ABSENT/LATE/LEAVE',
    check_in_time   DATETIME     DEFAULT NULL COMMENT '签到时间',
    late_minutes    INT          DEFAULT 0 COMMENT '迟到分钟数',
    deducted        TINYINT      DEFAULT 0 COMMENT '是否已消课',
    created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at      DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='签到表';

-- ---------------------------------------------------
-- 7. 体能评估表 (fitness_assessment)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS fitness_assessment (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    student_id       BIGINT       NOT NULL COMMENT '学生ID',
    assessment_date  DATE         NOT NULL COMMENT '评估日期',
    flexibility      INT          DEFAULT 0 COMMENT '柔韧性(0-100)',
    strength         INT          DEFAULT 0 COMMENT '力量素质(0-100)',
    endurance        INT          DEFAULT 0 COMMENT '耐力水平(0-100)',
    cardio           INT          DEFAULT 0 COMMENT '心肺功能(0-100)',
    agility          INT          DEFAULT 0 COMMENT '灵敏协调(0-100)',
    balance          INT          DEFAULT 0 COMMENT '平衡能力(0-100)',
    explosive_power  INT          DEFAULT 0 COMMENT '爆发力(0-100)',
    overall_score    INT          DEFAULT 0 COMMENT '综合评分(0-100)',
    created_at       DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='体能评估表';

-- ---------------------------------------------------
-- 8. 通知表 (notification)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS notification (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    user_id     BIGINT       NOT NULL COMMENT '用户ID',
    title       VARCHAR(100) NOT NULL COMMENT '通知标题',
    content     VARCHAR(500) DEFAULT NULL COMMENT '通知内容',
    type        VARCHAR(30)  DEFAULT 'SYSTEM' COMMENT '类型: COURSE/HEALTH/RENEWAL/MARKETING/SYSTEM',
    is_read     TINYINT      DEFAULT 0 COMMENT '是否已读',
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='通知表';

-- ---------------------------------------------------
-- 9. 勋章表 (badge)
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS badge (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    student_id  BIGINT       NOT NULL COMMENT '学生ID',
    name        VARCHAR(50)  NOT NULL COMMENT '勋章名称',
    description VARCHAR(200) DEFAULT NULL COMMENT '勋章描述',
    icon_type   VARCHAR(50)  DEFAULT NULL COMMENT '图标类型',
    color_from  VARCHAR(20)  DEFAULT NULL COMMENT '渐变起始颜色',
    color_to    VARCHAR(20)  DEFAULT NULL COMMENT '渐变结束颜色',
    earned_at   DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '获得时间',
    is_unlocked TINYINT      DEFAULT 1 COMMENT '是否已解锁'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='勋章表';


-- =====================================================
-- 初始化数据
-- =====================================================

-- 用户数据（密码均为 123456）
INSERT IGNORE INTO sys_user (id, username, password, role, name, phone, avatar) VALUES
(1, 'coach1', '123456', 'COACH', '张大伟', '13800001111', 'https://picsum.photos/seed/coach1/100/100'),
(2, 'coach2', '123456', 'COACH', '李娜', '13800002222', 'https://picsum.photos/seed/coach2/100/100'),
(3, 'coach3', '123456', 'COACH', '王强', '13800003333', 'https://picsum.photos/seed/coach3/100/100'),
(4, 'parent1', '123456', 'PARENT', '张大明', '13888888888', NULL),
(5, 'parent2', '123456', 'PARENT', '李伟', '13899999999', NULL);

-- 教练数据
INSERT IGNORE INTO coach (id, user_id, name, title, avatar, rating, review_count, experience_years, rank_level, specialties, phone, is_lead) VALUES
(1, 1, '张大伟', '资深少儿体适能专家', 'https://picsum.photos/seed/coach1/100/100', 4.9, 128, 8, '主教练', 'U10专项,体态矫正', '13800001111', 1),
(2, 2, '李娜', '高级瑜伽/柔韧性教练', 'https://picsum.photos/seed/coach2/100/100', 4.8, 96, 5, '高级教练', '少儿瑜伽,启蒙体能', '13800002222', 0),
(3, 3, '王强', '篮球/爆发力专项教练', 'https://picsum.photos/seed/coach3/100/100', 4.7, 85, 6, '高级教练', '球类基础,中考体育', '13800003333', 0);

-- 学生数据
INSERT IGNORE INTO student (id, name, age, gender, level, status, parent_user_id, avatar, total_hours, remaining_hours, total_purchased, join_date, motto, phone) VALUES
(1, '张子轩', 7, '男', 'L2 进阶班', 'ACTIVE', 4, 'https://picsum.photos/seed/st1/100/100', 48, 2, 20, '2023-09-01', '坚持不懈，探索体能巅峰', '13888888888'),
(2, '李雨萌', 6, '女', 'L1 启蒙班', 'ACTIVE', 5, 'https://picsum.photos/seed/st2/100/100', 36, 20, 32, '2024-01-15', NULL, '13899999999'),
(3, '王嘉豪', 8, '男', '体验训练课', 'TRIAL', NULL, 'https://picsum.photos/seed/st3/100/100', 0, 1, 1, '2024-10-20', NULL, '13877777777'),
(4, '张小明', 7, '男', 'L1 启蒙班', 'ACTIVE', 4, NULL, 72.5, 24, 48, '2024-04-01', NULL, '13888888888'),
(5, '张小萌', 8, '女', 'L2 进阶班', 'ACTIVE', 4, NULL, 128, 15, 60, '2023-04-01', '坚持不懈，探索体能巅峰', '13888888888');

-- 课程模板数据
INSERT IGNORE INTO course (id, title, type, category, color, capacity, location) VALUES
(1, 'U10 足球基础强化', 'FOOTBALL_BASIC', 'football', '#0a5c15', 12, 'A1训练区'),
(2, '小鲨鱼 (Junior Sharks) 体能', 'FITNESS_JUNIOR', 'fitness', '#1e3a8a', 10, 'B2 多功能厅'),
(3, '全能小勇士', 'FITNESS_ALL', 'fitness', '#0a5c15', 15, 'A1阳光教室'),
(4, '少儿足球入门', 'FOOTBALL_BEGINNER', 'football', '#8b4513', 12, 'B2体能中心'),
(5, '少儿体适能', 'FITNESS_BASIC', 'fitness', '#1e3a8a', 10, 'C3训练场'),
(6, '少儿篮球基础', 'BASKETBALL_BASIC', 'basketball', '#d97706', 20, '室外篮球场'),
(7, '青少年足球启蒙', 'FOOTBALL_YOUTH', 'football', '#0a5c15', 15, '一号绿茵场'),
(8, '核心体能强化训练', 'CORE_POWER', 'fitness', '#0a5c15', 15, '综合体操馆 B3'),
(9, '青少年趣味体能', 'FITNESS_FUN', 'fitness', '#0a5c15', 15, '多功能活动室 2F'),
(10, '蛙泳基础提升班', 'SWIMMING_BASIC', 'swimming', '#3b82f6', 12, '室内游泳馆');

-- 排课数据（使用 2024-10 月份数据匹配前端）
INSERT IGNORE INTO schedule (id, course_id, coach_id, schedule_date, start_time, end_time, enrolled_count, status) VALUES
(1, 1, 1, '2024-10-24', '14:30', '16:00', 12, 'SCHEDULED'),
(2, 2, 2, '2024-10-24', '16:45', '18:15', 8, 'SCHEDULED'),
(3, 5, 3, '2024-05-15', '10:00', '11:30', 10, 'COMPLETED'),
(4, 3, 1, '2024-05-16', '14:30', '16:00', 12, 'COMPLETED'),
(5, 4, 2, '2024-05-16', '16:30', '18:00', 8, 'COMPLETED'),
(6, 6, 3, '2024-05-17', '09:00', '10:30', 14, 'COMPLETED'),
(7, 3, 1, '2024-05-20', '16:00', '17:30', 5, 'COMPLETED'),
-- 家长端本周课表
(8, 7, 3, '2024-10-23', '16:30', '18:00', 10, 'IN_PROGRESS'),
(9, 8, 2, '2024-10-25', '17:00', '18:30', 8, 'SCHEDULED'),
(10, 9, 3, '2024-10-27', '16:30', '18:00', 10, 'SCHEDULED'),
-- 家长端历史课程
(11, 7, 1, '2024-10-23', '16:30', '18:00', 12, 'COMPLETED'),
(12, 8, 2, '2024-10-20', '10:00', '11:30', 10, 'COMPLETED'),
(13, 9, 2, '2024-10-15', '15:00', '16:30', 8, 'COMPLETED'),
(14, 7, 1, '2024-10-08', '16:30', '18:00', 12, 'COMPLETED'),
(15, 10, 3, '2024-09-28', '14:00', '15:30', 10, 'COMPLETED'),
(16, 7, 1, '2024-09-15', '16:30', '18:00', 12, 'COMPLETED');

-- 签到数据
INSERT IGNORE INTO attendance (id, schedule_id, student_id, status, check_in_time, late_minutes, deducted) VALUES
(1, 1, 1, 'CHECKED_IN', '2024-10-24 14:25:00', 0, 0),
(2, 1, 2, 'PENDING', NULL, 0, 0),
(3, 1, 3, 'LATE', '2024-10-24 14:45:00', 15, 0),
(4, 1, 4, 'ABSENT', NULL, 0, 0);

-- 体能评估数据（对应前端 Reports 页面多月轨迹）
INSERT IGNORE INTO fitness_assessment (id, student_id, assessment_date, flexibility, strength, endurance, cardio, agility, balance, explosive_power, overall_score) VALUES
(1, 1, '2024-01-15', 70, 60, 55, 65, 70, 75, 68, 66),
(2, 1, '2024-02-15', 75, 65, 60, 70, 75, 78, 72, 71),
(3, 1, '2024-03-15', 80, 70, 65, 75, 80, 82, 78, 76),
(4, 1, '2024-04-15', 82, 75, 68, 78, 82, 85, 80, 79),
(5, 1, '2024-05-15', 88, 80, 75, 82, 88, 90, 85, 84),
(6, 1, '2024-06-15', 92, 85, 78, 85, 90, 95, 88, 88),
-- 学生5 的评估数据（家长端成长档案）
(7, 5, '2024-01-15', 60, 55, 50, 58, 62, 65, 60, 59),
(8, 5, '2024-02-15', 68, 62, 58, 65, 70, 72, 68, 66),
(9, 5, '2024-03-15', 72, 68, 62, 70, 74, 76, 72, 71),
(10, 5, '2024-04-15', 78, 75, 70, 76, 80, 82, 78, 77),
(11, 5, '2024-05-15', 85, 80, 78, 82, 86, 88, 84, 83),
(12, 5, '2024-06-15', 90, 85, 82, 88, 92, 94, 90, 89);

-- 通知数据
INSERT IGNORE INTO notification (id, user_id, title, content, type, is_read) VALUES
(1, 4, '课程提醒', '明天下午16:30有青少年足球启蒙课程，请准时到达一号绿茵场。', 'COURSE', 0),
(2, 4, '健康报告更新', '张小明最新体能评估报告已生成，请查看。', 'HEALTH', 0),
(3, 4, '续费通知', '张子轩同学剩余课时不足3节，请及时续费。', 'RENEWAL', 1),
(4, 1, '系统通知', '3位学员会籍即将到期，请及时联系家长。', 'SYSTEM', 0);

-- 勋章数据
INSERT IGNORE INTO badge (id, student_id, name, description, icon_type, color_from, color_to, is_unlocked) VALUES
(1, 5, '坚持不懈', '连续30天参加训练', 'award', '#ffed4a', '#ff9800', 1),
(2, 5, '体能达人', '综合体能评估超过85分', 'flame', '#83e881', '#006b1b', 1),
(3, 5, '协调专家', '协调性评估满分', 'clock', '#7795f8', '#2b44ff', 1),
(4, 5, '速度之星', '50米冲刺进入前三', 'award', '#ccc', '#999', 0),
(5, 1, '坚持不懈', '连续30天参加训练', 'award', '#ffed4a', '#ff9800', 1),
(6, 1, '小小马拉松', '在5公里耐力跑中表现出色', 'medal', '#83e881', '#006b1b', 1);
