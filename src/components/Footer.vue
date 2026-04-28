<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- 品牌介绍 -->
        <div class="footer-section brand-section">
          <div class="footer-logo flex-center">
            <span class="logo-icon">🏡</span>
            <span class="logo-text">Guest House</span>
          </div>
          <p class="brand-desc">
            发现全国各地特色民宿，享受独特的旅行体验。我们致力于为您提供最优质的民宿预订服务。
          </p>
          <div class="contact-info">
            <div class="contact-item">
              <span class="contact-icon">📞</span>
              <span>客服热线：400-888-8888</span>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📧</span>
              <span>邮箱：support@guesthouse.com</span>
            </div>
            <div class="contact-item">
              <span class="contact-icon">🕐</span>
              <span>服务时间：9:00 - 21:00</span>
            </div>
          </div>
        </div>
        
        <!-- 快速链接 -->
        <div class="footer-section links-section">
          <h4 class="section-title">快速链接</h4>
          <ul class="links-list">
            <li><a href="#">关于我们</a></li>
            <li><a href="#">联系我们</a></li>
            <li><a href="#">帮助中心</a></li>
            <li><a href="#">常见问题</a></li>
            <li><a href="#">隐私政策</a></li>
            <li><a href="#">用户协议</a></li>
          </ul>
        </div>
        
        <!-- 热门目的地 -->
        <div class="footer-section destinations-section">
          <h4 class="section-title">热门目的地</h4>
          <div class="destinations-list">
            <span class="destination-tag">北京</span>
            <span class="destination-tag">上海</span>
            <span class="destination-tag">杭州</span>
            <span class="destination-tag">成都</span>
            <span class="destination-tag">厦门</span>
            <span class="destination-tag">丽江</span>
            <span class="destination-tag">三亚</span>
            <span class="destination-tag">西安</span>
            <span class="destination-tag">苏州</span>
            <span class="destination-tag">南京</span>
          </div>
        </div>
        
        <!-- 关注我们 -->
        <div class="footer-section follow-section">
          <h4 class="section-title">关注我们</h4>
          <div class="qrcode-container">
            <div class="qrcode-item">
              <div class="qrcode-placeholder">
                <span class="qrcode-icon">📱</span>
              </div>
              <span class="qrcode-label">微信公众号</span>
            </div>
            <div class="qrcode-item">
              <div class="qrcode-placeholder">
                <span class="qrcode-icon">💬</span>
              </div>
              <span class="qrcode-label">小程序</span>
            </div>
          </div>
          <div class="social-links">
            <a href="#" class="social-link" title="微信">
              <span class="social-icon">💬</span>
            </a>
            <a href="#" class="social-link" title="微博">
              <span class="social-icon">📢</span>
            </a>
            <a href="#" class="social-link" title="抖音">
              <span class="social-icon">🎵</span>
            </a>
            <a href="#" class="social-link" title="小红书">
              <span class="social-icon">📖</span>
            </a>
          </div>
        </div>
      </div>
      
      <!-- 底部版权信息 -->
      <div class="footer-bottom">
        <div class="copyright-info">
          <p>© 2026 Guest House. 保留所有权利。</p>
          <p>京ICP备12345678号-1 | 京公网安备11010102001234号</p>
        </div>
        <div class="certifications">
          <span class="cert-item">🏅 诚信经营示范单位</span>
          <span class="cert-item">🔒 支付安全认证</span>
          <span class="cert-item">⭐ 用户满意企业</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped lang="scss">
.footer {
  background-color: var(--bg-white);
  border-top: 1px solid var(--border-light-color);
  padding: 48px 0 24px;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: 2.5fr 1fr 1.5fr 1fr;
  gap: 40px;
  margin-bottom: 32px;
}

/* 通用样式 */
.footer-section {
  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 20px;
  }
}

/* 品牌介绍 */
.brand-section {
  .footer-logo {
    margin-bottom: 16px;
    cursor: pointer;
    
    .logo-icon {
      font-size: 28px;
      margin-right: 8px;
    }
    
    .logo-text {
      font-size: 20px;
      font-weight: 600;
      color: var(--primary-color);
      letter-spacing: 1px;
    }
  }
  
  .brand-desc {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.8;
    margin-bottom: 20px;
  }
  
  .contact-info {
    .contact-item {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 12px;
      
      .contact-icon {
        font-size: 14px;
        margin-right: 8px;
      }
    }
  }
}

/* 快速链接 */
.links-section {
  .links-list {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      margin-bottom: 12px;
      
      a {
        font-size: 13px;
        color: var(--text-secondary);
        text-decoration: none;
        transition: color 0.3s ease;
        
        &:hover {
          color: var(--primary-color);
        }
      }
    }
  }
}

/* 热门目的地 */
.destinations-section {
  .destinations-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .destination-tag {
    display: inline-block;
    padding: 6px 12px;
    font-size: 12px;
    color: var(--text-secondary);
    background-color: var(--bg-light);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      color: var(--primary-color);
      background-color: var(--primary-light-color);
    }
  }
}

/* 关注我们 */
.follow-section {
  .qrcode-container {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
  }
  
  .qrcode-item {
    text-align: center;
    
    .qrcode-placeholder {
      width: 80px;
      height: 80px;
      background-color: var(--bg-light);
      border-radius: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 8px;
      
      .qrcode-icon {
        font-size: 32px;
      }
    }
    
    .qrcode-label {
      font-size: 12px;
      color: var(--text-light);
    }
  }
  
  .social-links {
    display: flex;
    gap: 12px;
  }
  
  .social-link {
    width: 36px;
    height: 36px;
    background-color: var(--bg-light);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    transition: all 0.3s ease;
    
    .social-icon {
      font-size: 18px;
    }
    
    &:hover {
      background-color: var(--primary-light-color);
      transform: translateY(-2px);
    }
  }
}

/* 底部版权信息 */
.footer-bottom {
  border-top: 1px solid var(--border-light-color);
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.copyright-info {
  p {
    font-size: 12px;
    color: var(--text-light);
    margin: 0;
    line-height: 1.6;
  }
}

.certifications {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.cert-item {
  font-size: 12px;
  color: var(--text-light);
}

/* 响应式适配 */
@media screen and (max-width: 1024px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .footer {
    padding: 32px 0 20px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  
  .footer-section {
    text-align: center;
    
    .section-title {
      text-align: center;
    }
  }
  
  .brand-section {
    .footer-logo {
      justify-content: center;
    }
    
    .brand-desc {
      text-align: center;
    }
    
    .contact-info {
      .contact-item {
        justify-content: center;
      }
    }
  }
  
  .links-section {
    .links-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px;
      
      li {
        margin-bottom: 0;
      }
    }
  }
  
  .destinations-section {
    .destinations-list {
      justify-content: center;
    }
  }
  
  .follow-section {
    .qrcode-container {
      justify-content: center;
    }
    
    .social-links {
      justify-content: center;
    }
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
    
    .certifications {
      justify-content: center;
    }
  }
}
</style>
