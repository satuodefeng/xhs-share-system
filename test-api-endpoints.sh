#!/bin/bash

# 小红书API端点测试
API_BASE="https://edith.xiaohongshu.com"
APP_KEY="red.6Yo5YceZb7rJf23P"
APP_SECRET="d583d999f539bd9d1c5c62c9048328e2"

# 生成签名参数
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(date +%s%3N)

# 第一次签名（使用appSecret）
SIGN_STRING="appKey=${APP_KEY}&nonce=${NONCE}&timeStamp=${TIMESTAMP}${APP_SECRET}"
SIGNATURE=$(echo -n "$SIGN_STRING" | openssl dgst -sha256 -hex | awk '{print $2}')

echo "======================================"
echo "测试小红书API端点"
echo "======================================"
echo ""
echo "签名参数:"
echo "  appKey: $APP_KEY"
echo "  nonce: $NONCE"
echo "  timestamp: $TIMESTAMP"
echo "  signature: $SIGNATURE"
echo ""

# 测试不同的端点
ENDPOINTS=(
  "/api/sns/v1/ext/access/token"
  "/api/ns/v1/ext/access/token"
  "/api/v1/ext/access/token"
  "/api/sns/v1/oauth2/access_token"
  "/api/ns/v1/oauth2/access_token"
)

for endpoint in "${ENDPOINTS[@]}"; do
  echo "--------------------------------------"
  echo "测试端点: $endpoint"
  
  response=$(curl -s -w "\n%{http_code}" -X POST \
    "${API_BASE}${endpoint}" \
    -H "Content-Type: application/json" \
    -d "{
      \"app_key\": \"$APP_KEY\",
      \"nonce\": \"$NONCE\",
      \"timestamp\": \"$TIMESTAMP\",
      \"signature\": \"$SIGNATURE\"
    }" 2>&1)
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | sed '$d')
  
  if [ "$http_code" = "200" ]; then
    echo "✅ 成功 (HTTP $http_code)"
    echo "$body" | python3 -m json.tool 2>/dev/null || echo "$body"
  else
    echo "❌ 失败 (HTTP $http_code)"
  fi
  echo ""
done

echo "======================================"
echo "测试完成"
echo "======================================"
