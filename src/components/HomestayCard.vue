<template>
  <div class="homestay-card card" @click="goDetail">
    <!-- 图片区域 -->
    <div class="card-image">
      <img :src="homestay.images[0]" :alt="homestay.name" class="image" />
      
      <!-- 标签 -->
      <div class="card-tags">
        <span v-if="homestay.isHot" class="tag hot-tag">热门</span>
        <span v-if="homestay.isNew" class="tag new-tag">新品</span>
        <span v-if="homestay.hostType === '超赞房东'" class="tag host-tag">超赞房东</span>
      </div>
      
      <!-- 收藏按钮 -->
      <button 
        class="favorite-btn" 
        :class="{ favorited: isFavorited }"
        @click.stop="toggleFavorite"
      >
        <span class="heart-icon">{{ isFavorited ? '❤️' : '🤍' }}</span>
      </button>
    </div>
    
    <!-- 内容区域 -->
    <div class="card-content">
      <!-- 标题和评分 -->
      <div class="card-header">
        <h3 class="card-title">{{ homestay.name }}</h3>
        <div class="rating">
          <el-rate 
            v-model="homestay.rating" 
            disabled 
            :max="5" 
            :show-text="false"
            :text-color="'#ffd166'"
          />
          <span class="rating-text">{{ homestay.rating }}分</span>
          <span class="review-count">({{ homestay.reviews }}条评价)</span>
        </div>
      </div>
      
      <!-- 位置 -->
      <div class="card-location">
        <span class="location-icon">📍</span>
        <span class="location-text">{{ homestay.location }}</span>
      </div>
      
      <!-- 标签 -->
      <div class="card-features" v-if="homestay.features">
        <span 
          v-for="(feature, index) in homestay.features.slice(0, 4)" 
          :key="index"
          class="feature-tag"
        >
          {{ feature }}
        </span>
      </div>
      
      <!-- 房型和床 -->
      <div class="card-info" v-if="homestay.roomType || homestay.bedCount">
        <span v-if="homestay.roomType" class="info-item">
          <span class="info-icon">🛏️</span>
          {{ homestay.roomType }}
        </span>
        <span v-if="homestay.bedCount" class="info-item">
          <span class="info-icon">🪵</span>
          {{ homestay.bedCount }}床
        </span>
        <span v-if="homestay.maxGuests" class="info-item">
          <span class="info-icon">👥</span>
          可住{{ homestay.maxGuests }}人
        </span>
      </div>
      
      <!-- 价格区域 -->
      <div class="card-footer">
        <div class="price-section">
          <span class="price-tag">
            {{ homestay.price }}
            <small>/晚</small>
          </span>
          <span v-if="homestay.originalPrice && homestay.originalPrice > homestay.price" class="original-price">
            ¥{{ homestay.originalPrice }}
          </span>
        </div>
        <el-button 
          type="primary" 
          size="small"
          class="book-btn"
          @click.stop="goDetail"
        >
          立即预订
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomestayCard',
  props: {
    // 民宿数据
    homestay: {
      type: Object,
      required: true,
      default: () => ({})
    },
    // 是否已收藏
    isFavorited: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    // 跳转到详情页
    goDetail() {
      this.$router.push(`/homestays/${this.homestay.id}`)
    },
    // 切换收藏状态
    toggleFavorite() {
      this.$emit('toggleFavorite', this.homestay.id)
    }
  }
}
</script>

<style scoped lang="scss">
.homestay-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  overflow: hidden;
}

/* 图片区域 */
.card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  
  .image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  &:hover .image {
    transform: scale(1.05);
  }
}

/* 标签 */
.card-tags {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
  
  .tag {
    padding: 4px 10px;
    font-size: 12px;
    border-radius: 4px;
    font-weight: 500;
    
    &.hot-tag {
      background-color: var(--accent-color);
      color: var(--text-white);
    }
    
    &.new-tag {
      background-color: var(--secondary-color);
      color: var(--text-white);
    }
    
    &.host-tag {
      background-color: var(--primary-color);
      color: var(--text-white);
    }
  }
}

/* 收藏按钮 */
.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  .heart-icon {
    font-size: 18px;
    transition: transform 0.3s ease;
  }
  
  &:hover {
    transform: scale(1.1);
    
    .heart-icon {
      transform: scale(1.2);
    }
  }
  
  &.favorited {
    background-color: rgba(255, 107, 107, 0.1);
  }
}

/* 内容区域 */
.card-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* 标题区域 */
.card-header {
  margin-bottom: 8px;
  
  .card-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 6px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color 0.3s ease;
  }
  
  .homestay-card:hover & .card-title {
    color: var(--primary-color);
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 6px;
    
    .rating-text {
      font-size: 14px;
      color: var(--secondary-color);
      font-weight: 500;
    }
    
    .review-count {
      font-size: 12px;
      color: var(--text-light);
    }
  }
}

/* 位置 */
.card-location {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  
  .location-icon {
    font-size: 14px;
  }
  
  .location-text {
    font-size: 13px;
    color: var(--text-secondary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

/* 设施标签 */
.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
  
  .feature-tag {
    display: inline-block;
    padding: 3px 8px;
    font-size: 12px;
    color: var(--text-light);
    background-color: var(--bg-light);
    border-radius: 4px;
  }
}

/* 房型信息 */
.card-info {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 12px;
  
  .info-item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: var(--text-secondary);
    
    .info-icon {
      font-size: 14px;
    }
  }
}

/* 底部价格区域 */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--border-light-color);
}

.price-section {
  display: flex;
  align-items: baseline;
  gap: 8px;
  
  .price-tag {
    font-size: 22px;
    font-weight: bold;
    color: var(--accent-color);
    
    small {
      font-size: 12px;
      color: var(--text-light);
      font-weight: normal;
    }
  }
  
  .original-price {
    font-size: 14px;
    color: var(--text-light);
    text-decoration: line-through;
  }
}

.book-btn {
  padding: 8px 20px;
  font-size: 13px;
  border-radius: var(--border-radius);
}

/* 响应式适配 */
@media screen and (max-width: 768px) {
  .card-image {
    height: 180px;
  }
  
  .card-content {
    padding: 12px;
  }
  
  .card-header {
    .card-title {
      font-size: 14px;
    }
  }
  
  .price-section {
    .price-tag {
      font-size: 18px;
    }
  }
  
  .book-btn {
    padding: 6px 14px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .card-image {
    height: 160px;
  }
  
  .card-features {
    .feature-tag {
      font-size: 11px;
      padding: 2px 6px;
    }
  }
}
</style>
