-- 机关公文签批预约叫号系统数据库
-- MySQL 5.7+

-- 创建数据库
CREATE DATABASE IF NOT EXISTS gongwen_appointment DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE gongwen_appointment;

-- 1. 部门表
CREATE TABLE `departments` (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '部门ID',
  `name` varchar(100) NOT NULL COMMENT '部门名称',
  `parent_id` int(11) DEFAULT NULL COMMENT '上级部门ID',
  `level` tinyint(4) NOT NULL DEFAULT '1' COMMENT '层级（1-3）',
  `sort_order` int(11) DEFAULT '0' COMMENT '排序',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态（1-启用 0-停用）',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_parent_id` (`parent_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='部门表';

-- 2. 用户表
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `phone` varchar(11) NOT NULL COMMENT '手机号',
  `name` varchar(50) NOT NULL COMMENT '姓名',
  `role` enum('staff','leader','admin') NOT NULL DEFAULT 'staff' COMMENT '角色（staff-办事人员 leader-领导 admin-管理员）',
  `dept_id` int(11) NOT NULL COMMENT '部门ID',
  `position` varchar(50) DEFAULT NULL COMMENT '职务',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '账号状态（1-正常 0-停用）',
  `available_status` enum('available','busy') DEFAULT 'busy' COMMENT '接待状态（仅领导）',
  `auto_call` tinyint(4) DEFAULT '0' COMMENT '自动叫号（1-开启 0-关闭，仅领导）',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_phone` (`phone`),
  KEY `idx_dept_id` (`dept_id`),
  KEY `idx_role` (`role`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 3. 预约表
CREATE TABLE `appointments` (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '预约ID',
  `user_id` int(11) NOT NULL COMMENT '办事人员ID',
  `leader_id` int(11) NOT NULL COMMENT '领导ID',
  `type` varchar(50) NOT NULL COMMENT '事项类型（请示/报告/汇报/其他）',
  `file_no` varchar(100) DEFAULT NULL COMMENT '文件文号',
  `urgency` enum('special','urgent','expedited','normal') NOT NULL DEFAULT 'normal' COMMENT '紧急程度（special-特提 urgent-特急 expedited-加急 normal-平件）',
  `estimated_duration` int(11) NOT NULL DEFAULT '15' COMMENT '预计时长（分钟）',
  `companions` text COMMENT '陪同人员（JSON数组，存储姓名）',
  `status` enum('waiting','calling','arrived','completed','cancelled') NOT NULL DEFAULT 'waiting' COMMENT '状态（waiting-待叫号 calling-叫号中 arrived-已到场 completed-已完成 cancelled-已取消）',
  `queue_position` int(11) DEFAULT NULL COMMENT '排队位次（动态计算）',
  `call_time` timestamp NULL DEFAULT NULL COMMENT '叫号时间',
  `arrive_time` timestamp NULL DEFAULT NULL COMMENT '到场时间',
  `complete_time` timestamp NULL DEFAULT NULL COMMENT '完成时间',
  `cancel_time` timestamp NULL DEFAULT NULL COMMENT '取消时间',
  `cancel_reason` varchar(200) DEFAULT NULL COMMENT '取消原因',
  `joint_leaders` text COMMENT '联合叫号领导（JSON数组，存储ID和姓名）',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_leader_id` (`leader_id`),
  KEY `idx_status` (`status`),
  KEY `idx_urgency` (`urgency`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='预约表';

-- 4. 操作日志表
CREATE TABLE `operation_logs` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(11) NOT NULL COMMENT '操作人ID',
  `user_name` varchar(50) NOT NULL COMMENT '操作人姓名',
  `action` varchar(100) NOT NULL COMMENT '操作动作（login/create_appointment/call/complete等）',
  `target_type` varchar(50) DEFAULT NULL COMMENT '操作对象类型（appointment/user等）',
  `target_id` int(11) DEFAULT NULL COMMENT '操作对象ID',
  `details` text COMMENT '详细信息（JSON格式）',
  `ip` varchar(45) DEFAULT NULL COMMENT 'IP地址',
  `user_agent` varchar(500) DEFAULT NULL COMMENT '客户端标识',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '操作时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_action` (`action`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='操作日志表';

-- 5. 验证码表（用于登录）
CREATE TABLE `verification_codes` (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '验证码ID',
  `phone` varchar(11) NOT NULL COMMENT '手机号',
  `code` varchar(6) NOT NULL COMMENT '验证码',
  `expire_at` timestamp NOT NULL COMMENT '过期时间',
  `used` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否已使用（1-是 0-否）',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_phone` (`phone`),
  KEY `idx_expire_at` (`expire_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='验证码表';

-- 初始化示例数据

-- 插入部门
INSERT INTO `departments` (`name`, `parent_id`, `level`, `sort_order`) VALUES
('办公室', NULL, 1, 1),
('人事处', NULL, 1, 2),
('财务处', NULL, 1, 3),
('综合科', 1, 2, 4),
('文秘科', 1, 2, 5);

-- 插入用户（密码/验证码由后端处理，此处仅示例）
INSERT INTO `users` (`phone`, `name`, `role`, `dept_id`, `position`, `available_status`) VALUES
('13800138000', '张主任', 'leader', 1, '办公室主任', 'available'),
('13800138001', '李处长', 'leader', 2, '人事处处长', 'busy'),
('13800138002', '王科员', 'staff', 4, '综合科科员', NULL),
('13800138003', '赵秘书', 'staff', 5, '文秘科秘书', NULL),
('13800138888', '系统管理员', 'admin', 1, '信息中心', NULL);

-- 创建视图：队列视图（方便查询）
CREATE VIEW `v_queue` AS
SELECT 
  a.id,
  a.user_id,
  u.name AS user_name,
  u.dept_id AS user_dept_id,
  d.name AS user_dept_name,
  a.leader_id,
  l.name AS leader_name,
  a.type,
  a.file_no,
  a.urgency,
  a.estimated_duration,
  a.companions,
  a.status,
  a.queue_position,
  a.created_at,
  -- 根据紧急程度计算优先级分数（special=100, urgent=80, expedited=60, normal=0）
  CASE a.urgency
    WHEN 'special' THEN 100
    WHEN 'urgent' THEN 80
    WHEN 'expedited' THEN 60
    ELSE 0
  END AS priority_score
FROM `appointments` a
LEFT JOIN `users` u ON a.user_id = u.id
LEFT JOIN `users` l ON a.leader_id = l.id
LEFT JOIN `departments` d ON u.dept_id = d.id;

-- 创建索引优化查询
ALTER TABLE `appointments` ADD INDEX `idx_leader_status` (`leader_id`, `status`);
ALTER TABLE `appointments` ADD INDEX `idx_user_status` (`user_id`, `status`);
