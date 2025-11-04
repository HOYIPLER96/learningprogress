# 双语学习进度系统 | Bilingual Learning Progress System

一个专为老师设计的在线学习进度管理系统，支持中英文双语，方便老师记录学生进度并与家长分享。

An online learning progress management system designed for teachers, supporting bilingual (Chinese/English) functionality for easy student progress tracking and parent sharing.

## 🌟 核心功能 | Core Features

### 老师端功能 | Teacher Features

- ✅ **学生管理** | Student Management
  - 添加、编辑、删除学生信息
  - 搜索学生功能
  - 批量导入/导出数据

- ✅ **学习进度记录** | Progress Tracking
  - 本月已学知识点
  - 掌握情况（已掌握/待巩固/未掌握）
  - 作业完成率（百分比）
  - 课堂参与度（高/中/低）

- ✅ **评分系统** | Scoring System
  - 课堂表现（1-5分）
  - 作业质量（1-5分）
  - 测试成绩（百分制）
  - 自动计算综合评分（权重：课堂30%，作业30%，测试40%）

- ✅ **评语功能** | Comments
  - 优点评语（独立文本框）
  - 待改善方向（独立文本框）

- ✅ **家长链接生成** | Parent Link Generation
  - 一键生成每个学生的专属查看链接
  - 支持复制链接分享给家长

- ✅ **双语支持** | Bilingual Support
  - 中英文实时切换
  - 所有界面元素支持双语
  - 家长端同样支持双语

### 家长端功能 | Parent Features

- ✅ **查看学习进度** | View Progress
  - 查看孩子的学习情况
  - 查看评分详情
  - 查看老师评语

- ✅ **历史记录** | History Records
  - 查看历史学习记录
  - 对比不同月份的表现

- ✅ **双语切换** | Language Switch
  - 家长可以根据需要切换语言
  - 语言偏好会被保存

## 🚀 快速开始 | Quick Start

### 方法一：直接打开（推荐）| Method 1: Direct Open (Recommended)

1. 打开 `index.html` 文件
2. 开始使用！

### 方法二：使用本地服务器 | Method 2: Using Local Server

如果需要更好的体验，可以使用本地服务器：

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

## 📖 使用指南 | User Guide

### 老师端使用步骤 | Teacher Usage Steps

1. **添加学生** | Add Student
   - 点击"添加学生"按钮
   - 填写学生基本信息（姓名、班级、本月日期）
   - 填写学习进度信息
   - 设置评分
   - 编写评语
   - 点击"保存"

2. **编辑学生信息** | Edit Student
   - 在学生卡片上点击"编辑"按钮
   - 修改相关信息
   - 点击"保存"

3. **生成家长链接** | Generate Parent Link
   - 在学生卡片上点击"复制链接"
   - 将链接发送给家长
   - 家长可以通过链接查看孩子的学习进度

4. **导出数据** | Export Data
   - 点击"导出数据"按钮
   - 保存JSON文件作为备份

5. **导入数据** | Import Data
   - 点击"导入数据"按钮
   - 选择之前导出的JSON文件
   - 数据将被恢复

### 家长端使用步骤 | Parent Usage Steps

1. **打开链接** | Open Link
   - 老师会提供一个专属链接
   - 在浏览器中打开链接

2. **查看进度** | View Progress
   - 查看孩子的学习情况
   - 查看评分和评语

3. **切换语言** | Switch Language
   - 点击右上角的语言按钮
   - 选择中文或English

## 💾 数据存储 | Data Storage

- 所有数据存储在浏览器的 **localStorage** 中
- 数据不会上传到任何服务器
- 如果需要备份，请使用"导出数据"功能
- 如果需要迁移数据，使用"导入数据"功能

## 🔧 技术说明 | Technical Details

- **纯前端实现**：无需服务器，无需数据库
- **响应式设计**：支持电脑、平板、手机
- **数据持久化**：使用 localStorage 保存数据
- **双语支持**：完整的中英文界面

## 📋 功能对照表 | Feature Comparison

| 功能模块 | 中文 | English | 状态 |
|---------|------|---------|------|
| 基础信息 | 学生姓名、班级、本月日期 | Student Name, Class, Current Month | ✅ |
| 学习进度 | 本月已学知识点、掌握情况 | Monthly Learned Points, Mastery Status | ✅ |
| 作业完成率 | 百分比展示 | Homework Completion Rate | ✅ |
| 课堂参与度 | 高/中/低 | High/Medium/Low | ✅ |
| 评分维度 | 课堂表现、作业质量、测试成绩 | Class Performance, Homework Quality, Test Score | ✅ |
| 综合评分 | 自动计算 | Overall Score (Auto-calculated) | ✅ |
| 评语区 | 优点评语、待改善方向 | Strengths, Areas for Improvement | ✅ |
| 家长链接 | 生成查看链接 | Generate Parent View Link | ✅ |
| 双语切换 | 中/英文切换 | Language Switch (CN/EN) | ✅ |
| 历史记录 | 查看历史进度 | View History Records | ✅ |

## 🎯 使用场景 | Use Cases

1. **月度进度报告** | Monthly Progress Reports
   - 每月更新一次学生进度
   - 生成链接分享给家长

2. **定期评估** | Regular Assessments
   - 记录每次测试和作业的成绩
   - 跟踪学习趋势

3. **家校沟通** | Parent-Teacher Communication
   - 通过链接让家长了解孩子学习情况
   - 减少重复沟通

## ⚠️ 注意事项 | Important Notes

1. **数据备份** | Data Backup
   - 定期导出数据作为备份
   - 清除浏览器数据会丢失所有信息

2. **浏览器兼容性** | Browser Compatibility
   - 推荐使用 Chrome、Firefox、Edge 等现代浏览器
   - 需要支持 localStorage 的浏览器

3. **隐私保护** | Privacy Protection
   - 所有数据存储在本地
   - 不会上传到任何服务器
   - 家长链接包含学生ID，请妥善保管

## 🆘 常见问题 | FAQ

**Q: 数据会丢失吗？**  
A: 只要不清除浏览器数据，数据会一直保存。建议定期导出备份。

**Q: 可以多人使用吗？**  
A: 每个浏览器有独立的数据存储。如果需要在多台电脑使用，请导入导出的数据。

**Q: 家长链接会过期吗？**  
A: 不会过期，但建议定期更新链接以确保安全。

**Q: 支持多少学生？**  
A: 理论上没有限制，但建议不超过1000名学生以保证性能。

## 📞 技术支持 | Technical Support

如有问题或建议，请联系开发者。

---

**版本** | Version: 1.0.0  
**更新日期** | Last Updated: 2025-01-XX  
**许可证** | License: MIT


