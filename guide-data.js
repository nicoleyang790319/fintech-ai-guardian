/**
 * Fintech AI 守護者 v3 - 指引寶典（115v4.0）資料
 * Team Learning & Manager Tracking Edition
 * CC-BY ADI、AIF
 * 題目與觀念取材自數位發展部數位產業署《AI 產業人才認定指引 115v4.0》
 * 
 * 表 4 註 2：本圖內容非屬數位發展部依法核發、委託、認證或認可證照，僅供資訊參考
 */

window.GUIDE_DATA = {
  updateHighlights: {
    title: "115v4.0 更新重點",
    source: "指引 p.3",
    items: [
      "因應代理式 AI（Agentic AI）的興起，延續 AI 應用、開發與研究三大人才類別及五項 AI 能力類型，重新調整並擴充為 12 項能力項目",
      "在「AI 服務開發」能力類型下新增「AI Agent 開發與評測」（能使用 RAG、MCP 等技術，開發、部署並評測 AI 代理），並新增「AI 部署與推論優化」",
      "將「AI 風險管理與合規治理」列為各類人才之共通基礎",
      "新增前端部署工程師（FDE）之跨域職涯路徑",
      "國際 AI 認證盤點由原以平台型大廠為主，擴及工具型供應商與專業組織"
    ]
  },

  talentCategories: {
    title: "3 大人才類別",
    source: "指引 p.4–5，表 1",
    definition: "AI 產業人才定義：具備人工智慧相關知識、技能與能力，並在各行各業中，從事人工智慧相關之技術研究、開發、應用、管理，或使用 AI 工具於生產、服務或行政管理相關工作流程之從業人員。",
    categories: [
      {
        name: "AI 研究人才",
        summary: "AI 技術的源頭：從事 AI 基礎研究與發表論文，負責研究與創新",
        scope: "研究新的 AI 演算法、模型與架構；探索 AI 技術的未來發展方向；發表學術論文、參與學術社群；申請專利，保護創新成果",
        role: "負責提供 AI 技術的基礎研究與創新動力"
      },
      {
        name: "AI 開發人才",
        summary: "AI 技術的實現者：使用既有 AI 開發工具，訓練出新的 AI 模型或開發出新的 AI 應用工具，負責開發與實現",
        scope: "選擇合適的 AI 演算法與模型，並進行訓練與優化；開發 AI 應用程式；建構 AI 系統的基礎設施，如資料處理平台、模型部署平台等",
        role: "負責將 AI 技術轉化為可執行的應用與系統"
      },
      {
        name: "AI 應用人才",
        summary: "AI 應用的使用者：使用 AI 工具提高生產力，負責應用與價值創造",
        scope: "使用 AI 工具加值提高生產力；分析業務需求，找出可導入 AI 解決方案的場景並評估效益與可行性，並觀察 AI 應用導入的運行狀況，進行必要的調整",
        role: "負責將 AI 應用於各行各業，創造實際價值"
      }
    ]
  },

  capabilityTypes: {
    title: "5 大能力類型與 12 項能力",
    source: "指引 p.6，表 2",
    types: [
      {
        type: "一、AI 應用素養",
        talent: "AI 應用人才",
        codeLevel: "No-code",
        abilities: [
          { id: 1, name: "AI 風險管理與合規治理" }
        ]
      },
      {
        type: "二、AI 工具應用",
        talent: "AI 應用人才",
        codeLevel: "No-code",
        abilities: [
          { id: 2, name: "AI 輔助文字生成與內容處理" },
          { id: 3, name: "AI 輔助圖像生成與視覺設計" },
          { id: 4, name: "AI 輔助影音與影片生成" },
          { id: 5, name: "AI 輔助語音生成與音訊處理" },
          { id: 6, name: "AI 工作流程自動化" }
        ]
      },
      {
        type: "三、AI 程式語言應用",
        talent: "AI 開發人才",
        codeLevel: "Low-code",
        abilities: [
          { id: 7, name: "以自然語言指示 AI 產出程式" },
          { id: 8, name: "AI 應用程式開發" }
        ]
      },
      {
        type: "四、AI 模型訓練",
        talent: "AI 開發人才",
        codeLevel: "Pro-code",
        abilities: [
          { id: 9, name: "AI 資料工程與預處理" },
          { id: 10, name: "AI 模型調校與訓練" }
        ]
      },
      {
        type: "五、AI 服務開發",
        talent: "AI 開發人才",
        codeLevel: "Pro-code",
        abilities: [
          { id: 11, name: "AI Agent 開發與評測" },
          { id: 12, name: "AI 部署與推論優化" }
        ]
      }
    ]
  },

  table5: {
    title: "表 5：能力關鍵內涵",
    source: "指引 p.12–13",
    abilities: [
      {
        id: 1,
        name: "AI 風險管理與合規治理",
        description: "能瞭解 AI 倫理規範，並落實機密與個資保護、版權控管及法遵資安稽核",
        keyContent: "AI 基本知識；趨勢應用與限制；道德與倫理；法律與風險；隱私保護與資訊安全；風險辨識；版權控管；法遵與資安稽核"
      },
      {
        id: 2,
        name: "AI 輔助文字生成與內容處理",
        description: "能使用 AI 工具進行文字內容產生、修改、翻譯及整理",
        keyContent: "各類 AI 工具與趨勢；資料整備（ETL）；AI 工具基本操作；提示工程（Prompt Engineering）；AI 工具與工作流程整合（如 RPA）；專題實作與優化"
      },
      {
        id: 3,
        name: "AI 輔助圖像生成與視覺設計",
        description: "能使用 AI 工具進行圖像內容產生、擷取與修改",
        keyContent: "同上（#2～#6 共通）"
      },
      {
        id: 4,
        name: "AI 輔助影音與影片生成",
        description: "能使用 AI 工具進行影像內容產生、擷取與修改",
        keyContent: "同上（#2～#6 共通）"
      },
      {
        id: 5,
        name: "AI 輔助語音生成與音訊處理",
        description: "能使用 AI 工具進行音源內容產生、擷取、翻譯及整理",
        keyContent: "同上（#2～#6 共通）"
      },
      {
        id: 6,
        name: "AI 工作流程自動化",
        description: "能使用 AI 代理或相關自動化工具，實現工作流程自動化",
        keyContent: "同上（#2～#6 共通）"
      },
      {
        id: 7,
        name: "以自然語言指示 AI 產出程式",
        description: "能以自然語言引導 AI 協作撰寫程式",
        keyContent: "意圖驅動開發（Vibe coding）；AI Agent 技能調用（Skills）；Agentic AI 的工作流編排；AI 輔助程式開發；常用 API/SDK 與開發流程；專題實作與優化"
      },
      {
        id: 8,
        name: "AI 應用程式開發",
        description: "能使用 AI 輔助程式開發",
        keyContent: "同上（#7、#8 共通）"
      },
      {
        id: 9,
        name: "AI 資料工程與預處理",
        description: "能使用 ETL 等工具及方法，進行 AI 資料清洗與預處理",
        keyContent: "資料工程與預處理（如 ETL/資料清洗/特徵工程/資料標註）"
      },
      {
        id: 10,
        name: "AI 模型調校與訓練",
        description: "能使用模型訓練和學習（如 ML、RL）等工具、技術及方法，訓練 AI 模型",
        keyContent: "AI 模型架構（如 CNN/RNN/GAN）；機器學習（如強化學習/多模態訓練）；模型評估/驗證/調校（如 fine-tuning 與 RAG）；專題實作與優化"
      },
      {
        id: 11,
        name: "AI Agent 開發與評測",
        description: "能使用 RAG、MCP 等技術，開發、部署並評測 AI 代理",
        keyContent: "AI 開發工具套件（NLP/LLM/CV）；AI 應用開發框架（如 TensorFlow/PyTorch/Keras）；AI 代理系統設計（如 AI agent 框架）；運算與硬體資源；AI 代理架構與權限治理；RAG/MCP 串接與 AI 代理評測；模型部署與推論優化（如量化/蒸餾/推論加速）；專題實作與優化"
      },
      {
        id: 12,
        name: "AI 部署與推論優化",
        description: "能將 AI 模型導入場域部署，並優化推論效能",
        keyContent: "同上（表 5 將 #11、#12 的關鍵內涵合併列出）"
      }
    ]
  },

  table6: {
    title: "表 6：自我評估量表（證照與時數門檻）",
    source: "指引 p.14",
    items: [
      {
        type: "一、AI 應用素養",
        certCount: "素養類 1 張",
        hours: "18 小時",
        tools: "教材資源：好好用 AI"
      },
      {
        type: "二、AI 工具應用",
        certCount: "初階：工具類 1 張；進階：工具類 2 張（非同類工具）",
        hours: "AI 應用素養 18 小時；初階：單一工具 18 小時；進階：二項以上工具累計 30 小時",
        tools: "文書：ChatGPT、Claude、Gemini 等；圖文：MidJourney、Canva 等；影像：Runway、Descript 等；音源：ElevenLabs、Murf.ai 等"
      },
      {
        type: "三、AI 程式語言應用",
        certCount: "工具類 1 張",
        hours: "AI 應用素養 18 小時；AI 工具應用 18 小時；AI 程式語言應用 12 小時",
        tools: "AI 輔助程式開發：GitHub Copilot、Cursor、Claude Code、OpenAI Codex、Lovable 等"
      },
      {
        type: "四、AI 模型訓練",
        certCount: "專案類 1 張；或素養類 1 張＋工具類 3 張",
        hours: "AI 應用素養 18 小時；AI 工具應用或 AI 程式語言應用累計 30 小時；AI 模型訓練 30 小時",
        tools: "學習框架：TensorFlow、PyTorch 等；機器學習程式庫：scikit-learn 等；AI 開發雲端平台：AWS AI & ML Services、Microsoft Foundry、Google Cloud Gemini Enterprise Agent Platform（原 Vertex AI）、IBM watsonx 等"
      },
      {
        type: "五、AI 服務開發",
        certCount: "專案類 1 張",
        hours: "AI 應用素養 18 小時；AI 工具應用或 AI 程式語言應用累計 30 小時；模型訓練或 AI 服務開發 48 小時",
        tools: "模型推斷與服務化工具：TensorFlow(Serving)、NVIDIA Dynamo-Triton、Scikit-learn 等；後端框架：Flask、FastAPI、Django、Express.js、Spring Boot 等；API 客戶端函式庫：requests(Python)、Axios/Fetch API(JavaScript) 等"
      }
    ]
  },

  table3: {
    title: "表 3：三種證照分類",
    source: "指引 p.8",
    disclaimer: "本圖內容非屬數位發展部依法核發、委託、認證或認可證照，僅供資訊參考",
    categories: [
      {
        type: "素養類",
        abilityType: "AI 應用素養",
        focus: "著重於 AI 基本認知與倫理觀念，不特別要求程式撰寫與實作能力",
        description: "理解 AI 的原理、應用情境與限制；理解 AI 的道德、倫理原則、對社會及產業可能產生之影響；作為跨域應用人才的基礎素養認證"
      },
      {
        type: "工具類",
        abilityType: "AI 工具應用、AI 程式語言應用",
        focus: "強調 AI 工具或平台的實作能力，能操作 AI 工具完成特定任務",
        description: "熟悉 AI 工具操作方式與功能；能操作特定 AI 工具或平台完成特定任務；常見於職場轉型技能增能"
      },
      {
        type: "專案類",
        abilityType: "AI 模型訓練、AI 服務開發",
        focus: "評估是否具備完整 AI 專案實作能力，能完成特定 AI 職務的實務需求",
        description: "能完成完整的 AI 專案；具備勝任特定 AI 職務所需實務能力；常以專案成果展示、驗證呈現"
      }
    ]
  },

  table7: {
    title: "表 7：國內 AI 產業人才能力認證參考表",
    source: "指引 p.15",
    disclaimer: "本圖內容非屬數位發展部依法核發、委託、認證或認可證照，僅供資訊參考",
    categories: [
      {
        type: "素養類",
        certs: [
          "生成式 AI 能力認證（資訊工業策進會）",
          "人工智慧工程素養認證 AIELC（資訊工業策進會）",
          "AI+行銷科技專業人員（資訊工業策進會）",
          "公務 AI 共通核心能力認證（資訊工業策進會、台灣人工智慧學校、中華民國電腦技能基金會）",
          "AI 素養級認證 AIATCL（台灣人工智慧學校）",
          "TQC 生成式 AI 應用與技術（實用/進階/專業）（中華民國電腦技能基金會）",
          "TQC 人工智慧應用與技術（實用/進階/專業）（中華民國電腦技能基金會）",
          "EEC 企業電子化人工智慧應用師（中華民國電腦技能基金會）",
          "iPAS 初級 AI 應用規劃師能力鑑定（經濟部產業發展署）"
        ]
      },
      {
        type: "工具類",
        certs: [
          "生成式 AI 美術設計能力認證（初級/中級）（資訊工業策進會）",
          "生成式 AI 辦公室應用能力認證（初級/中級）（資訊工業策進會）",
          "TQC+ GenAI 輔助資料擷取與分析 Python（中華民國電腦技能基金會）",
          "TQC AI 數據分析 Excel（中華民國電腦技能基金會）"
        ]
      },
      {
        type: "專案類",
        certs: [
          "iPAS 中級 AI 應用規劃師能力鑑定（經濟部產業發展署）",
          "TQC+ 人工智慧：機器學習（中華民國電腦技能基金會）"
        ]
      }
    ]
  },

  table8: {
    title: "表 8：國際 AI 產業人才能力認證參考表",
    source: "指引 p.16–17",
    disclaimer: "本圖內容非屬數位發展部依法核發、委託、認證或認可證照，僅供資訊參考",
    note: "所列認證以「考訓分離」為收錄原則",
    categories: [
      {
        type: "素養類",
        certs: [
          "AWS Certified AI Practitioner (AIF-C01)",
          "Microsoft Certified: Azure AI Fundamentals (AI-901)",
          "Microsoft Certified: AI Business Professional (AB-730)",
          "Microsoft Certified: AI Transformation Leader (AB-731)",
          "Google Cloud Certified Generative AI Leader (GCP-GAIL)",
          "Oracle Cloud Infrastructure 2026 AI Foundations Associate (1Z0-1122-26)",
          "Critical Career Skills: Generative AI Foundations（Certiport / Pearson VUE）",
          "IT Specialist – Artificial Intelligence（Certiport / Pearson VUE）",
          "Artificial Intelligence（ICDL Foundation）",
          "AI Essentials (With Generative AI)（ICDL Foundation）"
        ]
      },
      {
        type: "工具類",
        certs: [
          "Microsoft Certified: AI Agent Builder Associate (AB-620)",
          "Microsoft Certified: Intelligent Applications Builder Associate (AB-410)",
          "Microsoft Certified: Copilot and Agent Administration Fundamentals (AB-900)",
          "NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)",
          "NVIDIA-Certified Associate: Generative AI Multimodal (NCA-GENM)",
          "Adobe Certified Professional in Product and Experience Design with AI Using Adobe Firefly",
          "ISTQB® Certified Tester – Testing with Generative AI (CT-GenAI)【QA 相關】",
          "UiPath Agentic Automation Associate",
          "UiPath Specialized AI Professional"
        ]
      },
      {
        type: "專案類",
        certs: [
          "AWS Certified Machine Learning Engineer – Associate (MLA-C02)*",
          "AWS Certified Generative AI Developer – Professional (AIP-C01)",
          "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)",
          "Microsoft Certified: Machine Learning Operations Engineer Associate (AI-300)",
          "Microsoft Certified: Agentic AI Business Solutions Architect Expert (AB-100)",
          "Google Cloud Certified Professional Machine Learning Engineer",
          "NVIDIA-Certified Professional: Agentic AI (NCP-AAI)",
          "Oracle Cloud Infrastructure 2026 Certified Enterprise AI Professional (1Z0-1158-26)",
          "ISTQB® Certified Tester – AI Testing v2.0 (CT-AI)【QA 相關】",
          "UiPath Agentic Automation Professional",
          "SAS Certified Specialist: Machine Learning Using SAS Viya (A00-406)",
          "SAS Certified Specialist: Natural Language Processing and Computer Vision Using SAS Viya (A00-408)"
        ]
      }
    ],
    footnote: "* AWS MLA-C01 已退場，由 MLA-C02 自 115/9/29 起以 Beta 版銜接"
  },

  careerPath: {
    title: "角色職務與職涯路徑",
    source: "指引 p.18–25",
    applicationRoles: {
      title: "表 9：AI 應用人才角色定位",
      source: "指引 p.18",
      roles: [
        {
          type: "AI 加值型",
          position: "善用 AI 工具輔助原有工作，側重於利用 AI 工具輔助既有工作流程，提升效率",
          titles: "行銷專員、行政助理、人資專員、客服人員、品管人員等既有職稱"
        },
        {
          type: "AI 導入型",
          position: "串接業務與技術的跨域橋樑角色，更著重於結合 AI 知識，規劃和實施更深層次的業務流程優化和創新",
          titles: "AI 應用規劃師、AI 解決方案顧問、AI 產品經理等"
        }
      ]
    },
    commonTitles: {
      application: [
        "既有職稱（AI 工具的高效終端使用者和應用者）",
        "AI 應用規劃師／AI 導入顧問／流程優化專員",
        "AI 產品經理（技術與業務的橋梁）",
        "資料標註師（連接原始數據與 AI 模型理解的橋樑）",
        "資料分析師（角色介於 AI 應用與 AI 開發之間）"
      ],
      development: [
        "自然語言處理（NLP）工程師",
        "大型語言模型（LLM）工程師",
        "電腦視覺（CV）工程師",
        "機器學習（ML）工程師",
        "資料科學家"
      ]
    },
    fintechExample: {
      title: "金融業舉例（指引 p.21）",
      application: {
        scenarios: "聊天機器人、風險預警、文件審閱",
        contribution: "使用 AI 工具建立客服對話範本、分析客戶數據、處理文件摘要"
      },
      development: {
        scenarios: "詐騙偵測、信用評分、自動報表產出",
        contribution: "開發風險預測模型、串接 NLP 做報表摘要、導入圖像辨識處理憑證"
      }
    },
    pathways: {
      title: "圖 4：AI 人才職類與發展路徑圖（指引 p.22）",
      foundation: "AI 素養／治理素養：AI 基本知識、倫理、應用限制、資料判讀、風險辨識、法遵意識（AI 基本法）、人機互動與社會衝擊",
      paths: [
        {
          type: "應用人才",
          path: "AI 加值型、AI 導入型 → AI 產品經理",
          notes: "節點標籤：洞悉商機、流程編排、人機協作"
        },
        {
          type: "開發人才",
          path: "軟/硬體工程師 → AI/AI agent 工程師（ML、CV、NLP、LLM）→ AI 技術工程主管（AIOps、AgentOps）；資料分析師 → 資料科學家",
          notes: "另有 FDE 前端部署工程師跨域路徑"
        },
        {
          type: "研究人才",
          path: "AI 科學家／研究員 → AI 研發主管"
        }
      ]
    },
    careerAdvice: {
      title: "職涯建議（指引 p.23–25）",
      items: [
        "AI 應用人才路徑：具備 AI 工具使用能力與素養 → AI 加值型／AI 導入型 → AI 產品經理。若想轉向開發，可透過擔任 FDE 前端部署工程師補足軟體工程及演算法知識",
        "AI 開發人才路徑：A) 軟（硬）體工程師 → AI／AI agent 工程師 → AI 技術工程主管；B) 資料分析師 → 資料科學家",
        "AI 研究人才路徑：深入數學／統計、演算法研究 → AI 科學家／研究員 → 研發主管",
        "核心軟技能：解決問題能力、溝通協作能力、批判性思維與創新、適應變化與終身學習、專案實戰"
      ]
    }
  },

  responsibleAI: {
    title: "AI 產業人才的負責任意識",
    source: "指引 p.26–27",
    intro: "四個構面（歐盟《人工智慧法》、美國 NIST《AI 風險管理框架》、美國《AI 素養框架》、ISO/IEC 42001 及臺灣《人工智慧基本法》共同指出）：",
    dimensions: [
      {
        name: "隱私保護",
        content: [
          "能辨識哪些內容不應輸入第三方 AI 工具，包括個人資料、客戶資訊、財務數據與營業秘密",
          "理解免費版與企業版平台在資料留存與使用規則上的本質差異",
          "落實資料最小化原則",
          "遵守個人資料保護法及組織內部相關規範"
        ]
      },
      {
        name: "風險辨識",
        content: [
          "輔助性任務（如文件草稿、資料整理）與決策性應用（如人事評核、醫療輔助、法律分析、財務建議）風險層級不同",
          "高風險情境中 AI 輸出僅供參考，人工監督與複核為不可省略的環節",
          "AI 可能因訓練資料的歷史偏誤對特定族群產生不公平輸出，在招募篩選或信用評估等場景尤需留意",
          "臺灣《人工智慧基本法》通過後，數位部將依法制定 AI 風險分級管理框架",
          "四項核心操作流程：(1) 盤點 AI 應用情境、(2) 識別風險（採取「分類管理」而非分級，分三大類）、(3) 評估風險、(4) 應對風險",
          "三大風險分類：(A) AI 系統本身之技術設計缺陷、(B) 部署後操作及人機互動問題、(C) 社會結構與環境衝擊"
        ]
      },
      {
        name: "資訊判斷",
        content: [
          "幻覺是以流暢自信的語氣輸出不正確或虛構的資訊，為模型的結構性特徵而非系統故障",
          "具體數字、日期、法條、研究引用與人名為高錯誤風險類型",
          "AI 提及「最新研究」或「近期發展」時，需留意模型訓練資料有截止日期"
        ]
      },
      {
        name: "責任歸屬",
        content: [
          "AI 是工具，不是決策者",
          "最終使用與判斷的責任仍在於人",
          "主動說明 AI 輔助的程度與範圍，正逐漸成為職場倫理的必要規範",
          "AI 生成內容在著作權歸屬與法律責任上仍處於發展階段"
        ]
      }
    ]
  }
};
