# bitable-vault (site)

Cloudflare Pages 部署的 bitable 信息库浏览页。

## 本地预览
```bash
cd public && python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 部署到 Cloudflare Pages

1. 推 repo 到 GitHub
2. Cloudflare Pages → Connect to Git → 选 repo
3. Build settings:
   - Build command: *(留空，纯静态)*
   - Build output: `public`
4. Environment variables 配：
   - `BITABLE_APP_TOKEN` = bitable app token
   - `BITABLE_TABLE_ID` = 文章信息库 table id
   - `BITABLE_XHS_TABLE_ID` = 小红书文案库 table id（可选）
   - `BITABLE_USER_TOKEN` = OAuth 拿到的 user_access_token

## API
- `GET /api/list` → 列「文章信息库」
- `GET /api/list?task_id=N` → 列「小红书文案库」按任务 ID 过滤
