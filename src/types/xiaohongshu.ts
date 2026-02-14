/**
 * 小红书相关类型定义
 */

/** 获取 access_token 的请求参数 */
export interface GetAccessTokenRequest {
  app_key: string;   // 小红书API要求：app_key（下划线）
  nonce: string;
  timestamp: string;  // 小红书API要求：timestamp（小写）
  signature: string;
  expires_in?: string;
}

/** 获取 access_token 的响应 */
export interface GetAccessTokenResponse {
  access_token: string;
  expires_in: string;
}

/** JS SDK 签名请求参数 */
export interface JsSdkSignatureRequest {
  appKey: string;
  nonce: string;
  timestamp: string;
}

/** JS SDK 签名响应 */
export interface JsSdkSignatureResponse {
  appKey: string;
  nonce: string;
  timestamp: string;
  signature: string;
  access_token: string;
}

/** 小红书分享配置 */
export interface XhsShareInfo {
  type: 'normal' | 'video'; // 笔记类型
  title?: string; // 笔记标题
  content?: string; // 笔记正文
  images?: string[]; // 图文类型必填，笔记图片
  video?: string; // 视频类型必填
  cover?: string; // 视频封面图
}

/** 小红书分享完整配置 */
export interface XhsShareConfig {
  shareInfo: XhsShareInfo;
  verifyConfig: {
    appKey: string;
    nonce: string;
    timestamp: string;
    signature: string;
  };
}
