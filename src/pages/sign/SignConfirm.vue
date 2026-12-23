<template>
  <div>
    <h2 class="page-title">签字确认</h2>
    <el-table :data="tasks" v-loading="loading" style="width: 100%">
      <el-table-column prop="title" label="报告标题" min-width="240" />
      <el-table-column prop="enterpriseName" label="企业" min-width="160" />
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button size="small" type="primary" @click="sign(row)">签字确认</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-empty v-if="!loading && !tasks.length" description="暂无待签字的报告" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { api, type TaskBrief } from '@/services/api'
import { apiError } from '@/services/http'

const tasks = ref<TaskBrief[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const data = await api.listTasks('reviewed')
    tasks.value = data.list
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}

async function sign(row: TaskBrief) {
  try {
    await ElMessageBox.confirm(`确认对「${row.title}」进行电子签名？`, '签字确认', { type: 'warning' })
  } catch {
    return
  }
  try {
    await api.signTask(row.id)
    ElMessage.success('签字完成')
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
}

onMounted(load)
</script>
