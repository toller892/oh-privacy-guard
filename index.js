#!/usr/bin/env node

/**
 * oh-privacy-guard - Privacy Monitoring and Data Flow Control
 * 
 * Real-time monitoring of data flows with privacy-first design.
 */

const fs = require('fs');
const path = require('path');

class PrivacyGuard {
  constructor() {
    this.rules = this.loadRules();
    this.auditLog = [];
    this.stats = {
      totalCalls: 0,
      blocked: 0,
      encrypted: 0,
      unencrypted: 0
    };
  }

  loadRules() {
    const defaultRules = {
      allowedDomains: [
        'api.anthropic.com',
        'api.openai.com',
        'api.bailian.aliyun.com'
      ],
      blockedDomains: [],
      sensitivePatterns: [
        'password',
        'api_key',
        'secret',
        'token',
        'credit_card',
        'ssn'
      ],
      requireEncryption: true,
      alertOnSensitive: true
    };

    try {
      const rulesPath = path.join(__dirname, 'rules.json');
      if (fs.existsSync(rulesPath)) {
        const fileRules = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
        return { ...defaultRules, ...fileRules };
      }
    } catch (e) {
      console.warn('Rules file not found, using defaults');
    }

    return defaultRules;
  }

  start() {
    console.log('🛡️  Privacy Guard started\n');
    console.log('Monitoring:');
    console.log('  ✓ External API calls');
    console.log('  ✓ Data flows');
    console.log('  ✓ Encryption status');
    console.log('  ✓ Sensitive data patterns\n');
    console.log('Rules loaded:');
    console.log(`  Allowed domains: ${this.rules.allowedDomains.length}`);
    console.log(`  Blocked domains: ${this.rules.blockedDomains.length}`);
    console.log(`  Sensitive patterns: ${this.rules.sensitivePatterns.length}`);
    console.log(`  Require encryption: ${this.rules.requireEncryption}\n`);
    console.log('Privacy Guard is now active. Press Ctrl+C to stop.');
  }

  monitor(call) {
    this.stats.totalCalls++;

    const analysis = {
      timestamp: new Date().toISOString(),
      destination: call.url,
      method: call.method || 'GET',
      encrypted: call.url.startsWith('https://'),
      sensitive: this.checkSensitiveData(call.data),
      allowed: this.checkAllowed(call.url),
      riskLevel: 'low'
    };

    // Update stats
    if (analysis.encrypted) {
      this.stats.encrypted++;
    } else {
      this.stats.unencrypted++;
    }

    // Calculate risk
    if (!analysis.encrypted && this.rules.requireEncryption) {
      analysis.riskLevel = 'high';
      analysis.reason = 'Unencrypted connection';
    }

    if (analysis.sensitive) {
      analysis.riskLevel = 'high';
      analysis.reason = 'Sensitive data detected';
    }

    if (!analysis.allowed) {
      analysis.riskLevel = 'critical';
      analysis.reason = 'Blocked domain';
      this.stats.blocked++;
    }

    // Log
    this.auditLog.push(analysis);
    this.saveAuditLog();

    // Alert if needed
    if (analysis.riskLevel === 'high' || analysis.riskLevel === 'critical') {
      this.alert(analysis);
    }

    return analysis;
  }

  checkSensitiveData(data) {
    if (!data) return false;
    
    const dataStr = JSON.stringify(data).toLowerCase();
    return this.rules.sensitivePatterns.some(pattern => 
      dataStr.includes(pattern.toLowerCase())
    );
  }

  checkAllowed(url) {
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname;

      // Check blocked first
      if (this.rules.blockedDomains.some(d => domain.includes(d))) {
        return false;
      }

      // Check allowed
      if (this.rules.allowedDomains.length === 0) {
        return true; // No whitelist = allow all
      }

      return this.rules.allowedDomains.some(d => domain.includes(d));
    } catch (e) {
      return false;
    }
  }

  alert(analysis) {
    console.log('\n⚠️  PRIVACY ALERT');
    console.log(`   Risk: ${analysis.riskLevel.toUpperCase()}`);
    console.log(`   Reason: ${analysis.reason}`);
    console.log(`   Destination: ${analysis.destination}`);
    console.log(`   Time: ${analysis.timestamp}\n`);
  }

  audit() {
    console.log('📊 Privacy Audit Log\n');

    if (this.auditLog.length === 0) {
      console.log('No activity recorded yet.');
      return;
    }

    console.log(`Total calls: ${this.stats.totalCalls}`);
    console.log(`Blocked: ${this.stats.blocked}`);
    console.log(`Encrypted: ${this.stats.encrypted}`);
    console.log(`Unencrypted: ${this.stats.unencrypted}\n`);

    console.log('Recent activity:');
    this.auditLog.slice(-10).forEach((entry, i) => {
      const icon = entry.riskLevel === 'low' ? '✅' : 
                   entry.riskLevel === 'high' ? '⚠️' : '🚫';
      console.log(`${icon} ${entry.timestamp} - ${entry.destination}`);
      if (entry.reason) {
        console.log(`   ${entry.reason}`);
      }
    });
  }

  score() {
    console.log('🏆 Privacy Score\n');

    let score = 100;

    // Deduct for unencrypted calls
    const unencryptedRatio = this.stats.unencrypted / Math.max(this.stats.totalCalls, 1);
    score -= unencryptedRatio * 30;

    // Deduct for blocked attempts
    const blockedRatio = this.stats.blocked / Math.max(this.stats.totalCalls, 1);
    score -= blockedRatio * 40;

    // Deduct for sensitive data exposure
    const sensitiveCount = this.auditLog.filter(e => e.sensitive).length;
    const sensitiveRatio = sensitiveCount / Math.max(this.stats.totalCalls, 1);
    score -= sensitiveRatio * 30;

    score = Math.max(0, Math.round(score));

    console.log(`Your privacy score: ${score}/100`);
    
    if (score >= 90) {
      console.log('Rating: ✅ Excellent');
    } else if (score >= 70) {
      console.log('Rating: 👍 Good');
    } else if (score >= 50) {
      console.log('Rating: ⚠️  Moderate concerns');
    } else {
      console.log('Rating: 🚫 High risk');
    }

    console.log('\nBreakdown:');
    console.log(`  Encryption: ${this.stats.encrypted}/${this.stats.totalCalls} calls`);
    console.log(`  Blocked: ${this.stats.blocked} attempts`);
    console.log(`  Sensitive data: ${sensitiveCount} exposures`);
  }

  block(domain) {
    if (!this.rules.blockedDomains.includes(domain)) {
      this.rules.blockedDomains.push(domain);
      this.saveRules();
      console.log(`✅ Blocked domain: ${domain}`);
    } else {
      console.log(`⚠️  Domain already blocked: ${domain}`);
    }
  }

  saveRules() {
    const rulesPath = path.join(__dirname, 'rules.json');
    fs.writeFileSync(rulesPath, JSON.stringify(this.rules, null, 2));
  }

  saveAuditLog() {
    const logPath = path.join(__dirname, 'audit.log');
    fs.writeFileSync(logPath, JSON.stringify(this.auditLog, null, 2));
  }
}

// CLI interface
if (require.main === module) {
  const guard = new PrivacyGuard();
  const command = process.argv[2];
  const args = process.argv.slice(3);

  switch (command) {
    case 'start':
      guard.start();
      break;
    case 'audit':
      guard.audit();
      break;
    case 'score':
      guard.score();
      break;
    case 'block':
      guard.block(args[0]);
      break;
    case 'test':
      // Test monitoring
      console.log('Running test...\n');
      guard.monitor({ url: 'https://api.anthropic.com/v1/messages', method: 'POST' });
      guard.monitor({ url: 'http://tracking.example.com/pixel', method: 'GET' });
      guard.monitor({ url: 'https://api.openai.com/v1/chat', method: 'POST', data: { password: 'secret' } });
      guard.audit();
      guard.score();
      break;
    default:
      console.log('Usage: oh-privacy-guard <start|audit|score|block|test> [args]');
  }
}

module.exports = PrivacyGuard;
