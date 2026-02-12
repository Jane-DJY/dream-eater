# 如何部署食梦貘 (How to Deploy)

要把这个应用分享给别人，最简单、最稳妥的方法是使用 **Vercel**（Next.js 的官方部署平台，完全免费且速度快）。当然，你也可以使用 **GitHub Pages**。

## 方法一：使用 Vercel (推荐 🌟)
这种方法最简单，不需要修改任何代码，也不会有路径加载错误的风险。

1. **上传代码到 GitHub**
   - 在 GitHub 上新建一个仓库（Repository），例如叫 `dream-eater`。
   - 在终端运行以下命令（替换为你自己的仓库地址）：
     ```bash
     git remote add origin https://github.com/你的用户名/dream-eater.git
     git branch -M main
     git push -u origin main
     ```

2. **在 Vercel 部署**
   - 访问 [vercel.com](https://vercel.com) 并使用 GitHub 账号登录。
   - 点击 **"Add New..."** -> **"Project"**。
   - 在列表中找到你刚才创建的 `dream-eater` 仓库，点击 **"Import"**.
   - 在配置页面无需修改任何东西，直接点击 **"Deploy"**。
   - 等待约 1 分钟，变绿后你就会得到一个类似 `https://dream-eater-tau.vercel.app` 的链接。
   - **把这个链接发给朋友即可！**

---

## 方法二：使用 GitHub Pages
如果你坚持只使用 GitHub，步骤如下（注意：可能会遇到图片加载路径问题，需要额外配置）：

1. **修改配置文件**
   - 打开 `next.config.mjs`，添加 `output: 'export'`。
   - 如果你的仓库名不是根域名（如 `username.github.io/repo-name`），你还需要配置 `basePath` 和 `assetPrefix`，否则图片和样式会丢失。这比较麻烦。

2. **推送到 GitHub**
   - 同上，先推送到 GitHub。

3. **配置 GitHub Actions**
   - 在仓库的 Settings -> Pages 中，Source 选择 "GitHub Actions"。
   - 选择 Next.js 模板进行配置。

**强烈建议使用方法一 (Vercel)，它是目前 Next.js 应用的标准部署方式。**
