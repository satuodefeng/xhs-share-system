# 小红书分享发布系统

完整的 Node.js + TypeScript 实现的小红书分享发布功能，支持图文笔记和视频笔记发布到小红书 App。

## 📋 功能特性

- ✅ **完整的签名流程**：实现小红书要求的两次签名（获取 access_token 和 JS SDK 签名）
- ✅ **Token 缓存**：自动缓存 access_token，有效期 24 小时
- ✅ **图文笔记**：支持发布多张图片的图文笔记
- ✅ **视频笔记**：支持发布带封面的视频笔记
- ✅ **可视化界面**：提供简洁易用的 Web 界面
- ✅ **RESTful API**：完整的后端 API 接口

## 🏗️ 技术栈

### 后端
- Node.js + Express
- TypeScript
- crypto（Node.js 内置，用于 SHA-256 签名）
- axios（HTTP 请求）
- dotenv（环境变量管理）

### 前端
- 原生 HTML + CSS + JavaScript
- 小红书 JS SDK（通过 CDN 引入）

## 📦 安装步骤

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，并配置小红书应用信息：

```env
# 小红书应用配置
XHS_APP_KEY=red.6Yo5YceZb7rJf23P
XHS_APP_SECRET=d583d999f539bd9d1c5c62c9048328e2

# 服务器配置
PORT=3000

# 小红书API地址
XHS_API_BASE=https://edith.xiaohongshu.com
```

### 3. 启动服务

#### 开发模式
```bash
npm run dev
```

#### 生产模式
```bash
npm run build
npm start
```

服务启动后，访问 http://localhost:3000

## 🔧 API 接口

### 1. 获取 JS SDK 签名

**接口：** `GET /api/xhs/signature`

**响应示例：**
```json
{
  "success": true,
  "data": {
    "appKey": "red.xxxxx",
    "nonce": "abc123...",
    "timestamp": "1692102691696",
    "signature": "xxxxx...",
    "access_token": "xxxxx..."
  },
  "message": "签名生成成功"
}
```

### 2. 获取 access_token

**接口：** `GET /api/xhs/access-token`

**响应示例：**
```json
{
  "success": true,
  "data": {
    "access_token": "xxxxx...",
    "expires_in": "1692189091696"
  },
  "message": "获取 access_token 成功"
}
```

### 3. 清除缓存

**接口：** `POST /api/xhs/clear-cache`

**响应示例：**
```json
{
  "success": true,
  "message": "缓存清除成功"
}
```

## 📱 使用说明

### 方式一：使用 Web 界面

1. 在手机浏览器中访问系统地址（或在电脑浏览器中开启移动端调试模式）
2. 填写笔记信息（标题、内容、图片/视频地址）
3. 点击"分享到小红书"按钮
4. 自动唤起小红书 App 进行发布

### 方式二：在自己的前端项目中集成

#### 1. 引入小红书 JS SDK

```html
<script src="https://fe-static.xhscdn.com/biz-static/goten/xhs-1.0.1.js"></script>
```

#### 2. 调用后端 API 获取签名

```javascript
const response = await fetch('http://your-server.com/api/xhs/signature');
const result = await response.json();
const { appKey, nonce, timestamp, signature } = result.data;
```

#### 3. 调用小红书分享

```javascript
xhs.share({
  shareInfo: {
    type: 'normal', // 或 'video'
    title: '笔记标题',
    content: '笔记内容',
    images: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg']
  },
  verifyConfig: {
    appKey,
    nonce,
    timestamp,
    signature
  },
  fail: (error) => {
    console.error('分享失败:', error);
  }
});
```

## 🔐 签名算法说明

### 第一次签名（获取 access_token）

使用 **appSecret** 作为密钥：

```typescript
// 参与签名的参数按 key 排序
appKey={appKey}&nonce={nonce}&timeStamp={timestamp}{appSecret}

// SHA-256 加密得到签名
signature = SHA-256(appKey=xxx&nonce=xxx&timeStamp=xxx{appSecret})
```

### 第二次签名（JS SDK 调用）

使用 **access_token** 作为密钥：

```typescript
// 参与签名的参数按 key 排序
appKey={appKey}&nonce={nonce}&timeStamp={timestamp}{access_token}

// SHA-256 加密得到签名
signature = SHA-256(appKey=xxx&nonce=xxx&timeStamp=xxx{access_token})
```

## 📂 项目结构

```
小红书分享发布系统/
├── src/
│   ├── server.ts                    # Express 服务器入口
│   ├── routes/
│   │   └── xiaohongshu.routes.ts    # API 路由
│   ├── services/
│   │   └── xiaohongshu.service.ts   # 小红书 API 服务
│   ├── utils/
│   │   └── signature.util.ts        # 签名生成工具
│   └── types/
│       └── xiaohongshu.ts           # TypeScript 类型定义
├── client/
│   └── index.html                   # 前端示例页面
├── .env                             # 环境变量配置
├── .env.example                     # 环境变量示例
├── package.json
├── tsconfig.json
└── README.md
```

## ⚠️ 注意事项

1. **图片和视频要求**：必须是服务器地址（URL），不支持本地文件
2. **移动端环境**：JS SDK 需要在移动端环境中使用（手机浏览器或微信内置浏览器）
3. **access_token 有效期**：24 小时，系统会自动缓存并刷新
4. **签名安全**：签名生成必须在服务端完成，不要在前端暴露 appSecret
5. **小红书 App**：确保用户设备已安装小红书 App

## 🐛 常见问题

### Q: 为什么点击按钮没有反应？
A: 请确保：
- 在手机浏览器中访问
- 已安装小红书 App
- 图片/视频地址可访问

### Q: 提示签名失败？
A: 检查：
- appKey 和 appSecret 是否正确
- 系统时间是否准确（时间戳校验）
- 网络是否正常

### Q: access_token 过期怎么办？
A: 系统会自动刷新，无需手动处理。如需强制刷新，调用清除缓存接口。

## 📄 许可证

MIT License

## 🙏 致谢

本项目基于小红书官方文档实现：https://agora.xiaohongshu.com/doc/js
