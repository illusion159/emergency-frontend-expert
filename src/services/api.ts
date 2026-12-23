import http from './http'

export interface ExpertInfo {
  id: string
  name: string
  level: string
  phone?: string
  certs?: string[]
  status?: string
}

export interface TaskFacts {
  factsCount: number
  unverifiedCount: number
  missingCount: number
  calcCount: number
}

export interface Chapter {
  index: number
  title: string
  content: string
}

export interface TaskBrief {
  id: string
  title: string
  enterpriseName: string
  docType: string
  status: string
  expertId: string | null
  createdAt: string
  facts: TaskFacts
}

export interface TaskDetail extends TaskBrief {
  orderId: string
  chapters: Chapter[]
}

export interface Review {
  id: string
  taskId: string
  expertId: string
  expertName: string
  version: number
  comment: string
  createdAt: string
}

export interface Settlement {
  id: string
  taskId: string
  taskTitle: string
  expertId: string
  amount: number
  rate: number
  status: string
  createdAt: string
}

export interface Feedback {
  id: string
  taskId: string
  taskTitle: string
  reason: string
  status: string
  reply: string
  createdAt: string
}

export const api = {
  login: (username: string, password: string) =>
    http.post('/api/v1/auth/login', { username, password }).then((r) => r.data),

  me: () => http.get('/api/v1/experts/me').then((r) => r.data),
  apply: () => http.post('/api/v1/experts/apply').then((r) => r.data),

  dashboardSummary: () => http.get('/api/v1/dashboard/summary').then((r) => r.data),

  listTasks: (status?: string) =>
    http.get('/api/v1/tasks', { params: status ? { status } : {} }).then((r) => r.data),
  getTask: (id: string) => http.get(`/api/v1/tasks/${id}`).then((r) => r.data),
  acceptTask: (id: string) => http.post(`/api/v1/tasks/${id}/accept`).then((r) => r.data),
  rejectTask: (id: string) => http.post(`/api/v1/tasks/${id}/reject`).then((r) => r.data),

  submitReview: (id: string, comment: string) =>
    http.post(`/api/v1/tasks/${id}/reviews`, { comment }).then((r) => r.data),
  listReviews: (id: string) => http.get(`/api/v1/tasks/${id}/reviews`).then((r) => r.data),
  signTask: (id: string) => http.post(`/api/v1/tasks/${id}/sign`).then((r) => r.data),

  listSettlements: () => http.get('/api/v1/settlements').then((r) => r.data),
  settlementSummary: () => http.get('/api/v1/settlements/summary').then((r) => r.data),
  withdraw: () => http.post('/api/v1/settlements/withdraw').then((r) => r.data),

  listFeedbacks: () => http.get('/api/v1/feedbacks').then((r) => r.data),
  replyFeedback: (id: string, reply: string) =>
    http.post(`/api/v1/feedbacks/${id}/reply`, { reply }).then((r) => r.data),
}
