const crypto = require('crypto');

// 配置（与代码相同）
const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';

// 模拟代码的签名算法
const nonce = Math.random().toString(36).substring(2, 18);
const timestamp = Date.now().toString();

// 按key排序
const params = {
  appKey: APP_KEY,
  nonce: nonce,
  timeStamp: timestamp
};

const sortedKeys = Object.keys(params).sort();
const paramString = sortedKeys.map(key => `${key}=${params[key]}`).join('&');
const stringToSign = paramString + APP_SECRET;
const signature = crypto.createHash('sha256')
  .update(stringToSign, 'utf-8')
  .digest('hex');

console.log('代码生成的签名:');
console.log('  appKey:', APP_KEY);
console.log('  nonce:', nonce);
console.log('  timeStamp:', timestamp);
console.log('  排序后:', paramString);
console.log('  待签名字符串:', stringToSign);
console.log('  签名:', signature);
console.log('');

// 生成请求参数（使用app_key）
const requestParams = {
  app_key: APP_KEY,  // 注意：这里是app_key
  nonce: nonce,
  timestamp: timestamp,  // 注意：这里是timestamp（不是timeStamp）
  signature: signature
};

console.log('发送的请求参数:');
console.log(JSON.stringify(requestParams, null, 2));

// 测试请求
const axios = require('axios');

axios.post('https://edith.xiaohongshu.com/api/sns/v1/oauth2/access_token', requestParams, {
  headers: { 'Content-Type': 'application/json' }
})
.then(response => {
  console.log('\n✅ 成功!');
  console.log('响应:', JSON.stringify(response.data, null, 2));
})
.catch(error => {
  console.log('\n❌ 失败!');
  console.log('状态码:', error.response?.status);
  console.log('错误数据:', error.response?.data);
});
