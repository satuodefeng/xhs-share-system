const axios = require('axios');
const crypto = require('crypto');

// 配置
const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';
const API_BASE = 'https://edith.xiaohongshu.com';

// 生成签名参数
const nonce = Math.random().toString(36).substring(2, 18);
const timestamp = Date.now().toString();

// 第一次签名
const sortedParams = [`appKey=${APP_KEY}`, `nonce=${nonce}`, `timeStamp=${timestamp}`].sort().join('&');
const signature = crypto.createHash('sha256')
  .update(sortedParams + APP_SECRET, 'utf-8')
  .digest('hex');

console.log('========================================');
console.log('请求小红书API - 详细调试');
console.log('========================================\n');
console.log('签名参数:');
console.log('  appKey:', APP_KEY);
console.log('  nonce:', nonce);
console.log('  timestamp:', timestamp);
console.log('  signature:', signature);
console.log('\n签名原文:');
console.log('  ', sortedParams + APP_SECRET);
console.log('\n请求参数:');
const params = {
  app_key: APP_KEY,
  nonce: nonce,
  timestamp: timestamp,
  signature: signature
};
console.log(JSON.stringify(params, null, 2));

// 测试不同的端点
const endpoints = [
  '/api/sns/v1/ext/access/token',
  '/api/sns/v1/oauth2/access_token'
];

endpoints.forEach(async (endpoint) => {
  console.log('\n----------------------------------------');
  console.log(`测试端点: ${endpoint}`);
  
  try {
    const response = await axios.post(`${API_BASE}${endpoint}`, params, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    console.log('✅ 成功!');
    console.log('状态码:', response.status);
    console.log('响应数据:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log('❌ 失败!');
    console.log('状态码:', error.response?.status || 'N/A');
    console.log('错误数据:', error.response?.data || error.message);
  }
});
