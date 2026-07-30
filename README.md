# kiro_helper

浏览器本地运行的 Kiro、Codex、Claude Token 格式转换工具。

## 功能

- Kiro refreshToken、clientId/clientSecret、region、email、apiKey 格式转换
- Codex AccessToken、RefreshToken、RefreshCookie 提取
- 支持 `accounts[].credentials` 嵌套 Codex 导出
- 支持 `邮箱----密码----SessionKey` 和带第四段附加字段的 Claude 文本
- 输入只在浏览器本地处理，不上传凭据

## 本地验证

```sh
node --test tests/*.test.js
```

直接打开 `index.html` 即可使用。

## Docker 部署

使用主机端口 `8008`，容器内部仍监听 Nginx 的 `80`：

```sh
docker compose up -d --build
```

访问 `http://服务器IP:8008/`。云服务器安全组和系统防火墙需要放行 TCP `8008`；如果通过域名启用 HTTPS，再由 Caddy、Nginx Proxy Manager 或 Cloudflare 处理 `443`。
