import * as crypto from 'crypto';

/**
 * 签名生成工具类
 * 按照小红书官方文档实现签名算法
 */
export class SignatureUtil {
  /**
   * 生成签名
   * @param params 参与签名的参数对象
   * @param secretKey 密钥（appSecret 或 access_token）
   * @returns SHA-256 签名字符串
   */
  static generateSignature(
    params: Record<string, string>,
    secretKey: string
  ): string {
    // Step 1: 将参数按 key 排序
    const sortedKeys = Object.keys(params).sort();

    // Step 2: 拼接成 key1=value1&key2=value2 格式
    // 注意：每对参数之间用 & 分隔，但第一个参数前不加 &
    const paramString = sortedKeys
      .map((key, index) => {
        const value = params[key];
        return `${key}=${value}`;
      })
      .join('&');

    // Step 3: 在末尾加上密钥（官方Java示例：paramsString.append(secretKey)）
    const stringToSign = paramString + secretKey;

    // Step 4: 使用 SHA-256 加密
    const hash = crypto
      .createHash('sha256')
      .update(stringToSign, 'utf-8')
      .digest('hex');

    return hash;
  }

  /**
   * 生成随机字符串（nonce）
   * @param length 长度，默认 16
   * @returns 随机字符串
   */
  static generateNonce(length: number = 16): string {
    return Math.random()
      .toString(36)
      .substring(2, 2 + length);
  }

  /**
   * 获取当前时间戳（毫秒）
   * @returns 时间戳字符串
   */
  static getTimestamp(): string {
    return Date.now().toString();
  }
}
