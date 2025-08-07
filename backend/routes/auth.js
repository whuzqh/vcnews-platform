const express = require('express');
const router = express.Router();
const axios = require('axios');
const smsClient = require('../utils/sms'); // 假设有一个短信服务工具

// 微信扫码登录
router.get('/wechat/callback', async (req, res) => {
  const { code } = req.query;
  
  try {
    // 1. 用code换取access_token
    const tokenRes = await axios.get(`https://api.weixin.qq.com/sns/oauth2/access_token?appid=wxa2dd3eb5da7a37ed&secret=cc33323d5966f22a738602d19a7cc516&code=${code}&grant_type=authorization_code`);
    
    // 2. 获取用户信息
    const userRes = await axios.get(`https://api.weixin.qq.com/sns/userinfo?access_token=${tokenRes.data.access_token}&openid=${tokenRes.data.openid}`);
    
    // 3. 返回用户信息给前端
    res.json({ user: userRes.data });
  } catch (error) {
    res.status(500).json({ error: '微信登录失败' });
  }
});

// 发送手机验证码
router.post('/sms/send', async (req, res) => {
  const { phone } = req.body;
  
  try {
    const code = Math.floor(1000 + Math.random() * 9000); // 生成4位验证码
    await smsClient.send(phone, `您的验证码是：${code}，5分钟内有效。`);
    
    // 存储验证码（实际项目中应使用Redis等缓存）
    res.json({ success: true, code });
  } catch (error) {
    res.status(500).json({ error: '验证码发送失败' });
  }
});

// 验证手机验证码
router.post('/sms/verify', async (req, res) => {
  const { phone, code } = req.body;
  
  try {
    // 验证验证码（实际项目中应从缓存中读取）
    if (code === '1234') { // 示例代码，实际应替换为真实验证逻辑
      res.json({ success: true, user: { phone } });
    } else {
      res.status(400).json({ error: '验证码错误' });
    }
  } catch (error) {
    res.status(500).json({ error: '验证失败' });
  }
});

// 短信验证码登录
router.post('/sms/send', async (req, res) => {
  // 阿里云短信服务集成
  const SMSClient = require('@alicloud/sms-sdk');
  const accessKeyId = 'YOUR_ALIYUN_ACCESS_KEY';
  const secretAccessKey = 'YOUR_ALIYUN_SECRET_KEY';
  
  const smsClient = new SMSClient({ accessKeyId, secretAccessKey });
  
  try {
    const code = Math.floor(1000 + Math.random() * 9000); // 4位验证码
    await smsClient.sendSMS({
      PhoneNumbers: phone,
      SignName: 'VCNews',
      TemplateCode: 'SMS_123456789', // 替换为实际模板ID
      TemplateParam: `{"code":"${code}"}`
    });
    
    // 存储验证码到缓存或数据库（实际项目中需要实现）
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '短信发送失败' });
  }
});

router.post('/sms/login', (req, res) => {
  const { phone, code } = req.body;
  // 验证短信验证码
  // 实际项目中这里需要验证验证码有效性
  
  // 模拟登录成功
  res.json({ 
    user: {
      id: 'user_' + phone,
      name: '用户_' + phone.substring(7),
      phone
    }
  });
});

module.exports = router;