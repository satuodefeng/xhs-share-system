import axios, { AxiosInstance } from 'axios';
import { SignatureUtil } from '../utils/signature.util';
import {
  GetAccessTokenRequest,
  GetAccessTokenResponse,
  JsSdkSignatureResponse,
} from '../types/xiaohongshu';

/**
 * 小红书 API 服务类
 * 负责与小红书服务器交互
 */
export class XiaohongshuService {
  private apiClient: AxiosInstance;
  private appKey: string;
  private appSecret: string;

  // access_token 缓存
  private accessTokenCache: {
    token: string;
    expiresAt: number;
  } | null = null;

  constructor() {
    this.appKey = process.env.XHS_APP_KEY || '';
    this.appSecret = process.env.XHS_APP_SECRET || '';
    const apiBase = process.env.XHS_API_BASE || 'https://edith.xiaohongshu.com';

    this.apiClient = axios.create({
      baseURL: apiBase,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * 获取 access_token（第一次加签，使用 appSecret）
   * @returns access_token 和过期时间
   */
  async getAccessToken(): Promise<any> {
    // 检查缓存
    if (this.accessTokenCache && Date.now() < this.accessTokenCache.expiresAt) {
      console.log('✅ 使用缓存的 access_token');
      return {
        access_token: this.accessTokenCache.token,
        expires_in: this.accessTokenCache.expiresAt,
      };
    }

    console.log('🔐 开始获取新的 access_token...');

    // 生成签名参数
    const nonce = SignatureUtil.generateNonce();
    const timeStamp = SignatureUtil.getTimestamp();

    // 第一次加签：使用 appSecret
    const signature = SignatureUtil.generateSignature(
      {
        appKey: this.appKey,
        nonce,
        timeStamp,
      },
      this.appSecret
    );

    console.log('📝 第一次签名参数:', {
      appKey: this.appKey,
      nonce,
      timeStamp,
      signature: signature.substring(0, 20) + '...',
    });

    // 构建请求参数
    const params: GetAccessTokenRequest = {
      app_key: this.appKey,
      nonce,
      timestamp: timeStamp,
      signature,
    };

    try {
      // 调用小红书 API
      console.log('📡 请求小红书API: /api/sns/v1/ext/access/token');
      const response = await this.apiClient.post<any>(
        '/api/sns/v1/ext/access/token',
        params
      );

      console.log('📥 API响应状态:', response.status);
      console.log('📥 API响应数据:', JSON.stringify(response.data, null, 2));

      // 小红书 API 返回的数据结构是 { success: true, data: { access_token, expires_in } }
      const tokenData = response.data.data || response.data;

      if (!tokenData.access_token) {
        throw new Error('API返回的数据中没有access_token');
      }

      // 缓存 access_token（24小时有效期）
      const expiresAt = parseInt(tokenData.expires_in) || (Date.now() + 24 * 60 * 60 * 1000);
      this.accessTokenCache = {
        token: tokenData.access_token,
        expiresAt,
      };

      console.log('✅ access_token 获取成功:', {
        token: tokenData.access_token.substring(0, 10) + '...',
        expiresAt: new Date(expiresAt).toLocaleString(),
      });

      return tokenData;
    } catch (error: any) {
      console.error('❌ 获取 access_token 失败:', error.message);
      if (error.response) {
        console.error('API错误响应:', {
          status: error.response.status,
          data: error.response.data,
        });
      }
      throw new Error(`获取小红书 access_token 失败: ${error.message}`);
    }
  }

  /**
   * 生成 JS SDK 签名（第二次加签，使用 access_token）
   * @returns JS SDK 调用所需的签名参数
   */
  async generateJsSdkSignature(): Promise<JsSdkSignatureResponse> {
    console.log('🔐 开始生成 JS SDK 签名...');

    // 获取 access_token
    const { access_token } = await this.getAccessToken();

    // 生成签名参数
    const nonce = SignatureUtil.generateNonce();
    const timeStamp = SignatureUtil.getTimestamp();

    // 第二次加签：使用 access_token 作为密钥
    // 重要：官方要求参数名必须是 timeStamp（驼峰）
    const signature = SignatureUtil.generateSignature(
      {
        appKey: this.appKey,
        nonce,
        timeStamp,  // 使用官方要求的 timeStamp（驼峰）
      },
      access_token
    );

    console.log('📝 第二次签名参数:', {
      appKey: this.appKey,
      nonce,
      timestamp: timeStamp,
      signature: signature.substring(0, 20) + '...',
      access_token: access_token.substring(0, 10) + '...',
    });

    const result = {
      appKey: this.appKey,
      nonce,
      timestamp: timeStamp,  // 保持与签名参数一致的名称
      signature,
      access_token,
    };

    console.log('✅ JS SDK 签名生成成功');

    return result;
  }

  /**
   * 清除 access_token 缓存（用于测试或强制刷新）
   */
  clearAccessTokenCache(): void {
    this.accessTokenCache = null;
  }
}
