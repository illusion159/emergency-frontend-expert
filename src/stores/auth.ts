import { defineStore } from 'pinia'

export interface ExpertUser {
  id: string
  name: string
  level: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('expert_token') || '',
    user: null as ExpertUser | null,
  }),
  getters: {
    isAuthenticated: (s) => !!s.token,
  },
  actions: {
    // 占位登录：后续接专家实名认证接口
    login(token: string, user: ExpertUser) {
      this.token = token
      this.user = user
      localStorage.setItem('expert_token', token)
    },
    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('expert_token')
    },
  },
})
