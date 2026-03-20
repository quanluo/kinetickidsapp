# Kinetic Kids (少儿体适能管理应用)

Kinetic Kids 是一款专为少儿体适能机构打造的前后端分离管理系统，提供教练端、家长端、以及专属的教务 PC 后台管理端（Admin Panel）。

## 💡 核心模块特性

- 🎯 **双角色 App 端支持**: 区分教练和家长角色，呈现完全不同的定制化移动端界面。
  - **教练端**: 工作台(仪表盘明细)、学员管理、课表安排(日历视图与排课)、教练名录、学员表现报告和打卡消课。
  - **家长端**: 专属首页、历史课程追踪、成长档案(多维度体能图表)、消息体统、通知频道设置等。
- 🖥 **独立教务 PC 管理后台 (Admin Panel)**: 单独运行的 React 项目，与应用隔离但数据同源互通。
  - 提供强大的增删改查后台接口支撑（管理员专属）。
  - 支持快捷的教练与学员建档。
  - 高级排课与报名单调配功能，让管理员能够越权管控每一节课的具体参与学员和签到名册。
- 🎨 **现代化 UI 设计**: 全局使用 TailwindCSS 开发的流畅响应式主色调绿色界面，并采用 Framer Motion 实现丝滑微动效。
- ⚡️ **前后端分离企业级架构**:
  - **前端 (App 端)**: React 18 + Vite + TypeScript + TailwindCSS。
  - **前端 (Admin 端)**: React 18 + Vite + TypeScript + React Router。
  - **后端**: Java 21 + Spring Boot 3.3 + MyBatis-Plus。
- 📦 **高性能设计**: 结合 Redis 缓存，实现秒开的工作台及首屏排课数据呈现。
- 💼 **完整数据模型**: 包含 9 大实体表(教练、学员、排课、签到、体能评估、勋章等)。

## 📁 目录结构

```text
kinetickidsapp/
├── admin/              # PC 后台管理端 (React + Vite + Tailwind)
├── src/                # App 端前端 (React + Tailwind) 源码
├── public/             # 静态资源
├── package.json        # 前端依赖
├── vite.config.ts      # Vite 前端构建配置
└── backend/            # 后端 Spring Boot 源码目录
    ├── pom.xml
    └── src/main/
        ├── java/com/kinetickids/  # Java 逻辑 (Entity/Mapper/Service/Controller)
        └── resources/
            ├── application.yml    # 后端配置 (MySQL/Redis 连接)
            └── db/schema.sql      # 数据库 SQL 建表与初始化脚本
```

## 🛠 本地运行环境要求

- **Node.js**: v20+ 
- **Java**: JDK 21
- **Maven**: 3.6+
- **数据库**: MySQL 8.x
- **缓存**: Redis

---

## 🚀 快速启动指南

### 1. 数据库与缓存准备
- 启动本地 MySQL 服务器，端口 `3306` (默认用户名: `root`，密码: `12345678`)。
  *后端程序首次启动时，会自动创建数据库 `kinetic_kids` 并使用 `schema.sql` 植入初始表结构与 Demo 种子数据。*
- 启动本地 Redis 服务器，端口 `6379` (密码 `123456`)。

> 如果你的数据库凭证与上方不同，请修改 `backend/src/main/resources/application.yml` 中的数据源参数。

### 2. 启动后端服务 (Spring Boot)

打开一个终端，进入后端目录并运行：

```bash
cd backend
mvn spring-boot:run
```
此时后端将在 `http://localhost:8080` 启动服务提供 API 支撑。

### 3. 启动 App 端应用 (React)

打开一个新终端，在项目根目录运行：

```bash
# 如果提示 nvm command not found，请先执行以下两行加载 nvm，或重启终端：
# export NVM_DIR="$HOME/.nvm"
# [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# 确保使用 Node 20
nvm use 20

# 安装依赖(初次运行时需执行)
npm install

# 启动开发服务器
npm run dev
```
此时 App 前端将在 `http://localhost:3000` 启动。

### 4. 启动 PC 管理后台 (React Admin)

再打开一个新终端，进入 `admin` 目录：

```bash
cd admin

# 同理，如果找不到 nvm，请执行加载命令：
# export NVM_DIR="$HOME/.nvm"
# [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

nvm use 20

# 安装后台依赖
npm install

# 启动后台服务
npm run dev
```
PC 管理后台将在 `http://localhost:3001` 启动并同样将 API 请求代理至本地 8080 服务端。

---

## 🧪 体验与测试操作指引

* **App 移动界面测试**：打开浏览器访问 [http://localhost:3000](http://localhost:3000)
  * **教练账号**: 输入账号 `coach1`，密码 `123456`
  * **家长账号**: 切换角色为家长端后输入账号 `parent1`，密码 `123456`

* **Admin 后台管理测试**：打开浏览器访问 [http://localhost:3001](http://localhost:3001)
  * 您可以使用任意具有管理员识别的账号登录，如账号 `admin`，密码 `123456` 进入工作台统览全盘。

---
*Powered by Antigravity*
