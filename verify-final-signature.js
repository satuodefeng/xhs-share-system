const crypto = require('crypto');

const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';
const nonce = 'vxzvehel0ea';
const timestamp = '1771040818762';
const access_token = 'xJfAfvoTwnMqmM5l';

console.log('=== 验证修复后的签名（timeStamp官方参数）===');
console.log('appKey:', APP_KEY);
console.log('nonce:', nonce);
console.log('timestamp:', timestamp);

// 官方方式：appKey, nonce, timeStamp (驼峰），密钥直接追加
const params1 = `appKey=${APP_KEY}&nonce=${nonce}&timeStamp=${timestamp}${APP_SECRET}`;
const signature1 = crypto.createHash('sha256').update(params1, 'utf-8').digest('hex');

console.log('\n方式1（官方示例）：appKey, nonce, timeStamp + 直接追加密钥');
console.log('待签名字符串:', params1);
console.log('签名:', signature1);

// API返回的签名
const apiSignature = '2193a1b29678ea1ca28640d5eb210f0fd87c4bfddfa1bc1df7971c4cb9a12e86';
console.log('\n小红书API返回的签名:', apiSignature);
console.log('签名匹配:', signature1 === apiSignature ? '✅ 成功' : '❌ 失败');

// 测试参数排序
console.log('\n=== 测试参数排序 ===');
const paramsObj = { appKey: APP_KEY, nonce: nonce, timeStamp: timestamp };
const sorted1 = Object.keys(paramsObj).sort().map(k => `${k}=${paramsObj[k]}`).join('&');
console.log('直接排序:', sorted1);

const sorted2 = [`appKey=${APP_KEY}`, `nonce=${nonce}`, `timeStamp=${timestamp}`].sort().join('&');
console.log('数组排序:', sorted2);

console.log('\n排序结果相同:', sorted1 === sorted2 ? '✅' : '❌');
