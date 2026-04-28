<template>
  <div class="homestay-management-page">
    <!-- 工具栏 -->
    <div class="toolbar card">
      <div class="toolbar-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索民宿名称"
          style="width: 240px"
          clearable
          @keyup.enter="searchHomestays"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
        <el-select v-model="searchCity" placeholder="选择城市" clearable style="width: 150px">
          <el-option label="全部城市" value="" />
          <el-option label="北京" value="北京" />
          <el-option label="上海" value="上海" />
          <el-option label="杭州" value="杭州" />
          <el-option label="成都" value="成都" />
          <el-option label="厦门" value="厦门" />
          <el-option label="丽江" value="丽江" />
          <el-option label="三亚" value="三亚" />
          <el-option label="西安" value="西安" />
        </el-select>
        <el-select v-model="searchStatus" placeholder="状态筛选" clearable style="width: 150px">
          <el-option label="全部状态" value="" />
          <el-option label="上架中" value="active" />
          <el-option label="已下架" value="inactive" />
          <el-option label="待审核" value="pending" />
        </el-select>
        <el-button type="primary" @click="searchHomestays">
          <i class="el-icon-search"></i>
          搜索
        </el-button>
        <el-button @click="resetSearch">
          <i class="el-icon-refresh"></i>
          重置
        </el-button>
      </div>
      <div class="toolbar-right">
        <el-button type="primary" @click="handleAdd">
          <i class="el-icon-plus"></i>
          添加民宿
        </el-button>
        <el-button type="success" @click="handleExport">
          <i class="el-icon-download"></i>
          导出
        </el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-item card">
        <span class="stat-label">总房源数</span>
        <span class="stat-value">{{ pagination.total }}</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">上架中</span>
        <span class="stat-value active">245</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">已下架</span>
        <span class="stat-value inactive">32</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">待审核</span>
        <span class="stat-value pending">8</span>
      </div>
    </div>
    
    <!-- 房源列表 -->
    <div class="table-section card" v-loading="loading">
      <el-table :data="homestayList" style="width: 100%" stripe>
        <el-table-column type="selection" width="50" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="民宿名称" min-width="200">
          <template slot-scope="scope">
            <div class="homestay-info">
              <img :src="scope.row.images?.[0]" class="homestay-thumb" @error="handleImageError" />
              <div class="homestay-detail">
                <span class="homestay-name">{{ scope.row.name }}</span>
                <span class="homestay-location">{{ scope.row.location }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="roomType" label="房型" width="100" />
        <el-table-column prop="price" label="价格" width="100">
          <template slot-scope="scope">
            <span class="price">¥{{ scope.row.price }}/晚</span>
          </template>
        </el-table-column>
        <el-table-column prop="rating" label="评分" width="100">
          <template slot-scope="scope">
            <div class="rating-info">
              <el-rate v-model="scope.row.rating" disabled :max="5" size="small" />
              <span>{{ scope.row.rating }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="reviews" label="评价数" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)" size="small">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">
              查看
            </el-button>
            <el-button type="text" size="small" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button 
              v-if="scope.row.status === 'active'"
              type="text" 
              size="small"
              @click="handleOffline(scope.row)"
            >
              下架
            </el-button>
            <el-button 
              v-else-if="scope.row.status === 'inactive'"
              type="text" 
              size="small"
              class="text-primary"
              @click="handleOnline(scope.row)"
            >
              上架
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
    
    <!-- 添加/编辑弹窗 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form 
        :model="form" 
        :rules="formRules" 
        ref="formRef"
        label-width="100px"
        class="homestay-form"
      >
        <el-form-item label="民宿名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入民宿名称" />
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="城市" prop="city">
              <el-select v-model="form.city" placeholder="请选择城市" style="width: 100%">
                <el-option label="北京" value="北京" />
                <el-option label="上海" value="上海" />
                <el-option label="杭州" value="杭州" />
                <el-option label="成都" value="成都" />
                <el-option label="厦门" value="厦门" />
                <el-option label="丽江" value="丽江" />
                <el-option label="三亚" value="三亚" />
                <el-option label="西安" value="西安" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="房型" prop="roomType">
              <el-select v-model="form.roomType" placeholder="请选择房型" style="width: 100%">
                <el-option label="标准间" value="标准间" />
                <el-option label="大床房" value="大床房" />
                <el-option label="家庭房" value="家庭房" />
                <el-option label="套房" value="套房" />
                <el-option label="豪华套房" value="豪华套房" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item label="详细地址" prop="location">
          <el-input v-model="form.location" placeholder="请输入详细地址" />
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="价格(元/晚)" prop="price">
              <el-input-number 
                v-model="form.price" 
                :min="0" 
                :max="10000"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="床位数" prop="bedCount">
              <el-input-number 
                v-model="form.bedCount" 
                :min="1" 
                :max="10"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="可住人数" prop="maxGuests">
              <el-input-number 
                v-model="form.maxGuests" 
                :min="1" 
                :max="20"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item label="房源描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入房源描述"
          />
        </el-form-item>
        
        <el-form-item label="设施服务">
          <el-checkbox-group v-model="form.features">
            <el-checkbox label="免费WiFi">免费WiFi</el-checkbox>
            <el-checkbox label="空调">空调</el-checkbox>
            <el-checkbox label="电视">电视</el-checkbox>
            <el-checkbox label="独立卫生间">独立卫生间</el-checkbox>
            <el-checkbox label="24小时热水">24小时热水</el-checkbox>
            <el-checkbox label="停车位">停车位</el-checkbox>
            <el-checkbox label="厨房">厨房</el-checkbox>
            <el-checkbox label="洗衣机">洗衣机</el-checkbox>
            <el-checkbox label="阳台">阳台</el-checkbox>
            <el-checkbox label="泳池">泳池</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="active">上架</el-radio>
            <el-radio label="inactive">下架</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSubmit">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { adminApi } from '@/api'

export default {
  name: 'HomestayManagement',
  data() {
    return {
      // 加载状态
      loading: false,
      saving: false,
      // 搜索条件
      searchKeyword: '',
      searchCity: '',
      searchStatus: '',
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      },
      // 民宿列表
      homestayList: [],
      // 弹窗
      dialogVisible: false,
      isEdit: false,
      // 表单
      form: {
        name: '',
        city: '',
        roomType: '',
        location: '',
        price: 0,
        bedCount: 1,
        maxGuests: 2,
        description: '',
        features: [],
        status: 'active'
      },
      // 表单验证规则
      formRules: {
        name: [
          { required: true, message: '请输入民宿名称', trigger: 'blur' }
        ],
        city: [
          { required: true, message: '请选择城市', trigger: 'change' }
        ],
        roomType: [
          { required: true, message: '请选择房型', trigger: 'change' }
        ],
        location: [
          { required: true, message: '请输入详细地址', trigger: 'blur' }
        ]
      }
    }
  },
  computed: {
    // 弹窗标题
    dialogTitle() {
      return this.isEdit ? '编辑民宿' : '添加民宿'
    }
  },
  created() {
    this.loadHomestays()
  },
  methods: {
    // 获取状态类型
    getStatusType(status) {
      const typeMap = {
        active: 'success',
        inactive: 'info',
        pending: 'warning'
      }
      return typeMap[status] || 'info'
    },
    // 获取状态文本
    getStatusText(status) {
      const textMap = {
        active: '上架中',
        inactive: '已下架',
        pending: '待审核'
      }
      return textMap[status] || '未知'
    },
    // 图片加载错误处理
    handleImageError(event) {
      event.target.src = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=placeholder%20image%20for%20hotel&image_size=square'
    },
    // 加载民宿列表
    async loadHomestays() {
      this.loading = true
      
      try {
        const params = {
          page: this.pagination.page,
          pageSize: this.pagination.pageSize
        }
        
        if (this.searchKeyword) {
          params.keyword = this.searchKeyword
        }
        if (this.searchCity) {
          params.city = this.searchCity
        }
        if (this.searchStatus) {
          params.status = this.searchStatus
        }
        
        const res = await adminApi.getHomestays(params)
        this.homestayList = res.data.list || []
        this.pagination.total = res.data.total || 0
      } catch (error) {
        console.error('加载民宿列表失败:', error)
        this.$message.error('加载民宿列表失败')
      } finally {
        this.loading = false
      }
    },
    // 搜索民宿
    searchHomestays() {
      this.pagination.page = 1
      this.loadHomestays()
    },
    // 重置搜索
    resetSearch() {
      this.searchKeyword = ''
      this.searchCity = ''
      this.searchStatus = ''
      this.pagination.page = 1
      this.loadHomestays()
    },
    // 分页变化
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadHomestays()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.loadHomestays()
    },
    // 添加民宿
    handleAdd() {
      this.isEdit = false
      this.form = {
        name: '',
        city: '',
        roomType: '',
        location: '',
        price: 0,
        bedCount: 1,
        maxGuests: 2,
        description: '',
        features: [],
        status: 'active'
      }
      this.dialogVisible = true
    },
    // 查看民宿
    handleView(row) {
      this.$router.push(`/homestays/${row.id}`)
    },
    // 编辑民宿
    handleEdit(row) {
      this.isEdit = true
      this.form = {
        ...row
      }
      this.dialogVisible = true
    },
    // 下架民宿
    handleOffline(row) {
      this.$confirm('确定要下架该民宿吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已下架')
        this.loadHomestays()
      }).catch(() => {})
    },
    // 上架民宿
    handleOnline(row) {
      this.$confirm('确定要上架该民宿吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已上架')
        this.loadHomestays()
      }).catch(() => {})
    },
    // 删除民宿
    handleDelete(row) {
      this.$confirm('确定要删除该民宿吗？此操作不可恢复！', '警告', {
        type: 'warning'
      }).then(() => {
        this.$message.success('删除成功')
        this.loadHomestays()
      }).catch(() => {})
    },
    // 导出
    handleExport() {
      this.$message.info('正在导出数据...')
    },
    // 提交表单
    async handleSubmit() {
      const valid = await this.$refs.formRef.validate().catch(() => false)
      if (!valid) return
      
      this.saving = true
      
      try {
        // 模拟保存
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        this.$message.success(this.isEdit ? '编辑成功' : '添加成功')
        this.dialogVisible = false
        this.loadHomestays()
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败')
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.homestay-management-page {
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
  
  .toolbar-left,
  .toolbar-right {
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
      
      &.active {
        color: var(--primary-color);
      }
      
      &.inactive {
        color: var(--text-secondary);
      }
      
      &.pending {
        color: var(--secondary-color);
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

/* 民宿信息 */
.homestay-info {
  display: flex;
  align-items: center;
  gap: 12px;
  
  .homestay-thumb {
    width: 60px;
    height: 45px;
    object-fit: cover;
    border-radius: 4px;
  }
  
  .homestay-detail {
    display: flex;
    flex-direction: column;
    gap: 4px;
    
    .homestay-name {
      font-weight: 500;
      color: var(--text-primary);
    }
    
    .homestay-location {
      font-size: 12px;
      color: var(--text-light);
    }
  }
}

/* 价格 */
.price {
  font-weight: 500;
  color: var(--accent-color);
}

/* 评分 */
.rating-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 文本颜色 */
.text-primary {
  color: var(--primary-color) !important;
}

.text-danger {
  color: var(--accent-color) !important;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .toolbar {
    flex-direction: column;
    align-items: stretch;
    
    .toolbar-left,
    .toolbar-right {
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
