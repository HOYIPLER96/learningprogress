# GitHub Pages 部署指南 | GitHub Pages Deployment Guide

本项目为纯前端静态站点，已适配 GitHub Pages。按以下步骤即可发布到线上：

## 一、准备文件

确保以下文件都在根目录：
- index.html（老师端入口）
- parent-view.html（家长端查看页）
- app.js（核心逻辑）
- .nojekyll（禁止Jekyll处理）
- README.md / GITHUB_PAGES.md（说明）

CDN 依赖（已在 index.html 引入）：
- jsPDF：`https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js`
- html2canvas：`https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js`

## 二、创建仓库并上传

方法A：GitHub 网页上传（简单）
1. 打开 https://github.com/new 创建仓库（如 learning-progress-system）
2. 将“学习进度系统”文件夹内所有文件上传到仓库根目录

方法B：命令行上传（进阶）
```bash
cd "C:\Users\User\学习进度系统"
git init
git add .
git commit -m "init: learning progress system"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

## 三、开启 GitHub Pages

1. 打开仓库 Settings → Pages
2. Source 选择：Branch = main，Folder = /(root)
3. 点 Save，等待 1-2 分钟
4. 访问地址：
   - 形式：`https://<你的用户名>.github.io/<仓库名>/`
   - 老师端：`.../<仓库名>/index.html`
   - 家长端（示例）：`.../<仓库名>/parent-view.html?id=STUDENT_ID&lang=zh`

注意：本项目使用相对路径，支持项目页（/<仓库名>/）部署方式。

## 四、常见问题

- 页面样式或脚本404：
  - 确认所有文件在仓库根目录
  - 确认 Pages 设置 folder 选择的是 /(root)
- PDF 中文乱码：
  - 已改为 html2canvas 截图转 PDF，不依赖内置字体，正常显示中文
- 家长链接 404：
  - 确认 URL 路径包含仓库名，如 `/<仓库名>/parent-view.html?...`

## 五、更新上线

每次修改后：
```bash
git add .
git commit -m "chore: update"
git push
```
等待 1-2 分钟后刷新网页即可看到更新。

---
如需自定义域名，前往 Settings → Pages → Custom domain 进行绑定。

