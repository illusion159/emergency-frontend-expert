<template>
  <div class="login-wrap">
    <el-card class="login-card">
      <h2 class="login-title">编制工作台 · 专家端</h2>
      <p class="login-sub">专家审核签字工作台</p>
      <el-form :model="form" label-position="top">
        <el-form-item label="账号">
          <el-input v-model="form.username" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
            @keyup.enter="onLogin"
          />
        </el-form-item>
        <el-button type="primary" class="login-btn" :loading="loading" @click="onLogin">登录</el-button>
      </el-form>
      <p class="login-tip">演示账号：zhang / 123456（张工） · li / 123456（李工）</p>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { api } from '@/services/api'
import { apiError } from '@/services/http'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const form = reactive({ username: '', password: '' })
const loading = ref(false)

async function onLogin() {
  if (!form.username.trim() || !form.password) {
    ElMessage.warning('请输入账号和密码')
    return
  }
  loading.value = true
  try {
    const data = await api.login(form.username.trim(), form.password)
    auth.login(data.token, data.expert)
    ElMessage.success('登录成功')
    router.replace((route.query.redirect as string) || '/dashboard')
  } catch (e) {
    ElMessage.error(apiError(e))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-wrap {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #001529, #0a2540);
}
.login-card {
  width: 360px;
  padding: 8px 8px 16px;
}
.login-title {
  margin: 0;
  font-size: 20px;
  text-align: center;
}
.login-sub {
  margin: 8px 0 20px;
  text-align: center;
  color: #909399;
  font-size: 13px;
}
.login-btn {
  width: 100%;
  margin-top: 4px;
}
.login-tip {
  margin-top: 14px;
  text-align: center;
  color: #c0c4cc;
  font-size: 12px;
}
</style>
