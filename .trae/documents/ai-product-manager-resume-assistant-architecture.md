## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[浏览器本地存储]
  B --> D[PDF生成库]
  
  subgraph "前端层"
    B
  end
  
  subgraph "客户端功能"
    C
    D
  end
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript@5 + Vite
- **初始化工具**: vite-init
- **UI组件库**: Ant Design@5
- **样式方案**: TailwindCSS@3 + Styled Components
- **PDF生成**: html2canvas + jspdf
- **图标库**: Lucide React
- **表单管理**: React Hook Form + Zod验证
- **状态管理**: React Context + useReducer
- **本地存储**: browser localStorage API
- **后端服务**: 无（纯前端实现）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页，产品介绍和开始制作入口 |
| /editor | 简历编辑页面，填写各类信息 |
| /preview | 简历预览页面，选择模板和配色 |
| /export | 导出完成页面，下载PDF文件 |

## 4. 核心组件架构

### 4.1 组件结构
```
src/
├── components/
│   ├── common/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Loading.tsx
│   ├── editor/
│   │   ├── PersonalInfoForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── WorkExperienceForm.tsx
│   │   ├── ProjectForm.tsx
│   │   ├── SkillsForm.tsx
│   │   └── CertificateForm.tsx
│   ├── preview/
│   │   ├── TemplateSelector.tsx
│   │   ├── ColorPicker.tsx
│   │   ├── ResumePreview.tsx
│   │   └── ExportButton.tsx
│   └── templates/
│       ├── SimpleTemplate.tsx
│       ├── TechTemplate.tsx
│       └── CreativeTemplate.tsx
├── hooks/
│   ├── useLocalStorage.ts
│   ├── useResumeData.ts
│   └── usePDFExport.ts
├── utils/
│   ├── validation.ts
│   ├── pdfGenerator.ts
│   └── templateRenderer.ts
└── types/
    └── resume.ts
```

### 4.2 数据类型定义
```typescript
// 简历数据主接口
interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  workExperience: WorkExperience[];
  projects: Project[];
  skills: Skills;
  certificates: Certificate[];
  awards: Award[];
  selfEvaluation: string;
}

// 个人信息
interface PersonalInfo {
  name: string;
  phone: string;
  email: string;
  city: string;
  jobTitle: string;
  workYears: number;
  avatar?: string;
  github?: string;
  linkedin?: string;
}

// 教育背景
interface Education {
  school: string;
  major: string;
  degree: string;
  startTime: string;
  endTime: string;
  gpa?: number;
  courses?: string[];
}

// 工作经历
interface WorkExperience {
  company: string;
  position: string;
  department?: string;
  startTime: string;
  endTime: string;
  description: string;
  achievements: string[];
}

// 项目经验
interface Project {
  name: string;
  role: string;
  startTime: string;
  endTime: string;
  description: string;
  responsibilities: string[];
  techStack: string[];
  metrics?: string[];
  url?: string;
}

// 技能分类
interface Skills {
  aiSkills: string[];      // AI技能：机器学习、深度学习等
  productSkills: string[];   // 产品技能：需求分析、用户研究等
  technicalSkills: string[]; // 技术能力：编程语言、框架等
  tools: string[];           // 工具使用：Axure、Sketch等
}

// 证书
interface Certificate {
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

// 奖项
interface Award {
  name: string;
  issuer: string;
  date: string;
  description?: string;
  rank?: string;
}
```

## 5. 本地存储方案

### 5.1 数据存储结构
```typescript
// 本地存储键值定义
const STORAGE_KEYS = {
  RESUME_DATA: 'ai_pm_resume_data',
  SELECTED_TEMPLATE: 'ai_pm_selected_template',
  COLOR_SCHEME: 'ai_pm_color_scheme',
  EXPORT_HISTORY: 'ai_pm_export_history'
} as const;
```

### 5.2 存储管理策略
- **自动保存**: 表单输入后3秒自动保存到localStorage
- **数据恢复**: 页面刷新后自动恢复上次编辑内容
- **导出记录**: 保存最近10次导出记录，包含时间和文件名
- **清理机制**: 提供手动清理本地数据的选项

## 6. PDF导出实现

### 6.1 导出流程
1. 获取当前选中的模板组件
2. 将React组件渲染为HTML元素
3. 使用html2canvas将HTML转换为canvas
4. 将canvas转换为图片数据
5. 使用jsPDF创建PDF文档并添加图片
6. 生成PDF文件并提供下载

### 6.2 导出配置
```typescript
interface ExportConfig {
  format: 'a4';
  orientation: 'portrait';
  margin: {
    top: 20;
    right: 20;
    bottom: 20;
    left: 20;
  };
  quality: 1.0; // 图片质量
  scale: 2; // 缩放比例，提高清晰度
}
```

## 7. 模板系统设计

### 7.1 模板接口
```typescript
interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  component: React.ComponentType<{ data: ResumeData }>;
  styles: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    fontSize: number;
  };
}
```

### 7.2 模板切换机制
- 实时预览：切换模板时立即更新预览区域
- 样式继承：保持当前配色方案，只改变布局结构
- 响应式适配：确保模板在不同设备上的显示效果

## 8. 性能优化

### 8.1 前端优化
- **组件懒加载**：模板组件按需加载
- **图片压缩**：头像图片上传时自动压缩
- **虚拟滚动**：长列表使用虚拟滚动优化
- **缓存策略**：模板样式和静态资源缓存

### 8.2 导出优化
- **分页处理**：长简历自动分页，避免内容截断
- **异步处理**：PDF生成过程使用Web Worker
- **进度提示**：显示导出进度，提升用户体验
- **错误处理**：完善的错误提示和重试机制