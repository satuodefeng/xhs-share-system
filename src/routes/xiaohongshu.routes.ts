import { Router } from 'express';
import { XiaohongshuService } from '../services/xiaohongshu.service';

const router = Router();

// 延迟初始化服务实例，确保环境变量已加载
const getXhsService = () => {
  return new XiaohongshuService();
};

/**
 * 获取 JS SDK 签名接口
 * GET /api/xhs/signature
 *
 * 返回前端调用小红书 JS SDK 所需的签名参数
 */
router.get('/signature', async (req, res) => {
  try {
    const xhsService = getXhsService();
    const signatureData = await xhsService.generateJsSdkSignature();

    // 添加详细日志
    console.log('=== 签名生成详情 ===');
    console.log('appKey:', signatureData.appKey);
    console.log('nonce:', signatureData.nonce);
    console.log('timestamp:', signatureData.timestamp);
    console.log('signature:', signatureData.signature);
    console.log('access_token:', signatureData.access_token);
    console.log('==================');

    res.json({
      success: true,
      data: signatureData,
      message: '签名生成成功',
    });
  } catch (error) {
    console.error('生成签名失败:', error);
    res.status(500).json({
      success: false,
      message: '生成签名失败',
      error: error instanceof Error ? error.message : '未知错误',
    });
  }
});

/**
 * 获取 access_token 接口
 * GET /api/xhs/access-token
 *
 * 返回小红书 access_token（主要用于调试）
 */
router.get('/access-token', async (req, res) => {
  try {
    const xhsService = getXhsService();
    const tokenData = await xhsService.getAccessToken();

    res.json({
      success: true,
      data: tokenData,
      message: '获取 access_token 成功',
    });
  } catch (error) {
    console.error('获取 access_token 失败:', error);
    res.status(500).json({
      success: false,
      message: '获取 access_token 失败',
      error: error instanceof Error ? error.message : '未知错误',
    });
  }
});

/**
 * 清除 access_token 缓存接口
 * POST /api/xhs/clear-cache
 *
 * 清除服务器缓存的 access_token
 */
router.post('/clear-cache', (req, res) => {
  try {
    const xhsService = getXhsService();
    xhsService.clearAccessTokenCache();

    res.json({
      success: true,
      message: '缓存清除成功',
    });
  } catch (error) {
    console.error('清除缓存失败:', error);
    res.status(500).json({
      success: false,
      message: '清除缓存失败',
      error: error instanceof Error ? error.message : '未知错误',
    });
  }
});

export default router;
