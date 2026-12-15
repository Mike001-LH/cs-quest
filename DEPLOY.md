# CS Quest · 公开上线部署指南（Web + PWA）

`cs-quest` 已做好完整的**静态公开上线 + PWA 可安装桌面应用**配置，且严格做好了版权隔离：

- **公开版打包产物（`dist/`）包含**：
  - 15 套 100% 原创图文双语讲义（含 16 张高清自绘 SVG 插图与随堂提问）
  - 15 套「教授带你从零一行行写代码」渐进演示工作室
  - 15 关互动解谜实验室（World 60 / 61 / 62）与 4.0 模拟 GPA 计时考试
  - 37 道免费精选 LeetCode 刷题题库（附思路提示与 C++11 标准参考解）
  - 684 份 **100% 仅由 Mike 本人创作且已清洗草稿的精选作品**：完整原目录源码、高赞中文批注（5,351 行）、手绘内存图、手绘 B-Tree 图、Qt 桌面项目与 ML Notebook（位于 `public/mike-files/`，总计仅 8.4 MB）
  - **简历英文直达链接技巧**：上线后在英文简历里直接填 **`https://你的域名/?lang=en`**，面试官点开自动切纯英文且跳过新手弹窗，秒看专业主页！
- **公开版彻底排除**：零教授原版 PDF/PPT/视频/Quiz，零第三方课程目录文件名泄露，零学校与教授姓名！

---

## 方式一：Vercel 一键免费上线（最推荐，2 分钟拿到公网 HTTPS 网址）

1. 在 GitHub 新建一个仓库（例如 `cs-quest`），**只推送 `cs-quest/` 目录内容**（不要把上层的 `csci60/`、`CSCI61/`、`csci62/` 推上去！）：
   ```bash
   cd /Users/mike/Documents/代码复习项目/cs-quest
   git init
   echo -e "node_modules/\ndist/\ngithub-supplement/\n.DS_Store" > .gitignore
   git add .
   git commit -m "Initial release of CS Quest Web + PWA"
   git branch -M main
   git remote add origin https://github.com/你的用户名/cs-quest.git
   git push -u origin main
   ```
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 登录 → 点击 **Add New Project** → 导入 `cs-quest` 仓库 → 保持默认配置（已内置 `vercel.json`）→ 点击 **Deploy**！
3. 约 30 秒后即可获得永久免费公网网址（例如 `https://cs-quest.vercel.app`），以后每次 `git push` 自动更新！

---

## 方式二：Cloudflare Pages 免费上线（国内访问更稳、无限流量）

1. 按上方步骤把 `cs-quest/` 推到 GitHub。
2. 登录 [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → 连接你的 `cs-quest` 仓库。
3. 构建设置填：
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 点击 **Save and Deploy**（已内置 `public/_redirects` SPA 路由兜底），完成！

---

## 安装为桌面 / 手机应用（PWA）

打开你部署好的公网 HTTPS 链接后：
- **Chrome / Edge（Mac & Windows）**：点击地址栏右侧的 **「安装 CS Quest」** 图标，即可像独立桌面应用一样固定在 Dock / 开始菜单离线打开！
- **Safari（macOS / iPhone / iPad）**：点击分享按钮 → **「添加到主屏幕 / 添加到程序坞」** 即可独立窗口运行！
