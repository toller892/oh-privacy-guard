# oh-privacy-guard

[English](#english) | [中文](#中文)

---

## English

### Privacy Monitoring and Data Flow Control for OpenClaw

Real-time monitoring of data flows, API calls, and external connections with privacy-first design.

#### Features

- 🔍 **Real-Time Monitoring**: Track all external API calls and data flows
- 🛡️ **Privacy Scoring**: Automatic risk assessment for each operation
- 🚫 **Block Rules**: Define what data can/cannot leave your machine
- 📊 **Audit Logs**: Complete history of all data movements
- 🔐 **Encryption Check**: Verify all external calls use encryption
- ⚠️ **Alert System**: Notify on suspicious activity

#### Quick Start

1. **Clone this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/oh-privacy-guard.git
   cd oh-privacy-guard
   ```

2. **Configure rules**
   ```bash
   cp rules.example.json rules.json
   # Edit rules.json
   ```

3. **Start monitoring**
   ```bash
   node index.js start
   ```

#### Usage Examples

**Start monitoring:**
```bash
node index.js start
```

**View audit log:**
```bash
node index.js audit
```

**Check privacy score:**
```bash
node index.js score
```

**Block a domain:**
```bash
node index.js block api.suspicious-site.com
```

#### Privacy Rules

Define what's allowed:

```json
{
  "allowedDomains": [
    "api.anthropic.com",
    "api.openai.com"
  ],
  "blockedDomains": [
    "tracking.example.com"
  ],
  "sensitivePatterns": [
    "password",
    "api_key",
    "credit_card"
  ],
  "requireEncryption": true
}
```

#### Monitoring

Tracks:
- All HTTP/HTTPS requests
- WebSocket connections
- File uploads/downloads
- Clipboard access
- Screen capture requests

#### Privacy Score

Calculated based on:
- Number of external calls
- Data sensitivity
- Encryption usage
- Domain reputation
- User consent

Score ranges:
- 90-100: Excellent privacy
- 70-89: Good privacy
- 50-69: Moderate concerns
- 0-49: High risk

#### Audit Log

Every operation logged with:
- Timestamp
- Destination
- Data type
- Encryption status
- User consent
- Risk level

#### Requirements

- Node.js >= 18
- OpenClaw >= 1.0.0

#### License

MIT

---

## 中文

### OpenClaw 隐私监控和数据流控制

实时监控数据流、API 调用和外部连接，隐私优先设计。

#### 功能特性

- 🔍 **实时监控**：追踪所有外部 API 调用和数据流
- 🛡️ **隐私评分**：自动评估每个操作的风险
- 🚫 **阻止规则**：定义哪些数据可以/不可以离开你的机器
- 📊 **审计日志**：所有数据移动的完整历史
- 🔐 **加密检查**：验证所有外部调用使用加密
- ⚠️ **告警系统**：可疑活动通知

#### 快速开始

1. **克隆仓库**
   ```bash
   git clone https://github.com/YOUR_USERNAME/oh-privacy-guard.git
   cd oh-privacy-guard
   ```

2. **配置规则**
   ```bash
   cp rules.example.json rules.json
   # 编辑 rules.json
   ```

3. **启动监控**
   ```bash
   node index.js start
   ```

#### 使用示例

**启动监控：**
```bash
node index.js start
```

**查看审计日志：**
```bash
node index.js audit
```

**检查隐私评分：**
```bash
node index.js score
```

**阻止域名：**
```bash
node index.js block api.suspicious-site.com
```

#### 隐私规则

定义允许的内容：

```json
{
  "allowedDomains": [
    "api.anthropic.com",
    "api.openai.com"
  ],
  "blockedDomains": [
    "tracking.example.com"
  ],
  "sensitivePatterns": [
    "password",
    "api_key",
    "credit_card"
  ],
  "requireEncryption": true
}
```

#### 监控项目

追踪：
- 所有 HTTP/HTTPS 请求
- WebSocket 连接
- 文件上传/下载
- 剪贴板访问
- 屏幕截图请求

#### 隐私评分

基于以下因素计算：
- 外部调用次数
- 数据敏感性
- 加密使用
- 域名声誉
- 用户同意

评分范围：
- 90-100：隐私优秀
- 70-89：隐私良好
- 50-69：中等关注
- 0-49：高风险

#### 审计日志

每个操作记录：
- 时间戳
- 目标地址
- 数据类型
- 加密状态
- 用户同意
- 风险级别

#### 依赖要求

- Node.js >= 18
- OpenClaw >= 1.0.0

#### 许可证

MIT
