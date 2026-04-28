<template>
  <div class="favorites-page">
    <div class="page-header">
      <h2 class="page-title">我的收藏</h2>
      <span class="favorite-count">共 {{ totalCount }} 套民宿</span>
    </div>
    
    <!-- 收藏列表 -->
    <div class="favorite-list" v-loading="loading">
      <template v-if="favoriteList.length > 0">
        <div 
          v-for="item in favoriteList" 
          :key="item.id"
          class="favorite-item card"
        >
          <div class="item-content" @click="goToDetail(item.homestayId)">
            <div class="item-image">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <div class="item-location">
                <span>📍</span>
                <span>{{ item.location }}</span>
              </div>
              <div class="item-rating">
                <el-rate 
                  v-model="item.rating" 
                  disabled 
                  :max="5"
                  :show-text="false"
                  size="small"
                />
                <span class="rating-value">{{ item.rating }}分</span>
              </div>
              <div class="item-price">
                <span class="current-price">¥{{ item.price }}</span>
                <span class="unit">/晚</span>
              </div>
            </div>
          </div>
          <div class="item-actions">
            <el-button type="primary" size="small" @click="goToDetail(item.homestayId)">
              查看详情
            </el-button>
            <el-button 
              type="danger" 
              size="small"
              plain
              @click="removeFavorite(item)"
            >
              取消收藏
            </el-button>
            <div class="add-time">
              收藏于 {{ item.createTime }}
            </div>
          </div>
        </div>
      </template>
      
      <!-- 空状态 -->
      <div v-else class="empty-state">
        <el-empty description="您还没有收藏任何民宿">
          <el-button type="primary" @click="goToHomestays">
            去逛逛
          </el-button>
        </el-empty>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination-section" v-if="pagination.total > 0">
      <el-pagination
        background
        layout="total, prev, pager, next"
        :total="pagination.total"
        :page-size="pagination.pageSize"
        :current-page="pagination.page"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script>
import { userApi } from '@/api'

export default {
  name: 'Favorites',
  data() {
    return {
      // 加载状态
      loading: false,
      // 收藏列表
      favoriteList: [],
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  computed: {
    // 总收藏数
    totalCount() {
      return this.pagination.total
    }
  },
  created() {
    this.loadFavorites()
  },
  methods: {
    // 加载收藏列表
    async loadFavorites() {
      this.loading = true
      
      try {
        const res = await userApi.getFavorites()
        this.favoriteList = res.data
        this.pagination.total = res.data.length
      } catch (error) {
        console.error('加载收藏列表失败:', error)
        this.$message.error('加载收藏列表失败')
      } finally {
        this.loading = false
      }
    },
    // 分页变化
    handlePageChange(page) {
      this.pagination.page = page
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    // 跳转到详情页
    goToDetail(id) {
      this.$router.push(`/homestays/${id}`)
    },
    // 取消收藏
    removeFavorite(item) {
      this.$confirm('确定要取消收藏吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await userApi.removeFavorite(item.id)
          this.$message.success('已取消收藏')
          this.loadFavorites()
        } catch (error) {
          this.$message.error('取消收藏失败')
        }
      }).catch(() => {})
    },
    // 跳转民宿列表
    goToHomestays() {
      this.$router.push('/homestays')
    }
  }
}
</script>

<style scoped lang="scss">
.favorites-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 页面头部 */
.page-header {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 8px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.favorite-count {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 收藏列表 */
.favorite-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.favorite-item {
  overflow: hidden;
}

/* 收藏内容 */
.item-content {
  display: flex;
  gap: 16px;
  padding: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: var(--bg-light);
  }
}

.item-image {
  width: 160px;
  height: 120px;
  border-radius: var(--border-radius);
  overflow: hidden;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
}

.item-content:hover .item-image img {
  transform: scale(1.05);
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-name {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-primary);
  margin: 0;
  
  &:hover {
    color: var(--primary-color);
  }
}

.item-location {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-secondary);
}

.item-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  
  .rating-value {
    font-size: 13px;
    color: var(--secondary-color);
    font-weight: 500;
  }
}

.item-price {
  margin-top: auto;
  
  .current-price {
    font-size: 20px;
    font-weight: bold;
    color: var(--accent-color);
  }
  
  .unit {
    font-size: 13px;
    color: var(--text-light);
  }
}

/* 操作区域 */
.item-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background-color: var(--bg-light);
  border-top: 1px solid var(--border-light-color);
  flex-wrap: wrap;
}

.add-time {
  margin-left: auto;
  font-size: 12px;
  color: var(--text-light);
}

/* 空状态 */
.empty-state {
  padding: 60px 0;
  text-align: center;
}

/* 分页 */
.pagination-section {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 768px) {
  .item-content {
    flex-direction: column;
    gap: 12px;
  }
  
  .item-image {
    width: 100%;
    height: 180px;
  }
  
  .item-actions {
    flex-direction: column;
    align-items: stretch;
    
    .el-button {
      width: 100%;
    }
    
    .add-time {
      margin-left: 0;
      text-align: center;
      order: -1;
      margin-bottom: 8px;
    }
  }
}
</style>
