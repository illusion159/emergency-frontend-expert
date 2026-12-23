<template>
  <div>
    <h2 class="page-title">任务接单</h2>
    <el-tabs v-model="status" @tab-change="load">
      <el-tab-pane label="全部" name="" />
      <el-tab-pane label="待接单" name="pending_review" />
      <el-tab-pane label="处理中" name="reviewing" />
      <el-tab-pane label="待签字" name="reviewed" />
      <el-tab-pane label="已签字" name="signed" />
    </el-tabs>

    <el-table :data="tasks" v-loading="loading" style="width: 100%">
      <el-table-column prop="title" label="报告标题" min-width="240" />
      <el-table-column prop="enterpriseName" label="企业" min-width="160" />
      <el-table-column label="类型" width="100">
        <template #default="{ row }">{{ docTypeText(row.docType) }}</template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="statusTag(row.status)">{{ statusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="190" fixed="right">
        <template #default="{ row }">
          <el-button v-if="row.status === 'pending_review'" size="small" type="primary" @click="accept(row)">接单</el-button>
          <el-button v-if="row.status === 'reviewing'" size="small" type="primary" plain @click="goReview(row)">去审核</el-button>
          <el-button v-if="row.status === 'reviewing'" size="small" type="danger" plain @click="reject(row)">退单</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { api, type TaskBrief } from '@/services/api'
import { apiError } from '@/services/http'
import { TASK_STATUS_TEXT, TASK_STATUS_TAG, DOC_TYPE_TEXT } from '@/utils/task'

const router = useRouter()
const tasks = ref<TaskBrief[]>([])
const status = ref('')
const loading = ref(false)

function statusText(s: string) {
  return TASK_STATUS_TEXT[s] || s
}
function statusTag(s: string) {
  return TASK_STATUS_TAG[s] || 'info'
}
function docTypeText(d: string) {
  return DOC_TYPE_TEXT[d] || d
}

async function load() {
  loading.value = true
  try {
    const data = await api.listTasks(status.value || undefined)
    tasks.value = data.list
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}

async function accept(row: TaskBrief) {
  try {
    await api.acceptTask(row.id)
    ElMessage.success('接单成功')
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
}

async function reject(row: TaskBrief) {
  try {
    await api.rejectTask(row.id)
    ElMessage.success('已退单')
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
}

function goReview(row: TaskBrief) {
  router.push({ name: 'review', query: { taskId: row.id } })
}

onMounted(load)
</script>
