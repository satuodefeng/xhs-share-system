#!/bin/bash

echo "🚀 启动小红书分享发布系统..."
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未安装 Node.js"
    echo "请访问 https://nodejs.org/ 下载安装"
    exit 1
fi

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
fi

# 检查 .env 文件
if [ ! -f ".env" ]; then
    echo "❌ 错误: 未找到 .env 文件"
    echo "请复制 .env.example 为 .env 并配置你的小红书应用信息"
    exit 1
fi

# 启动服务
echo "✅ 启动服务器..."
npm run dev
