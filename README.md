# 编制工作台 · 专家端（expert-frontend）

三端架构中的专家端前端，承接订单审核、修正、签字与抽成结算。

## 三端端口分离

| 端 | 端口 | 项目 |
|---|---|---|
| 用户端 | 5173 | emergency-plan-frontend |
| 专家端 | 5174 | 本项目 |
| 员工端 | 5175 | 预留 |

## 技术栈

Vue 3 + Vite 6 + TypeScript + Element Plus + Pinia + Vue Router

## 功能模块

- 专家入驻（资质上传 / 实名认证 / 等级评定）
- 任务接单（待审任务列表 / 接单 / 退单）
- 审核与修正（AI 报告人工审核 / 在线修改）
- 签字确认（电子签名 / 留痕审计）
- 抽成结算（抽成明细 / 收益 / 提现）
- 反馈处理（接收不通过原因 / 修改重提交）

## 启动

```bash
npm install
npm run dev      # http://localhost:5174
npm run type-check
```

## 目录

```
src/
  router/     路由（登录 + 6 模块）
  stores/     状态（auth）
  layouts/    侧边栏布局
  pages/      登录 / 工作台 / 6 模块占位页
  styles/     全局样式
```
