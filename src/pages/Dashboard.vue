<template>
  <div>
    <h2 class="page-title">工作台</h2>
    <p class="welcome">欢迎回来，{{ auth.user?.name }}（{{ auth.user?.level }}）</p>
    <el-row :gutter="16">
      <el-col v-for="s in stats" :key="s.label" :span="6">
        <el-card shadow="hover">
          <el-statistic :title="s.label" :value="s.value" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const stats = ref([
  { label: '待接单任务', value: 0 },
  { label: '处理中', value: 0 },
  { label: '待签字', value: 0 },
  { label: '可提现（元）', value: 0 },
])

onMounted(async () => {
  try {
    const s = await api.dashboardSummary()
    stats.value = [
      { label: '待接单任务', value: s.pendingAccept },
      { label: '处理中', value: s.reviewing },
      { label: '待签字', value: s.pendingSign },
      { label: '可提现（元）', value: s.availableWithdraw },
    ]
  } catch {
    // 忽略，占位
  }
})
</script>

<style scoped>
.welcome {
  color: #909399;
  margin-top: -8px;
}
</style>
