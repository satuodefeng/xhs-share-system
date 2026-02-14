const crypto = require('crypto');

const APP_KEY = 'red.6Yo5YceZb7rJf23P';
const APP_SECRET = 'd583d999f539bd9d1c5c62c9048328e2';

const nonce = Math.random().toString(36).substring(2, 18);
const timeStamp = Date.now().toString();

console.log('=== 测试1: 使用timeStamp签名（当前实现）===');
const sig1 = crypto.createHash('sha256')
  .update(`appKey=${APP_KEY}&nonce=${nonce}&timeStamp=${timeStamp}${APP_SECRET}`, 'utf-8')
  .digest('hex');
console.log('签名参数: appKey, nonce, timeStamp');
console.log('签名:', sig1);

console.log('\n=== 测试2: 使用timestamp签名（可能需要）===');
const sig2 = crypto.createHash('sha256')
  .update(`appKey=${APP_KEY}&nonce=${nonce}&timestamp=${timeStamp}${APP_SECRET}`, 'utf-8')
  .digest('hex');
console.log('签名参数: appKey, nonce, timestamp');
console.log('签名:', sig2);

console.log('\n=== 测试3: 使用timestamp且按字母排序 ===');
const sortedParams = [`appKey=${APP_KEY}`, `nonce=${nonce}`, `timestamp=${timeStamp}`].sort().join('&');
const sig3 = crypto.createHash('sha256')
  .update(sortedParams + APP_SECRET, 'utf-8')
  .digest('hex');
console.log('排序后参数:', sortedParams);
console.log('签名:', sig3);
