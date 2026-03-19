# 微信小程序 AI 图片生成器 - 自动化提交指南

## GitHub Actions 配置

本项目已配置 GitHub Actions 自动化工作流，每次提交会自动执行：

### 自动化流程

1. **代码检查** - 验证项目结构和文件格式
2. **JSON 验证** - 确保配置文件格式正确
3. **语法检查** - 检查 JavaScript 代码语法
4. **构建报告** - 生成项目结构报告

### 触发条件

- 推送到 main/master 分支
- 创建 Pull Request

### 本地测试

在推送前，可以在本地运行以下命令验证：

```bash
# 验证 JSON 文件
node -e "JSON.parse(require('fs').readFileSync('app.json', 'utf8'))"

# 检查 JS 语法
node --check app.js
node --check utils/nanobanana.js
```

## 使用方式

### 提交代码

```bash
git add .
git commit -m "描述你的更改"
git push origin main
```

推送后 GitHub Actions 会自动运行。

### 查看运行状态

1. 访问 GitHub 仓库
2. 点击 "Actions" 标签
3. 查看最新的工作流运行状态

### 环境变量配置

如需在 CI 中使用 API Key 进行测试，请在 GitHub 仓库 Settings > Secrets and variables > Actions 中添加：

- `NANOBANANA_API_KEY`: 你的 NanoBanana API 密钥

## 注意事项

- 首次使用需在微信公众平台配置服务器域名
- API Key 需妥善保管，不要提交到代码仓库
- 图片生成功能需要有效的 API Key 和网络连接
