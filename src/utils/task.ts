export const TASK_STATUS_TEXT: Record<string, string> = {
  pending_review: '待接单',
  reviewing: '处理中',
  reviewed: '待签字',
  signed: '已签字',
  approved: '已通过',
  rejected: '已驳回',
}

export const TASK_STATUS_TAG: Record<string, 'success' | 'warning' | 'info' | 'primary' | 'danger'> = {
  pending_review: 'warning',
  reviewing: 'primary',
  reviewed: 'info',
  signed: 'success',
  approved: 'success',
  rejected: 'danger',
}

export const DOC_TYPE_TEXT: Record<string, string> = {
  emergency_plan: '应急预案',
  risk_assessment: '风险评估',
}

export function fmtTime(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
