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
      return {
        access_token: this.accessTokenCache.token,
        expires_in: this.accessTokenCache.expiresAt,
      };
    }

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

    // 构建请求参数
    const params: GetAccessTokenRequest = {
      app_key: this.appKey,
      nonce,
      timestamp: timeStamp,
      signature,
    };

    try {
      // 调用小红书 API
      const response = await this.apiClient.post<any>(
        '/api/sns/v1/ext/access/token',
        params
      );

      // 小红书 API 返回的数据结构是 { success: true, data: { access_token, expires_in } }
      const tokenData = response.data.data || response.data;

      // 缓存 access_token
      const expiresAt = parseInt(tokenData.expires_in);
      this.accessTokenCache = {
        token: tokenData.access_token,
        expiresAt,
      };

      return tokenData;
    } catch (error) {
      console.error('获取 access_token 失败:', error);
      throw new Error('获取小红书 access_token 失败');
    }
  }

  /**
   * 生成 JS SDK 签名（第二次加签，使用 access_token）
   * @returns JS SDK 调用所需的签名参数
   */
  async generateJsSdkSignature(): Promise<JsSdkSignatureResponse> {
    // 获取 access_token
    const { access_token } = await this.getAccessToken();

    // 生成签名参数
    const nonce = SignatureUtil.generateNonce();
    const timestamp = SignatureUtil.getTimestamp();

    // 第二次加签：使用 access_token 作为密钥
    // 注意：JS SDK 验证时用 timestamp（小写），所以签名生成时也必须用 timestamp（小写）
    const signature = SignatureUtil.generateSignature(
      {
        appKey: this.appKey,
        nonce,
        timestamp,  // 使用小写的 timestamp
      },
      access_token
    );

    return {
      appKey: this.appKey,
      nonce,
      timestamp,
      signature,
      access_token,
    };
  }

  /**
   * 清除 access_token 缓存（用于测试或强制刷新）
   */
  clearAccessTokenCache(): void {
    this.accessTokenCache = null;
  }
}
