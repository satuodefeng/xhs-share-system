#!/bin/bash

# 小红书分享系统 API 测试脚本

echo "======================================"
echo "  小红书分享系统 API 测试"
echo "======================================"
echo ""

# 服务器地址
SERVER="http://localhost:3000"

# 颜色定义
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 测试函数
test_api() {
    local name=$1
    local url=$2
    local method=${3:-GET}
    
    echo -e "${YELLOW}测试: ${name}${NC}"
    echo "URL: ${url}"
    echo "方法: ${method}"
    echo ""
    
    if [ "$method" = "GET" ]; then
        response=$(curl -s -w "\n%{http_code}" "${url}")
    else
        response=$(curl -s -w "\n%{http_code}" -X "${method}" "${url}")
    fi
    
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | sed '$d')
    
    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✅ 成功 (HTTP ${http_code})${NC}"
        echo "$body" | python3 -m json.tool 2>/dev/null || echo "$body"
    else
        echo -e "${RED}❌ 失败 (HTTP ${http_code})${NC}"
        echo "$body"
    fi
    
    echo ""
    echo "--------------------------------------"
    echo ""
}

# 1. 健康检查
test_api "健康检查" "${SERVER}/health"

# 2. 获取 access_token
test_api "获取 access_token" "${SERVER}/api/xhs/access-token"

# 3. 获取 JS SDK 签名
test_api "获取 JS SDK 签名" "${SERVER}/api/xhs/signature"

# 4. 清除缓存
test_api "清除缓存" "${SERVER}/api/xhs/clear-cache" "POST"

# 5. 再次获取签名（验证缓存清除）
test_api "再次获取签名（验证缓存清除）" "${SERVER}/api/xhs/signature"

echo "======================================"
echo "  测试完成"
echo "======================================"
