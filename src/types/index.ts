
// 环境变量配置
export interface EnvConfig {
    ENV: 'development' | 'production',
    IP: string
    PORT: number,
}

export interface ApiResponse {
    code?: string,
    message: string,
    data?: any
}