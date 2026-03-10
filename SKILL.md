# oh-privacy-guard

隐私监控和数据流控制。实时追踪所有外部调用。

## 功能特性

- 🔍 实时监控：追踪所有外部 API 调用
- 🛡️ 隐私评分：自动风险评估
- 🚫 阻止规则：控制数据流向
- 📊 审计日志：完整历史记录
- 🔐 加密检查：验证安全连接
- ⚠️ 告警系统：可疑活动通知

## 使用方法

### 启动监控

```
启动隐私监控
```

### 查看审计日志

```
显示隐私审计日志
```

### 检查评分

```
检查隐私评分
```

### 阻止域名

```
阻止域名 tracking.example.com
```

## 监控项目

- HTTP/HTTPS 请求
- WebSocket 连接
- 文件上传/下载
- 剪贴板访问
- 屏幕截图

## 隐私评分

- 90-100：优秀
- 70-89：良好
- 50-69：中等
- 0-49：高风险

## 配置

```json
{
  "allowedDomains": ["api.anthropic.com"],
  "blockedDomains": ["tracking.example.com"],
  "sensitivePatterns": ["password", "api_key"],
  "requireEncryption": true
}
```

## 依赖

- Node.js >= 18

## 许可证

MIT
