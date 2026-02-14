import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import xiaohongshuRoutes from './routes/xiaohongshu.routes';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use('/api/xhs', xiaohongshuRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '小红书分享服务运行正常' });
});

// 静态文件服务（前端）
app.use(express.static('client'));

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📝 API 地址: http://localhost:${PORT}/api/xhs`);
  console.log(`💚 健康检查: http://localhost:${PORT}/health`);
});

export default app;
