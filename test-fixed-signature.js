const crypto = require('crypto');

// 测试修复后的签名
const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';

// 从API获取的数据
const nonce = 'rdbksqh6swd';
const timestamp = '1771040503271';
const access_token = '7S51DK2AznyAsb0D';

console.log('=== 验证修复后的签名 ===');
console.log('参数: appKey, nonce, timestamp');
console.log('appKey:', APP_KEY);
console.log('nonce:', nonce);
console.log('timestamp:', timestamp);

// 按修复后的方式生成签名（使用timestamp）
const params1 = [`appKey=${APP_KEY}`, `nonce=${nonce}`, `timestamp=${timestamp}`].sort().join('&');
const stringToSign1 = params1 + APP_SECRET;
const signature1 = crypto.createHash('sha256').update(stringToSign1, 'utf-8').digest('hex');

console.log('\n修复后（使用timestamp签名）：');
console.log('排序后参数:', params1);
console.log('待签名字符串:', stringToSign1);
console.log('签名:', signature1);

// 小红书API返回的签名
const apiSignature = '1830db2419ca997076abe35c48f362312391f5a964e8290093451d934cbc394';
console.log('\n小红书API返回的签名:', apiSignature);
console.log('签名匹配:', signature1 === apiSignature ? '✅ 成功' : '❌ 失败');
