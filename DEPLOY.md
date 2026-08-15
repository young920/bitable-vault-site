# 部署到 Cloudflare Pages

## 1. GitHub repo 已建好
https://github.com/young920/bitable-vault-site（main 分支已推）

## 2. Cloudflare Pages 接入

打开 https://dash.cloudflare.com → Pages → Create a project → Connect to Git

- **GitHub account**: young920
- **Project name**: bitable-vault-site
- **Production branch**: main
- **Build command**: *(留空)*
- **Build output directory**: `public`
- **Root directory**: *(留空)*

## 3. Environment variables（Pages → Settings → Environment variables）

| Variable | Value |
|---|---|
| `BITABLE_APP_TOKEN` | 飞书 bitable app token |
| `BITABLE_TABLE_ID` | 文章信息库 table id |
| `BITABLE_XHS_TABLE_ID` | 小红书文案库 table id（可选） |
| `BITABLE_USER_TOKEN` | OAuth 拿到的 user_access_token |

⚠️ **先跑 OAuth 拿 token**：
```bash
cd ~/.agents/skills/yang-bitable-vault
cp .env.example .env  # 填 APP_ID / APP_SECRET
npm install
node scripts/oauth-server.mjs  # 浏览器开授权
# 完事拿 user_access_token
```

## 4. 部署 URL

默认会分配 `bitable-vault-site.pages.dev`。在 Pages dashboard 的项目页面看「Visit」按钮就是。

## 5. 自定义域名（可选）

Pages → Custom domains → 添加 `vault.yang.dev` 之类，CName 跟着配。

---

**我（安安）已经干完了**：
- ✅ GitHub repo 推送（`young920/bitable-vault-site`）
- ✅ `public/index.html`（米黄纸 + ink 配色 + 搜索 + 标签 + 详情 modal + 3 篇 sample 数据）
- ✅ `functions/api/list.js`（CF Pages Function 代理飞书 bitable API）
- ✅ `wrangler.toml`（Pages 配置）
- ✅ 这份部署文档

**剩 1 步你做**：CF Pages dashboard 连 GitHub（点 5 下鼠标）+ 粘 4 个 env vars。
