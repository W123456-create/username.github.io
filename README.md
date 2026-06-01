---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: 9d9dac262496ef8747e1e008ba6c618b
    PropagateID: 9d9dac262496ef8747e1e008ba6c618b
    ReservedCode1: 3045022100ec174ff23ec1b97e5b3af03b4d4f8cb793cf319611250d6bfc2b5feef0002525022076bc487a83af090b9578a76b6adc8a4284187c9f824f9e76b8c55e5ec3b14bdf
    ReservedCode2: 3045022100a17dbf7d17cc0a008be759a96700dd065d71dcf9b2dff4175baf7c719c26debc022002b675c24698a4ac601bf0775173687570d84b2f4098fae7ec7d018e32d2168e
---

# 💰 个人财务追踪器

一个功能完善的个人财务追踪应用，适合想要进阶学习的 Web 开发初学者。

## ✨ 功能特点

### 📊 核心功能
- ✅ **添加收支记录** - 记录收入和支出，选择分类和日期
- ✅ **编辑和删除** - 轻松管理你的交易记录
- ✅ **数据筛选** - 按类型、分类、日期范围和关键词搜索
- ✅ **统计分析** - 本月收支总览和结余计算
- ✅ **数据可视化** - 饼图（支出分类占比）和折线图（7天趋势）

### 💾 数据管理
- ✅ **自动保存** - LocalStorage 持久化，刷新不丢失
- ✅ **数据导出** - 导出为 JSON 文件备份
- ✅ **数据导入** - 从 JSON 文件恢复数据
- ✅ **清空数据** - 一键清除所有记录

### 🎨 界面特色
- ✅ **响应式设计** - 完美适配桌面、平板和手机
- ✅ **深色模式** - 一键切换浅色/深色主题
- ✅ **平滑动画** - 流畅的交互动画效果
- ✅ **实时统计** - 数据变化即时反映在界面上

## 🚀 快速开始

### 在 TraeCN 中运行

1. **打开 TraeCN IDE**
   - 启动 TraeCN 应用

2. **打开项目**
   - 选择 `文件` → `打开文件夹`
   - 选择 `finance-tracker` 文件夹

3. **运行项目**
   - 在文件资源管理器中找到 `index.html`
   - 右键点击 → `在浏览器中打开` 或 `用 Live Server 打开`

### 直接打开

- 在文件管理器中双击 `index.html` 文件
- 或拖拽到浏览器窗口中打开

## 📁 项目结构

```
finance-tracker/
├── index.html      # 主文件（包含所有代码）
├── SPEC.md         # 详细项目规范
└── README.md       # 使用说明（本文件）
```

## 🎯 学习要点

这个项目适合学过基础，想要进阶的开发者：

### 进阶技术栈

#### JavaScript 进阶
- **模块化代码组织** - 按功能将代码分为配置、数据、UI、图表、事件模块
- **Chart.js 集成** - 学习第三方库的使用方法
- **复杂数据处理** - 数组高级方法（filter, reduce, map）
- **日期处理** - Date 对象操作，日期格式化
- **JSON 操作** - 导入导出功能实现
- **表单验证** - 输入验证和错误处理

#### CSS 进阶
- **CSS 变量** - 主题切换的实现方式
- **Grid 和 Flexbox** - 复杂布局技巧
- **深色模式** - 响应式主题设计
- **动画效果** - @keyframes 动画
- **响应式设计** - 媒体查询的深入应用

#### 数据可视化
- **Chart.js 饼图** - 分类占比可视化
- **Chart.js 折线图** - 趋势数据展示
- **数据聚合** - 将原始数据转换为可视化数据

## 🎨 界面说明

### 统计卡片区
显示当月收入、支出、结余和总记录数。

### 图表区
- **饼图**：展示各类支出占比
- **折线图**：显示近7天的收支趋势

### 添加记录表单
选择收入/支出类型，输入金额、分类、日期和备注。

### 筛选和搜索
多条件组合筛选，快速找到目标记录。

### 交易列表
显示所有交易记录，支持编辑和删除。

## 💡 代码结构解析

### 配置模块
```javascript
// 分类配置 - 定义收入和支出的分类
const CATEGORIES = {
    income: { salary: { name: '工资', emoji: '💰' }, ... },
    expense: { food: { name: '餐饮', emoji: '🍔' }, ... }
};
```

### 数据模块
```javascript
// LocalStorage 操作
function loadData() { ... }
function saveData() { ... }

// 数据处理
function calculateStats() { ... }
function filterData() { ... }
```

### UI 模块
```javascript
// DOM 操作
function renderTransactionList() { ... }
function renderStats() { ... }

// 图表渲染
function renderPieChart() { ... }
function renderLineChart() { ... }
```

### 事件模块
```javascript
// 表单提交
elements.transactionForm.addEventListener('submit', ...)

// 筛选事件
elements.searchInput.addEventListener('input', filterData)
```

## 🔧 自定义扩展

### 基础扩展
1. **添加更多分类** - 在 CATEGORIES 对象中添加新分类
2. **修改配色** - 调整 CHART_COLORS 数组
3. **添加字段** - 给交易记录添加支付方式等字段

### 进阶扩展
1. **预算功能** - 设定月度预算，超支提醒
2. **周期性记录** - 支持订阅、房租等周期性收支
3. **标签系统** - 给记录添加自定义标签
4. **多账户** - 管理多个账户（现金、银行卡等）
5. **导出报表** - 导出 Excel 或 PDF 格式报表
6. **数据同步** - 对接后端 API，实现云端同步

### 美化扩展
1. **更多图表** - 添加柱状图、环形图等
2. **动画增强** - 添加更多过渡动画
3. **图标库** - 使用 Lucide 或 Font Awesome
4. **Loading 状态** - 添加数据加载动画

## 🐛 常见问题

### Q: 数据保存在哪里？
A: 使用浏览器的 LocalStorage，可以在开发者工具 → Application → Local Storage 中查看。

### Q: 如何导出数据？
A: 点击"导出数据"按钮，会下载一个 JSON 文件。

### Q: 深色模式如何切换？
A: 点击右上角的 🌙/☀️ 按钮切换主题。

### Q: 图表不显示怎么办？
A: 确保当月有支出记录，图表才会显示。

### Q: 如何重置筛选？
A: 点击"重置筛选"按钮即可。

## 📚 推荐学习资源

### Chart.js
- [Chart.js 官方文档](https://www.chartjs.org/docs/latest/)
- [Chart.js 教程](https://www.chartjs.org/docs/latest/getting-started/)

### JavaScript
- [MDN JavaScript 教程](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)
- [JavaScript 30](https://javascript30.com/) - 30天30个项目

### CSS
- [CSS Grid 完整指南](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [CSS Flexbox 完整指南](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 📄 许可证

本项目仅供学习交流使用，可以自由修改和分发。

---

**版本**: 2.0.0
**创建时间**: 2026年4月
**适用对象**: Web 开发初学者（已完成基础学习）

如果你完成了这个项目，恭喜你掌握了前端开发的核心技能！可以尝试学习 React、Vue 等框架来进一步提升。 🎉
