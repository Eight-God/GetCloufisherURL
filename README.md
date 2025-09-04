# Airport - Cloudflare Workers 订阅链接工具

一个用于获取和转换订阅链接的 Cloudflare Workers 脚本，可方便地自动化获取订阅内容。

## 功能特点

- 通过密码验证访问，提高安全性
- 自动登录到 cloudfisher.one 网站获取认证信息
- 获取并转换订阅链接
- 直接返回订阅内容，便于客户端直接使用

## 部署指南

### 前提条件

- Cloudflare 账户
- Cloudflare Workers 环境

### 部署步骤

1. 克隆本仓库
   ```bash
   git clone https://github.com/你的用户名/airport.git
   cd airport
   ```

2. 安装 Wrangler CLI（如未安装）
   ```bash
   npm install -g wrangler
   ```

3. 登录到 Cloudflare
   ```bash
   wrangler login
   ```

4. 创建 Cloudflare Worker
   ```bash
   wrangler init
   ```

5. 配置环境变量
   在 `wrangler.toml` 文件中添加：
   ```toml
   [vars]
   # 注意：生产环境应使用 Secrets 存储敏感信息
   EMAIL = "your_email@example.com"
   PASSWORD = "your_password"
   ```

6. 部署 Worker
   ```bash
   wrangler deploy
   ```

## 使用方法

1. 修改 `work.js` 文件中的密码验证部分：
   ```javascript
   // 密码验证YOUR_PASSWORD修改为你自己想要的
   const correctPassword = "YOUR_PASSWORD";
   ```

2. 访问部署后的 Worker URL，并带上密码参数：
   ```
   https://your-worker.your-username.workers.dev/?password=YOUR_PASSWORD
   ```

3. 成功验证后，Worker 会返回订阅内容

## 环境变量配置

- `EMAIL`: 用于登录 cloudfisher.one 的邮箱
- `PASSWORD`: 用于登录 cloudfisher.one 的密码

**注意：** 在生产环境中，请使用 Cloudflare Secrets 存储敏感信息，而不是直接硬编码在代码中。

## 注意事项

1. 本工具仅用于学习和个人使用
2. 请确保遵守相关网站的服务条款
3. 定期更新密码和相关认证信息以保证安全性
4. 如果网站 API 发生变化，可能需要更新脚本以适应新的接口

## License

MIT