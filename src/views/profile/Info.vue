<template>
  <div class="info-page">
    <div class="page-header">
      <h2 class="page-title">个人资料</h2>
    </div>
    
    <div class="info-content">
      <!-- 头像设置 -->
      <div class="avatar-section card">
        <h3 class="section-title">头像设置</h3>
        <div class="avatar-content">
          <div class="avatar-preview">
            <el-avatar :size="100" :src="userInfo.avatar">
              <span class="avatar-text">{{ userInfo.nickname?.charAt(0) }}</span>
            </el-avatar>
            <div class="avatar-actions">
              <el-button type="primary" size="small" @click="uploadAvatar">
                更换头像
              </el-button>
              <input 
                type="file" 
                ref="avatarInput"
                accept="image/*"
                style="display: none"
                @change="handleAvatarChange"
              />
            </div>
          </div>
          <div class="avatar-tips">
            <p>支持 JPG、PNG 格式，文件大小不超过 2MB</p>
            <p>建议使用 200x200 像素的图片</p>
          </div>
        </div>
      </div>
      
      <!-- 基本信息 -->
      <div class="basic-section card">
        <h3 class="section-title">基本信息</h3>
        <el-form 
          :model="infoForm" 
          :rules="rules" 
          ref="infoFormRef"
          label-width="100px"
          class="info-form"
        >
          <el-form-item label="用户名" prop="username">
            <el-input 
              v-model="infoForm.username" 
              placeholder="请输入用户名"
              disabled
            />
            <div class="form-tip">用户名不可修改</div>
          </el-form-item>
          
          <el-form-item label="昵称" prop="nickname">
            <el-input 
              v-model="infoForm.nickname" 
              placeholder="请输入昵称"
              maxlength="20"
              show-word-limit
            />
          </el-form-item>
          
          <el-form-item label="手机号" prop="phone">
            <div class="phone-input">
              <el-input 
                v-model="infoForm.phone" 
                placeholder="请输入手机号"
                disabled
                style="flex: 1"
              />
              <el-button type="primary" plain size="small">
                更换手机号
              </el-button>
            </div>
          </el-form-item>
          
          <el-form-item label="邮箱" prop="email">
            <el-input 
              v-model="infoForm.email" 
              placeholder="请输入邮箱"
            />
            <div class="form-tip">用于接收订单通知和找回密码</div>
          </el-form-item>
          
          <el-form-item label="性别">
            <el-radio-group v-model="infoForm.gender">
              <el-radio label="male">男</el-radio>
              <el-radio label="female">女</el-radio>
              <el-radio label="secret">保密</el-radio>
            </el-radio-group>
          </el-form-item>
          
          <el-form-item label="生日">
            <el-date-picker
              v-model="infoForm.birthday"
              type="date"
              placeholder="选择日期"
              :format="'yyyy-MM-dd'"
              :value-format="'yyyy-MM-dd'"
              style="width: 100%"
            />
          </el-form-item>
          
          <el-form-item label="个人简介">
            <el-input
              v-model="infoForm.bio"
              type="textarea"
              :rows="3"
              placeholder="介绍一下自己吧（选填）"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
          
          <el-form-item>
            <el-button 
              type="primary" 
              :loading="saving"
              @click="saveInfo"
            >
              保存修改
            </el-button>
            <el-button @click="resetForm">
              重置
            </el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <!-- 账号安全 -->
      <div class="security-section card">
        <h3 class="section-title">账号安全</h3>
        <div class="security-list">
          <div class="security-item">
            <div class="security-info">
              <span class="security-icon">🔐</span>
              <div class="security-detail">
                <span class="security-title">登录密码</span>
                <span class="security-desc">定期修改密码可以保护账户安全</span>
              </div>
            </div>
            <el-button type="primary" plain size="small" @click="showPasswordDialog = true">
              修改密码
            </el-button>
          </div>
          
          <div class="security-item">
            <div class="security-info">
              <span class="security-icon">📱</span>
              <div class="security-detail">
                <span class="security-title">绑定手机</span>
                <span class="security-desc">已绑定：{{ maskPhone }}</span>
              </div>
            </div>
            <el-button type="primary" plain size="small">
              更换
            </el-button>
          </div>
          
          <div class="security-item">
            <div class="security-info">
              <span class="security-icon">📧</span>
              <div class="security-detail">
                <span class="security-title">绑定邮箱</span>
                <span class="security-desc" v-if="infoForm.email">
                  已绑定：{{ maskEmail }}
                </span>
                <span class="security-desc" v-else>
                  未绑定邮箱，建议绑定以保障账户安全
                </span>
              </div>
            </div>
            <el-button type="primary" plain size="small" v-if="!infoForm.email">
              绑定
            </el-button>
            <el-button type="primary" plain size="small" v-else>
              更换
            </el-button>
          </div>
          
          <div class="security-item">
            <div class="security-info">
              <span class="security-icon">🔔</span>
              <div class="security-detail">
                <span class="security-title">消息通知</span>
                <span class="security-desc">管理您的推送通知设置</span>
              </div>
            </div>
            <el-switch v-model="notificationEnabled" />
          </div>
        </div>
      </div>
    </div>
    
    <!-- 修改密码弹窗 -->
    <el-dialog
      title="修改密码"
      :visible.sync="showPasswordDialog"
      width="480px"
      :close-on-click-modal="false"
    >
      <el-form 
        :model="passwordForm" 
        :rules="passwordRules" 
        ref="passwordFormRef"
        label-width="100px"
      >
        <el-form-item label="原密码" prop="oldPassword">
          <el-input 
            v-model="passwordForm.oldPassword" 
            type="password"
            placeholder="请输入原密码"
            show-password
          />
        </el-form-item>
        
        <el-form-item label="新密码" prop="newPassword">
          <el-input 
            v-model="passwordForm.newPassword" 
            type="password"
            placeholder="请输入新密码"
            show-password
          />
          <div class="form-tip">6-20个字符，建议包含字母、数字和特殊字符</div>
        </el-form-item>
        
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input 
            v-model="passwordForm.confirmPassword" 
            type="password"
            placeholder="请再次输入新密码"
            show-password
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showPasswordDialog = false">
          取消
        </el-button>
        <el-button 
          type="primary" 
          :loading="changingPassword"
          @click="changePassword"
        >
          确认修改
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { userApi } from '@/api'

export default {
  name: 'Info',
  data() {
    return {
      // 加载状态
      saving: false,
      changingPassword: false,
      // 用户信息
      userInfo: {},
      // 个人信息表单
      infoForm: {
        username: '',
        nickname: '',
        phone: '',
        email: '',
        gender: 'secret',
        birthday: '',
        bio: ''
      },
      // 表单验证规则
      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        nickname: [
          { required: true, message: '请输入昵称', trigger: 'blur' },
          { min: 2, max: 20, message: '昵称长度在2-20个字符', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' }
        ],
        email: [
          { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
        ]
      },
      // 密码表单
      passwordForm: {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      // 密码验证规则
      passwordRules: {
        oldPassword: [
          { required: true, message: '请输入原密码', trigger: 'blur' }
        ],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在6-20个字符', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入新密码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (value !== this.passwordForm.newPassword) {
                callback(new Error('两次输入的密码不一致'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ]
      },
      // 密码弹窗
      showPasswordDialog: false,
      // 消息通知
      notificationEnabled: true
    }
  },
  computed: {
    // 手机号掩码
    maskPhone() {
      if (!this.infoForm.phone) return ''
      return this.infoForm.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
    },
    // 邮箱掩码
    maskEmail() {
      if (!this.infoForm.email) return ''
      const [name, domain] = this.infoForm.email.split('@')
      if (name.length <= 2) {
        return `${name}***@${domain}`
      }
      return `${name.substring(0, 2)}***@${domain}`
    }
  },
  created() {
    this.loadUserInfo()
  },
  methods: {
    // 加载用户信息
    loadUserInfo() {
      // 从localStorage获取用户信息
      const savedUserInfo = localStorage.getItem('userInfo')
      if (savedUserInfo) {
        this.userInfo = JSON.parse(savedUserInfo)
        // 填充表单
        this.infoForm.username = this.userInfo.username || ''
        this.infoForm.nickname = this.userInfo.nickname || ''
        this.infoForm.phone = this.userInfo.phone || ''
        this.infoForm.email = this.userInfo.email || ''
      }
    },
    // 上传头像
    uploadAvatar() {
      this.$refs.avatarInput.click()
    },
    // 处理头像选择
    handleAvatarChange(event) {
      const file = event.target.files[0]
      if (!file) return
      
      // 检查文件类型
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
      if (!allowedTypes.includes(file.type)) {
        this.$message.error('只支持 JPG、PNG 格式的图片')
        return
      }
      
      // 检查文件大小
      if (file.size > 2 * 1024 * 1024) {
        this.$message.error('文件大小不能超过 2MB')
        return
      }
      
      // 预览图片
      const reader = new FileReader()
      reader.onload = (e) => {
        this.userInfo.avatar = e.target.result
        this.$message.success('头像更换成功')
      }
      reader.readAsDataURL(file)
    },
    // 保存信息
    async saveInfo() {
      // 验证表单
      const valid = await this.$refs.infoFormRef.validate().catch(() => false)
      if (!valid) {
        return
      }
      
      this.saving = true
      
      try {
        await userApi.updateInfo(this.infoForm)
        
        // 更新localStorage中的用户信息
        const savedUserInfo = localStorage.getItem('userInfo')
        if (savedUserInfo) {
          const userInfo = JSON.parse(savedUserInfo)
          userInfo.nickname = this.infoForm.nickname
          userInfo.email = this.infoForm.email
          localStorage.setItem('userInfo', JSON.stringify(userInfo))
        }
        
        this.$message.success('保存成功')
      } catch (error) {
        console.error('保存信息失败:', error)
        this.$message.error('保存失败，请稍后重试')
      } finally {
        this.saving = false
      }
    },
    // 重置表单
    resetForm() {
      this.$refs.infoFormRef.resetFields()
      this.loadUserInfo()
    },
    // 修改密码
    async changePassword() {
      // 验证表单
      const valid = await this.$refs.passwordFormRef.validate().catch(() => false)
      if (!valid) {
        return
      }
      
      this.changingPassword = true
      
      try {
        // 模拟修改密码
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        this.$message.success('密码修改成功，请重新登录')
        
        // 关闭弹窗
        this.showPasswordDialog = false
        
        // 清除登录信息
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        
        // 跳转到登录页
        this.$router.push('/login')
      } catch (error) {
        console.error('修改密码失败:', error)
        this.$message.error('修改密码失败，请稍后重试')
      } finally {
        this.changingPassword = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.info-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 页面头部 */
.page-header {
  margin-bottom: 8px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 通用区块样式 */
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 20px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light-color);
}

/* 头像设置 */
.avatar-section {
  padding: 24px;
}

.avatar-content {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
}

.avatar-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.avatar-text {
  background-color: var(--primary-color);
  color: var(--text-white);
  font-size: 32px;
}

.avatar-tips {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  
  p {
    font-size: 13px;
    color: var(--text-light);
    margin: 0;
  }
}

/* 基本信息 */
.basic-section {
  padding: 24px;
}

.info-form {
  max-width: 500px;
}

.form-tip {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 6px;
}

.phone-input {
  display: flex;
  gap: 12px;
  align-items: center;
}

/* 账号安全 */
.security-section {
  padding: 24px;
}

.security-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.security-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
}

.security-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.security-icon {
  font-size: 24px;
}

.security-detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.security-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.security-desc {
  font-size: 12px;
  color: var(--text-light);
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 768px) {
  .avatar-section,
  .basic-section,
  .security-section {
    padding: 16px;
  }
  
  .avatar-content {
    flex-direction: column;
    gap: 20px;
  }
  
  .avatar-tips {
    padding-top: 0;
  }
  
  .security-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    
    .el-button,
    .el-switch {
      width: 100%;
    }
  }
  
  .info-form {
    :deep(.el-form-item) {
      flex-direction: column;
      
      .el-form-item__label {
        text-align: left;
        margin-bottom: 8px;
      }
      
      .el-form-item__content {
        margin-left: 0 !important;
      }
    }
  }
  
  .phone-input {
    flex-direction: column;
    gap: 12px;
    
    .el-button {
      width: 100%;
    }
  }
}
</style>
