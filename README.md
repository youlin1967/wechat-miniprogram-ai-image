# 微信小程序 AI 图片生成器

基于 NanoBanana AI 接口的微信小程序，实现文本描述生成图片功能。

## 功能特性

- 🎨 文本描述生成图片
- 📐 多种图片尺寸选择
- 🎭 多种艺术风格选择
- 📸 生成历史记录
- 💾 图片保存到相册
- 📤 分享功能

## 使用前准备

### 1. 配置小程序 AppID

在 `project.config.json` 中替换 `YOUR_APPID` 为你的微信小程序 AppID：

```json
{
  "appid": "wxYOUR_APPID"
}
```

### 2. 获取 NanoBanana API Key

1. 访问 [NanoBanana 官网](https://api.nanobanana.com) 注册账号
2. 获取 API Key
3. 在小程序中首次使用会提示输入 API Key

### 3. 配置服务器域名

在微信公众平台后台配置：
- 开发管理 > 开发设置 > 服务器域名
- 添加 `https://api.nanobanana.com` 到 request 合法域名

## 项目结构

```
test/
├── app.js                 # 小程序入口
├── app.json               # 小程序配置
├── app.wxss               # 全局样式
├── project.config.json    # 项目配置
├── sitemap.json           #  sitemap 配置
├── pages/
│   ├── index/             # 首页（生成页面）
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   ├── index.js
│   │   └── index.json
│   └── result/            # 结果页面
│       ├── result.wxml
│       ├── result.wxss
│       ├── result.js
│       └── result.json
└── utils/
    └── nanobanana.js      # NanoBanana API 封装
```

## 使用方法

1. 使用微信开发者工具打开项目
2. 编译运行
3. 首次使用输入 NanoBanana API Key
4. 输入图片描述，选择尺寸和风格
5. 点击"生成图片"等待结果

## 开发

```bash
# 初始化 Git
git init

# 安装依赖（如有）
npm install

# 提交更改
git add .
git commit -m "描述"
```

## 注意事项

- 图片生成需要一定时间，请耐心等待
- 生成图片需要消耗 API 额度
- 请妥善保管 API Key，不要泄露

## License

MIT
