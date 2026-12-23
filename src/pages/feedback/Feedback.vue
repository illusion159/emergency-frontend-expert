<template>
  <div>
    <h2 class="page-title">反馈处理</h2>
    <el-table :data="list" v-loading="loading" style="width: 100%">
      <el-table-column prop="taskTitle" label="报告" min-width="220" />
      <el-table-column prop="reason" label="反馈原因" min-width="220" />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'open' ? 'danger' : 'success'">
            {{ row.status === 'open' ? '待处理' : '已回复' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="回复" min-width="240">
        <template #default="{ row }">
          <template v-if="row.status === 'open'">
            <el-input v-model="row._reply" size="small" placeholder="回复内容…" />
            <el-button size="small" type="primary" style="margin-top: 6px" @click="reply(row)">回复</el-button>
          </template>
          <span v-else class="muted">{{ row.reply }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api, type Feedback } from '@/services/api'
import { apiError } from '@/services/http'

type FeedbackRow = Feedback & { _reply?: string }

const list = ref<FeedbackRow[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const data = await api.listFeedbacks()
    list.value = data.list.map((f: Feedback) => ({ ...f, _reply: '' }))
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}

async function reply(row: FeedbackRow) {
  if (!row._reply?.trim()) {
    ElMessage.warning('请填写回复内容')
    return
  }
  try {
    await api.replyFeedback(row.id, row._reply.trim())
    ElMessage.success('已回复')
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
}

onMounted(load)
</script>

<style scoped>
.muted {
  color: #909399;
}
</style>
