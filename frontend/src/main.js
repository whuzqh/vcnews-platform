import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'

// 配置 Axios
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
});
  timeout: 5000


// 创建 Vue 应用
const app = createApp(App)

// 注入 Axios 实例
app.config.globalProperties.$http = http

// 使用路由
app.use(router)

// 挂载应用
app.mount('#app')