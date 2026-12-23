<template>
  <div>
    <h2 class="page-title">专家入驻</h2>
    <el-card shadow="never" v-loading="loading">
      <template v-if="expert">
        <el-descriptions title="我的资质" :column="2" border>
          <el-descriptions-item label="姓名">{{ expert.name }}</el-descriptions-item>
          <el-descriptions-item label="专家等级">{{ expert.level }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ expert.phone }}</el-descriptions-item>
          <el-descriptions-item label="审核状态">
            <el-tag type="success">{{ expert.status === 'approved' ? '已认证' : expert.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="执业资质" :span="2">{{ (expert.certs || []).join('、') }}</el-descriptions-item>
        </el-descriptions>
        <el-button type="primary" style="margin-top: 16px" @click="apply">提交入驻申请</el-button>
      </template>
      <el-empty v-else description="加载中…" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api, type ExpertInfo } from '@/services/api'
import { apiError } from '@/services/http'

const expert = ref<ExpertInfo | null>(null)
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const data = await api.me()
    expert.value = data.expert
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}

async function apply() {
  try {
    await api.apply()
    ElMessage.success('入驻申请已提交')
    load()
  } catch (e) {
    ElMessage.error(apiError(e))
  }
}

onMounted(load)
</script>
