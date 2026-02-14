const crypto = require('crypto');

// 从环境变量读取配置
require('dotenv').config();

const appKey = process.env.XHS_APP_KEY;
const appSecret = process.env.XHS_APP_SECRET;

console.log('=== 配置信息 ===');
console.log('appKey:', appKey);
console.log('appSecret:', appSecret ? '已设置' : '未设置');
console.log('appSecret长度:', appSecret?.length);

// 模拟签名生成
function generateSignature(params, secretKey) {
  // 1. 排序
  const sortedKeys = Object.keys(params).sort();

  // 2. 拼接
  const paramString = sortedKeys
    .map(key => `${key}=${params[key]}`)
    .join('&');

  // 3. 加密
  const stringToSign = paramString + secretKey;
  const hash = crypto.createHash('sha256')
    .update(stringToSign, 'utf-8')
    .digest('hex');

  console.log('\n签名生成过程:');
  console.log('1. 排序后的keys:', sortedKeys);
  console.log('2. 参数字符串:', paramString);
  console.log('3. 待签名字符串:', stringToSign);
  console.log('4. 计算的签名:', hash);

  return hash;
}

// 测试获取 access_token 的签名
console.log('\n=== 第一次签名：获取 access_token ===');
const nonce1 = 'testnonce123456';
const timeStamp1 = Date.now().toString();

const signature1 = generateSignature({
  appKey,
  nonce: nonce1,
  timeStamp: timeStamp1
}, appSecret);

console.log('\n请求参数:');
console.log({
  app_key: appKey,
  nonce: nonce1,
  timestamp: timeStamp1,  // API请求用 timestamp
  signature: signature1
});

// 假设获取到了 access_token
const mockAccessToken = 'mock_access_token_for_testing';

console.log('\n=== 第二次签名：JS SDK 签名 ===');
const nonce2 = 'testnonce789012';
const timeStamp2 = Date.now().toString();

const signature2 = generateSignature({
  appKey,
  nonce: nonce2,
  timeStamp: timeStamp2
}, mockAccessToken);

console.log('\nJS SDK verifyConfig:');
console.log({
  appKey,
  nonce: nonce2,
  timestamp: timeStamp2,  // SDK 用 timestamp
  signature: signature2
});

console.log('\n=== 类型检查 ===');
console.log('timeStamp 类型:', typeof timeStamp2);
console.log('timeStamp 值:', timeStamp2);
console.log('timestamp 类型:', typeof timeStamp2);
console.log('timestamp 值:', timeStamp2);
