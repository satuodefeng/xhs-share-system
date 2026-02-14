const axios = require('axios');
const crypto = require('crypto');

const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';
const API_BASE = 'https://edith.xiaohongshu.com';

// 生成签名
const nonce = Math.random().toString(36).substring(2, 18);
const timestamp = Date.now().toString();

// 按key排序并生成签名
const sortedKeys = ['appKey', 'nonce', 'timeStamp'].sort();
const paramString = sortedKeys.map(key => {
  const value = key === 'appKey' ? APP_KEY : (key === 'timeStamp' ? timestamp : nonce);
  return `${key}=${value}`;
}).join('&');

const signature = crypto.createHash('sha256')
  .update(paramString + APP_SECRET, 'utf-8')
  .digest('hex');

console.log('签名信息:');
console.log('  appKey:', APP_KEY);
console.log('  nonce:', nonce);
console.log('  timeStamp:', timestamp);
console.log('  signature:', signature);
console.log('\n待签名字符串:', paramString + APP_SECRET);
console.log('');

// 测试不同的参数组合
const testCases = [
  {
    name: '端点1: /api/sns/v1/ext/access_token, 参数app_key',
    endpoint: '/api/sns/v1/ext/access/token',
    params: { app_key: APP_KEY, nonce, timestamp, signature }
  },
  {
    name: '端点2: /api/sns/v1/oauth2/access_token, 参数app_key',
    endpoint: '/api/sns/v1/oauth2/access_token',
    params: { app_key: APP_KEY, nonce, timestamp, signature }
  },
  {
    name: '端点3: /api/sns/v1/ext/access/token, 参数app_id',
    endpoint: '/api/sns/v1/ext/access/token',
    params: { app_id: APP_KEY, nonce, timestamp, signature }
  },
  {
    name: '端点4: /api/sns/v1/oauth2/access_token, 参数app_id',
    endpoint: '/api/sns/v1/oauth2/access_token',
    params: { app_id: APP_KEY, nonce, timestamp, signature }
  },
  {
    name: '端点5: /api/sns/v1/ext/access/token, 参数appId（驼峰）',
    endpoint: '/api/sns/v1/ext/access/token',
    params: { appId: APP_KEY, nonce, timestamp, signature }
  },
];

(async () => {
  for (const testCase of testCases) {
    console.log(`\n----------------------------------------`);
    console.log(`测试: ${testCase.name}`);
    
    try {
      const response = await axios.post(`${API_BASE}${testCase.endpoint}`, testCase.params, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      });
      
      console.log(`✅ 成功! (HTTP ${response.status})`);
      console.log('响应:', JSON.stringify(response.data, null, 2));
    } catch (error) {
      if (error.response) {
        console.log(`❌ 失败! (HTTP ${error.response.status})`);
        console.log('错误:', error.response.data);
      } else {
        console.log(`❌ 错误:`, error.message);
      }
    }
  }
})();
