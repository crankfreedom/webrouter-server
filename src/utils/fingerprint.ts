import randomUseragent from 'random-useragent';
// import http from 'http'
// import https from 'https'

class Fingerprint {
  constructor() { }

  // 生成随机视口配置
  private generateViewportConfig() {
    const commonResolutions = [
      { width: 1920, height: 1080 },
      { width: 1366, height: 768 },
      { width: 1536, height: 864 },
      { width: 1440, height: 900 },
      { width: 1280, height: 720 },
      { width: 1600, height: 900 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 }, // 竖屏
    ];

    return commonResolutions[Math.floor(Math.random() * commonResolutions.length)];
  }

  // 生成随机语言设置
  private generateLanguageConfig() {
    const languages = [
      'en-US,en;q=0.9',
      'zh-CN,zh;q=0.9,en;q=0.8',
      'ja-JP,ja;q=0.9,en;q=0.8',
      'ko-KR,ko;q=0.9,en;q=0.8',
      'de-DE,de;q=0.9,en;q=0.8',
      'fr-FR,fr;q=0.9,en;q=0.8',
      'es-ES,es;q=0.9,en;q=0.8',
      'ru-RU,ru;q=0.9,en;q=0.8',
    ];

    return languages[Math.floor(Math.random() * languages.length)];
  }

  // 生成随机时区
  private generateTimezone() {
    const timezones = [
      'America/New_York',
      'America/Los_Angeles',
      'Europe/London',
      'Europe/Paris',
      'Asia/Shanghai',
      'Asia/Tokyo',
      'Australia/Sydney',
      'Africa/Cairo',
      'Asia/Kolkata',
    ];

    return timezones[Math.floor(Math.random() * timezones.length)];
  }

  // 生成随机硬件配置
  private generateHardwareConcurrency() {
    return Math.floor(Math.random() * 4) + 2; // 2-6核心
  }

  // 生成随机设备内存
  private generateDeviceMemory() {
    const memories = [4, 8, 16];
    return memories[Math.floor(Math.random() * memories.length)];
  }

  // 创建具有独特指纹的浏览器实例
  public createFingerprint() {
    const viewport = this.generateViewportConfig();
    const userAgent = randomUseragent.getRandom();
    const language = this.generateLanguageConfig();
    const timezone = this.generateTimezone();
    const hardwareConcurrency = this.generateHardwareConcurrency();
    const deviceMemory = this.generateDeviceMemory();

    const fingerprint = { userAgent, viewport, language, timezone, hardwareConcurrency, deviceMemory };
    return fingerprint;
  }

  // 创建具有独特指纹的浏览器实例
  public createUSFingerprint() {
    const viewport = { width: 1920, height: 1080 };
    const userAgent = randomUseragent.getRandom();
    const language = 'en-US,en;q=0.9';
    const timezone = 'America/New_York';
    const hardwareConcurrency = this.generateHardwareConcurrency();
    const deviceMemory = this.generateDeviceMemory();

    const fingerprint = { userAgent, viewport, language, timezone, hardwareConcurrency, deviceMemory };
    return fingerprint;
  }

  // public createHttpAgent() {
  //   const agent = new http.Agent({
  //     keepAlive: true,
  //     maxSockets: 5,
  //     timeout: 30000,
  //   });
  //   return agent
  // }

  // public createHttpsAgent() {
  //   const agent = new https.Agent({
  //     keepAlive: true,
  //     maxSockets: 5,
  //     timeout: 30000,
  //     rejectUnauthorized: false, // 政府站偶尔证书链不完整
  //   });
  //   return agent
  // }

  public createHttpHeaders() {
    const UserAgent = randomUseragent.getRandom();
    const Accept = 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8'
    const AcceptLanguage = 'zh-CN,zh;q=0.9,en;q=0.8'
    const AcceptEncoding = 'zh-CN,zh;q=0.9,en;q=0.8'
    const Connection = 'keep-alive'
    const UpgradeInsecureRequests = '1'
    const CacheControl = "no-cache"
    const Pragma = "no-cache"
    return {
      UserAgent,
      Accept,
      AcceptLanguage,
      AcceptEncoding,
      Connection,
      UpgradeInsecureRequests,
      CacheControl,
      Pragma
    }
  }
}

export default Fingerprint;
