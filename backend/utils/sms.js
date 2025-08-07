const SMSClient = require('@alicloud/sms-sdk');

// 阿里云短信服务配置
const smsClient = new SMSClient({
  accessKeyId: 'YOUR_ALIYUN_ACCESS_KEY',
  secretAccessKey: 'YOUR_ALIYUN_SECRET_KEY'
});

// 发送短信
const sendSMS = async (phone, code) => {
  try {
    await smsClient.sendSMS({
      PhoneNumbers: phone,
      SignName: 'YOUR_SIGN_NAME',
      TemplateCode: 'YOUR_TEMPLATE_CODE',
      TemplateParam: `{"code":"${code}"}`
    });
    return true;
  } catch (error) {
    console.error('短信发送失败:', error);
    return false;
  }
};

module.exports = {
  sendSMS
};