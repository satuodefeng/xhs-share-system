# 快速开始指南

## 🎯 当前状态

✅ **服务器已启动并运行在 http://localhost:3000**

## 📱 使用方法

### 1. 在浏览器中打开

访问：http://localhost:3000

### 2. 填写分享信息

- **笔记类型**：选择"图文笔记"或"视频笔记"
- **标题**：可选，填写笔记标题
- **正文**：可选，填写笔记内容
- **图片地址**（图文笔记）：必填，填写图片URL，多个用逗号分隔
- **视频地址**（视频笔记）：必填，填写视频URL
- **封面图**（视频笔记）：可选，填写封面图URL

### 3. 点击分享按钮

点击"分享到小红书"按钮，会自动唤起小红书 App

## 🔧 API 接口测试

### 测试签名生成接口

```bash
curl http://localhost:3000/api/xhs/signature
```

**响应示例：**
```json
{
  "success": true,
  "data": {
    "appKey": "red.6Yo5YceZb7rJf23P",
    "nonce": "7h0uhvbrnqo",
    "timestamp": "1770365306390",
    "signature": "5d347f7c1b5196fb4515c5e46c30d10d6fcb3516376cbd92cb05020dc17a20d4"
  },
  "message": "签名生成成功"
}
```

### 测试获取 access_token 接口

```bash
curl http://localhost:3000/api/xhs/access-token
```

**响应示例：**
```json
{
  "success": true,
  "data": {
    "success": true,
    "msg": "成功",
    "data": {
      "access_token": "KeATIhC70x1rfMhP",
      "expires_in": 1770451714938
    },
    "code": 0
  },
  "message": "获取 access_token 成功"
}
```

## 🎨 前端页面访问

直接在浏览器访问：http://localhost:3000

会看到一个美观的紫色渐变界面，填写信息后即可分享。

## 📝 注意事项

1. **图片/视频要求**：
   - 必须是可访问的 URL 地址
   - 暂不支持本地文件
   - 建议使用 CDN 或对象存储服务

2. **使用环境**：
   - 最佳体验：在手机浏览器中使用
   - 电脑浏览器：需要安装小红书客户端

3. **access_token 有效期**：
   - 24 小时自动刷新
   - 系统会自动缓存和管理

## 🔍 验证服务状态

```bash
# 健康检查
curl http://localhost:3000/health

# 查看服务器日志
# 服务器正在后台运行，日志会显示在终端
```

## 🛠️ 常用命令

```bash
# 启动服务（开发模式）
npm run dev

# 启动服务（生产模式）
npm run build
npm start

# 使用启动脚本
./start.sh
```

## 📚 示例图片/视频 URL

如果你需要测试，可以使用这些示例 URL：

**图片示例：**
- https://picasso-static.xiaohongshu.com/fe-platform/5aeafb13d076971de9f953ccc9d6168a35d6b64f.png

**视频示例：**
- 需要你自己上传到服务器或使用 CDN

## 🎉 完成！

现在你可以：
1. 在浏览器中打开 http://localhost:3000
2. 填写分享内容
3. 点击分享按钮
4. 在小红书 App 中完成发布

## 🆘 遇到问题？

**Q: 点击按钮没反应？**
A: 确保在手机浏览器中使用，且已安装小红书 App

**Q: 签名失败？**
A: 检查 .env 文件中的 appKey 和 appSecret 是否正确

**Q: 图片加载失败？**
A: 确保图片 URL 可访问，且服务器支持跨域

更多问题请查看 README.md 文档。
