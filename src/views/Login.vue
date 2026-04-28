<template>
  <div class="login-page">
    <!-- 背景装饰 -->
    <div class="background">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    
    <!-- 登录容器 -->
    <div class="login-container">
      <!-- 左侧品牌区域 -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="logo">
            <span class="logo-icon">🏡</span>
            <span class="logo-text">Guest House</span>
          </div>
          <h1 class="slogan">遇见最美的民宿</h1>
          <p class="description">
            探索全国各地特色民宿，享受独特的旅行体验</p>
          <div class="features">
            <div class="feature-item">
              <span class="feature-icon">✨</span>
              <span>精选优质民宿</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🔒</span>
              <span>安全支付保障</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">💬</span>
              <span>24小时客服</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 右侧登录表单 -->
      <div class="form-section">
        <div class="form-content">
          <h2 class="form-title">欢迎回来</h2>
          <p class="form-subtitle">登录您的账户</p>
          
          <!-- 登录表单 -->
          <el-form 
            :model="loginForm" 
            :rules="rules" 
            ref="loginFormRef"
            class="login-form"
          >
            <el-form-item prop="username">
              <el-input 
                v-model="loginForm.username" 
                placeholder="请输入用户名"
                prefix-icon="user"
                size="large"
              >
                <template #prefix>
                  <span class="input-icon">👤</span>
                </template>
              </el-input>
            </el-form-item>
            
            <el-form-item prop="password">
              <el-input 
                v-model="loginForm.password" 
                type="password"
                placeholder="请输入密码"
                show-password
                size="large"
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <span class="input-icon">🔑</span>
                </template>
              </el-input>
            </el-form-item>
            
            <el-form-item>
              <div class="form-options">
                <el-checkbox v-model="rememberMe">记住我</el-checkbox>
                <span class="forgot-password">忘记密码？</span>
              </div>
            </el-form-item>
            
            <el-form-item>
              <el-button 
                type="primary" 
                size="large" 
                class="login-button"
                :loading="loading"
                @click="handleLogin"
              >
                登录
              </el-button>
            </el-form-item>
          </el-form>
          
          <!-- 分隔线 -->
          <div class="divider">
            <span>或</span>
          </div>
          
          <!-- 第三方登录 -->
          <div class="social-login">
            <button class="social-btn wechat">
              <span class="social-icon">💚</span>
              <span>微信登录</span>
            </button>
            <button class="social-btn qq">
              <span class="social-icon">🐧</span>
              <span>QQ登录</span>
            </button>
          </div>
          
          <!-- 注册链接 -->
          <div class="register-link">
            <span>还没有账户？</span>
            <router-link to="/register" class="link-text">立即注册</router-link>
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
    
    <!-- 测试账号提示 -->
    <div class="test-accounts">
      <el-alert
        title="测试账号"
        type="info"
        :closable="false"
        show-icon
      >
        <div class="account-info">
          <span>普通用户：用户名任意，密码任意</span>
          <span>管理员：用户名 admin，密码任意</span>
        </div>
      </el-alert>
    </div>
  </div>
</template>

<script>
import { userApi } from '@/api'

export default {
  name: 'Login',
  data() {
    return {
      // 加载状态
      loading: false,
      // 登录表单
      loginForm: {
        username: '',
        password: ''
      },
      // 表单验证规则
      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 20, message: '用户名长度在2-20个字符', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在6-20个字符', trigger: 'blur' }
        ]
      },
      // 记住我
      rememberMe: false
    }
  },
  methods: {
    // 登录处理
    async handleLogin() {
      // 验证表单
      const valid = await this.$refs.loginFormRef.validate().catch(() => false)
      if (!valid) {
        return
      }
      
      this.loading = true
      
      try {
        const res = await userApi.login({
          username: this.loginForm.username,
          password: this.loginForm.password
        })
        
        // 保存token和用户信息
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('userInfo', JSON.stringify(res.data.user))
        
        // 记住我功能
        if (this.rememberMe) {
          localStorage.setItem('rememberUser', JSON.stringify({
            username: this.loginForm.username,
            password: this.loginForm.password
          }))
        } else {
          localStorage.removeItem('rememberUser')
        }
        
        this.$message.success('登录成功！')
        
        // 跳转到目标页面
        const redirect = this.$route.query.redirect || '/'
        this.$router.push(redirect)
      } catch (error) {
        console.error('登录失败:', error)
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    // 检查是否有记住的用户
    const rememberUser = localStorage.getItem('rememberUser')
    if (rememberUser) {
      const user = JSON.parse(rememberUser)
      this.loginForm.username = user.username
      this.loginForm.password = user.password
      this.rememberMe = true
    }
  }
}
</script>

<style scoped lang="scss">
.login-page {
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

/* 登录容器 */
.login-container {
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
  font-size: 28px;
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

.features {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  opacity: 0.95;
  
  .feature-icon {
    font-size: 18px;
  }
}

/* 右侧表单区域 */
.form-section {
  padding: 60px 50px;
  display: flex;
  align-items: center;
}

.form-content {
  width: 100%;
}

.form-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.form-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 32px 0;
}

/* 登录表单 */
.login-form {
  .el-form-item {
    margin-bottom: 20px;
  }
}

.input-icon {
  font-size: 18px;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.forgot-password {
  font-size: 13px;
  color: var(--primary-color);
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
}

.login-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  border-radius: var(--border-radius);
}

/* 分隔线 */
.divider {
  position: relative;
  text-align: center;
  margin: 24px 0;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background-color: var(--border-light-color);
  }
  
  span {
    position: relative;
    background-color: var(--bg-white);
    padding: 0 16px;
    font-size: 13px;
    color: var(--text-light);
  }
}

/* 第三方登录 */
.social-login {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.social-btn {
  flex: 1;
  height: 44px;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  background-color: var(--bg-white);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  
  .social-icon {
    font-size: 18px;
  }
  
  &:hover {
    border-color: var(--primary-color);
    background-color: var(--primary-light-color);
  }
  
  &.wechat:hover {
    border-color: #07c160;
    background-color: rgba(7, 193, 96, 0.1);
  }
  
  &.qq:hover {
    border-color: #12b7f5;
    background-color: rgba(18, 183, 245, 0.1);
  }
}

/* 注册链接 */
.register-link {
  text-align: center;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
  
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

/* 测试账号提示 */
.test-accounts {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  z-index: 1;
  
  .account-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
    color: var(--text-secondary);
    margin-top: 8px;
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1024px) {
  .login-container {
    grid-template-columns: 1fr;
    max-width: 480px;
  }
  
  .brand-section {
    display: none;
  }
  
  .form-section {
    padding: 40px 30px;
  }
  
  .test-accounts {
    position: relative;
    bottom: auto;
    transform: none;
    margin-top: 20px;
    padding: 0 20px;
  }
}

@media screen and (max-width: 480px) {
  .login-page {
    padding: 16px;
  }
  
  .form-section {
    padding: 30px 20px;
  }
  
  .form-title {
    font-size: 24px;
  }
  
  .social-login {
    flex-direction: column;
  }
}
</style>
