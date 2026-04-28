<template>
  <div class="home-page">
    <!-- 轮播图 -->
    <section class="banner-section">
      <el-carousel 
        :height="bannerHeight + 'px'" 
        :interval="4000"
        indicator-position="outside"
      >
        <el-carousel-item v-for="item in bannerList" :key="item.id">
          <div class="banner-item">
            <img :src="item.image" :alt="item.title" class="banner-image" />
            <div class="banner-overlay">
              <div class="container">
                <h2 class="banner-title">{{ item.title }}</h2>
                <p class="banner-desc">{{ item.description }}</p>
                <el-button type="primary" size="large" @click="goToSearch">
                  立即探索
                </el-button>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
      
      <!-- 搜索框 -->
      <div class="search-box">
        <div class="container">
          <div class="search-container">
            <div class="search-item">
              <span class="search-label">目的地</span>
              <el-input 
                v-model="searchForm.city" 
                placeholder="输入城市或民宿名称"
                clearable
              />
            </div>
            <div class="search-item">
              <span class="search-label">入住日期</span>
              <el-date-picker
                v-model="searchForm.checkInDate"
                type="date"
                placeholder="选择入住日期"
                :format="'yyyy-MM-dd'"
                :value-format="'yyyy-MM-dd'"
                :picker-options="checkInPickerOptions"
              />
            </div>
            <div class="search-item">
              <span class="search-label">退房日期</span>
              <el-date-picker
                v-model="searchForm.checkOutDate"
                type="date"
                placeholder="选择退房日期"
                :format="'yyyy-MM-dd'"
                :value-format="'yyyy-MM-dd'"
                :picker-options="checkOutPickerOptions"
              />
            </div>
            <div class="search-item search-btn-item">
              <el-button type="primary" size="large" class="search-btn" @click="handleSearch">
                搜索民宿
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 热门民宿推荐 -->
    <section class="section hot-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热门民宿推荐</h2>
          <p class="section-subtitle">精选优质民宿，为您的旅行增添色彩</p>
        </div>
        <div class="hot-list">
          <HomestayCard 
            v-for="homestay in hotHomestays" 
            :key="homestay.id"
            :homestay="homestay"
            @toggleFavorite="handleToggleFavorite"
          />
        </div>
        <div class="section-more">
          <el-button type="primary" plain @click="goToSearch">
            查看更多民宿
            <span class="arrow">→</span>
          </el-button>
        </div>
      </div>
    </section>
    
    <!-- 地区分类 -->
    <section class="section category-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热门目的地</h2>
          <p class="section-subtitle">探索全国各地特色民宿</p>
        </div>
        <div class="category-grid">
          <div 
            v-for="category in categoryList" 
            :key="category.id"
            class="category-item card"
            @click="searchByCity(category.name)"
          >
            <div class="category-image">
              <img :src="category.image" :alt="category.name" />
              <div class="category-overlay">
                <h3 class="category-name">{{ category.name }}</h3>
                <p class="category-count">{{ category.count }}套民宿</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 特色房源 -->
    <section class="section featured-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">特色房源</h2>
          <p class="section-subtitle">发现独特的住宿体验</p>
        </div>
        <div class="featured-list">
          <HomestayCard 
            v-for="homestay in featuredHomestays" 
            :key="homestay.id"
            :homestay="homestay"
            @toggleFavorite="handleToggleFavorite"
          />
        </div>
      </div>
    </section>
    
    <!-- 入住攻略 -->
    <section class="section guide-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">入住攻略</h2>
          <p class="section-subtitle">了解民宿入住小贴士</p>
        </div>
        <div class="guide-grid">
          <div 
            v-for="guide in guideList" 
            :key="guide.id"
            class="guide-item card"
          >
            <div class="guide-image">
              <img :src="guide.image" :alt="guide.title" />
            </div>
            <div class="guide-content">
              <h3 class="guide-title">{{ guide.title }}</h3>
              <p class="guide-desc">{{ guide.description }}</p>
              <div class="guide-footer">
                <span class="guide-author">{{ guide.author }}</span>
                <span class="guide-date">{{ guide.date }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 数据统计展示 -->
    <section class="section stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">300+</div>
            <div class="stat-label">优质民宿</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">热门城市</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">10000+</div>
            <div class="stat-label">满意用户</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">99%</div>
            <div class="stat-label">好评率</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import HomestayCard from '@/components/HomestayCard.vue'
import { homeApi } from '@/api'

export default {
  name: 'Home',
  components: {
    HomestayCard
  },
  data() {
    const today = new Date()
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    
    return {
      // 轮播图高度
      bannerHeight: 500,
      // 轮播图数据
      bannerList: [],
      // 热门民宿
      hotHomestays: [],
      // 地区分类
      categoryList: [],
      // 特色房源
      featuredHomestays: [],
      // 入住攻略
      guideList: [],
      // 搜索表单
      searchForm: {
        city: '',
        checkInDate: today.toISOString().split('T')[0],
        checkOutDate: tomorrow.toISOString().split('T')[0]
      }
    }
  },
  computed: {
    // 入住日期选择限制
    checkInPickerOptions() {
      return {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    },
    // 退房日期选择限制
    checkOutPickerOptions() {
      const vm = this
      return {
        disabledDate(time) {
          const checkInDate = vm.searchForm.checkInDate
          if (checkInDate) {
            const minDate = new Date(checkInDate)
            return time.getTime() < minDate.getTime()
          }
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    }
  },
  mounted() {
    this.initPage()
    this.handleResize()
    window.addEventListener('resize', this.handleResize)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    // 初始化页面数据
    async initPage() {
      try {
        // 获取轮播图
        const bannerRes = await homeApi.getBanner()
        this.bannerList = bannerRes.data
        
        // 获取热门民宿
        const hotRes = await homeApi.getHotHomestays()
        this.hotHomestays = hotRes.data
        
        // 获取地区分类
        const categoryRes = await homeApi.getCategories()
        this.categoryList = categoryRes.data
        
        // 获取特色房源
        const featuredRes = await homeApi.getFeatured()
        this.featuredHomestays = featuredRes.data
        
        // 获取入住攻略
        const guideRes = await homeApi.getGuides()
        this.guideList = guideRes.data
      } catch (error) {
        console.error('初始化首页数据失败:', error)
      }
    },
    // 处理窗口大小变化
    handleResize() {
      const width = window.innerWidth
      if (width < 768) {
        this.bannerHeight = 300
      } else if (width < 1024) {
        this.bannerHeight = 400
      } else {
        this.bannerHeight = 500
      }
    },
    // 跳转到搜索页面
    goToSearch() {
      this.$router.push('/homestays')
    },
    // 按城市搜索
    searchByCity(city) {
      this.$router.push({
        path: '/homestays',
        query: { city }
      })
    },
    // 处理搜索
    handleSearch() {
      const { city, checkInDate, checkOutDate } = this.searchForm
      this.$router.push({
        path: '/homestays',
        query: {
          city: city || undefined,
          checkInDate,
          checkOutDate
        }
      })
    },
    // 切换收藏
    handleToggleFavorite(id) {
      // 检查是否登录
      const token = localStorage.getItem('token')
      if (!token) {
        this.$message.warning('请先登录')
        this.$router.push({
          path: '/login',
          query: { redirect: this.$route.fullPath }
        })
        return
      }
      
      this.$message.success('收藏状态已更新')
    }
  }
}
</script>

<style scoped lang="scss">
.home-page {
  background-color: var(--bg-color);
}

/* ==================== 轮播图区域 ==================== */
.banner-section {
  position: relative;
}

.banner-item {
  position: relative;
  width: 100%;
  height: 100%;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 100%);
  display: flex;
  align-items: center;
}

.banner-title {
  font-size: 42px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: 16px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.banner-desc {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 24px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

/* 搜索框 */
.search-box {
  position: absolute;
  bottom: -40px;
  left: 0;
  right: 0;
  z-index: 10;
}

.search-container {
  background-color: var(--bg-white);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: var(--border-radius-xl);
  padding: 20px 30px;
  display: flex;
  gap: 20px;
  align-items: flex-end;
}

.search-item {
  flex: 1;
  min-width: 180px;
  
  .search-label {
    display: block;
    font-size: 13px;
    color: var(--text-secondary);
    margin-bottom: 6px;
    font-weight: 500;
  }
  
  .el-input,
  .el-date-editor {
    width: 100%;
  }
}

.search-btn-item {
  flex: none;
  width: 140px;
}

.search-btn {
  width: 100%;
  height: 40px;
  font-size: 15px;
  border-radius: var(--border-radius);
}

/* ==================== 通用区域样式 ==================== */
.section {
  padding: 80px 0;
  
  &:first-of-type {
    padding-top: 100px;
  }
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-size: 32px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.section-subtitle {
  font-size: 15px;
  color: var(--text-secondary);
}

.section-more {
  text-align: center;
  margin-top: 40px;
  
  .arrow {
    margin-left: 6px;
    transition: transform 0.3s ease;
  }
  
  .el-button:hover {
    .arrow {
      transform: translateX(4px);
    }
  }
}

/* ==================== 热门民宿区域 ==================== */
.hot-section {
  background-color: var(--bg-color);
}

.hot-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

/* ==================== 地区分类区域 ==================== */
.category-section {
  background-color: var(--bg-white);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.category-item {
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
}

.category-image {
  position: relative;
  height: 200px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
}

.category-item:hover .category-image img {
  transform: scale(1.1);
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 50%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
}

.category-name {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: 4px;
}

.category-count {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

/* ==================== 特色房源区域 ==================== */
.featured-section {
  background-color: var(--bg-color);
}

.featured-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

/* ==================== 入住攻略区域 ==================== */
.guide-section {
  background-color: var(--bg-white);
}

.guide-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.guide-item {
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
}

.guide-image {
  height: 180px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
}

.guide-item:hover .guide-image img {
  transform: scale(1.05);
}

.guide-content {
  padding: 20px;
}

.guide-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
  line-height: 1.4;
}

.guide-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.guide-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-light);
}

/* ==================== 数据统计区域 ==================== */
.stats-section {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover-color) 100%);
  padding: 60px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  text-align: center;
}

.stat-item {
  .stat-number {
    font-size: 48px;
    font-weight: bold;
    color: var(--text-white);
    margin-bottom: 8px;
  }
  
  .stat-label {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.9);
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .hot-list,
  .featured-list {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .guide-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media screen and (max-width: 1024px) {
  .section {
    padding: 50px 0;
    
    &:first-of-type {
      padding-top: 80px;
    }
  }
  
  .section-title {
    font-size: 26px;
  }
  
  .search-container {
    flex-wrap: wrap;
    padding: 16px 20px;
  }
  
  .search-item {
    min-width: calc(50% - 10px);
  }
  
  .search-btn-item {
    width: 100%;
  }
  
  .banner-title {
    font-size: 32px;
  }
  
  .banner-desc {
    font-size: 16px;
  }
  
  .hot-list,
  .featured-list {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .guide-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .section {
    padding: 40px 0;
    
    &:first-of-type {
      padding-top: 60px;
    }
  }
  
  .section-header {
    margin-bottom: 32px;
  }
  
  .section-title {
    font-size: 22px;
  }
  
  .section-subtitle {
    font-size: 14px;
  }
  
  .banner-title {
    font-size: 24px;
  }
  
  .banner-desc {
    font-size: 14px;
  }
  
  .search-box {
    position: static;
    padding: 20px;
    background-color: var(--bg-white);
  }
  
  .search-container {
    flex-direction: column;
    gap: 16px;
    box-shadow: none;
    border-radius: var(--border-radius-lg);
    background-color: var(--bg-light);
  }
  
  .search-item {
    width: 100%;
    min-width: auto;
  }
  
  .search-btn-item {
    width: 100%;
  }
  
  .hot-list,
  .featured-list,
  .category-grid,
  .guide-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  
  .stat-number {
    font-size: 36px;
  }
  
  .stat-label {
    font-size: 14px;
  }
}
</style>
