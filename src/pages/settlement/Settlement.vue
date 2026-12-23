<template>
  <div>
    <h2 class="page-title">抽成结算</h2>
    <el-row :gutter="16">
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="可提现（元）" :value="summary.available" /></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="已提现（元）" :value="summary.withdrawn" /></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="累计（元）" :value="summary.total" /></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="结算笔数" :value="summary.count" /></el-card></el-col>
    </el-row>

    <div style="margin: 16px 0">
      <el-button type="primary" :disabled="summary.available <= 0" :loading="withdrawing" @click="withdraw">一键提现</el-button>
    </div>

    <el-table :data="list" v-loading="loading" style="width: 100%">
      <el-table-column prop="taskTitle" label="报告" min-width="240" />
      <el-table-column prop="amount" label="抽成（元）" width="120" />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'available' ? 'success' : 'info'">
            {{ row.status === 'available' ? '可提现' : '已提现' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="时间" width="180">
        <template #default="{ row }">{{ fmtTime(row.createdAt) }}</template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api, type Settlement } from '@/services/api'
import { apiError } from '@/services/http'
import { fmtTime } from '@/utils/task'

const summary = ref({ available: 0, withdrawn: 0, total: 0, count: 0 })
const list = ref<Settlement[]>([])
const loading = ref(false)
const withdrawing = ref(false)

async function load() {
  loading.value = true
  try {
    const [s, l] = await Promise.all([api.settlementSummary(), api.listSettlements()])
    summary.value = s
    list.value = l.list
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}

async function withdraw() {
  withdrawing.value = true
  try {
    const r = await api.withdraw()
    ElMessage.success(`提现成功：${r.amount} 元`)
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    withdrawing.value = false
  }
}

onMounted(load)
</script>
