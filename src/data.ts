import type { ResumeData } from './types';

export const initialData: ResumeData = {
  personalInfo: {
    name: "李大牛",
    title: "AI 产品经理 (AI PM)",
    phone: "138-0000-0000",
    email: "daniu.li@example.com",
    github: "github.com/daniu",
    blog: "blog.daniu.com",
    summary: "拥有3年AI产品经验，深入理解大模型(LLM)、RAG及Agent架构。主导过千万级活跃用户的AI助手产品从0到1落地。擅长Prompt Engineering与模型效果评估，致力于用AI解决真实业务痛点，实现降本增效。"
  },
  education: [
    {
      id: "edu1",
      school: "清华大学",
      degree: "硕士",
      major: "计算机科学与技术 (人工智能方向)",
      startDate: "2019.09",
      endDate: "2022.06"
    }
  ],
  skills: [
    {
      id: "sk1",
      category: "核心能力",
      description: "精通大模型底座(GPT-4/Claude3/文心等)特性，熟悉RAG检索增强生成与Agent多智能体协作架构。"
    },
    {
      id: "sk2",
      category: "Prompt工程",
      description: "熟练掌握少样本学习(Few-shot)、思维链(CoT)、ReAct等高级提示词技巧，能独立进行模型效果测评(Eval)与Bad Case分析调优。"
    },
    {
      id: "sk3",
      category: "产品设计",
      description: "熟练输出PRD、Axure/Figma原型。具备出色的AI Native交互设计能力(如Streaming、多模态输入)。"
    }
  ],
  experience: [
    {
      id: "exp1",
      company: "某一线互联网大厂",
      role: "高级AI产品经理",
      startDate: "2022.07",
      endDate: "至今",
      achievements: [
        "负责公司级 AI 助手产品的核心架构设计与迭代，日活突破 500 万。",
        "搭建数据飞轮体系，通过用户反馈反馈模型微调(SFT)，核心意图识别准确率提升至 95%。",
        "统筹算法、后端与前端团队，建立敏捷的 Prompt 迭代流水线，迭代周期从 2 周缩短至 2 天。"
      ]
    }
  ],
  projects: [
    {
      id: "proj1",
      name: "企业级智能知识库系统 (RAG)",
      role: "产品负责人",
      startDate: "2023.01",
      endDate: "2023.08",
      background: "解决内部员工检索文档慢、知识沉淀难的问题。",
      actions: [
        "设计基于 RAG (Retrieval-Augmented Generation) 的问答系统架构，规划文档解析、向量化存储及召回策略。",
        "优化多轮对话体验，设计引用溯源与反馈纠错机制(Thumbs up/down)。",
        "与算法团队合作，通过混合检索(Keyword + Vector)和重排序(Rerank)优化，提升长尾问题召回率。"
      ],
      results: [
        "系统上线后覆盖全公司 3 万名员工，平均解决问题时间缩短 60%。",
        "Top1 回答采纳率达到 88%，大幅降低客服工单量(下降 45%)。"
      ]
    },
    {
      id: "proj2",
      name: "销售助手 Agent",
      role: "产品经理",
      startDate: "2023.09",
      endDate: "至今",
      background: "赋能一线销售人员，自动化处理客户咨询与报价。",
      actions: [
        "定义 Agent 工具调用边界(Tools/APIs)，实现订单查询、物流跟踪等系统的无缝接入。",
        "编写并优化核心 Persona 与 Instruction，保障模型输出的合规性与专业度。"
      ],
      results: [
        "销售响应客户效率提升 3 倍，客户满意度提升 20%。"
      ]
    }
  ],
  customSections: [],
  sectionOrder: ['summary', 'skills', 'projects', 'experience', 'education']
};