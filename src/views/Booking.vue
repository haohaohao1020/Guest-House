<template>
  <div class="booking-page page-container">
    <div class="container">
      <!-- 步骤导航 -->
      <div class="steps-nav">
        <el-steps :active="1" finish-status="success" align-center>
          <el-step title="选择民宿" />
          <el-step title="填写信息" />
          <el-step title="完成预订" />
        </el-steps>
      </div>
      
      <div class="booking-content">
        <!-- 左侧表单区域 -->
        <div class="form-section">
          <!-- 民宿信息卡片 -->
          <div class="homestay-info-card card">
            <div class="homestay-info">
              <div class="homestay-image">
                <img :src="homestay.images?.[0]" :alt="homestay.name" />
              </div>
              <div class="homestay-detail">
                <h3 class="homestay-name">{{ homestay.name }}</h3>
                <div class="homestay-meta">
                  <span class="meta-item">
                    <span>📍</span>
                    {{ homestay.location }}
                  </span>
                </div>
                <div class="room-info">
                  <span class="room-type">{{ bookingForm.roomType }}</span>
                  <span class="date-range">
                    {{ bookingForm.checkInDate }} 至 {{ bookingForm.checkOutDate }}
                  </span>
                  <span class="nights">共 {{ bookingForm.nights }} 晚</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 入住人信息 -->
          <div class="form-card card">
            <h3 class="form-title">入住人信息</h3>
            
            <el-form 
              :model="bookingForm" 
              :rules="rules" 
              ref="bookingFormRef"
              label-width="100px"
              class="booking-form"
            >
              <!-- 入住人姓名 -->
              <el-form-item label="入住人姓名" prop="guestName">
                <el-input 
                  v-model="bookingForm.guestName" 
                  placeholder="请输入入住人真实姓名"
                  maxlength="20"
                />
                <div class="form-tip">请填写入住人的真实姓名，需与身份证一致</div>
              </el-form-item>
              
              <!-- 联系电话 -->
              <el-form-item label="联系电话" prop="guestPhone">
                <el-input 
                  v-model="bookingForm.guestPhone" 
                  placeholder="请输入联系电话"
                  maxlength="11"
                />
              </el-form-item>
              
              <!-- 身份证号 -->
              <el-form-item label="身份证号" prop="guestIdCard">
                <el-input 
                  v-model="bookingForm.guestIdCard" 
                  placeholder="请输入身份证号码"
                  maxlength="18"
                />
              </el-form-item>
              
              <!-- 入住人数 -->
              <el-form-item label="入住人数">
                <div class="guests-selector">
                  <el-button 
                    :disabled="bookingForm.guestsCount <= 1"
                    @click="bookingForm.guestsCount--"
                  >-</el-button>
                  <span class="guests-number">{{ bookingForm.guestsCount }}</span>
                  <el-button 
                    :disabled="bookingForm.guestsCount >= maxGuests"
                    @click="bookingForm.guestsCount++"
                  >+</el-button>
                  <span class="guests-unit">人</span>
                </div>
                <div class="form-tip">最多可住 {{ maxGuests }} 人</div>
              </el-form-item>
              
              <!-- 备注 -->
              <el-form-item label="特殊要求">
                <el-input 
                  v-model="bookingForm.remark" 
                  type="textarea"
                  :rows="3"
                  placeholder="请输入特殊要求（选填），如：需要无烟房、加床等"
                  maxlength="200"
                  show-word-limit
                />
              </el-form-item>
              
              <!-- 发票信息 -->
              <el-form-item label="是否需要发票">
                <el-switch 
                  v-model="needInvoice"
                  active-text="是"
                  inactive-text="否"
                />
              </el-form-item>
              
              <!-- 发票信息表单 -->
              <div v-if="needInvoice" class="invoice-section">
                <el-form-item label="发票类型">
                  <el-radio-group v-model="invoiceForm.type">
                    <el-radio label="personal">个人</el-radio>
                    <el-radio label="company">单位</el-radio>
                  </el-radio-group>
                </el-form-item>
                
                <el-form-item 
                  v-if="invoiceForm.type === 'company'" 
                  label="发票抬头"
                >
                  <el-input 
                    v-model="invoiceForm.title" 
                    placeholder="请输入发票抬头"
                  />
                </el-form-item>
                
                <el-form-item 
                  v-if="invoiceForm.type === 'company'" 
                  label="纳税人识别号"
                >
                  <el-input 
                    v-model="invoiceForm.taxNumber" 
                    placeholder="请输入纳税人识别号"
                  />
                </el-form-item>
                
                <el-form-item label="邮箱">
                  <el-input 
                    v-model="invoiceForm.email" 
                    placeholder="请输入接收电子发票的邮箱"
                  />
                </el-form-item>
              </div>
            </el-form>
          </div>
          
          <!-- 预订须知 -->
          <div class="notice-card card">
            <h3 class="form-title">预订须知</h3>
            <div class="notice-content">
              <div class="notice-item">
                <span class="notice-icon">📅</span>
                <div class="notice-text">
                  <h4>入住与退房</h4>
                  <p>入住时间：{{ homestay.checkInTime || '14:00' }}后</p>
                  <p>退房时间：{{ homestay.checkOutTime || '12:00' }}前</p>
                </div>
              </div>
              <div class="notice-item">
                <span class="notice-icon">💰</span>
                <div class="notice-text">
                  <h4>支付说明</h4>
                  <p>支付成功后，订单即生效</p>
                  <p>支持微信、支付宝等多种支付方式</p>
                </div>
              </div>
              <div class="notice-item">
                <span class="notice-icon">📝</span>
                <div class="notice-text">
                  <h4>取消政策</h4>
                  <p>{{ homestay.cancellationPolicy || '入住前7天可免费取消，入住前3-7天取消收取房费的30%，入住前3天内取消收取房费的50%' }}</p>
                </div>
              </div>
              <div class="notice-item">
                <span class="notice-icon">⚠️</span>
                <div class="notice-text">
                  <h4>注意事项</h4>
                  <p>请携带有效身份证件办理入住</p>
                  <p>禁止在房间内从事违法活动</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 右侧订单摘要 -->
        <div class="summary-section">
          <div class="summary-card card sticky">
            <h3 class="summary-title">订单摘要</h3>
            
            <!-- 费用明细 -->
            <div class="price-summary">
              <div class="price-item">
                <span>房费 ({{ bookingForm.nights }} 晚)</span>
                <span>¥{{ roomPrice * bookingForm.nights }}</span>
              </div>
              <div class="price-item">
                <span>清洁费</span>
                <span>¥{{ cleaningFee }}</span>
              </div>
              <div class="price-item">
                <span>服务费</span>
                <span>¥{{ serviceFee }}</span>
              </div>
              <div v-if="discount > 0" class="price-item discount">
                <span>优惠折扣</span>
                <span>-¥{{ discount }}</span>
              </div>
            </div>
            
            <!-- 优惠券 -->
            <div class="coupon-section">
              <div class="coupon-input">
                <el-input 
                  v-model="couponCode" 
                  placeholder="输入优惠码"
                  clearable
                />
                <el-button 
                  type="primary"
                  :disabled="!couponCode"
                  @click="applyCoupon"
                >
                  使用
                </el-button>
              </div>
              <div v-if="discount > 0" class="coupon-success">
                <span>✅</span>
                已使用优惠码，立减 ¥{{ discount }}
              </div>
            </div>
            
            <!-- 总计 -->
            <div class="total-section">
              <div class="total-row">
                <span class="total-label">合计</span>
                <span class="total-price">¥{{ totalPrice }}</span>
              </div>
              <div class="total-tip">
                已含税费
              </div>
            </div>
            
            <!-- 服务保障 -->
            <div class="guarantee-section">
              <div class="guarantee-item">
                <span>🔒</span>
                <span>安全支付保障</span>
              </div>
              <div class="guarantee-item">
                <span>📋</span>
                <span>订单即时确认</span>
              </div>
              <div class="guarantee-item">
                <span>💰</span>
                <span>低价保障</span>
              </div>
            </div>
            
            <!-- 同意条款 -->
            <div class="agreement-section">
              <el-checkbox v-model="agreeTerms">
                我已阅读并同意
                <span class="link-text" @click="showTerms = true">《用户服务协议》</span>
                和
                <span class="link-text" @click="showPrivacy = true">《隐私政策》</span>
              </el-checkbox>
            </div>
            
            <!-- 提交按钮 -->
            <el-button 
              type="primary" 
              size="large" 
              class="submit-button"
              :loading="submitting"
              :disabled="!agreeTerms"
              @click="handleSubmit"
            >
              立即支付 ¥{{ totalPrice }}
            </el-button>
            
            <!-- 支付方式提示 -->
            <div class="payment-tips">
              <span>支持支付方式：</span>
              <span class="payment-icon">💳</span>
              <span class="payment-icon">💚</span>
              <span class="payment-icon">💙</span>
            </div>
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
        
        <h4>第四条 取消与退款</h4>
        <p>4.1 用户取消订单应按照预订页面显示的取消政策执行。</p>
        <p>4.2 退款将在取消申请审核通过后，原路退回用户支付账户。</p>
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
import { homestayApi, orderApi } from '@/api'

export default {
  name: 'Booking',
  data() {
    return {
      // 加载状态
      loading: false,
      submitting: false,
      // 民宿信息
      homestay: {},
      // 表单引用
      bookingFormRef: null,
      // 预订表单
      bookingForm: {
        roomType: '',
        checkInDate: '',
        checkOutDate: '',
        nights: 1,
        guestsCount: 1,
        guestName: '',
        guestPhone: '',
        guestIdCard: '',
        remark: ''
      },
      // 表单验证规则
      rules: {
        guestName: [
          { required: true, message: '请输入入住人姓名', trigger: 'blur' },
          { min: 2, max: 20, message: '姓名长度在2-20个字符', trigger: 'blur' }
        ],
        guestPhone: [
          { required: true, message: '请输入联系电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ],
        guestIdCard: [
          { required: true, message: '请输入身份证号', trigger: 'blur' },
          { 
            pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, 
            message: '请输入正确的身份证号', 
            trigger: 'blur' 
          }
        ]
      },
      // 发票相关
      needInvoice: false,
      invoiceForm: {
        type: 'personal',
        title: '',
        taxNumber: '',
        email: ''
      },
      // 优惠券
      couponCode: '',
      discount: 0,
      // 费用
      roomPrice: 0,
      cleaningFee: 50,
      serviceFee: 30,
      // 协议弹窗
      showTerms: false,
      showPrivacy: false,
      agreeTerms: false
    }
  },
  computed: {
    // 最多可住人数
    maxGuests() {
      return this.homestay.maxGuests || 4
    },
    // 总价计算
    totalPrice() {
      const basePrice = this.roomPrice * this.bookingForm.nights + this.cleaningFee + this.serviceFee
      return Math.max(0, basePrice - this.discount)
    }
  },
  created() {
    this.initFromQuery()
  },
  mounted() {
    this.fetchHomestayDetail()
  },
  methods: {
    // 从URL参数初始化
    initFromQuery() {
      const { query } = this.$route
      
      if (query.roomType) {
        this.bookingForm.roomType = query.roomType
      }
      if (query.checkInDate) {
        this.bookingForm.checkInDate = query.checkInDate
      }
      if (query.checkOutDate) {
        this.bookingForm.checkOutDate = query.checkOutDate
      }
      if (query.nights) {
        this.bookingForm.nights = parseInt(query.nights)
      }
      if (query.guests) {
        this.bookingForm.guestsCount = parseInt(query.guests)
      }
      if (query.price) {
        this.roomPrice = parseInt(query.price)
      }
    },
    // 获取民宿详情
    async fetchHomestayDetail() {
      this.loading = true
      
      try {
        const id = this.$route.params.id
        const res = await homestayApi.getDetail(id)
        this.homestay = res.data
        
        // 如果没有从参数获取价格，使用民宿价格
        if (!this.roomPrice) {
          this.roomPrice = res.data.price || 399
        }
      } catch (error) {
        console.error('获取民宿详情失败:', error)
        this.$message.error('获取民宿详情失败')
      } finally {
        this.loading = false
      }
    },
    // 应用优惠券
    applyCoupon() {
      if (this.couponCode.toUpperCase() === 'NEWUSER') {
        this.discount = 50
        this.$message.success('优惠券使用成功！立减50元')
      } else {
        this.$message.warning('无效的优惠码')
        this.discount = 0
      }
    },
    // 提交订单
    async handleSubmit() {
      // 验证表单
      const valid = await this.$refs.bookingFormRef.validate().catch(() => false)
      if (!valid) {
        return
      }
      
      // 检查是否同意协议
      if (!this.agreeTerms) {
        this.$message.warning('请先阅读并同意用户服务协议')
        return
      }
      
      this.submitting = true
      
      try {
        const orderData = {
          homestayId: this.$route.params.id,
          homestayName: this.homestay.name,
          homestayImage: this.homestay.images?.[0],
          roomType: this.bookingForm.roomType,
          checkInDate: this.bookingForm.checkInDate,
          checkOutDate: this.bookingForm.checkOutDate,
          nights: this.bookingForm.nights,
          price: this.roomPrice,
          totalAmount: this.roomPrice * this.bookingForm.nights,
          cleaningFee: this.cleaningFee,
          serviceFee: this.serviceFee,
          discount: this.discount,
          finalAmount: this.totalPrice,
          guestName: this.bookingForm.guestName,
          guestPhone: this.bookingForm.guestPhone,
          guestIdCard: this.bookingForm.guestIdCard,
          guestsCount: this.bookingForm.guestsCount,
          remark: this.bookingForm.remark,
          needInvoice: this.needInvoice,
          invoiceInfo: this.needInvoice ? this.invoiceForm : null
        }
        
        const res = await orderApi.create(orderData)
        
        this.$message.success('订单创建成功！')
        
        // 跳转到订单详情或订单列表
        this.$router.push({
          path: '/profile/orders',
          query: { status: 'pending' }
        })
      } catch (error) {
        console.error('创建订单失败:', error)
        this.$message.error('创建订单失败，请稍后重试')
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.booking-page {
  background-color: var(--bg-color);
}

/* 步骤导航 */
.steps-nav {
  background-color: var(--bg-white);
  padding: 24px 0;
  margin-bottom: 24px;
  border-radius: var(--border-radius-lg);
}

/* 主要内容区域 */
.booking-content {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 民宿信息卡片 */
.homestay-info-card {
  padding: 20px;
}

.homestay-info {
  display: flex;
  gap: 20px;
}

.homestay-image {
  width: 160px;
  height: 120px;
  border-radius: var(--border-radius);
  overflow: hidden;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.homestay-detail {
  flex: 1;
}

.homestay-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.4;
}

.homestay-meta {
  margin-bottom: 12px;
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: var(--text-secondary);
    
    span:first-child {
      font-size: 14px;
    }
  }
}

.room-info {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  
  .room-type,
  .date-range,
  .nights {
    font-size: 13px;
    color: var(--text-secondary);
    padding: 4px 12px;
    background-color: var(--bg-white);
    border-radius: 4px;
  }
}

/* 表单卡片 */
.form-card {
  padding: 24px;
}

.form-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 24px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light-color);
}

.booking-form {
  :deep(.el-form-item) {
    margin-bottom: 20px;
  }
  
  :deep(.el-form-item__label) {
    font-weight: 500;
    color: var(--text-primary);
  }
}

.form-tip {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 6px;
}

/* 入住人数选择器 */
.guests-selector {
  display: flex;
  align-items: center;
  gap: 12px;
  
  .el-button {
    width: 32px;
    height: 32px;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .guests-number {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    min-width: 30px;
    text-align: center;
  }
  
  .guests-unit {
    font-size: 14px;
    color: var(--text-secondary);
  }
}

/* 发票区域 */
.invoice-section {
  padding: 16px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  margin-top: -8px;
}

/* 预订须知 */
.notice-card {
  padding: 24px;
}

.notice-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.notice-item {
  display: flex;
  gap: 12px;
}

.notice-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.notice-text {
  h4 {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin: 0 0 6px 0;
  }
  
  p {
    font-size: 13px;
    color: var(--text-secondary);
    margin: 0 0 4px 0;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

/* 右侧订单摘要 */
.summary-section {
  .sticky {
    position: sticky;
    top: 84px;
  }
}

.summary-card {
  padding: 24px;
}

.summary-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 20px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light-color);
}

/* 费用明细 */
.price-summary {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-light-color);
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 12px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &.discount {
    color: var(--accent-color);
  }
}

/* 优惠券 */
.coupon-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-light-color);
}

.coupon-input {
  display: flex;
  gap: 10px;
}

.coupon-success {
  margin-top: 10px;
  font-size: 13px;
  color: var(--primary-color);
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 总计 */
.total-section {
  margin-bottom: 20px;
  padding: 16px;
  background-color: var(--primary-light-color);
  border-radius: var(--border-radius);
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  
  .total-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
  }
  
  .total-price {
    font-size: 24px;
    font-weight: bold;
    color: var(--accent-color);
  }
}

.total-tip {
  font-size: 12px;
  color: var(--text-light);
}

/* 服务保障 */
.guarantee-section {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 12px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
}

.guarantee-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  
  span:first-child {
    font-size: 14px;
  }
}

/* 协议 */
.agreement-section {
  margin-bottom: 20px;
  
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
}

/* 提交按钮 */
.submit-button {
  width: 100%;
  height: 50px;
  font-size: 16px;
  border-radius: var(--border-radius);
  margin-bottom: 16px;
}

/* 支付方式提示 */
.payment-tips {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-light);
  
  .payment-icon {
    font-size: 16px;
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

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .booking-content {
    grid-template-columns: 1fr;
  }
  
  .summary-section {
    order: -1;
    
    .sticky {
      position: static;
    }
  }
}

@media screen and (max-width: 768px) {
  .steps-nav {
    padding: 16px 0;
    margin-bottom: 16px;
  }
  
  .homestay-info {
    flex-direction: column;
  }
  
  .homestay-image {
    width: 100%;
    height: 180px;
  }
  
  .form-card,
  .notice-card,
  .summary-card {
    padding: 16px;
  }
  
  .booking-form {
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
}
</style>
