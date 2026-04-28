<template>
  <div class="review-management-page">
    <!-- 工具栏 -->
    <div class="toolbar card">
      <div class="toolbar-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索评价内容、用户名称"
          style="width: 240px"
          clearable
          @keyup.enter="searchReviews"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
        <el-select v-model="searchRating" placeholder="评分筛选" clearable style="width: 140px">
          <el-option label="全部评分" value="" />
          <el-option label="5星" value="5" />
          <el-option label="4星及以上" value="4" />
          <el-option label="3星及以下" value="3" />
        </el-select>
        <el-select v-model="searchStatus" placeholder="回复状态" clearable style="width: 140px">
          <el-option label="全部" value="" />
          <el-option label="已回复" value="replied" />
          <el-option label="待回复" value="pending" />
        </el-select>
        <el-button type="primary" @click="searchReviews">
          <i class="el-icon-search"></i>
          搜索
        </el-button>
        <el-button @click="resetSearch">
          <i class="el-icon-refresh"></i>
          重置
        </el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-item card">
        <span class="stat-label">总评价数</span>
        <span class="stat-value total">{{ pagination.total }}</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">待回复</span>
        <span class="stat-value pending">23</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">好评率</span>
        <span class="stat-value good">96.8%</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">平均评分</span>
        <span class="stat-value avg">4.85</span>
      </div>
    </div>
    
    <!-- 评价列表 -->
    <div class="table-section card" v-loading="loading">
      <el-table :data="reviewList" style="width: 100%" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="homestayName" label="民宿名称" min-width="150" show-overflow-tooltip />
        <el-table-column prop="userName" label="评价用户" width="100">
          <template slot-scope="scope">
            <div class="user-info">
              <el-avatar :size="28" :src="scope.row.userAvatar">
                {{ scope.row.userName?.charAt(0) }}
              </el-avatar>
              <span>{{ scope.row.userName }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="rating" label="评分" width="180">
          <template slot-scope="scope">
            <div class="rating-info">
              <el-rate v-model="scope.row.ratings.overall" disabled :max="5" size="small" />
              <span>{{ scope.row.ratings.overall }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="评价内容" min-width="250" show-overflow-tooltip>
          <template slot-scope="scope">
            <div class="review-content">
              <p>{{ scope.row.content }}</p>
              <div v-if="scope.row.images && scope.row.images.length > 0" class="review-images">
                <img 
                  v-for="(img, index) in scope.row.images.slice(0, 3)" 
                  :key="index"
                  :src="img"
                  class="review-thumb"
                />
                <span v-if="scope.row.images.length > 3" class="more-images">
                  +{{ scope.row.images.length - 3 }}
                </span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="reply" label="回复状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.reply ? 'success' : 'warning'" size="small">
              {{ scope.row.reply ? '已回复' : '待回复' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="评价时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">
              详情
            </el-button>
            <el-button 
              v-if="!scope.row.reply"
              type="text" 
              size="small"
              class="text-primary"
              @click="handleReply(scope.row)"
            >
              回复
            </el-button>
            <el-button 
              type="text" 
              size="small"
              class="text-danger"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          :page-size="pagination.pageSize"
          :current-page="pagination.page"
          :page-sizes="[10, 20, 50, 100]"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
    
    <!-- 回复弹窗 -->
    <el-dialog
      title="回复评价"
      :visible.sync="replyDialogVisible"
      width="500px"
    >
      <div class="reply-info" v-if="currentReview">
        <div class="review-summary">
          <div class="reviewer">
            <el-avatar :size="36" :src="currentReview.userAvatar">
              {{ currentReview.userName?.charAt(0) }}
            </el-avatar>
            <span class="reviewer-name">{{ currentReview.userName }}</span>
            <el-rate v-model="currentReview.ratings.overall" disabled :max="5" size="small" />
          </div>
          <div class="review-text">
            {{ currentReview.content }}
          </div>
        </div>
        
        <el-divider>房东回复</el-divider>
        
        <el-input
          v-model="replyContent"
          type="textarea"
          :rows="4"
          placeholder="请输入回复内容"
          maxlength="500"
          show-word-limit
        />
      </div>
      
      <template #footer>
        <el-button @click="replyDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitReply">
          提交回复
        </el-button>
      </template>
    </el-dialog>
    
    <!-- 评价详情弹窗 -->
    <el-dialog
      title="评价详情"
      :visible.sync="detailDialogVisible"
      width="600px"
    >
      <div class="review-detail" v-if="currentReview">
        <div class="review-header">
          <div class="reviewer-info">
            <el-avatar :size="48" :src="currentReview.userAvatar">
              {{ currentReview.userName?.charAt(0) }}
            </el-avatar>
            <div class="reviewer-detail">
              <span class="reviewer-name">{{ currentReview.userName }}</span>
              <span class="review-time">{{ currentReview.createTime }}</span>
            </div>
          </div>
          <div class="review-rating">
            <el-rate v-model="currentReview.ratings.overall" disabled :max="5" />
            <span class="rating-value">{{ currentReview.ratings.overall }}分</span>
          </div>
        </div>
        
        <div class="rating-detail">
          <div class="rating-item">
            <span class="rating-label">清洁度</span>
            <el-rate v-model="currentReview.ratings.cleanliness" disabled :max="5" size="small" />
            <span class="rating-score">{{ currentReview.ratings.cleanliness }}</span>
          </div>
          <div class="rating-item">
            <span class="rating-label">沟通</span>
            <el-rate v-model="currentReview.ratings.communication" disabled :max="5" size="small" />
            <span class="rating-score">{{ currentReview.ratings.communication }}</span>
          </div>
          <div class="rating-item">
            <span class="rating-label">位置</span>
            <el-rate v-model="currentReview.ratings.location" disabled :max="5" size="small" />
            <span class="rating-score">{{ currentReview.ratings.location }}</span>
          </div>
          <div class="rating-item">
            <span class="rating-label">性价比</span>
            <el-rate v-model="currentReview.ratings.value" disabled :max="5" size="small" />
            <span class="rating-score">{{ currentReview.ratings.value }}</span>
          </div>
        </div>
        
        <el-divider />
        
        <div class="review-content-detail">
          <h4 class="section-title">评价内容</h4>
          <p class="content-text">{{ currentReview.content }}</p>
          
          <div v-if="currentReview.images && currentReview.images.length > 0" class="images-section">
            <h4 class="section-title">评价图片</h4>
            <div class="images-grid">
              <img 
                v-for="(img, index) in currentReview.images" 
                :key="index"
                :src="img"
                class="review-image"
              />
            </div>
          </div>
        </div>
        
        <!-- 房东回复 -->
        <div v-if="currentReview.reply" class="reply-section">
          <div class="reply-header">
            <span class="reply-label">房东回复</span>
            <span class="reply-time">{{ currentReview.reply.createTime }}</span>
          </div>
          <p class="reply-content">{{ currentReview.reply.content }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { reviewData } from '@/mock/data'

export default {
  name: 'ReviewManagement',
  data() {
    return {
      // 加载状态
      loading: false,
      submitting: false,
      // 搜索条件
      searchKeyword: '',
      searchRating: '',
      searchStatus: '',
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      },
      // 评价列表
      reviewList: [],
      // 弹窗
      replyDialogVisible: false,
      detailDialogVisible: false,
      currentReview: null,
      replyContent: ''
    }
  },
  created() {
    this.loadReviews()
  },
  methods: {
    // 加载评价列表
    async loadReviews() {
      this.loading = true
      
      try {
        this.reviewList = reviewData.slice(0, 10)
        this.pagination.total = reviewData.length
      } catch (error) {
        console.error('加载评价列表失败:', error)
        this.$message.error('加载评价列表失败')
      } finally {
        this.loading = false
      }
    },
    // 搜索评价
    searchReviews() {
      this.pagination.page = 1
      this.loadReviews()
    },
    // 重置搜索
    resetSearch() {
      this.searchKeyword = ''
      this.searchRating = ''
      this.searchStatus = ''
      this.pagination.page = 1
      this.loadReviews()
    },
    // 分页变化
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadReviews()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.loadReviews()
    },
    // 查看详情
    handleView(row) {
      this.currentReview = row
      this.detailDialogVisible = true
    },
    // 回复评价
    handleReply(row) {
      this.currentReview = row
      this.replyContent = ''
      this.replyDialogVisible = true
    },
    // 提交回复
    async submitReply() {
      if (!this.replyContent.trim()) {
        this.$message.warning('请输入回复内容')
        return
      }
      
      this.submitting = true
      
      try {
        // 模拟提交
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        this.$message.success('回复成功')
        this.replyDialogVisible = false
        this.loadReviews()
      } catch (error) {
        console.error('提交回复失败:', error)
        this.$message.error('提交回复失败')
      } finally {
        this.submitting = false
      }
    },
    // 删除评价
    handleDelete(row) {
      this.$confirm('确定要删除该评价吗？此操作不可恢复！', '警告', {
        type: 'warning'
      }).then(() => {
        this.$message.success('删除成功')
        this.loadReviews()
      }).catch(() => {})
    }
  }
}
</script>

<style scoped lang="scss">
.review-management-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 工具栏 */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  flex-wrap: wrap;
  gap: 16px;
  
  .toolbar-left {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
}

/* 统计卡片 */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  
  .stat-item {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    
    .stat-label {
      font-size: 13px;
      color: var(--text-light);
    }
    
    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: var(--text-primary);
      
      &.total {
        color: var(--primary-color);
      }
      
      &.pending {
        color: var(--secondary-color);
      }
      
      &.good {
        color: #67c23a;
      }
      
      &.avg {
        color: #409eff;
      }
    }
  }
}

/* 表格区域 */
.table-section {
  padding: 20px;
  display: flex;
  flex-direction: column;
  
  .pagination-wrapper {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}

/* 用户信息 */
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 评分 */
.rating-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 评价内容 */
.review-content {
  p {
    margin: 0 0 8px 0;
    font-size: 13px;
    color: var(--text-secondary);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

.review-images {
  display: flex;
  align-items: center;
  gap: 6px;
  
  .review-thumb {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 4px;
  }
  
  .more-images {
    font-size: 12px;
    color: var(--text-light);
  }
}

/* 文本颜色 */
.text-primary {
  color: var(--primary-color) !important;
}

.text-danger {
  color: var(--accent-color) !important;
}

/* 回复弹窗 */
.reply-info {
  .review-summary {
    padding: 16px;
    background-color: var(--bg-light);
    border-radius: var(--border-radius);
  }
  
  .reviewer {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    
    .reviewer-name {
      font-weight: 500;
      color: var(--text-primary);
    }
  }
  
  .review-text {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.6;
  }
}

/* 评价详情弹窗 */
.review-detail {
  .review-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
  }
  
  .reviewer-info {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .reviewer-detail {
    display: flex;
    flex-direction: column;
    gap: 4px;
    
    .reviewer-name {
      font-weight: 500;
      color: var(--text-primary);
      font-size: 15px;
    }
    
    .review-time {
      font-size: 12px;
      color: var(--text-light);
    }
  }
  
  .review-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .rating-value {
      font-size: 16px;
      font-weight: bold;
      color: var(--secondary-color);
    }
  }
  
  .rating-detail {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .rating-item {
    display: flex;
    align-items: center;
    gap: 10px;
    
    .rating-label {
      width: 60px;
      font-size: 13px;
      color: var(--text-secondary);
    }
    
    .rating-score {
      font-size: 13px;
      color: var(--text-primary);
      font-weight: 500;
    }
  }
  
  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 12px 0;
  }
  
  .content-text {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.8;
    margin: 0;
  }
  
  .images-section {
    margin-top: 20px;
  }
  
  .images-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    
    .review-image {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: var(--border-radius);
    }
  }
  
  .reply-section {
    margin-top: 20px;
    padding: 16px;
    background-color: var(--primary-light-color);
    border-radius: var(--border-radius);
    border-left: 3px solid var(--primary-color);
  }
  
  .reply-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
    
    .reply-label {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-color);
    }
    
    .reply-time {
      font-size: 12px;
      color: var(--text-light);
    }
  }
  
  .reply-content {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.6;
    margin: 0;
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .toolbar {
    flex-direction: column;
    align-items: stretch;
    
    .toolbar-left {
      justify-content: center;
    }
  }
}

@media screen and (max-width: 768px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
