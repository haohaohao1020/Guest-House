<template>
  <div class="register-page">
    <!-- 背景装饰 -->
    <div class="background">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    
    <!-- 注册容器 -->
    <div class="register-container">
      <!-- 左侧品牌区域 -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="logo">
            <span class="logo-icon">🏡</span>
            <span class="logo-text">Guest House</span>
          </div>
          <h1 class="slogan">开启您的旅行之旅</h1>
          <p class="description">
            注册成为会员，享受更多优惠和专属服务
          </p>
          <div class="benefits">
            <div class="benefit-item">
              <span class="benefit-icon">🎁</span>
              <span>新用户专享优惠</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-icon">⭐</span>
              <span>会员积分奖励</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-icon">🎫</span>
              <span>专属折扣码</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-icon">💎</span>
              <span>VIP会员特权</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 右侧注册表单 -->
      <div class="form-section">
        <div class="form-content">
          <h2 class="form-title">创建账户</h2>
          <p class="form-subtitle">加入我们，探索更多精彩</p>
          
          <!-- 注册表单 -->
          <el-form 
            :model="registerForm" 
            :rules="rules" 
            ref="registerFormRef"
            class="register-form"
          >
            <el-form-item prop="username">
              <el-input 
                v-model="registerForm.username" 
                placeholder="请设置用户名"
                size="large"
              >
                <template #prefix>
                  <span class="input-icon">👤</span>
                </template>
              </el-input>
              <div class="form-tip">2-20个字符，支持中文、英文、数字和下划线</div>
            </el-form-item>
            
            <el-form-item prop="phone">
              <div class="phone-input">
                <el-input 
                  v-model="registerForm.phone" 
                  placeholder="请输入手机号"
                  size="large"
                  style="flex: 1"
                >
                  <template #prefix>
                    <span class="input-icon">📱</span>
                  </template>
                </el-input>
                <el-button 
                  type="primary"
                  size="large"
                  :disabled="smsCountdown > 0 || !registerForm.phone"
                  @click="sendSmsCode"
                >
                  {{ smsCountdown > 0 ? `${smsCountdown}s后重发` : '获取验证码' }}
                </el-button>
              </div>
            </el-form-item>
            
            <el-form-item prop="smsCode">
              <el-input 
                v-model="registerForm.smsCode" 
                placeholder="请输入验证码"
                size="large"
                maxlength="6"
              >
                <template #prefix>
                  <span class="input-icon">🔐</span>
                </template>
              </el-input>
            </el-form-item>
            
            <el-form-item prop="password">
              <el-input 
                v-model="registerForm.password" 
                type="password"
                placeholder="请设置密码"
                show-password
                size="large"
              >
                <template #prefix>
                  <span class="input-icon">🔑</span>
                </template>
              </el-input>
              <div class="form-tip">6-20个字符，建议包含字母、数字和特殊字符</div>
            </el-form-item>
            
            <el-form-item prop="confirmPassword">
              <el-input 
                v-model="registerForm.confirmPassword" 
                type="password"
                placeholder="请再次输入密码"
                show-password
                size="large"
              >
                <template #prefix>
                  <span class="input-icon">🔒</span>
                </template>
              </el-input>
            </el-form-item>
            
            <el-form-item prop="email" class="optional-item">
              <el-input 
                v-model="registerForm.email" 
                placeholder="请输入邮箱（选填）"
                size="large"
              >
                <template #prefix>
                  <span class="input-icon">📧</span>
                </template>
              </el-input>
              <div class="form-tip">用于接收订单通知和找回密码</div>
            </el-form-item>
            
            <el-form-item>
              <el-checkbox v-model="agreeTerms">
                我已阅读并同意
                <span class="link-text" @click="showTerms = true">《用户服务协议》</span>
                和
                <span class="link-text" @click="showPrivacy = true">《隐私政策》</span>
              </el-checkbox>
            </el-form-item>
            
            <el-form-item>
              <el-button 
                type="primary" 
                size="large" 
                class="register-button"
                :loading="loading"
                :disabled="!agreeTerms"
                @click="handleRegister"
              >
                立即注册
              </el-button>
            </el-form-item>
          </el-form>
          
          <!-- 登录链接 -->
          <div class="login-link">
            <span>已有账户？</span>
            <router-link to="/login" class="link-text">立即登录</router-link>
          </div>
          
          <!-- 返回首页 -->
          <div class="back-home">
            <router-link to="/" class="link-text">
              <span>←</span>
              <span>返回首页</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 服务协议弹窗 -->
    <el-dialog
      title="用户服务协议"
      :visible.sync="showTerms"
      width="600px"
    >
      <div class="terms-content">
        <h4>第一条 服务说明</h4>
        <p>1.1 本平台为用户提供民宿预订信息服务，包括但不限于房源展示、在线预订、订单管理等功能。</p>
        <p>1.2 用户在使用本平台服务前，应当仔细阅读本协议。用户使用本平台服务即视为同意接受本协议的所有条款。</p>
        
        <h4>第二条 用户注册与账号</h4>
        <p>2.1 用户应按照注册页面提示完成注册流程，确保提供的信息真实、准确、完整。</p>
        <p>2.2 用户应对其账号下的所有行为负责，妥善保管账号密码。</p>
        
        <h4>第三条 预订与支付</h4>
        <p>3.1 用户预订民宿时，应仔细核对房源信息、价格、入住日期等关键信息。</p>
        <p>3.2 用户支付成功后，订单即生效，平台将发送预订确认信息。</p>
      </div>
    </el-dialog>
    
    <!-- 隐私政策弹窗 -->
    <el-dialog
      title="隐私政策"
      :visible.sync="showPrivacy"
      width="600px"
    >
      <div class="terms-content">
        <h4>第一条 信息收集</h4>
        <p>1.1 我们会收集您主动提供的个人信息，包括但不限于姓名、手机号、身份证号、邮箱等。</p>
        <p>1.2 我们会收集您的使用行为信息，包括但不限于浏览记录、搜索记录、预订记录等。</p>
        
        <h4>第二条 信息使用</h4>
        <p>2.1 我们会使用收集的信息提供、维护和改进我们的服务。</p>
        <p>2.2 我们会使用信息进行身份验证、安全防范、反欺诈等。</p>
        
        <h4>第三条 信息保护</h4>
        <p>3.1 我们会采取合理的技术和管理措施保护您的个人信息安全。</p>
        <p>3.2 未经您的同意，我们不会向第三方披露您的个人信息，除非法律要求。</p>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { userApi } from '@/api'

export default {
  name: 'Register',
  data() {
    return {
      // 加载状态
      loading: false,
      // 短信倒计时
      smsCountdown: 0,
      // 注册表单
      registerForm: {
        username: '',
        phone: '',
        smsCode: '',
        password: '',
        confirmPassword: '',
        email: ''
      },
      // 表单验证规则
      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 20, message: '用户名长度在2-20个字符', trigger: 'blur' },
          { 
            pattern: /^[\u4e00-\u9fa5a-zA-Z0-9_]+$/, 
            message: '用户名只能包含中文、英文、数字和下划线', 
            trigger: 'blur' 
          }
        ],
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ],
        smsCode: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码为6位数字', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在6-20个字符', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入密码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (value !== this.registerForm.password) {
                callback(new Error('两次输入的密码不一致'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ],
        email: [
          { 
            type: 'email', 
            message: '请输入正确的邮箱地址', 
            trigger: 'blur' 
          }
        ]
      },
      // 协议弹窗
      showTerms: false,
      showPrivacy: false,
      agreeTerms: false
    }
  },
  methods: {
    // 发送短信验证码
    sendSmsCode() {
      // 验证手机号
      const phoneRule = this.rules.phone.find(r => r.pattern)
      if (!phoneRule.pattern.test(this.registerForm.phone)) {
        this.$message.warning('请输入正确的手机号')
        return
      }
      
      // 模拟发送验证码
      this.$message.success('验证码已发送')
      
      // 倒计时
      this.smsCountdown = 60
      const timer = setInterval(() => {
        this.smsCountdown--
        if (this.smsCountdown <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    },
    // 注册处理
    async handleRegister() {
      // 验证表单
      const valid = await this.$refs.registerFormRef.validate().catch(() => false)
      if (!valid) {
        return
      }
      
      // 检查是否同意协议
      if (!this.agreeTerms) {
        this.$message.warning('请先阅读并同意用户服务协议')
        return
      }
      
      this.loading = true
      
      try {
        const res = await userApi.register({
          username: this.registerForm.username,
          password: this.registerForm.password,
          confirmPassword: this.registerForm.confirmPassword,
          phone: this.registerForm.phone,
          email: this.registerForm.email
        })
        
        // 保存token和用户信息
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('userInfo', JSON.stringify(res.data.user))
        
        this.$message.success('注册成功！')
        
        // 跳转到首页或个人中心
        this.$router.push('/')
      } catch (error) {
        console.error('注册失败:', error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.register-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #e8f5ef 0%, #f0f8f4 50%, #f9f9f9 100%);
}

/* 背景装饰 */
.background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
  
  .bg-shape {
    position: absolute;
    border-radius: 50%;
    opacity: 0.3;
  }
  
  .shape-1 {
    width: 400px;
    height: 400px;
    background: var(--primary-color);
    top: -200px;
    right: -100px;
  }
  
  .shape-2 {
    width: 300px;
    height: 300px;
    background: var(--secondary-color);
    bottom: -150px;
    left: -100px;
  }
  
  .shape-3 {
    width: 200px;
    height: 200px;
    background: var(--accent-color);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.1;
  }
}

/* 注册容器 */
.register-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 1000px;
  background-color: var(--bg-white);
  border-radius: var(--border-radius-xl);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
  z-index: 1;
}

/* 左侧品牌区域 */
.brand-section {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover-color) 100%);
  padding: 60px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-content {
  text-align: center;
  color: var(--text-white);
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
  
  .logo-icon {
    font-size: 48px;
    margin-right: 12px;
  }
  
  .logo-text {
    font-size: 32px;
    font-weight: 600;
    letter-spacing: 2px;
  }
}

.slogan {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 16px;
  line-height: 1.4;
}

.description {
  font-size: 15px;
  opacity: 0.9;
  margin-bottom: 40px;
  line-height: 1.6;
}

.benefits {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  opacity: 0.95;
  
  .benefit-icon {
    font-size: 20px;
  }
}

/* 右侧表单区域 */
.form-section {
  padding: 40px 50px;
  display: flex;
  align-items: center;
  overflow-y: auto;
  max-height: 100vh;
}

.form-content {
  width: 100%;
}

.form-title {
  font-size: 26px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.form-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 28px 0;
}

/* 注册表单 */
.register-form {
  .el-form-item {
    margin-bottom: 18px;
  }
  
  .optional-item {
    margin-bottom: 12px;
  }
}

.input-icon {
  font-size: 18px;
}

.phone-input {
  display: flex;
  gap: 12px;
}

.form-tip {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 6px;
}

.register-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  border-radius: var(--border-radius);
}

/* 登录链接 */
.login-link {
  text-align: center;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 12px;
  
  .link-text {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
    margin-left: 4px;
    
    &:hover {
      text-decoration: underline;
    }
  }
}

/* 返回首页 */
.back-home {
  text-align: center;
  
  .link-text {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: var(--text-light);
    text-decoration: none;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

/* 协议弹窗内容 */
.terms-content {
  line-height: 1.8;
  
  h4 {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 20px 0 10px 0;
    
    &:first-child {
      margin-top: 0;
    }
  }
  
  p {
    font-size: 14px;
    color: var(--text-secondary);
    margin: 0 0 8px 0;
  }
}

/* 协议链接 */
:deep(.el-checkbox__label) {
  font-size: 13px;
  color: var(--text-secondary);
}

.link-text {
  color: var(--primary-color);
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1024px) {
  .register-page {
    height: auto;
    padding: 40px 20px;
  }
  
  .register-container {
    grid-template-columns: 1fr;
    max-width: 480px;
  }
  
  .brand-section {
    display: none;
  }
  
  .form-section {
    padding: 40px 30px;
    max-height: none;
  }
}

@media screen and (max-width: 480px) {
  .register-page {
    padding: 20px 16px;
  }
  
  .form-section {
    padding: 30px 20px;
  }
  
  .form-title {
    font-size: 22px;
  }
  
  .phone-input {
    flex-direction: column;
    gap: 12px;
    
    .el-button {
      width: 100%;
    }
  }
  
  .benefits {
    grid-template-columns: 1fr;
  }
}
</style>
