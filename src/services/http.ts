import axios from 'axios'

const http = axios.create({ baseURL: '/', timeout: 20000 })

// 自动带上专家 token
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('expert_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 401 统一登出并跳登录
http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('expert_token')
      if (!location.pathname.startsWith('/login')) location.assign('/login')
    }
    return Promise.reject(err)
  }
)

// 提取后端错误信息
export function apiError(e: unknown): string {
  const err = e as { response?: { data?: { message?: string } } }
  return err?.response?.data?.message || '请求失败，请重试'
}

export default http
