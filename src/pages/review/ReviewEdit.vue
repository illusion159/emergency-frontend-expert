<template>
  <div>
    <h2 class="page-title">审核与修正</h2>

    <el-select v-model="taskId" placeholder="选择要审核的任务（处理中）" style="width: 460px" @change="loadTask">
      <el-option v-for="t in myTasks" :key="t.id" :label="t.title" :value="t.id" />
    </el-select>

    <template v-if="task">
      <el-card shadow="never" style="margin-top: 16px">
        <template #header>
          <div class="hd">
            <span>{{ task.title }}</span>
            <el-tag :type="statusTag(task.status)" style="margin-left: 12px">{{ statusText(task.status) }}</el-tag>
          </div>
        </template>
        <div class="facts">
          提取事实 {{ task.facts.factsCount }} · 待核实 {{ task.facts.unverifiedCount }} · 缺项
          {{ task.facts.missingCount }} · 计算试算 {{ task.facts.calcCount }}
        </div>
        <el-collapse v-model="openChapters">
          <el-collapse-item v-for="c in task.chapters" :key="c.index" :title="c.index + ' · ' + c.title" :name="c.index">
            <div class="chapter-content">{{ c.content }}</div>
          </el-collapse-item>
        </el-collapse>
      </el-card>

      <el-card shadow="never" style="margin-top: 16px">
        <template #header>审核意见</template>
        <el-input v-model="comment" type="textarea" :rows="4" placeholder="填写审核意见 / 修改说明…" />
        <el-button type="primary" style="margin-top: 12px" :loading="submitting" @click="submit">提交审核</el-button>
      </el-card>

      <el-card shadow="never" style="margin-top: 16px">
        <template #header>审核历史</template>
        <el-timeline v-if="reviews.length">
          <el-timeline-item v-for="r in reviews" :key="r.id" :timestamp="fmtTime(r.createdAt)">
            <div>v{{ r.version }} · {{ r.expertName }}</div>
            <div class="muted">{{ r.comment }}</div>
          </el-timeline-item>
        </el-timeline>
        <el-empty v-else description="暂无审核记录" />
      </el-card>
    </template>

    <el-empty v-else description="暂无处理中的任务，请先在「任务接单」页接单" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { api, type TaskBrief, type TaskDetail, type Review } from '@/services/api'
import { apiError } from '@/services/http'
import { TASK_STATUS_TEXT, TASK_STATUS_TAG, fmtTime } from '@/utils/task'

const route = useRoute()

const myTasks = ref<TaskBrief[]>([])
const taskId = ref<string>(String(route.query.taskId || ''))
const task = ref<TaskDetail | null>(null)
const reviews = ref<Review[]>([])
const comment = ref('')
const submitting = ref(false)
const openChapters = ref<number[]>([1])

function statusText(s: string) {
  return TASK_STATUS_TEXT[s] || s
}
function statusTag(s: string) {
  return TASK_STATUS_TAG[s] || 'info'
}

async function loadTask() {
  if (!taskId.value) return
  const [t, r] = await Promise.all([api.getTask(taskId.value), api.listReviews(taskId.value)])
  task.value = t.task
  reviews.value = r.list
}

async function submit() {
  if (!comment.value.trim()) {
    ElMessage.warning('请填写审核意见')
    return
  }
  submitting.value = true
  try {
    await api.submitReview(taskId.value, comment.value.trim())
    ElMessage.success('审核意见已提交')
    comment.value = ''
    await loadTask()
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  try {
    const data = await api.listTasks('reviewing')
    myTasks.value = data.list
    if (taskId.value) await loadTask()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
})
</script>

<style scoped>
.hd {
  display: flex;
  align-items: center;
  font-weight: 600;
}
.facts {
  color: #909399;
  font-size: 13px;
  margin-bottom: 12px;
}
.chapter-content {
  white-space: pre-wrap;
  color: #303133;
}
.muted {
  color: #909399;
}
</style>
