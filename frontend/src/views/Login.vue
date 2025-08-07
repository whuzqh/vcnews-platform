<template>
  <div class="login-container">
    <h1>登录</h1>
    <div class="login-methods">
      <div class="wechat-login">
        <h2>微信扫码登录</h2>
        <button @click="handleWechatLogin">扫码登录</button>
      </div>
      <div class="sms-login">
        <h2>手机验证码登录</h2>
        <form @submit.prevent="handleSmsLogin">
          <input v-model="phone" type="tel" placeholder="请输入手机号" required />
          <button type="button" @click="sendSmsCode">获取验证码</button>
          <input v-model="code" type="text" placeholder="请输入验证码" required />
          <button type="submit">登录</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      phone: '',
      code: ''
    };
  },
  methods: {
    handleWechatLogin() {
      // 跳转到微信扫码登录页面
      window.location.href = 'https://open.weixin.qq.com/connect/qrconnect?appid=wxa2dd3eb5da7a37ed&redirect_uri=http://localhost:3000/auth/wechat/callback&response_type=code&scope=snsapi_login&state=STATE#wechat_redirect';
    },
    async sendSmsCode() {
      try {
        const response = await this.$http.post('/auth/sms/send', { phone: this.phone });
        alert(`验证码已发送至 ${this.phone}`);
      } catch (error) {
        alert('验证码发送失败');
      }
    },
    async handleSmsLogin() {
      try {
        const response = await this.$http.post('/auth/sms/verify', { phone: this.phone, code: this.code });
        alert('登录成功');
        this.$router.push('/');
      } catch (error) {
        alert('登录失败');
      }
    }
  }
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
}
.login-methods {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.wechat-login,
.sms-login {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
input,
button {
  width: 100%;
  padding: 10px;
  margin: 5px 0;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}
</style>