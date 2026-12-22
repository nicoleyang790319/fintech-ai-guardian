/**
 * Wayground ISTQB CT-GenAI v1.1 bilingual single-select bank
 * Imported items: 254 (CH1 43 / CH2 84 / CH3 54 / CH4 42 / CH5 31)
 * Excluded: WG-CH2-38, WG-CH4-40, and extraQuestionsNotInGameLink
 */
window.ISTQB_WAYGROUND_QUESTIONS = [
  {
    "id": "WG-CH1-01",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 QA 團隊使用 GenAI 工具，根據以白話英文撰寫的 User Story 產生測試腳本。經過多次迭代後，產生的腳本開始參照到已經失效的舊 User Story 元素。最可能造成這個現象的原因是什麼？",
    "prompt_en": "A QA team uses a GenAI tool to generate test scripts based on user stories written in plain English. After multiple iterations, the generated scripts start to reference previous story elements that are no longer valid.\nWhat is the most likely cause of this behavior?",
    "options_zh": [
      "詞元化過程未能正確區分個別 User Story 的上下文",
      "LLM 超出了上下文窗口，開始把不相關的輸入混在一起",
      "模型是用過時的程式碼範例訓練的，因此套用了舊有模式",
      "多模態能力干擾了提示詞的文字焦點"
    ],
    "options_en": [
      "The tokenization process failed to separate individual story contexts correctly",
      "The LLM exceeded its context window and began blending unrelated inputs",
      "The model was trained on outdated code samples and is applying legacy patterns",
      "The multimodal capability interfered with the textual focus of the prompt"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.2，上下文窗口決定模型產生回應時能考慮的文字範圍，當多輪對話累積過長時容易發生脈絡混亂或遺失細節。雖然實務上引用舊需求也可能是舊對話仍留在窗口內，但在四個選項中 B 最合理。",
    "explain_en": "Per 1.1.2, the context window bounds the span of text an LLM considers. Across long iterations, context limits can cause the model to lose track or blend inputs, making B the best choice among the options.",
    "notes_zh": [
      "技術細節微有不精確：參照到舊的 User Story 通常是舊脈絡仍留在上下文窗口中，而非單純超出窗口；但在四個選項中 B 最接近大綱對上下文窗口限制的說明"
    ],
    "notes_en": [
      "Minor technical imprecision: referring to an old user story is often leftover context still inside the window, rather than simply exceeding it; among the four options, B is still closest to the syllabus description of context-window limits."
    ],
    "flags": [
      "技術細節微有不精確：參照到舊的 User Story 通常是舊脈絡仍留在上下文窗口中，而非單純超出窗口；但在四個選項中 B 最接近大綱對上下文窗口限制的說明"
    ]
  },
  {
    "id": "WG-CH1-02",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員請 GenAI 工具為負向測試產生合成資料，包含出生日期、姓名欄位和金融數值的邊界案例。結果產生的資料混雜了有效、無效，以及像是姓名裡有表情符號、3000 歲的出生日期這類離奇數值。為什麼模型會產生這麼多樣的輸出？",
    "prompt_en": "A tester asks a GenAI tool to generate synthetic data for negative testing, including edge cases for date-of-birth, name fields, and financial values. The generated data includes a mix of valid, invalid, and bizarre values like emojis in names and 3000-year-old birth dates.\nWhy is the model producing such diverse outputs?",
    "options_zh": [
      "模型缺乏真實世界驗證規則的訓練",
      "模型無法正確將數字和符號輸入進行詞元化",
      "這個請求超出了模型的上下文窗口",
      "模型把合成資料生成解讀為需要最大的變異性"
    ],
    "options_en": [
      "The model lacks training on real-world validation rules",
      "The model fails to properly tokenize numeric and symbolic input",
      "The request spans beyond the model's context window",
      "The model interprets synthetic data generation as requiring maximal variability"
    ],
    "answer": 3,
    "explain_zh": "依 1.1.2，LLM 以機率方式預測下一個詞元，本身具非確定性。當提示詞要求負向測試與邊界案例時，模型會朝高變異、極端值的方向生成各種可能的組合，因此選 D。",
    "explain_en": "Per 1.1.2, LLMs generate text probabilistically. When asked for negative testing and edge cases in synthetic data, the model stretches variability to produce extreme and diverse values (D).",
    "notes_zh": [
      "題目說法較口語化，大綱未直接以「最大變異性」解釋，但 D 最符合要求負向測試與邊界情境時 LLM 機率性生成多樣輸出的行為"
    ],
    "notes_en": [
      "The wording is informal and the syllabus does not explain this as “maximal variability,” but D best matches the probabilistic, diverse outputs an LLM produces when asked for negative tests and edge cases."
    ],
    "flags": [
      "題目說法較口語化，大綱未直接以「最大變異性」解釋，但 D 最符合要求負向測試與邊界情境時 LLM 機率性生成多樣輸出的行為"
    ]
  },
  {
    "id": "WG-CH1-03",
    "chapter": 1,
    "lo": "GenAI-1.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在回顧會議中，一位測試經理主張團隊應該導入符號 AI 來改善測試案例優先順序排序的自動化決策。不過，當需求快速演變時，結果顯得僵化且缺乏彈性。他們最可能面臨的限制是什麼？",
    "prompt_en": "During a retrospective, a test manager claims their team should implement symbolic AI to improve automated decision-making in test case prioritization. However, the results seem rigid and inflexible when requirements evolve rapidly.\nWhat is the most likely limitation they are facing?",
    "options_zh": [
      "符號 AI 依賴邏輯規則，無法適應動態的輸入變化",
      "符號 AI 缺乏從複雜資料集學習所需的預訓練",
      "符號 AI 受限於詞元上限，無法擴展到大量資料",
      "符號 AI 依賴需要持續重新訓練的神經網路"
    ],
    "options_en": [
      "Symbolic AI relies on logical rules, which are not adaptive to dynamic input changes",
      "Symbolic AI lacks the pre-training necessary to learn from complex datasets",
      "Symbolic AI cannot scale to large data volumes due to token limits",
      "Symbolic AI depends on neural networks that require continuous retraining"
    ],
    "answer": 0,
    "explain_zh": "依 1.1.1，符號 AI 以符號與邏輯規則表示知識並模仿人類決策，缺乏從新資料自動學習與適應快速變化的彈性。",
    "explain_en": "Per 1.1.1, symbolic AI represents knowledge using symbols and logical rules, making it rigid when requirements change rapidly."
  },
  {
    "id": "WG-CH1-04",
    "chapter": 1,
    "lo": "GenAI-1.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一個組織使用經典機器學習來預測哪些模組在整合測試中最容易失敗。執行多次後，他們發現隨著資料越來越非結構化，預測變得越來越不可靠。經典機器學習的哪個面向最可能導致可靠度下降？",
    "prompt_en": "An organization uses classical machine learning to predict which modules are most likely to fail during integration testing. After multiple runs, they notice the predictions become less reliable as the data grows more unstructured.\nWhat aspect of classical machine learning is likely contributing to this drop in reliability?",
    "options_zh": [
      "模型內部結構缺乏神經層深度",
      "特徵選擇流程在非結構化資料情境下失效",
      "符號 AI 規則庫沒有正確定義",
      "LLM 上下文窗口對整合測試規模的輸入來說太小"
    ],
    "options_en": [
      "Lack of neural depth in the model's internal structure",
      "The feature selection process fails in unstructured data contexts",
      "The symbolic AI rule base is not properly defined",
      "The LLM context window is too small for integration-scale input"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.1，經典機器學習適合結構化資料，且依賴人工挑選特徵（feature）；面對非結構化資料時特徵抽取困難，這正是深度學習能自動抽取特徵的優勢所在。",
    "explain_en": "Per 1.1.1, classical machine learning relies on manually engineered features and works best on structured data, so feature selection struggles with unstructured data."
  },
  {
    "id": "WG-CH1-05",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 QA 分析師使用生成式 AI 模型為新元件草擬單元測試程式碼。產生的測試語法正確，但偶爾會測試錯誤的邏輯。最合理的解釋是什麼？",
    "prompt_en": "A QA analyst uses a generative AI model to draft unit test code for new components. The generated tests include syntax-correct code but occasionally test incorrect logic.\nWhat is the most plausible explanation for this inconsistency?",
    "options_zh": [
      "模型沒有用專案專屬的領域詞彙進行訓練",
      "生成式 AI 使用符號推理，不擅長處理領域專屬邏輯",
      "GenAI 模型是根據訓練資料模擬推理模式，但缺乏真正的上下文理解能力",
      "應該改用經典機器學習來產生邏輯"
    ],
    "options_en": [
      "The model wasn't trained with the project-specific domain vocabulary",
      "Generative AI uses symbolic reasoning, which struggles with domain-specific logic",
      "GenAI models simulate reasoning patterns based on training data but lack context-awareness",
      "Classical machine learning should have been used for logic generation"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.2，LLM 透過統計模式預測詞元，產生的輸出在統計上「看起來合理」，但合理不等於正確，模型並不具備真正的語意或上下文理解。",
    "explain_en": "Per 1.1.2, LLMs predict statistically plausible tokens based on training patterns rather than truly understanding context, so plausible syntax does not guarantee correct logic."
  },
  {
    "id": "WG-CH1-06",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 QA 團隊使用 LLM 分析很長的事件日誌，但當日誌很大時，回應有時會遺失對話早期的細節。團隊基礎設施資源有限，無法大幅升級硬體。哪一項調整最可能提升回應的相關性？",
    "prompt_en": "A QA team is using an LLM to analyze long incident logs. However, responses sometimes lose earlier details in the conversation when logs are large. The team has limited infrastructure resources and cannot significantly upgrade hardware. Which adjustment would most likely improve relevance?",
    "options_zh": [
      "把模型的上下文窗口擴展到最大容量",
      "在輸入前先對日誌做前處理摘要，減少詞元數量",
      "換成參數更多的更大型 LLM",
      "在推論前加入來自多個不相關資料集的嵌入"
    ],
    "options_en": [
      "Expand the model’s context window to maximum capacity",
      "Preprocess logs to summarize and reduce token count before input",
      "Switch to a larger LLM with more parameters",
      "Add embeddings from multiple unrelated datasets before inference"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.2，較大的上下文窗口需要更多運算資源與時間；在硬體受限的情況下，先摘要日誌以減少詞元數是最務實的做法。",
    "explain_en": "Per 1.1.2, larger context windows increase computational complexity and cost. Under hardware constraints, preprocessing and summarizing logs to reduce token count is the best adjustment."
  },
  {
    "id": "WG-CH1-07",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試資料生成任務中，LLM 產生的文字在統計上看起來正確，但在領域專屬術語上有事實錯誤。測試人員必須在不重新訓練整個模型的情況下提升事實準確度。哪一種做法最好？",
    "prompt_en": "During a test data generation task, an LLM is producing text that appears statistically correct but contains factual errors in domain-specific terminology. The testers must improve factual accuracy without retraining the entire model. Which approach is best?",
    "options_zh": [
      "使用提示詞工程提供更多領域上下文與限制條件",
      "提高詞元選擇的隨機性以鼓勵更多樣的回答",
      "降低詞元化的細粒度，改成較大的區塊",
      "把嵌入換成來自不同領域模型的嵌入"
    ],
    "options_en": [
      "Use prompt engineering to provide more domain context and constraints",
      "Increase randomness in token selection to encourage more diverse answers",
      "Reduce tokenization granularity to larger chunks",
      "Replace embeddings with those from a different domain model"
    ],
    "answer": 0,
    "explain_zh": "不重新訓練模型的情況下，透過提示詞工程補充領域背景與限制條件（也是第 2、3 章的緩解方式），能直接提升輸出的領域準確度。",
    "explain_en": "Without retraining, prompt engineering with domain context and constraints is the best way to improve factual accuracy."
  },
  {
    "id": "WG-CH1-08",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一項效能測試使用 SLM 快速提供缺陷聚類的洞察。模型輸出很快，但在多句缺陷報告中會漏掉細微的上下文。團隊希望在盡量不增加處理時間的前提下提升理解能力。哪一項改動最合適？",
    "prompt_en": "A performance test uses an SLM to provide quick insights on defect clustering. The model’s outputs are fast but miss subtle context in multi-sentence defect reports. The team wants minimal increase in processing time while improving comprehension. Which change is most suitable?",
    "options_zh": [
      "不顧運算時間增加，把 SLM 換成 LLM",
      "整合以歷史缺陷資料微調過的嵌入",
      "把詞元化擴展到盡可能最小的詞元",
      "提高模型的溫度參數以增加輸出多樣性"
    ],
    "options_en": [
      "Replace SLM with LLM despite increased computational time",
      "Integrate embeddings fine-tuned on historical defect data",
      "Expand tokenization to the smallest possible tokens",
      "Increase the model’s temperature parameter for output variety"
    ],
    "answer": 1,
    "explain_zh": "題目要求「盡量不增加處理時間」又要改善領域理解，A 會明顯增加運算時間，C 和 D 無法解決領域語意問題，因此選 B（整合領域相關的嵌入來強化語意捕捉）。",
    "explain_en": "To improve domain comprehension with minimal latency increase, integrating embeddings tuned on historical defect data (B) is the most suitable option.",
    "notes_zh": [
      "大綱 1.1.2 未明確討論「針對歷史缺陷微調嵌入來搭配 SLM」，屬延伸應用題，但四個選項中 B 最符合題幹條件"
    ],
    "notes_en": [
      "Syllabus 1.1.2 does not explicitly discuss fine-tuning embeddings on historical defects to pair with an SLM; this is an extension item, but B best matches the stem."
    ],
    "flags": [
      "大綱 1.1.2 未明確討論「針對歷史缺陷微調嵌入來搭配 SLM」，屬延伸應用題，但四個選項中 B 最符合題幹條件"
    ]
  },
  {
    "id": "WG-CH1-09",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "測試人員在測試由 LLM 驅動的對話式缺陷分類助手時，發現重複輸入相同內容會得到不一致的答案。管理層要求一個能保留措辭多樣性、但減少主要內容變動的方案。哪一個選項最有效？",
    "prompt_en": "While testing a chat-based defect triage assistant powered by an LLM, testers notice inconsistent answers when repeating identical inputs. Management requests a solution that keeps diversity in phrasing but reduces major content changes. Which option works best?",
    "options_zh": [
      "稍微調低溫度參數（temperature）",
      "完全停用嵌入",
      "縮小上下文窗口大小",
      "在詞元化時使用更小的詞元"
    ],
    "options_en": [
      "Lower the temperature parameter slightly",
      "Disable embeddings entirely",
      "Reduce context window size",
      "Use smaller tokens during tokenization"
    ],
    "answer": 0,
    "explain_zh": "依 1.1.2 與 3.1.4，溫度參數控制 LLM 輸出的隨機性；稍微調低溫度可減少主要內容的變動，同時保留適度的措辭變化。",
    "explain_en": "Per 1.1.2 and 3.1.4, temperature controls output randomness; lowering it slightly improves consistency while retaining some phrasing diversity."
  },
  {
    "id": "WG-CH1-10",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個回歸測試團隊使用 LLM 改寫過時的測試腳本，但腳本一長，LLM 就常忘記原本的邏輯。受限於時間與成本，無法升級模型的上下文窗口。最好的緩解做法是什麼？",
    "prompt_en": "A regression testing team is using an LLM to rewrite outdated test scripts. The LLM frequently loses track of the script’s original logic when scripts are long. Time and cost constraints prevent upgrading the model’s context window. What is the best mitigation?",
    "options_zh": [
      "使用較大的詞元大小以降低處理細粒度",
      "改用 SLM 以加快處理速度",
      "增加模型的參數數量",
      "在輸入給 LLM 之前，把腳本拆成較小的邏輯區段"
    ],
    "options_en": [
      "Use larger token sizes for less granular processing",
      "Switch to an SLM for faster processing",
      "Increase the model’s parameter count",
      "Break scripts into smaller logical sections before feeding them to the LLM"
    ],
    "answer": 3,
    "explain_zh": "受限於上下文窗口且無法升級模型時，把長腳本切成較小的邏輯區段分批處理，可避免超過或稀釋上下文注意力。",
    "explain_en": "When the context window cannot be expanded, breaking long scripts into smaller logical sections keeps each prompt focused within limits."
  },
  {
    "id": "WG-CH1-11",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試自動化工程師把程式碼片段和文件混合的資料集輸入 LLM 以產生自動化腳本，但程式碼超過一定長度後輸出就會出現語法錯誤。工程師希望在維持長輸入能力的同時不讓語法品質下降。應該怎麼做？",
    "prompt_en": "A test automation engineer feeds a mixed dataset of code snippets and documentation to an LLM for generating automation scripts. Outputs have syntax errors when code exceeds certain length. The engineer wants to maintain long input capability without syntax degradation. What should be done?",
    "options_zh": [
      "在處理前使用程式碼專用的嵌入，並依邏輯切分輸入",
      "縮小上下文窗口大小，強迫模型只專注在最近的輸入",
      "提高溫度以獲得更多樣的程式碼建議",
      "把 LLM 換成處理負擔較小的 SLM"
    ],
    "options_en": [
      "Use code-specific embeddings and segment inputs logically before processing",
      "Reduce the context window size to force the model to focus on recent input",
      "Increase temperature for more diverse code suggestions",
      "Replace LLM with SLM for smaller processing footprint"
    ],
    "answer": 0,
    "explain_zh": "依邏輯切分長輸入並搭配適合程式碼語意的嵌入，可在不降低語法準確度的情況下處理長資料；縮小窗口或提高溫度反而會讓語法更不穩。",
    "explain_en": "Segmenting inputs logically and using code-specific embeddings preserves accuracy on long inputs, whereas shrinking the window or raising temperature degrades syntax quality."
  },
  {
    "id": "WG-CH1-12",
    "chapter": 1,
    "lo": "GenAI-1.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試自動化團隊把 LLM 整合進缺陷分類流程。初期實作採用了在大量文字、程式碼與圖片資料集上預訓練、但沒有做任何微調的模型。團隊發現模型雖然能跨領域分類缺陷，卻常不遵守提示詞裡給定的精確分類規則。他們最可能使用的是哪一種 LLM？",
    "prompt_en": "A test automation team integrates an LLM into their defect triaging workflow. The initial implementation uses a model pre-trained on vast text, code, and image datasets without any fine-tuning. The team notices that while the model can categorize defects across multiple domains, it often fails to follow precise categorization rules provided in the prompt. Which type of LLM is most likely being used?",
    "options_zh": [
      "指令微調 LLM（Instruction-tuned LLM）",
      "推理型 LLM（Reasoning LLM）",
      "基礎 LLM（Foundation LLM）",
      "領域專屬符號 AI"
    ],
    "options_en": [
      "Instruction-tuned LLM",
      "Reasoning LLM",
      "Foundation LLM",
      "Domain-specific symbolic AI"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.3，基礎 LLM 是在大量資料上預訓練的通用模型，未經針對指令遵循的微調，因此在精確遵循提示詞規則上不如指令微調 LLM。",
    "explain_en": "Per 1.1.3, a foundation LLM is pre-trained on broad data without instruction fine-tuning, so it is general-purpose but less reliable at following precise prompt rules."
  },
  {
    "id": "WG-CH1-13",
    "chapter": 1,
    "lo": "GenAI-1.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個品質工程團隊需要 AI 方案來產生複雜的端對端測試案例，這需要多個邏輯步驟，例如解讀 API 文件、設計串接請求，以及驗證多層回應。他們在指令微調 LLM 和推理型 LLM 之間做選擇。哪個選擇最合適？",
    "prompt_en": "A quality engineering team needs an AI solution for generating complex end-to-end test cases that require multiple logical steps, such as interpreting API documentation, designing chained requests, and validating multi-layered responses. They are deciding between instruction-tuned and reasoning LLMs. Which choice is most appropriate?",
    "options_zh": [
      "指令微調 LLM，因為它針對精確遵循指令做過優化",
      "推理型 LLM，因為它支援多步驟問題解決與邏輯推論",
      "基礎 LLM，因為它是通用的，對所有任務類型都一樣好",
      "符號 AI，因為它不需訓練就能推理串接的 API 請求"
    ],
    "options_en": [
      "Instruction-tuned LLM, because it is optimized for following instructions precisely",
      "Reasoning LLM, because it supports multi-step problem-solving and logical inference",
      "Foundation LLM, because it is general-purpose and covers all task types equally well",
      "Symbolic AI, because it can reason about chained API requests without training"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.3，推理型 LLM 專為多步驟問題解決、複雜決策與邏輯推論設計，適合需要逐步推理的複雜端對端測試設計。",
    "explain_en": "Per 1.1.3, reasoning LLMs are designed for multi-step problem-solving and logical inference, making them the right choice here."
  },
  {
    "id": "WG-CH1-14",
    "chapter": 1,
    "lo": "GenAI-1.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試主管正在評估用來產生使用者驗收測試腳本的 AI 工具。需求包含解讀模糊的 User Story 並轉成詳細的逐步操作指令，團隊同時希望模型嚴格遵守格式標準並在多次執行中產生一致輸出。他們應該優先選擇哪種模型？",
    "prompt_en": "A test lead is evaluating AI tools for generating user acceptance test scripts. The requirements include interpreting vague user stories and converting them into detailed, step-by-step instructions. The team also wants the model to strictly follow formatting standards and produce consistent output across multiple runs. Which model type should they prioritize?",
    "options_zh": [
      "推理型 LLM，用來處理高認知負荷與模糊需求",
      "指令微調 LLM，用來讓輸出對齊指令要求",
      "基礎 LLM，不需微調即可獲得最大彈性",
      "符號 AI，透過規則式邏輯產生可預測的格式"
    ],
    "options_en": [
      "Reasoning LLM, for handling high cognitive load and vague requirements",
      "Instruction-tuned LLM, for aligning output",
      "Foundation LLM, for maximum flexibility without fine-tuning",
      "Symbolic AI, for predictable formatting through rule-based logic"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.3，指令微調 LLM 經過微調，擅長精確遵循提示詞指令與特定格式要求，讓輸出符合使用者期望。",
    "explain_en": "Per 1.1.3, instruction-tuned LLMs are fine-tuned to follow instructions and formatting standards closely, aligning outputs with user expectations.",
    "notes_zh": [
      "Wayground 原文選項 B 結尾似有截斷（Instruction-tuned LLM, for aligning output），但意思仍清楚，對應指令微調 LLM"
    ],
    "notes_en": [
      "Wayground option B appears truncated at the end (“Instruction-tuned LLM, for aligning output”), but the meaning is still clear and maps to an instruction-tuned LLM."
    ],
    "flags": [
      "Wayground 原文選項 B 結尾似有截斷（Instruction-tuned LLM, for aligning output），但意思仍清楚，對應指令微調 LLM"
    ]
  },
  {
    "id": "WG-CH1-15",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在回歸測試中，QA 團隊需要自動驗證新 GUI 線框圖與文件需求之間是否存在視覺不一致。他們決定使用能在單一提示詞中同時整合視覺與文字資料的模型。應該優先選擇哪一種模型？",
    "prompt_en": "During a regression testing session, a QA team needs to verify if visual inconsistencies between a new GUI wireframe and its documented requirements can be detected automatically. They decide to use a model capable of integrating both visual and textual data in a single prompt. Which model type should they prioritize?",
    "options_zh": [
      "基礎 LLM",
      "指令微調 LLM",
      "視覺語言模型（Vision-language model）",
      "推理型 LLM"
    ],
    "options_en": [
      "Foundation LLM",
      "Instruction-tuned LLM",
      "Vision-language model",
      "Reasoning LLM"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.4，視覺語言模型是專門整合視覺與文字資訊的多模態 LLM 子集，適合比對 GUI 線框圖或截圖與文字需求的一致性。",
    "explain_en": "Per 1.1.4, vision-language models integrate visual and textual information, making them ideal for checking consistency between GUI wireframes and text requirements."
  },
  {
    "id": "WG-CH1-16",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試工程師需要找出 User Story 描述的預期 UI 配置與最新版本截圖之間的不一致，並希望用同一個模型產生額外的測試案例以最大化測試覆蓋率。哪一種做法最合適？",
    "prompt_en": "A test engineer needs to identify mismatches between the expected UI layout described in user stories and screenshots from the latest build. They want to maximize test coverage by also generating additional test cases using the same model. Which approach is most suitable?",
    "options_zh": [
      "使用具備視覺語言模組的多模態 LLM",
      "使用開啟思維鏈的推理型 LLM",
      "分別用不同模型處理文字和圖片，再人工合併結果",
      "使用只以文字資料訓練的標準 Transformer"
    ],
    "options_en": [
      "Use a multimodal LLM with a vision-language module",
      "Use a reasoning LLM with chain-of-thought enabled",
      "Use separate models for text and images, then combine results manually",
      "Use a standard transformer trained only on text data"
    ],
    "answer": 0,
    "explain_zh": "依 1.1.4，結合視覺語言模型的多模態 LLM 可以同時分析截圖與文字需求，並產生包含文字與視覺線索的測試案例。",
    "explain_en": "Per 1.1.4, a multimodal LLM augmented with a vision-language model can jointly analyze screenshots and user stories and generate additional test cases."
  },
  {
    "id": "WG-CH1-17",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個軟體測試團隊需要評估多模態 LLM 是否能在單一測試提示詞中同時處理文字缺陷報告和相關應用程式截圖。把圖片送進 Transformer 架構之前，關鍵的前處理步驟是什麼？",
    "prompt_en": "A software testing team needs to evaluate whether a multimodal LLM can handle both textual defect reports and related application screenshots in a single test prompt. What is the key preprocessing step for the image before passing it to the transformer architecture?",
    "options_zh": [
      "透過 OCR 把它轉成文字",
      "使用視覺語言模型把它轉換成嵌入（embeddings）",
      "直接把原始像素資料送進 Transformer",
      "把它壓縮成二進位格式"
    ],
    "options_en": [
      "Convert it into text via OCR",
      "Convert it into embeddings using a vision-language model",
      "Directly feed the raw pixel data to the transformer",
      "Compress it into a binary format"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.4 原文，為了處理不同模態，圖片會先透過視覺語言模型轉換成嵌入，再送進 Transformer 模型處理。",
    "explain_en": "Per 1.1.4, images are converted into embeddings using vision-language models before being processed in the transformer model."
  },
  {
    "id": "WG-CH1-18",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在進階測試實驗室中，團隊把行動 App 截圖連同文字錯誤報告交給多模態 LLM，目標是判斷畫面上的按鈕位置是否符合報告描述。這運用了哪一種能力？",
    "prompt_en": "In an advanced testing lab, a multimodal LLM is given a screenshot of a mobile app along with a textual bug report. The goal is to determine if the on-screen button placement matches the report’s description. Which capability is being utilized?",
    "options_zh": [
      "將視覺與文字模態進行詞元化以進行比對",
      "以 OCR 為基礎的文字擷取",
      "不需多模態輸入的純推理",
      "手動 GUI 測試"
    ],
    "options_en": [
      "Tokenization of visual and textual modalities for comparison",
      "OCR-based text extraction",
      "Pure reasoning without multimodal input",
      "Manual GUI testing"
    ],
    "answer": 0,
    "explain_zh": "依 1.1.4，多模態 LLM 會針對各種資料類型調整詞元化與嵌入，藉此同時處理並比對視覺與文字模態的一致性。",
    "explain_en": "Per 1.1.4, multimodal LLMs adapt tokenization across visual and textual modalities to compare images against textual descriptions."
  },
  {
    "id": "WG-CH1-19",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家公司想導入一種測試方式：由模型檢視 User Story 與 GUI 線框圖，並自動建議同時涉及文字與視覺的邊界情境。哪一個方案最有效？",
    "prompt_en": "A company wants to implement a testing approach where a model reviews user stories and GUI wireframes, then automatically suggests edge case scenarios involving both text and visuals. Which is the most effective solution?",
    "options_zh": [
      "針對軟體測試微調的純文字基礎模型",
      "搭配提示詞工程的指令微調 LLM",
      "不具測試案例生成能力的視覺語言模型",
      "具備多模態能力的推理型 LLM"
    ],
    "options_en": [
      "Text-only foundation model fine-tuned for software testing",
      "Instruction-tuned LLM with prompt engineering",
      "Vision-language model without test case generation",
      "Reasoning LLM with added multimodal capabilities"
    ],
    "answer": 3,
    "explain_zh": "此情境既要處理線框圖與文字（多模態），又要推理邊界情境，因此具備多模態能力的推理型 LLM 最符合需求。",
    "explain_en": "Combining multimodal input (wireframes + user stories) with edge-case reasoning makes a reasoning LLM with multimodal capabilities (D) the most effective solution."
  },
  {
    "id": "WG-CH1-20",
    "chapter": 1,
    "lo": "HO-1.1.4（實作目標，不直接考；內容屬 GenAI-1.1.4）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在一次訓練練習中，團隊被要求檢視並執行一個給多模態 LLM 使用的提示詞：先檢查應用程式截圖與文字需求，再執行提示詞並驗證結果。這項練習的主要目的是什麼？",
    "prompt_en": "During a training exercise, a team is instructed to review and execute a prompt for a multimodal LLM. They must first inspect both an application screenshot and its textual requirements, then execute the prompt and verify results. What is the main goal of this exercise?",
    "options_zh": [
      "練習人工視覺比對 UI 元素",
      "示範結合文字與圖片輸入來進行測試處理",
      "用新資料集微調視覺語言模型",
      "在分析前把所有視覺資料轉成文字描述"
    ],
    "options_en": [
      "To practice manual visual comparison of UI elements",
      "To demonstrate combined text and image input processing for testing",
      "To fine-tune a vision-language model for a new dataset",
      "To convert all visual data to textual descriptions before analysis"
    ],
    "answer": 1,
    "explain_zh": "依 HO-1.1.4，該實作目標的重點是練習為多模態 LLM 撰寫並執行同時包含文字與圖片輸入的測試提示詞。",
    "explain_en": "Per HO-1.1.4, the exercise demonstrates writing and executing a multimodal prompt combining text and image inputs for a test task.",
    "notes_zh": [
      "取材自實作目標 HO-1.1.4（不直接列入考試範圍）"
    ],
    "notes_en": [
      "Drawn from hands-on objective HO-1.1.4 (not directly in the exam scope)."
    ],
    "flags": [
      "取材自實作目標 HO-1.1.4（不直接列入考試範圍）"
    ]
  },
  {
    "id": "WG-CH1-21",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 QA 團隊正在將 GenAI 整合進工作流程，同時提升溝通與執行效率。他們希望測試人員能即時釐清需求，同時在測試管理工具內自動摘要缺陷報告。哪一種 GenAI 使用情境組合最符合需求？",
    "prompt_en": "A QA team is integrating GenAI into their workflow to improve both communication and execution efficiency. They want to allow testers to instantly get clarifications on requirements, while also enabling automated summarization of defect reports inside their test management tool. Which combination of GenAI use cases aligns best with their needs?",
    "options_zh": [
      "在測試工具內使用 LLM 驅動的應用來釐清需求，用聊天機器人做缺陷摘要。",
      "用 GenAI 聊天機器人來釐清需求，用整合進測試工具的 LLM 驅動應用來做缺陷摘要。",
      "用具備圖片分析的多模態 LLM 釐清需求，用聊天機器人做缺陷摘要。",
      "只用 GenAI 聊天機器人同時做需求釐清與缺陷摘要，不做任何工具整合。"
    ],
    "options_en": [
      "Use an LLM-powered application inside the test tool for requirement clarification, and a chatbot for defect summarization.",
      "Use a GenAI chatbot for requirement clarification, and an LLM-powered application integrated into the test tool for defect summarization.",
      "Use a multimodal LLM with image analysis for requirement clarification, and a chatbot for defect summarization.",
      "Use a GenAI chatbot for both requirement clarification and defect summarization, without any tool integration."
    ],
    "answer": 1,
    "explain_zh": "依 1.2.2，AI 聊天機器人適合即時、互動式的需求釐清；整合進測試管理工具的 LLM 驅動應用則適合自動化執行重複的測試工作，例如缺陷報告摘要。",
    "explain_en": "Per 1.2.2, an AI chatbot fits interactive requirement clarification, while an LLM-powered application integrated into the test tool fits automated defect summarization."
  },
  {
    "id": "WG-CH1-22",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試經理正在準備需求審查會議。他希望事先標出需求中的所有模糊與不一致之處，並為利害關係人準備有意義的釐清問題。應該先套用哪一項 LLM 能力？",
    "prompt_en": "A test manager is preparing for a requirements review meeting. They want to ensure all ambiguities and inconsistencies in the requirements are flagged beforehand and that meaningful clarification questions are prepared for stakeholders. Which LLM capability should be applied first?",
    "options_zh": [
      "測試預言生成（Test oracle generation）",
      "測試案例建立支援（Test case creation support）",
      "需求分析與改善（Requirements analysis and improvement）",
      "測試結果分析（Test result analysis）"
    ],
    "options_en": [
      "Test oracle generation",
      "Test case creation support",
      "Requirements analysis and improvement",
      "Test result analysis"
    ],
    "answer": 2,
    "explain_zh": "依 1.2.1，需求分析與改善是指 LLM 協助找出需求中的模糊、不一致或遺漏資訊，並產生有意義的釐清問題供利害關係人討論。",
    "explain_en": "Per 1.2.1, requirements analysis and improvement identifies ambiguities, inconsistencies, or missing information and generates clarification questions."
  },
  {
    "id": "WG-CH1-23",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 QA 工程師手邊有一組 User Story，需要產生涵蓋所有功能面向的完整測試案例，也希望 LLM 建議潛在的測試目標以確保覆蓋度。這裡最適合使用哪一項 LLM 能力？",
    "prompt_en": "A QA engineer has a set of user stories and needs to generate comprehensive test cases covering all functional aspects. They also want the LLM to suggest potential test objectives to ensure coverage. What is the most suitable LLM capability to use here?",
    "options_zh": [
      "測試資料生成（Test data generation）",
      "測試案例建立支援（Test case creation support）",
      "需求分析與改善（Requirements analysis and improvement）",
      "測試件建立（Testware creation）"
    ],
    "options_en": [
      "Test data generation",
      "Test case creation support",
      "Requirements analysis and improvement",
      "Testware creation"
    ],
    "answer": 1,
    "explain_zh": "依 1.2.1，測試案例建立支援是指 LLM 依據系統需求、User Story 或其他測試依據產生測試案例，並建議測試目標。",
    "explain_en": "Per 1.2.1, test case creation support helps generate test cases and suggest test objectives from requirements or user stories."
  },
  {
    "id": "WG-CH1-24",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員發現新寫的自動化測試腳本常因邊界值處理不當而失敗。他希望同時修正現有腳本，並確保未來的測試資料能更完整涵蓋這些邊界案例。哪一組 LLM 能力可以解決這個問題？",
    "prompt_en": "A tester notices that a newly automated test script often fails due to improper boundary value handling. They want to both fix the current script and ensure future test data better covers these edge cases. Which combination of LLM capabilities addresses this?",
    "options_zh": [
      "測試結果分析與測試件建立",
      "測試案例建立支援與測試預言生成",
      "測試自動化支援與測試資料生成",
      "需求分析與改善搭配測試資料生成"
    ],
    "options_en": [
      "Test result analysis and testware creation",
      "Test case creation support and test oracle generation",
      "Test automation support and test data generation",
      "Requirements analysis and improvement with test data generation"
    ],
    "answer": 2,
    "explain_zh": "依 1.2.1，測試自動化支援可協助改善既有測試腳本；測試資料生成則可建立邊界值與各種組合的測試資料。",
    "explain_en": "Per 1.2.1, test automation support improves existing test scripts, and test data generation creates boundary values and edge-case datasets."
  },
  {
    "id": "WG-CH1-25",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位資深測試人員必須為持續演進的專案準備回歸測試計畫與對應的測試報告更新。他希望流程能部分自動化，讓文件隨系統變更保持最新。哪一項 LLM 能力最適用？",
    "prompt_en": "A senior tester must prepare a regression test plan and corresponding test report updates for an evolving project. They want the process to be partially automated so documents stay current as changes occur in the system. Which LLM capability is most applicable?",
    "options_zh": [
      "測試件建立（Testware creation）",
      "需求分析與改善（Requirements analysis and improvement）",
      "測試結果分析（Test result analysis）",
      "測試預言生成（Test oracle generation）"
    ],
    "options_en": [
      "Testware creation",
      "Requirements analysis and improvement",
      "Test result analysis",
      "Test oracle generation"
    ],
    "answer": 0,
    "explain_zh": "依 1.2.1，測試件建立涵蓋協助撰寫與維護測試計畫、測試報告等各類測試文件與測試件。",
    "explain_en": "Per 1.2.1, testware creation supports generating and updating test artifacts such as test plans and test reports."
  },
  {
    "id": "WG-CH1-26",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位新進測試人員需要針對行動銀行 App 的探索性測試做法取得快速釐清，而且希望馬上獲得答案、不需額外設定任何工具。最有效率的做法是什麼？",
    "prompt_en": "A tester is new to the team and needs quick clarifications on exploratory test approaches for a mobile banking app. They want answers immediately, without setting up any additional tools. What is the most efficient approach?",
    "options_zh": [
      "把 LLM API 整合進現有測試管理系統以取得自動回應",
      "使用搭配提示詞鏈的 AI 聊天機器人，進行快速對話式引導",
      "建置客製化的 LLM 驅動探索性測試自動化工具",
      "手動撰寫探索性測試步驟文件"
    ],
    "options_en": [
      "Integrate LLM API into the existing test management system for automated responses",
      "Use an AI chatbot with prompt chaining for quick, conversational guidance",
      "Build a custom LLM-powered tool for exploratory testing automation",
      "Write manual documentation for exploratory testing steps"
    ],
    "answer": 1,
    "explain_zh": "依 1.2.2，AI 聊天機器人容易取得、免複雜整合，最適合即時對話式的詢問與探索性引導。",
    "explain_en": "Per 1.2.2, AI chatbots offer immediate, no-setup conversational guidance, making B the most efficient option."
  },
  {
    "id": "WG-CH1-27",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家公司希望每晚由 CI/CD 管線自動觸發，在不需人工介入的情況下產生數百個邊界值測試案例。哪一種做法最合適？",
    "prompt_en": "A company wants to automatically generate hundreds of boundary value test cases each night, triggered by the CI/CD pipeline, without any human intervention. Which approach fits best?",
    "options_zh": [
      "使用 AI 聊天機器人進行動態對話與迭代優化提示詞",
      "採用整合進測試自動化框架的 LLM 驅動應用程式",
      "儲存預先定義的提示詞，透過聊天介面手動執行",
      "只在探索性測試期間使用 LLM 驅動的應用程式"
    ],
    "options_en": [
      "Use an AI chatbot for dynamic conversation and iterative prompt refinement",
      "Employ an LLM-powered application integrated with the test automation framework",
      "Store predefined prompts and execute them manually via chat interface",
      "Use an LLM-powered application only during exploratory testing sessions"
    ],
    "answer": 1,
    "explain_zh": "依 1.2.2，LLM 驅動的測試應用程式透過 API 整合進測試工具或 CI/CD 管線，適合大規模、無須人工介入的自動化執行。",
    "explain_en": "Per 1.2.2, an LLM-powered application integrated with the test automation framework supports automated, unattended CI/CD execution."
  },
  {
    "id": "WG-CH1-28",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在需求工作坊中，一位利害關係人當場詢問可能的負向測試案例。測試人員需要在幾分鐘內產出，而且能邊討論邊迭代調整。哪一種做法最理想？",
    "prompt_en": "During a requirements workshop, a stakeholder asks for possible negative test cases on the spot. The tester needs them generated in minutes, with the option to refine iteratively. Which approach would be optimal?",
    "options_zh": [
      "使用搭配提示詞鏈的 AI 聊天機器人，在對話中產生並調整測試案例",
      "觸發 CI/CD 管線執行 LLM 自動化工作",
      "先手動寫完測試案例，事後再用聊天機器人驗證",
      "使用整合進建置系統的 LLM 驅動測試應用"
    ],
    "options_en": [
      "Use an AI chatbot with prompt chaining to generate and refine test cases in conversation",
      "Trigger the CI/CD pipeline to run an LLM-based automation job",
      "Write test cases manually and validate them with a chatbot afterward",
      "Use an LLM-powered testing application integrated into the build system"
    ],
    "answer": 0,
    "explain_zh": "依 1.2.2，現場快速發想並即時迭代調整，最適合使用對話式的 AI 聊天機器人。",
    "explain_en": "Per 1.2.2, an AI chatbot is optimal for on-the-spot generation and interactive iterative refinement during a workshop."
  },
  {
    "id": "WG-CH1-29",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試主管想減少重複的缺陷分類工作，希望在每晚回歸測試執行期間自動指派嚴重性與優先順序。哪一個方案最合適？",
    "prompt_en": "A test lead wants to reduce repetitive defect categorization work by automatically assigning severity and priority during nightly regression runs. Which solution is most appropriate?",
    "options_zh": [
      "每次執行完用 AI 聊天機器人逐一分析每個缺陷",
      "指派測試人員人工審查並分類所有缺陷",
      "建立一個 LLM 驅動的測試應用程式",
      "在團隊會議中用聊天機器人討論缺陷模式"
    ],
    "options_en": [
      "Use an AI chatbot to analyze each defect after the run",
      "Assign a tester to manually review and categorize all defects",
      "Create an LLM-powered testing application",
      "Use a chatbot during team meetings to discuss defect patterns"
    ],
    "answer": 2,
    "explain_zh": "依 1.2.2，每晚回歸期間自動批次分類缺陷屬於重複性自動化工作，最適合透過 LLM 驅動的測試應用程式整合進流程。",
    "explain_en": "Per 1.2.2, automating repetitive nightly defect classification fits an LLM-powered testing application."
  },
  {
    "id": "WG-CH1-30",
    "chapter": 1,
    "lo": "GenAI-1.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "下列哪一種 AI 使用深度學習技術來創造新內容？",
    "prompt_en": "Which of the following uses deep learning techniques to create new content?",
    "options_zh": [
      "符號 AI",
      "經典機器學習",
      "深度學習",
      "生成式 AI"
    ],
    "options_en": [
      "Symbolic AI",
      "Classical machine learning",
      "Deep learning",
      "Generative AI"
    ],
    "answer": 3,
    "explain_zh": "依 1.1.1，生成式 AI 是運用深度學習技術（如 Transformer）來生成文字、程式碼、圖片等新內容的 AI 類型。",
    "explain_en": "Per 1.1.1, generative AI uses deep learning techniques to create new content."
  },
  {
    "id": "WG-CH1-31",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你多次使用完全相同的提示詞，但從 LLM 收到不同的回應。為什麼會這樣？",
    "prompt_en": "You have used the same prompt multiple times, but you have received different responses for the LLM. Why is this happening?",
    "options_zh": [
      "因為提示詞寫錯了",
      "因為 LLM 具有非確定性行為（non-deterministic behavior）",
      "因為訓練資料有缺陷",
      "因為 LLM 被訓練成每次都刻意改變回應"
    ],
    "options_en": [
      "Because the prompt is incorrect",
      "Because LLMs have non-deterministic behavior",
      "Because the training data was faulty",
      "Because LLMs are trained to always vary the response"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.2，LLM 的推論建立在機率性抽樣之上，因此具有非確定性行為，相同輸入可能產生不同回應。",
    "explain_en": "Per 1.1.2, LLMs exhibit non-deterministic behavior due to probabilistic inference, so identical prompts can yield different responses."
  },
  {
    "id": "WG-CH1-32",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "詞元化（tokenization）和嵌入（embeddings）之間有什麼關係？",
    "prompt_en": "How is tokenization related to embeddings?",
    "options_zh": [
      "詞元是某個詞如何嵌入模型的數值表示",
      "詞元代表字元、子詞或詞，而嵌入捕捉詞元之間的語意、語法與上下文關係",
      "嵌入用來描述文字元件，使其能被詞元化供模型使用",
      "嵌入辨識字詞元件的非確定性行為，再用向量決定其詞元位置"
    ],
    "options_en": [
      "Tokens are a numeric representation of how a given word is embedded into the model",
      "Tokens represent characters, subwords, or words, and embeddings capture the semantic, syntactic, and contextual relationship of the tokens",
      "Embeddings describe the text component in such a way that it can be tokenized for use within the model",
      "Embeddings identify the non-deterministic behavior of a word component, which is then used to determine the positioning of its token using a vector to represent its position"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.2，詞元化會把文字拆成字元、子詞或詞等詞元，接著透過嵌入以高維數值向量捕捉詞元之間的語意、語法與上下文關係。",
    "explain_en": "Per 1.1.2, tokens represent characters, subwords, or words, while embeddings numerically capture their semantic, syntactic, and contextual relationships."
  },
  {
    "id": "WG-CH1-33",
    "chapter": 1,
    "lo": "GenAI-1.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你需要一個能以類似人類邏輯的過程協助決策的 LLM。應該使用哪一種 LLM？",
    "prompt_en": "You need an LLM that will help with decision-making based on a process similar to human logic. Which type of LLM should you use?",
    "options_zh": [
      "基礎 LLM",
      "指令微調 LLM",
      "推理型 LLM",
      "臨時型 LLM（Ad-hoc LLM）"
    ],
    "options_en": [
      "Foundation LLM",
      "Instruction-tuned LLM",
      "Reasoning LLM",
      "Ad-hoc LLM"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.3，推理型 LLM 專為複雜推理與多步驟邏輯決策設計，能模擬較結構化的邏輯思考過程。",
    "explain_en": "Per 1.1.3, a reasoning LLM is suited for logical, step-by-step decision-making."
  },
  {
    "id": "WG-CH1-34",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "使用結合視覺語言模型的 LLM 來開發測試案例，下列哪一項是它的優勢？",
    "prompt_en": "Which of the following is an advantage of using an LLM augmented with vision-language models for developing test cases?",
    "options_zh": [
      "沒有優勢，因為這類模型主要用於軍事用途",
      "它可以建立同時包含文字與視覺線索的測試案例",
      "它可以比人類更快、更準確地編輯圖片",
      "它可以直接從線框圖與截圖產生可執行程式碼"
    ],
    "options_en": [
      "There is no advantage because this type of model is used primarily for military applications",
      "It can create test cases that can include text and visual cues",
      "It can edit images much faster and more accurately than a human",
      "It can generate executable code from wireframes and screenshots"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.4，結合視覺語言模型的 LLM 能同時理解截圖／線框圖與文字需求，因此能建立包含文字與視覺線索的測試案例。",
    "explain_en": "Per 1.1.4, LLMs augmented with vision-language models can develop test cases incorporating both textual and visual cues."
  },
  {
    "id": "WG-CH1-35",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你建立了一套用來測試駕照申請的測試自動化。手邊有極大量的測試資料，但全部跑完會花太長時間。LLM 可以如何協助解決這個問題？",
    "prompt_en": "You have created test automation that will be used to test driver’s license applications. There is a huge amount of data available for this testing, but it will take too long to test with all of that data. How can an LLM help with this problem?",
    "options_zh": [
      "它可以建立新的合成資料以保護個人隱私",
      "它可以用現有資料，並依資料規則補上缺少的資料",
      "它可以把現有資料拆分成較小的子集，同時保留有意義的變異",
      "它可以刪除重複資料並以新資料取代"
    ],
    "options_en": [
      "It can create new synthetic data that will protect private information",
      "It can take the existing data and augment that with data that is missing according to the data rules",
      "It can take the existing data and break it into smaller sets that will contain interesting variances",
      "It can delete data that is duplicated and replace it with new data"
    ],
    "answer": 2,
    "explain_zh": "題目核心問題是「資料量太大、全部測完耗時太久」。LLM 可以協助分析並篩選出較小但涵蓋重要變異與代表性情境的測試資料子集（C）。",
    "explain_en": "Since the problem is excessive data volume making execution too slow, using an LLM to reduce the dataset into smaller representative subsets with interesting variances (C) directly addresses it."
  },
  {
    "id": "WG-CH1-36",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你的組織正在開發一套測試管理工具，會用 AI 根據需求、一般測試知識與過去發現的問題來產生、分類並儲存測試案例。最適合採用下列哪一種互動模式？",
    "prompt_en": "Your organization is developing a test management tool that will use AI to generate, classify, and store test cases based on requirements, general testing knowledge, and previous issues found. Which of the following interaction models would be best to use?",
    "options_zh": [
      "由聊天機器人和 LLM 對話",
      "由聊天機器人和另一個已用你們系統訓練過的聊天機器人對話",
      "透過 LLM 的 API，讓測試任務資訊進出 LLM",
      "透過 LLM 的 API，把測試案例資訊送進 LLM 並儲存在 LLM 裡面"
    ],
    "options_en": [
      "Chatbots talking to the LLM",
      "Chatbots talking to other chatbots that have been trained on your system",
      "APIs of the LLM to allow the test task information to pass into and out of the LLM",
      "APIs of the LLM to pass the test case information into the LLM to be stored there"
    ],
    "answer": 2,
    "explain_zh": "依 1.2.2，測試管理工具整合 GenAI 時，應透過 LLM 的 API 傳遞與接收測試任務資訊；測試案例應儲存在工具的資料庫，而非存在 LLM 本身（故排除 D）。",
    "explain_en": "Per 1.2.2, LLM-powered testing applications use LLM APIs to pass test task data into and out of the LLM, while storing test cases in the tool's own storage rather than inside the LLM."
  },
  {
    "id": "WG-CH1-37",
    "chapter": 1,
    "lo": "GenAI-1.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "哪一種 AI 使用以規則為基礎的系統來模仿人類決策？",
    "prompt_en": "Which type of AI uses rule-based systems to mimic human decision-making?",
    "options_zh": [
      "經典機器學習",
      "深度學習",
      "生成式 AI",
      "符號 AI"
    ],
    "options_en": [
      "Classical Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Symbolic AI"
    ],
    "answer": 3,
    "explain_zh": "依 1.1.1，符號 AI 使用符號與規則式系統來表示知識並模仿人類決策。",
    "explain_en": "Per 1.1.1, symbolic AI uses rule-based systems to mimic human decision-making."
  },
  {
    "id": "WG-CH1-38",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "嵌入（embeddings）在大語言模型中的角色是什麼？",
    "prompt_en": "What is the role of embeddings in large language models?",
    "options_zh": [
      "把文字拆成較小的單位",
      "把關鍵字對應到測試腳本",
      "以數值方式編碼詞元之間的語意關係",
      "訓練 LLM 遵循使用者指令"
    ],
    "options_en": [
      "Breaking down text into smaller units",
      "Mapping keywords to test scripts",
      "Numerically encoding semantic relationships between tokens",
      "Training LLMs to follow user instructions"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.2 與附錄 D，嵌入以高維數值向量捕捉詞元之間的語意與上下文關係。A 是詞元化，D 是指令微調。",
    "explain_en": "Per 1.1.2 and Appendix D, embeddings numerically encode semantic and contextual relationships between tokens. A is tokenization; D is instruction-tuning."
  },
  {
    "id": "WG-CH1-39",
    "chapter": 1,
    "lo": "GenAI-1.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項最能描述 LLM 的行為？",
    "prompt_en": "Which of the following best describes the behavior of LLMs?",
    "options_zh": [
      "完全確定性的輸出",
      "以規則為基礎的推理",
      "帶有機率變異的統計推論",
      "手動特徵抽取"
    ],
    "options_en": [
      "Fully deterministic outputs",
      "Rule-based reasoning",
      "Statistical inference with probabilistic variation",
      "Manual feature extraction"
    ],
    "answer": 2,
    "explain_zh": "依 1.1.2，LLM 在推論時依統計機率預測下一個詞元，因此輸出具有機率變異與非確定性。",
    "explain_en": "Per 1.1.2, LLMs perform statistical inference with probabilistic variation rather than deterministic or rule-based reasoning."
  },
  {
    "id": "WG-CH1-40",
    "chapter": 1,
    "lo": "GenAI-1.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "指令微調 LLM 和基礎 LLM 的差別是什麼？",
    "prompt_en": "What differentiates instruction-tuned LLMs from foundation LLMs?",
    "options_zh": [
      "指令微調 LLM 可以處理圖片",
      "它們經過訓練，能針對提示詞提供符合指令的特定回應",
      "它們的模型尺寸比較小",
      "它們只針對程式碼生成做優化"
    ],
    "options_en": [
      "Instruction-tuned LLMs can process images",
      "They are trained to follow prompts with specific responses",
      "They are smaller in size",
      "They are optimized only for code generation"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.3，指令微調 LLM 是在基礎 LLM 上進一步微調，以更準確地遵循提示詞指令並給出符合期待的回應。",
    "explain_en": "Per 1.1.3, instruction-tuned LLMs are fine-tuned from foundation models specifically to follow prompts and produce aligned responses."
  },
  {
    "id": "WG-CH1-41",
    "chapter": 1,
    "lo": "GenAI-1.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項能力通常不屬於 LLM 在軟體測試中的應用？",
    "prompt_en": "Which capability is NOT typically associated with LLMs in software testing?",
    "options_zh": [
      "測試資料生成",
      "視覺 UI 原型設計",
      "測試結果分析",
      "缺陷回報"
    ],
    "options_en": [
      "Test data generation",
      "Visual UI prototyping",
      "Test result analysis",
      "Defect reporting"
    ],
    "answer": 1,
    "explain_zh": "依 1.2.1，測試資料生成、測試結果分析與缺陷回報相關任務皆屬 LLM 測試能力；視覺 UI 原型設計則屬於設計工作，而非大綱列出的測試能力。",
    "explain_en": "Per 1.2.1, test data generation, test result analysis, and defect reporting support testing tasks, whereas visual UI prototyping is not a typical LLM software testing capability."
  },
  {
    "id": "WG-CH1-42",
    "chapter": 1,
    "lo": "GenAI-1.1.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "多模態 LLM 的哪一項特性支援涉及 GUI 線框圖的軟體測試任務？",
    "prompt_en": "Which feature of multimodal LLMs supports software testing tasks involving GUI wireframes?",
    "options_zh": [
      "嵌入詞元分析",
      "視覺語言整合",
      "提示詞鏈",
      "關鍵字擷取"
    ],
    "options_en": [
      "Embedding token analysis",
      "Vision-language integration",
      "Prompt chaining",
      "Keyword extraction"
    ],
    "answer": 1,
    "explain_zh": "依 1.1.4，視覺語言整合讓多模態 LLM 能同時解析 GUI 線框圖等視覺資料與文字需求。",
    "explain_en": "Per 1.1.4, vision-language integration enables multimodal LLMs to analyze GUI wireframes alongside textual requirements."
  },
  {
    "id": "WG-CH1-43",
    "chapter": 1,
    "lo": "GenAI-1.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "軟體測試人員使用 AI 聊天機器人的一項主要優勢是什麼？",
    "prompt_en": "What is a key advantage of using AI chatbots for software testers?",
    "options_zh": [
      "有限的互動能力",
      "解讀提示詞時缺乏彈性",
      "容易取得且能以自然語言互動",
      "完全整合的自動化"
    ],
    "options_en": [
      "Limited interaction capabilities",
      "Inflexibility in prompt interpretation",
      "Ease of access and natural language interaction",
      "Fully integrated automation"
    ],
    "answer": 2,
    "explain_zh": "依 1.2.2，AI 聊天機器人最大的優勢是容易上手、透過自然語言即可即時互動；完全整合的自動化則屬於 LLM 驅動的測試應用。",
    "explain_en": "Per 1.2.2, AI chatbots provide ease of access and natural language interaction, while full workflow automation belongs to LLM-powered testing applications."
  },
  {
    "id": "WG-CH2-01",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一組是有效提示詞的六個元件？",
    "prompt_en": "Which of the following are the six components of an effective prompt?",
    "options_zh": [
      "提示詞鏈、人物誌、指令、假設、限制條件、輸出格式",
      "角色、偏差、上下文、指令、輸入資料、限制條件、輸出資料",
      "人物誌、背景、指令、輸入資料、輸出資料、假設",
      "角色、上下文、指令、輸入資料、限制條件、輸出格式"
    ],
    "options_en": [
      "Prompt Chain, Persona, Instruction, Assumptions, Constraints, Output Format",
      "Role, Bias, Context, Instruction, Input Data, Constraints, Output Data",
      "Persona, Background, Instruction, Input Data, Output Data, Assumptions",
      "Role, Context, Instruction, Input Data, Constraints, Output Format"
    ],
    "answer": 3,
    "explain_zh": "依 2.1.1，結構化提示詞的六個元件依序為：角色（Role）、上下文（Context）、指令（Instruction）、輸入資料（Input data）、限制條件（Constraints）與輸出格式（Output format）。",
    "explain_en": "Per 2.1.1, the six components of a structured prompt are Role, Context, Instruction, Input Data, Constraints, and Output Format."
  },
  {
    "id": "WG-CH2-02",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你提供了一個結構化提示詞給 GenAI 模型來建立測試案例，並指定希望收到的測試案例格式如下：• 測試描述 • 來源參照 • 執行步驟 • 預期結果。這是結構化提示詞中哪一個元件的例子？",
    "prompt_en": "You have provided a structured prompt to a GenAI model regarding the creation of test cases. You have specified that you want to receive test cases in the following format: • Description of test • Reference to source • Steps to complete • Expected outcome This is an example of what component of a structured prompt?",
    "options_zh": [
      "角色（Role）",
      "上下文（Context）",
      "指令（Instruction）",
      "輸出格式（Output format）"
    ],
    "options_en": [
      "Role",
      "Context",
      "Instruction",
      "Output format"
    ],
    "answer": 3,
    "explain_zh": "依 2.1.1，指定模型回覆的預期格式、結構與欄位屬於「輸出格式（Output format）」。",
    "explain_en": "Per 2.1.1, specifying the expected structure and fields of the response is the Output format component."
  },
  {
    "id": "WG-CH2-03",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "如果你的測試流程包含複雜任務，而且在往下進行之前需要檢查中間結果，哪一種提示技巧最合適？",
    "prompt_en": "If you have a test process with complex tasks and you will need to check intermediate results before proceeding, which prompting technique is the most appropriate?",
    "options_zh": [
      "提示詞鏈（Prompt chaining）",
      "少樣本提示（Few-shot prompting）",
      "零樣本提示（Zero-shot prompting）",
      "元提示（Meta prompting）"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Zero-shot prompting",
      "Meta prompting"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.2 與 2.2.5，提示詞鏈把複雜任務拆成多個中間步驟，每步檢查並修正中間結果後再進到下一步。",
    "explain_en": "Per 2.1.2 and 2.2.5, prompt chaining breaks complex tasks into intermediate steps with verification before proceeding."
  },
  {
    "id": "WG-CH2-04",
    "chapter": 2,
    "lo": "GenAI-2.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "關於 LLM 的使用者提示詞（user prompt），下列哪一項是正確的？",
    "prompt_en": "Which of the following is true regarding a user prompt for an LLM?",
    "options_zh": [
      "它在對話開始時設定一次後就不變",
      "它通常由開發人員設定",
      "它通常會隨著每次互動而改變",
      "它與使用者無關，因此不管使用者怎麼措辭，回應都會一致"
    ],
    "options_en": [
      "It is set once at the start of the conversation",
      "It is usually set by the developer",
      "It usually changes with each interaction",
      "It is user-independent, so the response will be consistent regardless of how the user words the prompt"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.3，使用者提示詞是終端使用者每次互動輸入的具體問題或任務，通常每次互動都會改變；A 和 B 描述的是系統提示詞。",
    "explain_en": "Per 2.1.3, the user prompt is entered by the user and typically changes with each interaction; A and B describe the system prompt."
  },
  {
    "id": "WG-CH2-05",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你正在進行一個電子商務系統的汰換專案，手邊有一大批測試條件要測，但時間不夠測完所有條件。你有一個受過測試訓練的 LLM 可以使用。在這個情境下，怎麼用它最好？",
    "prompt_en": "You are working on a replacement of an e-commerce system. You have been given a large set of test conditions to test. There is not adequate time to test all the conditions. You have a testing-trained LLM that you can use. How can you best use it in this situation?",
    "options_zh": [
      "讓 LLM 根據類似的測試條件估算測試需要多久，再把時程放進整體專案時程，好爭取足夠的測試時間。",
      "把過去的缺陷、終端使用者需求與金流法規提供給 LLM，讓它判斷各測試條件的相對風險，再用來排定測試優先順序。",
      "讓 LLM 根據測試條件產生並執行所有測試案例，這樣就能大幅省時間。",
      "讓 LLM 產生涵蓋每種可能購買情境的測試資料，確保不漏掉任何邊界案例，消除測試逃逸以幫助時程。"
    ],
    "options_en": [
      "The LLM can create an estimate for how long testing will take based on similar test conditions. This schedule can then be incorporated into the overall project schedule to allow adequate time for testing.",
      "The LLM can be fed information regarding previous defects, end- user requirements, and payment regulations to let it determine the relative risk of all the test conditions. This can then be used to prioritize the testing.",
      "The LLM can generate and execute all the test cases based on the test conditions, which will save significant time.",
      "The LLM can generate test data to cover every possible purchasing scenario. This will ensure testing will not miss any corner cases, and that will help the schedule by eliminating any testing escapes."
    ],
    "answer": 1,
    "explain_zh": "依 2.2.1，時間有限時，GenAI 可結合歷史缺陷、需求與法規等風險資訊來協助排定測試條件的風險優先順序（風險導向測試）。",
    "explain_en": "Per 2.2.1, feeding defect history, requirements, and regulations to prioritize test conditions by risk is the best way to handle limited testing time."
  },
  {
    "id": "WG-CH2-06",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你拿到的需求包含 GUI 線框圖和 User Story，你想用這些資料建立一組測試的測試條件。應該如何運用提示詞來評估輸入並建立測試條件？",
    "prompt_en": "You have been given requirements in the form of wireframes of the GUI and user stories. You want to use these to create the test conditions for a set of tests. How should you use prompts to evaluate the inputs and create the test conditions?",
    "options_zh": [
      "套用多模態提示詞（multimodal prompts）",
      "設定明確的系統參數來定義要使用的圖形",
      "套用提示詞鏈",
      "使用元提示讓提示詞能持續優化"
    ],
    "options_en": [
      "Apply multimodal prompts",
      "Set well-defined system parameters to define the graphics to be used",
      "Apply prompt chaining",
      "Use meta prompting so the prompts can be continuously refined"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.1 與 HO-2.2.1a，同時處理 GUI 線框圖（圖像）與 User Story（文字）來產出測試條件／驗收準則，應使用多模態提示詞。",
    "explain_en": "Per 2.2.1 and HO-2.2.1a, combining GUI wireframes (images) with user stories (text) calls for multimodal prompts."
  },
  {
    "id": "WG-CH2-07",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你已經連續幾年測試同一套軟體的各個版本，但品質似乎沒有提升，每次發布在測試階段都抓到一樣多的缺陷。AI 可以如何協助解決這個問題？",
    "prompt_en": "You have been testing versions of the same software over several years. Rather than the quality improving, it seems to just stay the same, with the same high number of defects being caught during testing for each release. How could AI help with this problem?",
    "options_zh": [
      "分析測試失敗紀錄，把上次失敗的測試排到最前面，讓每次新版本優先執行。",
      "用元提示審查每個測試案例是否有效，把無效的測試從測試套件中移除。",
      "建立跨版本共用的大型測試資料集，確保不是資料變異導致重複失敗。",
      "針對跨版本發現的所有缺陷進行根因分析，找出共同原因，再用這些資訊改善開發與分析流程。"
    ],
    "options_en": [
      "It could analyze test failures and prioritize the tests that failed last time so they are executed first for each new release.",
      "It could use meta prompting to review each test case to determine if it is an effective test. Ineffective tests could then be removed from the overall test suite.",
      "It could create large sets of test data that are used across releases of the product to ensure that data variance is not causing the repeated failures.",
      "It could conduct root cause analysis over all the defects found across releases to determine the common causes. This information could then be used to improve development and analysis processes."
    ],
    "answer": 3,
    "explain_zh": "依 2.2.4（測試監控與測試控制）與 1.2.1，GenAI 可跨版本分析歷史缺陷做根因分析（root cause analysis），找出反覆發生問題的根本原因以改善上游流程。",
    "explain_en": "Per 2.2.4, GenAI can perform root cause analysis across historical defect data to identify recurring causes and improve development and analysis processes."
  },
  {
    "id": "WG-CH2-08",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你正在負責一個受到高階主管密切關注的關鍵專案，因此簡明清楚的測試進度報告至關重要。你雖然使用測試管理系統的報表功能，但問題與趨勢分析都得靠你手動整理。AI 可以如何幫忙？",
    "prompt_en": "You are working on a critical project that is under the scrutiny of senior management. As a result, simple and clear reporting of testing progress is paramount. You are using the test reporting capabilities of your test management system, but any analysis of the issues and trends has to be done manually by you. How could AI help with this situation?",
    "options_zh": [
      "AI 可以分析所有未關閉的缺陷，只靠缺陷報告的關鍵字就驗證優先順序是否正確。",
      "AI 可以追蹤哪些測試案例找到最多缺陷，讓你把那些案例放進報告中特別標出。",
      "AI 可以分析缺陷與測試案例執行資訊，提供趨勢資訊與根因分析，並對應到軟體的使用案例。",
      "AI 可以自動把現有儀表板寄給相關主管，例如把缺陷報告寄給開發主管與測試主管。"
    ],
    "options_en": [
      "AI could analyze all the open defects and verify that the prioritization is correct based on keywords in the defect report.",
      "AI could track which test cases are finding the most defects, so you could highlight those on your reports.",
      "AI could analyze the defect and test case execution information and provide trending information and root cause analysis mapped to the use cases for the software.",
      "AI would automatically email the existing dashboards to the pertinent executives to ensure they always have the latest information available. For example, defect reports would go to the development management, defect reports to the test management, etc."
    ],
    "answer": 2,
    "explain_zh": "依 2.2.4，GenAI 在測試監控中可自動從測試執行與缺陷資料中擷取洞察、趨勢分析與根因分析，協助產生清楚且有價值的進度報告。",
    "explain_en": "Per 2.2.4, GenAI supports test monitoring by extracting trends and root cause analysis from execution and defect data for clear management reporting."
  },
  {
    "id": "WG-CH2-09",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你正在測試一個新系統，但需求非常高階、缺乏細節。你應該使用哪一種提示技巧來起步，取得如何推進測試案例生成的想法？",
    "prompt_en": "You are working on testing a new system. The requirements are high-level and lack detail. What prompting technique should you use to get started to get some ideas for how to progress with test case generation?",
    "options_zh": [
      "提示詞鏈",
      "少樣本提示",
      "元提示（Meta prompting）",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.5，面對全新、彈性高或尚不確定怎麼下手撰寫提示詞的任務時，建議使用元提示，先給大方向目標，讓 LLM 協助產出並迭代優化提示詞。",
    "explain_en": "Per 2.2.5, meta prompting is recommended for new, flexible tasks where you start with a broad objective and let the LLM help craft and refine prompts."
  },
  {
    "id": "WG-CH2-10",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你正在使用 GenAI 為一個高度規則導向的應用程式建立測試案例，並要求它用決策表來建構測試案例。哪一個度量最適合用來判斷它在這項請求上的表現有多好？",
    "prompt_en": "You are using GenAI to create test cases for you for a heavily rules-based application. You have requested that it use decision tables to build the test cases. Which metric would be the best one to use to determine how well it has done with this request?",
    "options_zh": [
      "準確度（Accuracy）",
      "召回率（Recall）",
      "多樣性（Diversity）",
      "時間效率（Time Efficiency）"
    ],
    "options_en": [
      "Accuracy",
      "Recall",
      "Diversity",
      "Time Efficiency"
    ],
    "answer": 1,
    "explain_zh": "依 2.3.1，召回率（Recall）衡量模型識別資料集中所有相關項目的能力（例如是否涵蓋資料類別的所有有效與無效等價類），因此用來檢查決策表是否涵蓋所有規則組合最貼切。若偏重整體與規格的一致性，準確度（Accuracy）也會一併參考。",
    "explain_en": "Per 2.3.1, Recall measures whether all relevant instances are identified (such as covering all valid and invalid partitions, analogous to decision-table rules). Accuracy may also be considered for overall correctness.",
    "notes_zh": [
      "A（準確度 Accuracy）與 B（召回率 Recall）在 2.3.1 定義下皆有討論空間；本題因強調用決策表覆蓋所有規則組合，依 2.3.1 對 Recall 的範例（覆蓋所有有效與無效等價類）對應 B"
    ],
    "notes_en": [
      "A (Accuracy) and B (Recall) are both discussable under 2.3.1; because the item stresses covering every decision-table rule combination, it maps to B using the 2.3.1 Recall example (cover all valid and invalid equivalence partitions)."
    ],
    "flags": [
      "A（準確度 Accuracy）與 B（召回率 Recall）在 2.3.1 定義下皆有討論空間；本題因強調用決策表覆蓋所有規則組合，依 2.3.1 對 Recall 的範例（覆蓋所有有效與無效等價類）對應 B"
    ]
  },
  {
    "id": "WG-CH2-11",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你一直在迭代修改用來讓 GenAI 建立測試案例的提示詞，但即使不斷調整並補充更多資訊，輸出還是持續出現同一類問題。你可以採用哪一種技巧，善用這些問題來更好地評估並優化提示詞？",
    "prompt_en": "You have been iteratively modifying your prompt for GenAI test case creation. You are still getting the same types of issues with the output, even though you keep refining the prompts and adding more information. What technique can you employ to use those issues to better evaluate and refine the prompts?",
    "options_zh": [
      "迭代修改提示詞（Iterative prompt modification）",
      "提示詞 A/B 測試（A/B testing of prompts）",
      "輸出分析（Output analysis）",
      "調整提示詞具體程度（Adjusting prompt specificity）"
    ],
    "options_en": [
      "Iterative prompt modification",
      "A/B testing of prompts",
      "Output analysis",
      "Adjusting prompt specificity"
    ],
    "answer": 2,
    "explain_zh": "依 2.3.2，輸出分析（Output analysis）是指系統性檢視模型輸出中的重複問題或錯誤模式，再據以有針對性地修改提示詞。",
    "explain_en": "Per 2.3.2, output analysis systematically examines recurring issues in LLM outputs to guide targeted prompt refinement."
  },
  {
    "id": "WG-CH2-12",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項「不是」結構化 GenAI 提示詞的元件？",
    "prompt_en": "Which of the following is NOT a component of a structured GenAI prompt?",
    "options_zh": [
      "角色（Role）",
      "輸出格式（Output format）",
      "評估（Evaluation）",
      "輸入資料（Input data）"
    ],
    "options_en": [
      "Role",
      "Output format",
      "Evaluation",
      "Input data"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.1，結構化提示詞的六個元件是角色、上下文、指令、輸入資料、限制條件與輸出格式，不包含「評估（Evaluation）」。",
    "explain_en": "Per 2.1.1, the six components are Role, Context, Instruction, Input data, Constraints, and Output format; Evaluation is not one of them."
  },
  {
    "id": "WG-CH2-13",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試分析任務中，提示詞鏈（prompt chaining）最主要的優點是什麼？",
    "prompt_en": "What is the key benefit of prompt chaining in test analysis tasks?",
    "options_zh": [
      "提高測試執行速度",
      "降低硬體成本",
      "能把任務拆成更小、可驗證的步驟",
      "不需要人工驗證"
    ],
    "options_en": [
      "Increases the speed of testing",
      "Reduces hardware costs",
      "Allows breaking down tasks into smaller, verifiable steps",
      "Eliminates human verification"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，提示詞鏈將複雜任務拆分成多個小步驟，每步中間可經人工或自動檢核修正，藉此提升最終準確度。",
    "explain_en": "Per 2.1.2, prompt chaining breaks complex tasks into smaller verifiable steps so errors are caught and corrected along the way."
  },
  {
    "id": "WG-CH2-14",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "少樣本提示（few-shot prompting）特別適合哪一種任務？",
    "prompt_en": "Few-shot prompting is especially useful for which kind of tasks?",
    "options_zh": [
      "不需要任何範例的任務",
      "高度重複且需要特定輸出格式的任務",
      "完全新穎且高度動態的任務",
      "硬體除錯"
    ],
    "options_en": [
      "Tasks requiring zero examples",
      "Highly repetitive tasks with specific output formats",
      "Completely novel and dynamic tasks",
      "Debugging hardware"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.5，少樣本提示透過提供數個範例，特別適合重複性高、且要求固定格式或模式的任務（如 Gherkin 案例或關鍵字驅動測試）。",
    "explain_en": "Per 2.2.5, few-shot prompting excels at repetitive tasks requiring a specific, constrained output format."
  },
  {
    "id": "WG-CH2-15",
    "chapter": 2,
    "lo": "GenAI-2.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "哪一種提示詞通常對終端使用者不可見，但會定義 AI 的整體行為？",
    "prompt_en": "Which type of prompt is typically NOT visible to the user but defines the AI’s behavior?",
    "options_zh": [
      "使用者提示詞（User prompt）",
      "元提示（Meta prompt）",
      "系統提示詞（System prompt）",
      "零樣本提示（Zero-shot prompt）"
    ],
    "options_en": [
      "User prompt",
      "Meta prompt",
      "System prompt",
      "Zero-shot prompt"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.3，系統提示詞通常由開發人員或測試人員預先設定，在多數介面中對使用者隱藏且不可修改，用來規範模型的整體行為與風格。",
    "explain_en": "Per 2.1.3, the system prompt is typically hidden from end users and defines the model's overall behavior and operational parameters."
  },
  {
    "id": "WG-CH2-16",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試分析的情境下，GenAI 通常「不會」用來做下列哪一項工作？",
    "prompt_en": "Which task is GenAI NOT typically used for in the context of test analysis?",
    "options_zh": [
      "找出測試依據中的缺陷",
      "產生測試條件",
      "使用者介面設計",
      "測試覆蓋度分析"
    ],
    "options_en": [
      "Identify defects in test basis",
      "Generating test conditions",
      "User interface design",
      "Test coverage analysis"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.1，GenAI 支援測試分析的工作包含找出測試依據缺陷、產生與排序測試條件、以及覆蓋度分析；使用者介面設計不是測試分析工作。",
    "explain_en": "Per 2.2.1, test analysis tasks include defect identification in the test basis, test condition generation, and coverage analysis—not UI design."
  },
  {
    "id": "WG-CH2-17",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "哪一種提示技巧能讓 LLM 自行產生或優化提示詞？",
    "prompt_en": "Which prompting technique enables the LLM to create or refine prompts by itself?",
    "options_zh": [
      "提示詞鏈",
      "少樣本提示",
      "元提示（Meta prompting）",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，元提示是利用模型產生或改進提示詞的能力，再由測試人員評估與迭代修正。",
    "explain_en": "Per 2.1.2, meta prompting uses the LLM to generate or refine prompts iteratively with tester evaluation."
  },
  {
    "id": "WG-CH2-18",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項是在測試設計與測試實作中使用 GenAI 的好處？",
    "prompt_en": "Which of these is a benefit of using GenAI for test design and implementation?",
    "options_zh": [
      "縮減測試團隊人數",
      "產生端對端 UI 程式碼",
      "協助排定測試執行的優先順序與排程",
      "撰寫版本發布說明"
    ],
    "options_en": [
      "Reduces test team size",
      "Generates end-to-end UI code",
      "Assists in prioritizing and scheduling test execution",
      "Creates release notes"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.2，GenAI 在測試設計與實作中可支援產生測試案例、合成測試資料、產生自動化腳本，以及協助排定測試執行的優先順序與排程。",
    "explain_en": "Per 2.2.2, GenAI supports test design and implementation by assisting with test case creation, test data, scripts, and test execution prioritization and scheduling."
  },
  {
    "id": "WG-CH2-19",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "哪一項活動會搭配少樣本提示來使用關鍵字驅動（keyword-driven）測試自動化？",
    "prompt_en": "Which activity uses keyword-driven test automation with few-shot prompting?",
    "options_zh": [
      "測試資料合成",
      "功能性測試案例生成",
      "自動化回歸測試腳本撰寫",
      "輸出格式化"
    ],
    "options_en": [
      "Test data synthesis",
      "Functional test case generation",
      "Automated regression test scripting",
      "Output formatting"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.3 與 HO-2.2.3b，在自動化回歸測試中，可使用少樣本提示搭配既有關鍵字範例來建立與維護關鍵字驅動的測試腳本。",
    "explain_en": "Per 2.2.3 and HO-2.2.3b, few-shot prompting with keyword examples is used to create and manage keyword-driven automated regression test scripts."
  },
  {
    "id": "WG-CH2-20",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "使用 GenAI 進行測試監控（test monitoring）的主要目標是什麼？",
    "prompt_en": "What is the primary goal of test monitoring using GenAI?",
    "options_zh": [
      "刪除測試案例",
      "招募測試團隊成員",
      "從測試資料中自動擷取洞察",
      "降低測試覆蓋率"
    ],
    "options_en": [
      "Test case deletion",
      "Test team hiring",
      "Automated extraction of insights from test data",
      "Reducing test coverage"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.4，GenAI 在測試監控中的核心價值是自動分析測試執行與缺陷資料、擷取趨勢與洞察，協助即時掌握品質狀態。",
    "explain_en": "Per 2.2.4, GenAI in test monitoring automatically extracts insights and trends from test execution and defect data."
  },
  {
    "id": "WG-CH2-21",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "哪一個度量用來評估測試輸出是否符合測試依據（test basis）？",
    "prompt_en": "Which metric evaluates if the test output aligns with the test basis?",
    "options_zh": [
      "多樣性（Diversity）",
      "相關性與上下文契合度（Relevance and Contextual Fit）",
      "召回率（Recall）",
      "時間效率（Time Efficiency）"
    ],
    "options_en": [
      "Diversity",
      "Relevance and Contextual Fit",
      "Recall",
      "Time Efficiency"
    ],
    "answer": 1,
    "explain_zh": "依 2.3.1，相關性與上下文契合度的範例即為「產生的測試案例與測試依據保持一致，並整合領域專屬需求的程度」。",
    "explain_en": "Per 2.3.1, Relevance and Contextual Fit measures how well generated test cases align with the test basis and domain-specific requirements."
  },
  {
    "id": "WG-CH2-22",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "哪一種技巧是透過比較不同版本的提示詞，看哪一個效果更好？",
    "prompt_en": "Which technique involves comparing prompt versions to see which works better?",
    "options_zh": [
      "少樣本提示",
      "系統提示",
      "提示詞鏈",
      "A/B 測試（A/B testing）"
    ],
    "options_en": [
      "Few-shot prompting",
      "System prompting",
      "Prompt chaining",
      "A/B testing"
    ],
    "answer": 3,
    "explain_zh": "依 2.3.2，提示詞的 A/B 測試是指準備多個版本的提示詞並比較它們的輸出品質，以選出表現最佳的版本。",
    "explain_en": "Per 2.3.2, A/B testing of prompts compares multiple prompt versions to identify which performs best."
  },
  {
    "id": "WG-CH2-23",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位資深測試分析師很難從 LLM 得到精準的 API 測試案例建議，因為模型一直給出過於籠統的回應。他已經提供了 API 規格和範例端點，但希望在「單一次查詢」中就能得到更貼近上下文、逐步清楚的結果。哪一種做法最可能解決這個問題？",
    "prompt_en": "A senior test analyst is struggling to get precise API test case suggestions from an LLM because the model keeps giving overly generic responses. They have already provided the API specification and example endpoints but want more context-aware, step-by-step results in a single query. Which approach is most likely to solve this problem?",
    "options_zh": [
      "套用元提示，指示 LLM 在定稿前自行批判評估並改進自己的輸出",
      "使用少樣本提示，在 API 規格之外提供多個高品質的輸入輸出範例",
      "完全改用非結構化提示詞以鼓勵創意",
      "套用提示詞鏈，把任務拆成數個相依的提示詞"
    ],
    "options_en": [
      "Apply meta prompting to instruct the LLM to critically evaluate and improve its own output before finalizing the response",
      "Use few-shot prompting to provide multiple high-quality examples alongside the API specification",
      "Switch entirely to unstructured prompts to encourage creativity",
      "Apply prompt chaining by splitting the task into several dependent prompts"
    ],
    "answer": 1,
    "explain_zh": "題目限定「單一次查詢」，因此排除需多步驟的 D（提示詞鏈）。依 2.1.2，在單一提示詞中提供多個高品質的輸入輸出範例（少樣本提示，B）能有效鞏固模型輸出品質與格式；A 把元提示描述為模型自評輸出，與大綱定義（產生與優化提示詞）略有出入。",
    "explain_en": "Because a single query is required, D (prompt chaining) is ruled out. Providing multiple high-quality examples via few-shot prompting (B) reinforces expected output in one prompt; A loosely describes self-critique rather than standard meta prompting.",
    "notes_zh": [
      "題幹已提到給了 example endpoints 且要求 single query，A 對元提示的描述偏「自我審查輸出」而非「產生／優化提示詞」，故依大綱選 B（少樣本提示提供多個高品質範例）；惟題幹與選項設計略顯曖昧"
    ],
    "notes_en": [
      "The stem already mentions example endpoints and asks for a single query. A describes meta prompting more as self-review of output than generating/refining a prompt, so the syllabus answer is B (few-shot prompting with several high-quality examples); the stem and options are slightly ambiguous."
    ],
    "flags": [
      "題幹已提到給了 example endpoints 且要求 single query，A 對元提示的描述偏「自我審查輸出」而非「產生／優化提示詞」，故依大綱選 B（少樣本提示提供多個高品質範例）；惟題幹與選項設計略顯曖昧"
    ]
  },
  {
    "id": "WG-CH2-24",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員需要 LLM 為金融系統產生風險導向的安全測試案例，希望每個輸出都依風險等級分組並附上理由。他最初的嘗試雖然產出了測試案例，但缺少風險分類和說明。最有效率的改善方式是什麼？",
    "prompt_en": "A tester needs the LLM to generate risk-based security test cases for a financial system. They want each output to be grouped by risk level and justified with reasoning. Their initial attempts produced test cases but lacked risk categorization and explanations. What is the most efficient way to address this?",
    "options_zh": [
      "使用包含明確區段的結構化提示詞",
      "使用極簡、開放式的提示詞，讓 LLM 自己決定最佳結構",
      "只靠提示詞鏈但不指定風險分類，讓模型自行推測",
      "用不相關領域的範例做少樣本提示來展示想要的格式"
    ],
    "options_en": [
      "Use a structured prompt with explicit sections",
      "Use a minimal, open-ended prompt to let the LLM decide the best structure for the results",
      "Rely only on prompt chaining without specifying risk categories, letting the model infer them",
      "Apply few-shot prompting with unrelated domain examples to show the desired format"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1，使用結構化提示詞（明確寫出指令、限制條件與輸出格式，要求依風險等級分組並附理由）最直接有效。",
    "explain_en": "Per 2.1.1, a structured prompt with explicit instructions and output format directly ensures risk grouping and justification."
  },
  {
    "id": "WG-CH2-25",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 QA 主管想請 LLM 為網頁薪資系統建立回歸測試案例，希望模型聚焦在稅務計算功能，同時遵守公司的測試案例命名規範。哪一個結構化提示詞元件最直接確保公司命名規範被套用？",
    "prompt_en": "A QA lead wants the LLM to create regression test cases for a web-based payroll system. They want the model to focus on tax calculation features while following company naming conventions for test cases. Which structured prompt component directly ensures the company naming conventions are applied?",
    "options_zh": [
      "輸出格式（Output format）",
      "限制條件（Constraints）",
      "上下文（Context）",
      "指令（Instruction）"
    ],
    "options_en": [
      "Output format",
      "Constraints",
      "Context",
      "Instruction"
    ],
    "answer": 1,
    "explain_zh": "依 2.1.1，限制條件（Constraints）用來列出模型必須遵守的規則或特別注意事項（例如必須遵守公司命名規範），說明指令該如何套用到輸入資料上。",
    "explain_en": "Per 2.1.1, Constraints specify mandatory rules and restrictions (such as adhering to company naming conventions). Output format is closely related, but rules to obey fall under Constraints.",
    "notes_zh": [
      "命名規範有時也被歸在輸出格式（A），但依 2.1.1，執行任務時必須遵守的特定規則屬限制條件（Constraints, B）"
    ],
    "notes_en": [
      "Naming conventions are sometimes grouped under output format (A), but per 2.1.1 a specific rule that must be followed while performing the task is a constraint (B)."
    ],
    "flags": [
      "命名規範有時也被歸在輸出格式（A），但依 2.1.1，執行任務時必須遵守的特定規則屬限制條件（Constraints, B）"
    ]
  },
  {
    "id": "WG-CH2-26",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試自動化工程師請 LLM 產生驗證購物車的 Selenium 腳本，並提供了範例使用者流程與程式碼片段來引導生成過程。提供這些範例主要對應哪一個結構化提示詞元件？",
    "prompt_en": "A test automation engineer asks the LLM to generate Selenium scripts for verifying a shopping cart. They provide sample user flows and code snippets to guide the generation process. Which structured prompt component is primarily addressed by providing these samples?",
    "options_zh": [
      "輸入資料（Input data）",
      "上下文（Context）",
      "限制條件（Constraints）",
      "角色（Role）"
    ],
    "options_en": [
      "Input data",
      "Context",
      "Constraints",
      "Role"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1，執行任務所需的實際材料（包含程式碼片段、既有測試案例、使用者流程或輸出範例）屬於輸入資料（Input data）。",
    "explain_en": "Per 2.1.1, actual materials such as sample flows and code snippets passed to the model belong to Input data."
  },
  {
    "id": "WG-CH2-27",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在效能測試專案中，LLM 一直以條列式產生結果，但測試經理其實需要包含「度量（Metric）」、「數值（Value）」與「門檻（Threshold）」欄位的表格輸出。應該優化哪一個結構化提示詞元件？",
    "prompt_en": "During a performance testing project, the LLM keeps generating results in bullet points when the test manager actually needs a tabular output with columns for “Metric,” “Value,” and “Threshold.” Which structured prompt component should be refined?",
    "options_zh": [
      "輸出格式（Output format）",
      "限制條件（Constraints）",
      "角色（Role）",
      "指令（Instruction）"
    ],
    "options_en": [
      "Output format",
      "Constraints",
      "Role",
      "Instruction"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1，指定回覆要以特定欄位表格呈現，屬於輸出格式（Output format）。",
    "explain_en": "Per 2.1.1, specifying a tabular layout with defined columns belongs to Output format."
  },
  {
    "id": "WG-CH2-28",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員希望 LLM 扮演法規稽核員，產生驗證客戶資料庫是否符合 GDPR 要求的測試案例。哪一個結構化提示詞元件直接定義這個情境中 LLM 的角色身分？",
    "prompt_en": "A tester wants the LLM to act like a compliance auditor and generate test cases to verify adherence to GDPR requirements for a customer database. Which structured prompt component directly defines the LLM’s persona in this scenario?",
    "options_zh": [
      "指令（Instruction）",
      "上下文（Context）",
      "限制條件（Constraints）",
      "角色（Role）"
    ],
    "options_en": [
      "Instruction",
      "Context",
      "Constraints",
      "Role"
    ],
    "answer": 3,
    "explain_zh": "依 2.1.1，指定模型採取的視角或身分（例如法規稽核員）屬於角色（Role）。",
    "explain_en": "Per 2.1.1, defining the persona or perspective the LLM should adopt is the Role component."
  },
  {
    "id": "WG-CH2-29",
    "chapter": 2,
    "lo": "GenAI-2.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 UAT 協調者在請 LLM 設計邊界值分析測試之前，先附上一段文字描述新的訂票 API、其端點以及預期的交易流程。這段文字最符合哪一個結構化提示詞元件？",
    "prompt_en": "A UAT coordinator includes a paragraph describing a new ticket-booking API, its endpoints, and the expected transaction flow before asking the LLM to design boundary value analysis tests. Which structured prompt component does this paragraph most closely represent?",
    "options_zh": [
      "上下文（Context）",
      "角色（Role）",
      "限制條件（Constraints）",
      "輸入資料（Input data）"
    ],
    "options_en": [
      "Context",
      "Role",
      "Constraints",
      "Input data"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1，上下文（Context）提供測試對象的細節、要測的功能與相關背景脈絡，幫助模型理解任務背景。",
    "explain_en": "Per 2.1.1, Context provides background details about the test object, features, and flow needed to frame the task."
  },
  {
    "id": "WG-CH2-30",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員不確定該如何為複雜的回歸測試任務撰寫有效提示詞，希望 AI 協助產生並優化提示詞，直到最終版本符合品質標準，以減少人工負擔。哪一種提示技巧最適合這個情境？",
    "prompt_en": "A tester is unsure how to craft an effective GenAI prompt for a complex regression testing task. They want the AI to help generate and refine prompts until the final one meets quality standards, minimizing their manual effort. Which prompting technique best fits this scenario?",
    "options_zh": [
      "提示詞鏈",
      "少樣本提示",
      "元提示（Meta prompting）",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，當測試人員不確定怎麼寫出好提示詞、想請模型協助產生並反覆優化提示詞以減少人工成本時，最適合使用元提示。",
    "explain_en": "Per 2.1.2, meta prompting uses the LLM to generate and refine prompts when efficiency and prompt quality matter."
  },
  {
    "id": "WG-CH2-31",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在功能測試情境中，測試人員在請 LLM 處理新測試案例之前，先提供三個精心挑選的預期輸入輸出範例，目的是確保所有回應一致且可預期。這是哪一種提示技巧？",
    "prompt_en": "During a functional test scenario, a tester provides the LLM with three carefully chosen examples of expected input-output pairs before asking it to process new test cases. The goal is to ensure consistent and predictable behavior across all responses. Which prompting technique is this?",
    "options_zh": [
      "元提示",
      "少樣本提示（Few-shot prompting）",
      "提示詞鏈",
      "零樣本提示"
    ],
    "options_en": [
      "Meta prompting",
      "Few-shot prompting",
      "Prompt chaining",
      "Zero-shot prompting"
    ],
    "answer": 1,
    "explain_zh": "依 2.1.2，提供超過一個範例（這裡是三個）來鞏固模型輸出一致性，屬於少樣本提示。",
    "explain_en": "Per 2.1.2, supplying multiple input-output examples (three here) to ensure consistent responses is few-shot prompting."
  },
  {
    "id": "WG-CH2-32",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員使用 GenAI 分析大量缺陷日誌，他把流程拆成多個子提示詞：先擷取相關錯誤訊息、再分類、最後摘要分類結果，每完成一步都先驗證正確性再繼續。他運用了哪一種提示技巧？",
    "prompt_en": "A tester is using GenAI to help analyze a large set of defect logs. They divide the process into multiple sub-prompts: first extracting relevant error messages, then classifying them, then summarizing the classifications. After each step, they verify correctness before moving forward. Which prompting technique are they applying?",
    "options_zh": [
      "提示詞鏈（Prompt chaining）",
      "少樣本提示",
      "元提示",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.2，把大任務拆成一連串子提示詞，每一步驗證修正後再進入下一步，是典型的提示詞鏈。",
    "explain_en": "Per 2.1.2, splitting a task into sequential sub-prompts with verification after each step is prompt chaining."
  },
  {
    "id": "WG-CH2-33",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在進行探索性測試時，測試人員與 LLM 展開來回互動：由模型提出不同的提示詞寫法，測試人員評估後與模型一起修正措辭以提升準確度。這種合作方式反映了哪種技巧？",
    "prompt_en": "While working on an exploratory testing task, a tester engages the LLM in an iterative back-and-forth where the model suggests prompt variations, the tester evaluates them, and together they refine the wording to improve accuracy. This collaboration reflects:",
    "options_zh": [
      "提示詞鏈",
      "少樣本提示",
      "元提示（Meta prompting）",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，測試人員與模型結對合作（pairing），由模型建議提示詞變化並一起迭代修正措辭，就是元提示。",
    "explain_en": "Per 2.1.2, iterating with the LLM to propose and refine prompt variations reflects meta prompting."
  },
  {
    "id": "WG-CH2-34",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在安全測試情境中，測試人員送出單一複雜提示詞給 LLM，裡面包含多個有效與無效輸入的範例，接著要求模型據此分類新資料。這是哪一種技巧的例子？",
    "prompt_en": "In a security testing context, the tester sends a single complex prompt to the LLM containing multiple examples of valid and invalid inputs, followed by a request to classify new data accordingly. This is an example of:",
    "options_zh": [
      "少樣本提示（Few-shot prompting）",
      "提示詞鏈",
      "元提示",
      "零樣本提示"
    ],
    "options_en": [
      "Few-shot prompting",
      "Prompt chaining",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.2，在提示詞中附上多個輸入範例供模型參考並推廣到新資料，屬於少樣本提示。",
    "explain_en": "Per 2.1.2, including multiple examples in a single prompt to guide classification of new data is few-shot prompting."
  },
  {
    "id": "WG-CH2-35",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試經理希望確保用 GenAI 執行複雜負載測試任務時錯誤最少，因此把任務分成四個階段——資料準備、腳本生成、執行與結果分析——並在每個階段後檢查並優化輸出再繼續。這使用了哪種提示方式？",
    "prompt_en": "A test manager wants to ensure a complex load testing task with GenAI is completed with minimal errors. They split it into four phases—data preparation, script generation, execution, and results analysis—checking and refining outputs after each phase before continuing. Which prompting approach is used?",
    "options_zh": [
      "元提示",
      "零樣本提示",
      "提示詞鏈（Prompt chaining）",
      "少樣本提示"
    ],
    "options_en": [
      "Meta prompting",
      "Zero-shot prompting",
      "Prompt chaining",
      "Few-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，將複雜任務拆成多個階段並在每階段檢查修正後才進入下一階段，屬於提示詞鏈。",
    "explain_en": "Per 2.1.2, dividing a complex task into phases with checks and refinements between them is prompt chaining."
  },
  {
    "id": "WG-CH2-36",
    "chapter": 2,
    "lo": "GenAI-2.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員使用 GenAI 撰寫自動化測試，但不確定哪種輸入格式最能產出可靠結果。他請 LLM 提出幾種不同的提示詞風格，評估每個建議後挑出表現最好的版本做最終使用。這個方法是：",
    "prompt_en": "A tester is writing automation tests with GenAI but is not sure what input format will produce the most reliable results. They ask the LLM to propose different prompt styles, evaluate each suggestion, and choose the best-performing one for final use. This method is:",
    "options_zh": [
      "提示詞鏈",
      "元提示（Meta prompting）",
      "零樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Meta prompting",
      "Zero-shot prompting"
    ],
    "answer": 1,
    "explain_zh": "依 2.1.2，請 LLM 提出多種提示詞風格並加以評估挑選，屬於元提示。注意：原題在 Wayground 上只有三個選項。",
    "explain_en": "Per 2.1.2, asking the LLM to propose different prompt styles and evaluating them is meta prompting. Note: the original Wayground item has only 3 options.",
    "notes_zh": [
      "Wayground 原題僅有 3 個選項（缺第 4 個選項），但題意與答案 B 明確"
    ],
    "notes_en": [
      "The original Wayground item has only 3 options (the 4th is missing), but the intent and answer B are clear."
    ],
    "flags": [
      "Wayground 原題僅有 3 個選項（缺第 4 個選項），但題意與答案 B 明確"
    ]
  },
  {
    "id": "WG-CH2-37",
    "chapter": 2,
    "lo": "GenAI-2.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在使用 AI 聊天機器人進行測試的過程中，開發人員發現無論測試人員輸入什麼，聊天機器人總是使用正式語氣、引用 ISTQB 原則並避免臆測。下列哪一項最能解釋為什麼會這樣？",
    "prompt_en": "During a testing session with an AI chatbot, the developer notices that regardless of what the tester types, the chatbot always uses formal language, references ISTQB principles, and avoids speculation. Which statement best explains why this happens?",
    "options_zh": [
      "測試人員寫了非常正式的使用者提示詞，迫使聊天機器人採用該風格。",
      "系統提示詞包含運作參數，指示聊天機器人在每次互動中都以這種方式回應。",
      "聊天機器人沒有明確指令也會自動適應對話中多數的語氣。",
      "使用者提示詞正在覆蓋系統提示詞的預設行為。"
    ],
    "options_en": [
      "The tester is writing very formal user prompts, which force the chatbot into that style.",
      "The system prompt contains operational parameters instructing the chatbot to respond this way in every interaction.",
      "The chatbot automatically adapts to the majority tone of the conversation without explicit instructions.",
      "The user prompts are overriding the system prompt’s default behavior."
    ],
    "answer": 1,
    "explain_zh": "依 2.1.3，系統提示詞設定整段對話的規則與語氣，在整段互動期間維持不變，且模型每次回覆都會同時參考它。",
    "explain_en": "Per 2.1.3, the system prompt sets persistent behavioral rules and style applied across every interaction."
  },
  {
    "id": "WG-CH2-39",
    "chapter": 2,
    "lo": "GenAI-2.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一段 LLM 對話以以下指令開始：「你是一位專業的軟體測試助手，總是清楚回應並引用測試原則。」接著使用者送出：「請以密碼長度驗證為例，說明等價類劃分。」為什麼 AI 會以清楚的風格回答並引用測試原則？",
    "prompt_en": "An LLM conversation begins with: “You are a professional software testing assistant. Always respond clearly and cite testing principles.” The user then sends: “Explain equivalence partitioning with an example for password length validation.” Why will the AI answer in a clear style and reference testing principles?",
    "options_zh": [
      "因為使用者提示詞明確要求引用測試原則。",
      "因為系統提示詞包含了角色與風格指令",
      "因為 AI 背誦了過去的 ISTQB 考題。",
      "因為系統提示詞會在每次使用者提示詞之後動態改變。"
    ],
    "options_en": [
      "Because the user prompt specifically requests citing testing principles.",
      "Because the system prompt contains role and style instructions",
      "Because the AI has memorized prior ISTQB exam questions.",
      "Because the system prompt dynamically changes after each user prompt."
    ],
    "answer": 1,
    "explain_zh": "依 2.1.3，對話開始時設定的系統提示詞定義了角色與回應風格，模型產生回應時會同時參考系統提示詞與當下的使用者提示詞。",
    "explain_en": "Per 2.1.3, the LLM considers both the persistent system prompt (role and style) and the current user prompt when generating each response."
  },
  {
    "id": "WG-CH2-40",
    "chapter": 2,
    "lo": "GenAI-2.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在除錯工作階段中，測試人員發現即使自己的提問很隨意且沒有結構，AI 的回覆總是包含結構化的條列重點。最可能的原因是什麼？",
    "prompt_en": "During a debugging session, the tester notices that the AI’s replies always include structured bullet points, even if the tester’s questions are casual and unstructured. What is the most likely reason for this behavior?",
    "options_zh": [
      "系統提示詞包含了指定輸出格式的上下文／指示。",
      "測試人員的使用者提示詞帶有隱藏的格式指令。",
      "AI 有預設個性設定會覆蓋系統提示詞。",
      "系統提示詞在每次互動後都會重設。"
    ],
    "options_en": [
      "The system prompt includes context specifying output formatting.",
      "The user prompt from the tester is influencing the style with hidden formatting commands.",
      "The AI has a default personality setting that overrides system prompts.",
      "The system prompt is being reset after every interaction."
    ],
    "answer": 0,
    "explain_zh": "依 2.1.3，系統提示詞除了角色與限制外，也可以包含一般性指示（例如預期的輸出格式），因此在整段對話中持續生效。",
    "explain_en": "Per 2.1.3, the system prompt can include general output formatting instructions that persist regardless of how casual user prompts are."
  },
  {
    "id": "WG-CH2-41",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員想請 GenAI 為新 API 設計測試案例、依風險排序，接著產生 Python 自動化腳本。哪一種做法最能確保結果精準、相關且有效？",
    "prompt_en": "A tester wants GenAI to design test cases for a new API, prioritize them based on risk, and then generate Python automation scripts. Which approach best ensures precise, relevant, and effective results?",
    "options_zh": [
      "用單一非結構化提示詞在一段文字裡描述所有任務",
      "給它 API 文件並要求「盡可能最好的輸出」，不加其他脈絡",
      "只用元提示並給關於「測試」的泛用指示，不指定技巧",
      "套用提示詞鏈把任務拆成依序執行的提示詞，並在自動化腳本階段搭配少樣本範例"
    ],
    "options_en": [
      "Use a single unstructured prompt describing all tasks in one paragraph",
      "Give the API documentation and ask for “best possible output” without additional context",
      "Use only meta prompting with generic instructions about “testing” without specifying techniques",
      "Apply prompt chaining to break tasks into sequential prompts, combining it with few-shot examples for automation scripts"
    ],
    "answer": 3,
    "explain_zh": "依 2.2.5，多階段複雜任務適合組合多種技巧：用提示詞鏈拆分並檢核各階段產出，並在需要特定程式碼格式的腳本階段搭配少樣本範例。",
    "explain_en": "Per 2.2.5, combining prompt chaining for sequential verifiable steps with few-shot examples for consistent automation scripts is the best approach."
  },
  {
    "id": "WG-CH2-42",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個 QA 團隊使用 GenAI 從 GUI 線框圖和 User Story 產生驗收準則，但最初的提示詞只放了線框圖、沒有附任何文字脈絡。最可能的結果是什麼？",
    "prompt_en": "A QA team is using GenAI to generate acceptance criteria from a GUI wireframe and a user story. The initial prompt includes only the wireframe image with no textual context. What is the most likely outcome?",
    "options_zh": [
      "LLM 仍會從圖片推論出所有業務規則，產生完整且精準的驗收準則",
      "由於缺少文字與脈絡資料，LLM 可能產出不完整或模糊的驗收準則",
      "沒有文字輸入時 LLM 會拒絕產生輸出",
      "LLM 會自動改產出已排序的測試條件而非驗收準則"
    ],
    "options_en": [
      "The LLM will still produce complete and precise acceptance criteria by inferring all business rules from the image",
      "The LLM may produce incomplete or ambiguous acceptance criteria due to missing textual and contextual data",
      "The LLM will refuse to generate output without textual input",
      "The LLM will automatically generate prioritized test conditions instead of acceptance criteria"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.1，高品質與完整的輸入資料（文字需求搭配線框圖）對產出有意義的測試分析結果至關重要；缺少文字脈絡容易導致驗收準則不完整或模糊。",
    "explain_en": "Per 2.2.1, high-quality, complete input is crucial; omitting textual context alongside a wireframe likely yields incomplete or ambiguous acceptance criteria."
  },
  {
    "id": "WG-CH2-43",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員提供 User Story、GUI 線框圖和特定風險影響資料給 LLM，但漏掉了歷史缺陷資訊，接著由 LLM 排定測試條件的優先順序。可能會出現什麼限制？",
    "prompt_en": "A tester provides user stories, GUI wireframes, and specific risk impact data to the LLM, but omits historical defect information. The LLM prioritizes test conditions. What limitation might occur?",
    "options_zh": [
      "由於缺少過去缺陷趨勢的資料，優先順序排序可能會產生偏差",
      "LLM 將無法把需求對應到測試條件",
      "LLM 會完全忽略風險影響",
      "優先順序會自動預設成依字母排序"
    ],
    "options_en": [
      "Prioritization will be skewed due to missing data on past defect trends",
      "The LLM will be unable to map requirements to test conditions",
      "The LLM will ignore risk impact entirely",
      "Prioritization will automatically default to alphabetical order"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.1，風險優先排序依賴多面向資訊（包含歷史缺陷報告）；缺少過去缺陷趨勢可能讓風險評估與排序失準。",
    "explain_en": "Per 2.2.1, historical defect data informs risk-based prioritization; omitting it can skew the resulting priorities."
  },
  {
    "id": "WG-CH2-44",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在使用提示詞鏈優化銀行 App 登入功能的驗收準則時，測試人員發現 LLM 的第一次輸出漏了邊界案例，於是把修正後的輸出送進下一階段。這個做法最主要能確保什麼？",
    "prompt_en": "While using prompt chaining to refine acceptance criteria for a banking app login feature, the tester notices that the LLM’s first output misses edge cases. The tester feeds back corrected output into the next stage. What does this practice primarily ensure?",
    "options_zh": [
      "LLM 會直接建立自動化測試腳本",
      "每個優化步驟都建立在經過驗證、乾淨的結果上，減少錯誤往後擴散",
      "LLM 會跳過完整性檢查以節省處理時間",
      "最終的驗收準則不需要再審查就一定零缺陷"
    ],
    "options_en": [
      "The LLM creates automated test scripts directly",
      "Each refinement step builds on verified, clean results, reducing error propagation",
      "The LLM skips completeness checks to save processing time",
      "The final acceptance criteria are always defect-free without further review"
    ],
    "answer": 1,
    "explain_zh": "依 2.1.2 與 2.2.1，在提示詞鏈的每一步先由人工檢核並修正輸出再交給下一步，能避免前一步的錯誤一路往後滾雪球。",
    "explain_en": "Per 2.1.2 and 2.2.1, verifying and correcting intermediate outputs in prompt chaining ensures each step builds on clean results and reduces error propagation."
  },
  {
    "id": "WG-CH2-45",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個專案需要為複雜的醫療裝置把 User Story 對應到測試條件，測試人員使用 GenAI 但只提供了部分需求。最可能發生哪一種覆蓋度分析問題？",
    "prompt_en": "A project involves mapping user stories to test conditions for a complex medical device. The tester uses GenAI but provides only partial requirements. What is the most likely coverage analysis issue?",
    "options_zh": [
      "低風險區域過度覆蓋",
      "出現覆蓋缺口，可能導致漏掉關鍵缺陷",
      "不需人工輸入就自動建立合規文件",
      "即使缺少資料仍能達到完整覆蓋"
    ],
    "options_en": [
      "Over-coverage of low-risk areas",
      "Gaps in coverage that may lead to missed critical defects",
      "Automatic creation of compliance documentation without human input",
      "Full coverage despite missing data"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.1，輸入給 GenAI 的需求若不完整，覆蓋度分析與測試條件自然會出現缺口，進而可能漏測關鍵缺陷。",
    "explain_en": "Per 2.2.1, providing only partial requirements leads to coverage gaps and risks missing critical defects."
  },
  {
    "id": "WG-CH2-46",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員把法規遵循要求、歷史缺陷資料和業務規則提供給 LLM。這個組合最直接支援哪一項由 GenAI 協助的測試分析任務？",
    "prompt_en": "A tester provides an LLM with regulatory compliance requirements, historical defect data, and business rules. Which GenAI-supported test analysis task is most directly enabled by this combination?",
    "options_zh": [
      "找出 GUI 配置中的模糊之處",
      "產生未排序的測試條件",
      "依風險等級排定測試條件的優先順序",
      "只依據文字模式建議測試技術"
    ],
    "options_en": [
      "Identifying ambiguities in GUI layouts",
      "Generating non-prioritized test conditions",
      "Prioritizing test conditions based on risk level",
      "Suggesting test techniques based solely on text patterns"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.1，法規要求、歷史缺陷與業務規則都是判斷風險的重要依據，最適合用來進行風險導向的測試條件優先排序。",
    "explain_en": "Per 2.2.1, combining compliance requirements, historical defects, and business rules directly enables risk-based prioritization of test conditions."
  },
  {
    "id": "WG-CH2-47",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在結構化多模態提示詞練習中，測試人員定義了角色、上下文、指令、文字輸入與圖片，但漏掉輸入欄位長度等限制條件。最可能產生什麼影響？",
    "prompt_en": "During a structured multimodal prompt exercise, the tester defines role, context, instructions, textual input, and an image, but omits constraints like input field limits. What is the likely impact?",
    "options_zh": [
      "驗收準則可能缺少邊界案例或無效輸入處理的細節",
      "LLM 會自動用業界預設值補上漏掉的限制條件",
      "驗收準則會完全與 GUI 線框圖無關",
      "模型會改成做優先排序，而不是產生驗收準則"
    ],
    "options_en": [
      "Acceptance criteria may lack detail on edge cases or invalid input handling",
      "The LLM will replace missing constraints with industry defaults automatically",
      "Acceptance criteria will be entirely unrelated to the GUI wireframe",
      "Prioritization will occur instead of acceptance criteria generation"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1 與 2.2.1，漏掉欄位上限等限制條件時，模型產出的驗收準則往往會缺少邊界值與無效輸入處理的細節。",
    "explain_en": "Per 2.1.1 and 2.2.1, omitting constraints such as field limits causes generated acceptance criteria to miss edge-case and invalid-input details."
  },
  {
    "id": "WG-CH2-48",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員請 LLM 分析支付處理功能的需求並建議合適的測試技術。哪一項因素最影響 LLM 建議等價類劃分還是邊界值分析？",
    "prompt_en": "A tester asks the LLM to analyze requirements for a payment processing feature and suggests relevant test techniques. Which factor most influences whether the LLM recommends equivalence partitioning over boundary value analysis?",
    "options_zh": [
      "測試人員的測試年資",
      "所提供需求的類型與結構",
      "GUI 線框圖是黑白還是彩色",
      "需求送出的先後順序"
    ],
    "options_en": [
      "The tester’s years of experience with testing",
      "The type and structure of the requirement provided",
      "Whether the GUI wireframe is in black-and-white or color",
      "The sequence in which requirements are submitted"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.1，LLM 會依需求的類型與結構（例如是否有明確數值範圍與邊界條件，或屬於離散分類）來建議合適的黑箱測試技術。",
    "explain_en": "Per 2.2.1, the type and structure of the requirement (e.g., numeric boundaries vs. discrete categories) determines which test technique the LLM recommends."
  },
  {
    "id": "WG-CH2-49",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在風險導向優先排序練習中，測試人員提供了所有必要輸入，但在寫提示詞時沒有指定預期的輸出格式。實際上可能會出現什麼後果？",
    "prompt_en": "In a risk-based prioritization exercise, the tester provides the LLM with all necessary inputs but formulates the prompt without specifying the desired output format. What could be the practical consequence?",
    "options_zh": [
      "LLM 可能會以不一致或難以使用的結構輸出排序後的測試條件",
      "LLM 會拒絕執行優先排序",
      "LLM 會改產生驗收準則而不是排序後的條件",
      "LLM 會預設改做覆蓋度分析"
    ],
    "options_en": [
      "The LLM might output prioritized test conditions in an inconsistent or unusable structure",
      "The LLM will refuse to perform prioritization",
      "The LLM will generate acceptance criteria instead of prioritized conditions",
      "The LLM will default to coverage analysis"
    ],
    "answer": 0,
    "explain_zh": "依 2.1.1，未指定輸出格式時，模型雖仍會執行任務，但回覆結構可能每次不同或難以直接匯入工具使用。",
    "explain_en": "Per 2.1.1, omitting output format can yield results in an inconsistent or hard-to-use structure."
  },
  {
    "id": "WG-CH2-50",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員提供一組驗收準則請 GenAI 產生功能測試案例，接著用元提示把它們優化成完整結帳流程驗證的測試序列。這個優化步驟最適合的 GenAI 技巧是什麼？",
    "prompt_en": "A tester provides a set of acceptance criteria and asks GenAI to produce a suite of functional test cases, then uses a meta-prompt to refine them into a sequence for full checkout flow validation. What is the most suitable GenAI technique for this refinement step?",
    "options_zh": [
      "少樣本提示",
      "元提示（Meta prompting）",
      "零樣本提示",
      "資料擴增"
    ],
    "options_en": [
      "Few-shot prompting",
      "Meta prompting",
      "Zero-shot prompting",
      "Data augmentation"
    ],
    "answer": 1,
    "explain_zh": "題幹直接說明使用元提示來引導並迭代優化提示詞與產出序列，因此選 B。",
    "explain_en": "The scenario explicitly applies meta prompting (B) to refine the prompts and test sequence."
  },
  {
    "id": "WG-CH2-51",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個 AI 輔助流程從結構化測試案例產生測試腳本，但第一次執行時發現少了前置準備步驟。測試人員調整給 LLM 的輸入，讓腳本現在包含前置條件與清理步驟。這裡正在優化哪一項測試實作任務？",
    "prompt_en": "An AI-assisted process generates test scripts from structured test cases, but the first run shows missing setup steps. The tester adjusts the input to the LLM so that scripts now contain preconditions and cleanup steps. What test implementation task is being optimized?",
    "options_zh": [
      "測試執行排程",
      "自動化測試腳本生成",
      "測試資料合成",
      "覆蓋度分析"
    ],
    "options_en": [
      "Test execution scheduling",
      "Automated test script generation",
      "Test data synthesis",
      "Coverage analysis"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.2，從測試案例產生並補強包含前置設定與清理步驟的腳本，屬於自動化測試腳本生成。",
    "explain_en": "Per 2.2.2, refining generated scripts to include preconditions and cleanup steps optimizes automated test script generation."
  },
  {
    "id": "WG-CH2-52",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個團隊用三個先前的 Gherkin 範例進行少樣本提示，把新 User Story 轉成 Given-When-Then 場景，輸出同時涵蓋正向功能與負向路徑。這裡最可能達成哪項好處？",
    "prompt_en": "A team uses few-shot prompting with three prior Gherkin examples to transform a new user story into Given-When-Then scenarios. The output includes steps covering both functional and negative paths. Which benefit is most likely achieved here?",
    "options_zh": [
      "提升執行速度",
      "提高測試環境穩定度",
      "透過正式環境減少缺陷外洩",
      "更高的覆蓋精準度"
    ],
    "options_en": [
      "Improved execution speed",
      "Increased test environment stability",
      "Reduced defect leakage through production",
      "Higher coverage precision"
    ],
    "answer": 3,
    "explain_zh": "依 2.2.2 與 2.1.2，透過少樣本範例示範 Gherkin 結構與正向／負向場景寫法，能讓模型精準涵蓋所需測試情境（更高的覆蓋精準度）。",
    "explain_en": "Per 2.2.2 and 2.1.2, few-shot Gherkin examples covering positive and negative paths yield higher coverage precision."
  },
  {
    "id": "WG-CH2-53",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員把 User Story 和 GUI 線框圖交給 GenAI 要求產生測試案例，輸出包含每個介面元素的驗收準則與輸入欄位限制。這主要運用了哪種技巧組合？",
    "prompt_en": "A tester feeds user stories and GUI wireframes to GenAI, asking for test cases. The output contains acceptance criteria for each interface element, including input field constraints. What technique combination is primarily at work?",
    "options_zh": [
      "結合結構化提示詞的多模態提示",
      "零樣本提示",
      "結合範例鏈的元提示",
      "結合資料擴增的少樣本提示"
    ],
    "options_en": [
      "Multimodal prompting with structured prompts",
      "Zero-shot prompting",
      "Meta prompting with example chaining",
      "Few-shot prompting with data augmentation"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.1 與 2.2.2，同時提供文字（User Story）與圖片（GUI 線框圖）並產出結構化的驗收準則與欄位限制，正是多模態提示搭配結構化提示詞。",
    "explain_en": "Combining text user stories and GUI wireframes with structured expectations represents multimodal prompting with structured prompts."
  },
  {
    "id": "WG-CH2-54",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個大型測試套件需要排序，讓高風險功能的測試先於低風險功能執行，同時必須遵守案例之間的相依關係。GenAI 在分析風險評級與相依圖後提供了優先順序計畫。這是哪一項 GenAI 支援的任務？",
    "prompt_en": "A large test suite must be ordered so that tests covering high-risk features run before lower-risk ones, but dependencies between cases must be respected. GenAI provides a priority plan after analyzing risk ratings and dependency maps. Which GenAI-supported task is this?",
    "options_zh": [
      "風險導向覆蓋最佳化",
      "測試執行排程與優先順序排序",
      "自動化相依性解析",
      "循序風險排序"
    ],
    "options_en": [
      "Risk-based coverage optimization",
      "Test execution scheduling and prioritization",
      "Automated dependency resolution",
      "Sequential risk sorting"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.2，根據風險評級與相依關係規劃測試執行順序，正是測試設計與實作中的「測試執行排程與優先順序排序」。",
    "explain_en": "Per 2.2.2, ordering test execution using risk ratings and dependency maps is test execution scheduling and prioritization."
  },
  {
    "id": "WG-CH2-55",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員請 GenAI 為支付處理壓力測試產生合成測試資料，確保資料模擬正式環境但不暴露真實持卡人資訊。這種做法的主要優點是什麼？",
    "prompt_en": "A tester prompts GenAI to produce synthetic test data for stress testing payment processing, ensuring data mimics production without exposing real cardholder details. What is the main advantage of this approach?",
    "options_zh": [
      "在維持資料真實感的同時保護資料隱私",
      "省去昂貴的負載測試工具",
      "減少環境設定的工作量",
      "提高測試執行速度"
    ],
    "options_en": [
      "Preserves data privacy while maintaining realism",
      "Avoids costly load test tools",
      "Reduces environment configuration effort",
      "Increases test execution speed"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.2 與 3.2.3，合成測試資料能模擬真實資料分佈與情境，同時避免使用或外洩真實的敏感個人資料。",
    "explain_en": "Per 2.2.2 and 3.2.3, synthetic test data preserves data privacy while maintaining realistic test conditions."
  },
  {
    "id": "WG-CH2-56",
    "chapter": 2,
    "lo": "GenAI-2.2.1",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "產生功能測試案例後，測試人員請 GenAI 產出一張對照表，把每條驗收準則對應到測試案例以檢查是否有遺漏。這最能代表哪一個概念？",
    "prompt_en": "After generating functional test cases, a tester asks GenAI to produce a table mapping each acceptance criterion to its corresponding test cases to check for omissions. Which concept is best represented?",
    "options_zh": [
      "端對端驗證",
      "覆蓋度分析（Coverage analysis）",
      "風險導向優先排序",
      "負向路徑分析"
    ],
    "options_en": [
      "End-to-end validation",
      "Coverage analysis",
      "Prioritization by risk",
      "Negative path analysis"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.1，建立驗收準則與測試案例的追溯對應表以找出遺漏項目，就是覆蓋度分析。",
    "explain_en": "Per 2.2.1, mapping acceptance criteria to test cases to detect omissions is coverage analysis."
  },
  {
    "id": "WG-CH2-57",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在腳本生成過程中，GenAI 漏掉了某個輸出欄位的斷言（assertion）。測試人員套用提示詞鏈，先請模型補出缺少的斷言，再用更新後的提示詞重新產生腳本。這裡使用提示詞鏈的主要目的是什麼？",
    "prompt_en": "During script generation, GenAI fails to include assertions for one of the output fields. The tester applies prompt chaining, first asking for missing assertions, then re-running the script generation with the updated prompt. What is the main purpose of using prompt chaining here?",
    "options_zh": [
      "降低執行負擔",
      "產生更多測試資料變異",
      "以迭代步驟修正並優化輸出",
      "移除重複的測試"
    ],
    "options_en": [
      "Reduce execution overhead",
      "Generate more test data variations",
      "Correct and refine outputs in iterative steps",
      "Remove redundant tests"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2 與 2.2.2，透過提示詞鏈分步找出遺漏並逐步修正，能以迭代方式精煉輸出品質。",
    "explain_en": "Per 2.1.2 and 2.2.2, prompt chaining iteratively identifies gaps and refines outputs step by step."
  },
  {
    "id": "WG-CH2-58",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個 Gherkin 生成流程產出的語法正確，但漏掉了邊界條件。測試人員在重試前在提示詞裡加入了範例案例。這是哪一種技巧？",
    "prompt_en": "A Gherkin generation process produces correct syntax but omits edge case conditions. The tester adds example cases to the prompt before retrying. Which technique is this?",
    "options_zh": [
      "零樣本提示",
      "元提示",
      "少樣本提示（Few-shot prompting）",
      "多模態提示"
    ],
    "options_en": [
      "Zero-shot prompting",
      "Meta prompting",
      "Few-shot prompting",
      "Multimodal prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.1.2，在提示詞中加入數個範例案例來引導模型涵蓋邊界條件，屬於少樣本提示。",
    "explain_en": "Per 2.1.2, adding example cases to the prompt to guide output coverage is few-shot prompting."
  },
  {
    "id": "WG-CH2-59",
    "chapter": 2,
    "lo": "GenAI-2.2.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "AI 從同一組 User Story 為功能性與非功能性驗收準則都產生了測試案例，確保每條準則都有正向與負向測試覆蓋。下列哪一項最能描述 AI 的角色？",
    "prompt_en": "The AI generates test cases for both functional and non-functional acceptance criteria from the same set of user stories, ensuring each criterion has positive and negative test coverage. Which best describes the AI’s role?",
    "options_zh": [
      "測試案例生成（Test case generation）",
      "功能測試的風險導向優先排序",
      "自動化回歸測試建立",
      "資料驅動測試框架建置"
    ],
    "options_en": [
      "Test case generation",
      "Risk-based prioritization of functional tests",
      "Automated regression test creation",
      "Data-driven testing framework setup"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.2，從 User Story 與驗收準則產出正向與負向的功能／非功能測試案例，核心任務就是測試案例生成。",
    "explain_en": "Per 2.2.2, creating positive and negative test cases from user stories and acceptance criteria is test case generation."
  },
  {
    "id": "WG-CH2-60",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "經過兩次功能迭代後，每晚的 CI 回歸測試規模增加了一倍。團隊希望維持快速回饋，又不遺漏重要檢查。把執行聚焦在最重要部分的最佳下一步是什麼？",
    "prompt_en": "A nightly CI regression run doubled in size after two feature iterations. The team wants to keep feedback fast without losing important checks. What is the best next step to focus execution where it matters most?",
    "options_zh": [
      "降低整個套件的執行頻率以節省運算資源",
      "套用 GenAI 驅動的影響分析（impact analysis）",
      "每次執行隨機抽樣 30% 的測試",
      "停用低優先順序測試直到下個版本"
    ],
    "options_en": [
      "Run the entire suite less frequently to save compute",
      "Apply GenAI-driven impact analysis",
      "Randomly sample 30% of tests each run",
      "Disable low-priority tests until the next release"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.3，GenAI 可進行影響分析，根據程式碼與需求變更找出最受影響的回歸測試案例，在維持品質的同時縮短回饋時間。",
    "explain_en": "Per 2.2.3, GenAI-driven impact analysis identifies the regression tests most affected by changes to keep CI feedback fast without losing critical checks."
  },
  {
    "id": "WG-CH2-61",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "小幅調整 UI 後，數十個 GUI 回歸測試因定位器（locator）不穩與互動微調而失敗。團隊希望避免大量手動修改，應該優先採用哪種做法？",
    "prompt_en": "After minor UI tweaks, dozens of GUI regression tests fail due to locator instability and altered interactions. The team wants to avoid mass manual edits. Which approach should they adopt first?",
    "options_zh": [
      "導入 GenAI 自我修復／自適應定位器策略",
      "凍結 UI 變更直到測試修好",
      "把所有定位器換成絕對 XPath",
      "把失敗測試標為不穩定（flaky）然後繼續"
    ],
    "options_en": [
      "Introduce GenAI self-healing/adaptive locator strategies",
      "Freeze UI changes until tests are fixed",
      "Replace all locators with absolute XPaths",
      "Mark failing tests as flaky and proceed"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.3，GenAI 可協助維護 GUI 自動化腳本，透過自適應／自我修復機制調整失效的元素定位器與互動步驟。",
    "explain_en": "Per 2.2.3, GenAI supports adaptive/self-healing locator strategies to reduce manual GUI test maintenance after minor UI changes."
  },
  {
    "id": "WG-CH2-62",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "API 的回應結構與端點路徑變更後，API 回歸測試套件失敗了，但實際功能仍然正確。團隊需要快速對齊更新，應該怎麼做？",
    "prompt_en": "An API regression pack fails after the response payload shape and endpoint path changed, but functionality remains correct. The team needs rapid alignment. What should they do?",
    "options_zh": [
      "關閉內容驗證，只斷言 HTTP 狀態碼",
      "跳過 API 測試直到文件定稿",
      "把 API 回滾到舊版規格以利測試",
      "用 GenAI 調整驗證邏輯以配合新結構與端點，再由人工審查輸出"
    ],
    "options_en": [
      "Turn off content validation and assert only status codes",
      "Skip API tests until documentation is finalized",
      "Roll back the API to the prior contract for testing",
      "Use GenAI to adapt validations to the new schema and endpoints, then review outputs"
    ],
    "answer": 3,
    "explain_zh": "依 2.2.3，面對 API 規格變動，可用 GenAI 快速調整腳本與驗證斷言以符合新結構，同時務必保留人工審查以確保正確性。",
    "explain_en": "Per 2.2.3, using GenAI to adapt API assertions to updated schemas and endpoints—followed by human review—provides fast, safe alignment."
  },
  {
    "id": "WG-CH2-63",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個團隊維護著關鍵字驅動的 GUI 測試套件。新的 User Story 進來了，他們需要快速補上腳本覆蓋，同時維持與既有關鍵字庫的一致性。最佳做法是什麼？",
    "prompt_en": "A team maintains a keyword-driven GUI suite. New user stories arrived, and they need scripted coverage quickly while keeping consistency with the keyword library. What is the best way to proceed?",
    "options_zh": [
      "直接把步驟寫死在腳本裡以求快速",
      "搭配文件化的關鍵字範例使用少樣本提示",
      "不參考關鍵字庫，手動把 User Story 步驟抄成腳本",
      "複製舊腳本再臨時修改"
    ],
    "options_en": [
      "Hard-code steps directly into scripts to move fast",
      "Use few-shot prompting with documented keyword examples",
      "Manually transcribe steps from user stories into scripts without the library",
      "Duplicate older scripts and edit them ad hoc"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.3 與 HO-2.2.3b，用既有關鍵字庫的範例搭配少樣本提示，可讓 GenAI 快速產出風格一致的關鍵字驅動腳本。",
    "explain_en": "Per 2.2.3 and HO-2.2.3b, few-shot prompting with documented keyword examples ensures fast, consistent keyword-driven scripts."
  },
  {
    "id": "WG-CH2-64",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一份回歸測試報告列出 60 筆失敗。初步檢視顯示許多失敗有共同原因，但利害關係人需要可行動的洞察與趨勢檢視。哪一個下一步最能支援有效率的分類排查（triage）？",
    "prompt_en": "A regression report lists 60 failures. Preliminary inspection suggests many share causes, but stakeholders want actionable insights and trend visibility. Which next step best supports efficient triage?",
    "options_zh": [
      "重跑測試套件，期待暫時性問題自己消失",
      "使用結構化提示詞將失敗結果與規格進行比對分析",
      "每個功能只留第一筆失敗、其餘關閉以減少雜訊",
      "立刻重寫所有失敗的測試"
    ],
    "options_en": [
      "Rerun the suite and hope transient issues vanish",
      "Use structured prompts to compare results to specs",
      "Close all but the first failure per feature to cut noise",
      "Immediately rewrite all failing tests"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.3，使用結構化提示詞協助分析失敗結果並對照規格，有助於聚類共同根因並產出有價值的排查洞察。",
    "explain_en": "Per 2.2.3, structured prompts comparing failure results against specifications help cluster shared causes and produce actionable triage insights."
  },
  {
    "id": "WG-CH2-65",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "CI 管線的回歸階段在按鈕文字與互動流程微調後間歇性亮紅燈。業務端要求以最少人工重工維持連續性。你應該優先做什麼？",
    "prompt_en": "Your CI pipeline’s regression stage intermittently flags UI tests after button text and minor interaction flows changed. The business demands continuity with minimal manual rework. What should you prioritize?",
    "options_zh": [
      "把所有 UI 檢查換成 API 測試",
      "鎖定 UI 不准再改，直到測試趕上",
      "停用所有文字斷言以減少雜訊",
      "啟用 GenAI 驅動的互動步驟與定位器自適應更新，並對高風險變更保留人工驗證"
    ],
    "options_en": [
      "Replace all UI checks with API tests",
      "Lock the UI to prevent further changes until tests catch up",
      "Disable assertions on text to reduce noise",
      "Enable GenAI-driven adaptive updates to interaction steps and locators, while keeping manual verification for risky changes"
    ],
    "answer": 3,
    "explain_zh": "依 2.2.3，導入 GenAI 自適應更新可降低 UI 微調造成的維護成本，同時對高風險變更保留人工驗證以防誤修。",
    "explain_en": "Per 2.2.3, enabling GenAI-driven adaptive updates with manual verification for risky changes balances maintenance efficiency and safety."
  },
  {
    "id": "WG-CH2-66",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "高階主管要求儀表板提供即時的通過／失敗度量、缺陷聚類，以及對後續執行可能失敗點的預測洞察。哪一項能力最符合需求？",
    "prompt_en": "Executives request dashboards with timely pass/fail metrics, clustered defects, and predictive insights on likely failure points for upcoming runs. What capability best meets this need?",
    "options_zh": [
      "由 QA 團隊手動用試算表彙整",
      "GenAI 驅動的自動化測試報告",
      "多跑幾次冒煙測試以收集更多資料",
      "關閉不穩定的測試讓儀表板變綠"
    ],
    "options_en": [
      "Manual spreadsheet aggregation by the QA team",
      "GenAI-driven automated test reporting",
      "Running additional smoke tests to gather more data",
      "Turning off flaky tests to ‘green’ the dashboard"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.4，GenAI 驅動的自動化測試報告能即時彙整度量、聚類缺陷並提供趨勢與風險預測洞察。",
    "explain_en": "Per 2.2.4, GenAI-driven automated test reporting delivers timely metrics, defect clustering, and predictive risk insights."
  },
  {
    "id": "WG-CH2-67",
    "chapter": 2,
    "lo": "GenAI-2.2.3",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在 GUI 和 API 測試套件都啟用自我修復後，只要 GenAI 提出修正就會自動合併，結果後來漏掉了一個重大缺陷。你應該先導入哪一項治理變更？",
    "prompt_en": "After enabling self-healing in both GUI and API suites, merges proceed automatically when GenAI proposes fixes. A critical defect later escapes. What governance change should you implement first?",
    "options_zh": [
      "在採用 GenAI 修改前，要求依風險等級進行人工審查",
      "全面停用回歸測試中的所有 GenAI 功能",
      "只在星期五接受自我修復的變更",
      "只要前一次執行是綠燈就自動核准修正"
    ],
    "options_en": [
      "Require risk-proportional human review of GenAI changes before acceptance",
      "Disable all GenAI features in regression",
      "Only accept self-healed changes on Fridays",
      "Auto-approve fixes if the previous run was green"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.3 與第 3 章原則，GenAI 可能產生幻覺或誤把真實缺陷修成通過，因此必須對 AI 產生的測試修改實施與風險成比例的人工審查。",
    "explain_en": "Because GenAI self-healing can mask real defects, requiring risk-proportional human review before accepting changes (A) is the essential governance step."
  },
  {
    "id": "WG-CH2-68",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在關鍵衝刺期間，QA 經理發現雖然完成了多數計畫測試，但外洩到正式環境的缺陷依然偏高。GenAI 儀表板顯示缺陷趨勢異常飆升，但整體覆蓋率指標看起來很穩定。經理考慮是否暫停新功能測試以穩定高風險區域。哪一項 GenAI 支援的行動最能解決這個情況？",
    "prompt_en": "During a critical sprint, the QA manager notices that despite completing most planned tests, defect leakage into production remains high. The GenAI-powered dashboard shows an unusual spike in defect trends, but overall coverage metrics look stable. The manager considers whether to pause new feature testing to focus on stabilizing high-risk areas. Which GenAI-supported action best addresses this situation?",
    "options_zh": [
      "產生測試結案報告，記錄經驗教訓以調整未來衝刺",
      "重新排定現有測試案例的優先順序，並把資源重新分配到高缺陷區域",
      "自動產生新的關鍵字驅動腳本以提高自動化覆蓋率",
      "維持目前時程，但增加探索性測試數量"
    ],
    "options_en": [
      "Generate test completion reports highlighting lessons learned to adjust future sprints",
      "Reprioritize current test cases and reallocate resources to high-defect areas",
      "Automatically generate new keyword-driven scripts to increase automation coverage",
      "Maintain the current schedule but increase the number of exploratory tests"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.4，測試控制（test control）是指根據監控發現的風險與異常趨勢立即採取糾正行動，例如重新排序測試與調度資源到高風險／高缺陷區域。",
    "explain_en": "Per 2.2.4, test control translates monitoring insights into corrective actions such as reprioritizing tests and reallocating resources to high-defect areas."
  },
  {
    "id": "WG-CH2-69",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個跨時區的分散式 QA 團隊很難追蹤測試進度。PM 要求每日摘要不只顯示已完成的測試，還要標出進度落後與資源過載的區域。哪一項 GenAI 功能直接滿足這個需求？",
    "prompt_en": "A distributed QA team is struggling to track test progress across multiple time zones. The PM requests daily summaries that not only show completed tests but also highlight areas where schedules are slipping and resources are overburdened. Which GenAI feature directly fulfills this requirement?",
    "options_zh": [
      "強化的測試度量視覺化與自然語言報告",
      "專案結束回顧用的測試結案報告",
      "減少人工工作的自動化測試案例生成",
      "偵測高風險程式碼變更的影響分析"
    ],
    "options_en": [
      "Enhanced test metrics visualization and natural language reporting",
      "Test completion reports for post-project retrospectives",
      "Automated test case generation to reduce manual work",
      "Impact analysis to detect high-risk code changes"
    ],
    "answer": 0,
    "explain_zh": "依 2.2.4，GenAI 可強化測試度量視覺化並產出易懂的自然語言進度摘要，即時呈現進度落後與瓶頸。",
    "explain_en": "Per 2.2.4, enhanced test metrics visualization and natural language reporting directly deliver daily progress and bottleneck summaries."
  },
  {
    "id": "WG-CH2-70",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "把 GenAI 整合進測試監控流程後，團隊發現它能穩定標出時程延遲，卻很少把延遲連結到潛在的品質風險。管理層希望把時程監控和缺陷趨勢分析結合起來以指導即時決策。哪一項強化最符合需求？",
    "prompt_en": "After integrating GenAI into the test monitoring process, a team notices it consistently flags schedule delays but rarely correlates them to potential quality risks. Management wants to link schedule monitoring with defect trend analysis to guide immediate decision-making. Which enhancement best meets this need?",
    "options_zh": [
      "用少樣本提示改善缺陷分類",
      "提高測試自動化覆蓋率以釋放人力",
      "在發布後階段產生缺陷聚類報告",
      "結合度量分析與針對風險偏離的預測性警報"
    ],
    "options_en": [
      "Use few-shot prompting to improve defect classification",
      "Increase test automation coverage to free up human resources",
      "Generate defect clustering reports during post-release phases",
      "Combine metrics analysis with predictive alerts on risk deviation"
    ],
    "answer": 3,
    "explain_zh": "依 2.2.4，把進度／缺陷度量分析與風險偏離的預測警報結合，能幫助團隊在品質風險擴大前即時做出控制決策。",
    "explain_en": "Per 2.2.4, combining metrics analysis with predictive alerts on risk deviation links schedule tracking with quality risk for timely decisions."
  },
  {
    "id": "WG-CH2-71",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "QA 主管發現團隊常誤解報告中的「進度正常（on track）」，因為儀表板整體顯示綠燈卻掩蓋了子區域的延遲，導致很晚才發現某些模組測試不足。哪一項 GenAI 支援的做法最能防止這種誤解？",
    "prompt_en": "The head of QA notices that teams often misinterpret the meaning of “on track” in reports, as the dashboards display overall green metrics but hide sub-area delays. This has caused late discovery of under-tested modules. Which GenAI-supported practice would most effectively prevent such misunderstandings?",
    "options_zh": [
      "在每筆缺陷報告補上測試環境與日誌資料",
      "產生具備下鑽（drill-down）能力與上下文摘要的動態儀表板",
      "自動化回歸腳本以確保所有模組覆蓋率相同",
      "用關鍵字驅動自動化來統一報告格式"
    ],
    "options_en": [
      "Enhance defect reports with environment and log data for each test case",
      "Generate dynamic dashboards with drill-down capability and contextual summaries",
      "Automate regression scripts to ensure all modules get equal coverage",
      "Use keyword-driven automation to standardize reporting formats"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.4，動態視覺化儀表板搭配下鑽檢視與上下文摘要，能讓團隊看穿整體綠燈背後的局部延遲與風險。",
    "explain_en": "Per 2.2.4, dynamic dashboards with drill-down capability and contextual summaries surface hidden sub-area delays behind overall green metrics."
  },
  {
    "id": "WG-CH2-72",
    "chapter": 2,
    "lo": "GenAI-2.2.4",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "客戶要求每天提供白話文的品質狀態更新，聚焦在進度與經驗教訓，讓非技術利害關係人不必看原始資料就能快速決策。哪一種 GenAI 輸出最符合需求？",
    "prompt_en": "A client demands daily quality status updates in plain language, focusing on both progress and lessons learned, so that non-technical stakeholders can make quick decisions without reading raw data. Which GenAI output aligns best with this requirement?",
    "options_zh": [
      "內嵌結果紀錄的關鍵字驅動自動化腳本",
      "測試監控度量與結案洞察的自然語言摘要",
      "只顯示風險機率分數的預測儀表板",
      "標出程式碼變更的影響分析報告"
    ],
    "options_en": [
      "Keyword-driven automation scripts with embedded result logging",
      "Natural language summaries of test monitoring metrics and completion insights",
      "Predictive dashboards showing only risk probability scores",
      "Impact analysis reports highlighting code changes"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.4，GenAI 能把測試監控數據與結案洞察整理成清楚的自然語言摘要，方便非技術利害關係人快速理解與決策。",
    "explain_en": "Per 2.2.4, natural language summaries of test monitoring metrics and completion insights make status updates accessible to non-technical stakeholders."
  },
  {
    "id": "WG-CH2-73",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個測試團隊需要分析大型測試套件，其中每個模組的測試設計在進入自動化前，都必須由資深測試人員仔細驗證，流程需要拆成較小的可審查步驟。哪一種提示技巧最合適？",
    "prompt_en": "A test team needs to analyze a large test suite where each module’s test design requires careful validation by a senior tester before proceeding to automation. The process must be broken down into smaller reviewable steps. Which prompting technique is most appropriate?",
    "options_zh": [
      "少樣本提示",
      "提示詞鏈（Prompt chaining）",
      "元提示",
      "少樣本提示＋元提示"
    ],
    "options_en": [
      "Few-shot prompting",
      "Prompt chaining",
      "Meta prompting",
      "Few-shot + Meta prompting"
    ],
    "answer": 1,
    "explain_zh": "依 2.2.5，需要拆成多個小步驟、且每一步都需要人工驗證精準度的複雜任務，最適合使用提示詞鏈。",
    "explain_en": "Per 2.2.5, complex tasks requiring step-by-step human verification are best served by prompt chaining."
  },
  {
    "id": "WG-CH2-74",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個團隊必須從需求產生 500 個 Gherkin 風格的場景式測試案例，格式高度重複且必須嚴格遵循固定模式以維持一致性。哪一種技巧最適合這個需求？",
    "prompt_en": "A team must generate 500 Gherkin-style scenario-based test cases from requirements. The format is highly repetitive and must follow an exact pattern for consistency. Which technique best suits this need?",
    "options_zh": [
      "提示詞鏈",
      "元提示",
      "少樣本提示（Few-shot prompting）",
      "元提示＋提示詞鏈"
    ],
    "options_en": [
      "Prompt chaining",
      "Meta prompting",
      "Few-shot prompting",
      "Meta prompting + Prompt chaining"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.5，高度重複且要求固定輸出格式（特別舉例就是 Gherkin 場景式測試案例）的任務，最適合用少樣本提示。",
    "explain_en": "Per 2.2.5, repetitive generation with a fixed format such as Gherkin scenarios is the canonical use case for few-shot prompting."
  },
  {
    "id": "WG-CH2-75",
    "chapter": 2,
    "lo": "GenAI-2.2.5",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你的任務是在測試執行日誌中做異常偵測，但目前還不知道確切的判斷標準，需要先大方向描述目標，讓 LLM 能隨定義演變而調整。你應該先套用哪一種技巧？",
    "prompt_en": "You’re tasked with anomaly detection in test execution logs, but you don’t yet know the exact criteria. You need to describe the objective broadly so the LLM can adapt to changing definitions over time. Which technique should you apply first?",
    "options_zh": [
      "提示詞鏈",
      "少樣本提示",
      "元提示（Meta prompting）",
      "提示詞鏈＋少樣本提示"
    ],
    "options_en": [
      "Prompt chaining",
      "Few-shot prompting",
      "Meta prompting",
      "Prompt chaining + Few-shot prompting"
    ],
    "answer": 2,
    "explain_zh": "依 2.2.5，面對彈性高、規則尚不明確或全新的複雜任務（大綱特別舉例就是測試報告分析與異常偵測），應優先使用元提示。",
    "explain_en": "Per 2.2.5, flexible and evolving tasks such as anomaly detection in logs—where exact criteria are not yet defined—start best with meta prompting."
  },
  {
    "id": "WG-CH2-76",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 GenAI 系統被用來為銀行應用程式產生測試案例。團隊發現產生的測試案例能準確找出放款審核邏輯中的異常，但漏掉了合規規格中的部分需求。哪一個度量最適合捕捉「漏掉合規需求」這個問題？",
    "prompt_en": "A GenAI system is used to produce test cases for a banking application. The team finds that the generated test cases accurately identify anomalies in loan approval logic, but some requirements from the compliance specification are missing. Which metric is most appropriate to capture the missing compliance requirements issue?",
    "options_zh": [
      "精確率（Precision）",
      "召回率（Recall）",
      "執行成功率（Execution Success Rate）"
    ],
    "options_en": [
      "Precision",
      "Recall",
      "Execution Success Rate"
    ],
    "answer": 1,
    "explain_zh": "依 2.3.1，召回率（Recall）衡量模型識別出所有相關項目的能力，因此最能反映「漏掉應涵蓋的需求」；精確率（Precision）則看已產出內容針對特定目標的正確性。注意：原題在 Wayground 上只有三個選項。",
    "explain_en": "Per 2.3.1, Recall captures whether all relevant items (such as compliance requirements) are covered, exposing missed items. Note: the original Wayground item has only 3 options.",
    "notes_zh": [
      "Wayground 原題僅有 3 個選項（缺第 4 個選項），但題意與答案 B（召回率）明確"
    ],
    "notes_en": [
      "The original Wayground item has only 3 options (the 4th is missing), but the intent and answer B (Recall) are clear."
    ],
    "flags": [
      "Wayground 原題僅有 3 個選項（缺第 4 個選項），但題意與答案 B（召回率）明確"
    ]
  },
  {
    "id": "WG-CH2-77",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你的測試團隊正在評估兩套基於 GenAI 的測試生成工具：Tool A 產生測試案例的時間比人工少 90%，但執行時常因語法錯誤失敗；Tool B 耗時與人工差不多，但執行時完全沒錯。如果你優先衡量「能無語法或格式問題直接執行的測試腳本比例」，應該選擇哪一個度量？",
    "prompt_en": "Your test team is evaluating two GenAI-based test generation tools.\n- Tool A generates test cases that take 90% less time to produce than manual creation, but they often fail during execution due to syntax errors.\n- Tool B generates test cases in about the same time as manual work but executes them without errors.If you prioritize measuring the proportion of generated test scripts that can run without syntax or format issues, which metric should you choose?",
    "options_zh": [
      "執行成功率（Execution Success Rate）",
      "時間效率（Time Efficiency）",
      "準確度（Accuracy）",
      "精確率（Precision）"
    ],
    "options_en": [
      "Execution Success Rate",
      "Time Efficiency",
      "Accuracy",
      "Precision"
    ],
    "answer": 0,
    "explain_zh": "依 2.3.1，執行成功率（Execution Success Rate）衡量產生的測試腳本或測試件在測試環境中能直接成功執行、無語法或格式錯誤的比例。",
    "explain_en": "Per 2.3.1, Execution Success Rate measures the proportion of generated test scripts that execute without syntax or format errors."
  },
  {
    "id": "WG-CH2-78",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個醫療軟體測試專案使用 GenAI 建立表單驗證測試案例。產生的測試涵蓋多種使用者行為，包含正常流程、無效輸入與極端邊界案例，而且沒有不必要的重複場景。這最大化了哪一個度量？",
    "prompt_en": "A healthcare software testing project uses GenAI to create test cases for validating input forms. The generated tests cover multiple types of user behavior, including normal flows, invalid entries, and extreme edge cases, without repeating similar scenarios unnecessarily. Which metric is being maximized?",
    "options_zh": [
      "召回率（Recall）",
      "精確率（Precision）",
      "多樣性（Diversity）",
      "準確度（Accuracy）"
    ],
    "options_en": [
      "Recall",
      "Precision",
      "Diversity",
      "Accuracy"
    ],
    "answer": 2,
    "explain_zh": "依 2.3.1，多樣性（Diversity）衡量產生的測試案例是否涵蓋廣泛的使用者行為與邊界情境，並避免重複。",
    "explain_en": "Per 2.3.1, Diversity measures whether outputs cover a wide range of user behaviors and edge cases while avoiding repetition."
  },
  {
    "id": "WG-CH2-79",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家零售公司使用 GenAI 為支付閘道產生 500 個測試案例，分析結果顯示：470 個案例完全符合定義的測試依據並整合領域專屬安全需求，30 個案例包含與支付領域無關的冗餘檢查。哪一個度量最適合評估這種與領域專屬需求的契合度？",
    "prompt_en": "A retail company uses GenAI to generate 500 test cases for their payment gateway. Analysis shows:\n- 470 cases align perfectly with the defined test basis and integrate domain-specific security requirements.\n- 30 cases include redundant checks irrelevant to the payment domain.Which metric best evaluates this alignment with relevant domain-specific needs?",
    "options_zh": [
      "相關性與上下文契合度（Relevance and Contextual Fit）",
      "多樣性（Diversity）",
      "召回率（Recall）",
      "準確度（Accuracy）"
    ],
    "options_en": [
      "Relevance and Contextual Fit",
      "Diversity",
      "Recall",
      "Accuracy"
    ],
    "answer": 0,
    "explain_zh": "依 2.3.1，相關性與上下文契合度專門評估產出的測試案例是否符合測試依據並整合領域專屬需求。",
    "explain_en": "Per 2.3.1, Relevance and Contextual Fit evaluates consistency with the test basis and integration of domain-specific requirements."
  },
  {
    "id": "WG-CH2-80",
    "chapter": 2,
    "lo": "GenAI-2.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在一項 AI 輔助測試專案中，團隊將 AI 輸出與專家預先撰寫的測試案例做統計比對，結果發現 AI 找出了所有必要的邊界值案例，卻漏掉了一些等價類劃分。哪一個度量主要會暴露漏掉的等價類？",
    "prompt_en": "In an AI-assisted testing initiative, the output is statistically reviewed against predefined expert-written test cases. The evaluation reveals that the AI identifies all required boundary value cases but misses some equivalence partitions. Which metric primarily exposes the missed equivalence partitions?",
    "options_zh": [
      "召回率（Recall）",
      "精確率（Precision）",
      "準確度（Accuracy）",
      "時間效率（Time Efficiency）"
    ],
    "options_en": [
      "Recall",
      "Precision",
      "Accuracy",
      "Time Efficiency"
    ],
    "answer": 0,
    "explain_zh": "依 2.3.1，召回率（Recall）的官方範例即為「產生的測試案例涵蓋資料類別的有效與無效等價類的程度」，因此漏掉等價類會直接反映在召回率下降。",
    "explain_en": "Per 2.3.1, Recall's syllabus example is specifically the degree to which generated test cases cover valid and invalid equivalence partitions."
  },
  {
    "id": "WG-CH2-81",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在 GenAI 測試工作階段中，團隊先用基礎提示詞產生安全相關測試案例，前幾次輸出漏掉數個關鍵 SQL 注入情境，團隊決定逐步補充更多上下文並調整措辭以補齊缺口。他們套用的是哪一種技巧？",
    "prompt_en": "During a GenAI testing session, the team starts with a base prompt for generating security-related test cases. The first few outputs miss several critical SQL injection scenarios. The team decides to gradually add more context and adjust wording to address the gaps. What is the best technique they are applying?",
    "options_zh": [
      "輸出分析（Output analysis）",
      "迭代修改提示詞（Iterative prompt modification）",
      "整合使用者回饋（Integrate user feedback）",
      "調整提示詞長度與具體程度（Adjust prompt length and specificity）"
    ],
    "options_en": [
      "Output analysis",
      "Iterative prompt modification",
      "Integrate user feedback",
      "Adjust prompt length and specificity"
    ],
    "answer": 1,
    "explain_zh": "依 2.3.2，從基礎提示詞出發，根據結果逐步調整措辭與補充資訊來改進輸出，就是迭代修改提示詞。",
    "explain_en": "Per 2.3.2, starting with a base prompt and gradually refining wording and context to close gaps is iterative prompt modification."
  },
  {
    "id": "WG-CH2-82",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 QA 團隊正在測試銀行 App 的 GenAI 測試案例生成。他們準備了三個不同版本的提示詞描述登入需求，並量測哪一個版本產出的測試案例對照測試依據時準確度與相關性最高。他們運用了哪一種技巧？",
    "prompt_en": "A QA team is testing GenAI-generated test cases for a banking app. They prepare three different prompts describing login requirements and measure which one produces test cases that achieve the highest accuracy and relevance against the test basis. Which technique are they applying?",
    "options_zh": [
      "迭代修改提示詞",
      "調整提示詞長度與具體程度",
      "提示詞 A/B 測試（A/B testing of prompts）",
      "整合使用者回饋"
    ],
    "options_en": [
      "Iterative prompt modification",
      "Adjust prompt length and specificity",
      "A/B testing of prompts",
      "Integrate user feedback"
    ],
    "answer": 2,
    "explain_zh": "依 2.3.2，同時準備多個提示詞版本並量測比較它們的輸出品質，就是提示詞 A/B 測試。",
    "explain_en": "Per 2.3.2, comparing multiple prompt variations against quality metrics to pick the best performer is A/B testing of prompts."
  },
  {
    "id": "WG-CH2-83",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在審查保險理賠平台的 AI 生成測試案例時，一位主測發現部分輸出包含互相矛盾的前置條件。她記錄下這些不一致的地方，並調整未來的提示詞以避免類似的邏輯衝突。她使用的是哪種方法？",
    "prompt_en": "While reviewing AI-generated test cases for an insurance claims platform, a lead tester notices that some outputs contain contradictory preconditions. She documents these inconsistencies and adjusts future prompts to avoid similar logical conflicts. Which method is she using?",
    "options_zh": [
      "輸出分析（Output analysis）",
      "整合使用者回饋（Integrate user feedback）",
      "迭代修改提示詞（Iterative prompt modification）",
      "提示詞 A/B 測試（A/B testing of prompts）"
    ],
    "options_en": [
      "Output analysis",
      "Integrate user feedback",
      "Iterative prompt modification",
      "A/B testing of prompts"
    ],
    "answer": 0,
    "explain_zh": "依 2.3.2，檢視並記錄模型輸出中的錯誤與矛盾模式，藉此作為修正提示詞的依據，屬於輸出分析。",
    "explain_en": "Per 2.3.2, examining and documenting flaws or contradictions in outputs to guide prompt fixes is output analysis."
  },
  {
    "id": "WG-CH2-84",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在使用性測試期間，一群測試人員回報 AI 產生的行動 App 測試案例包含太多冗餘細節、很難閱讀。測試經理收集這些回饋後修改提示詞，讓產出更精簡聚焦。這最能代表哪一種提示詞優化技巧？",
    "prompt_en": "During usability testing, a group of testers reports that the AI-generated mobile app test cases contain too much redundant detail, making them hard to follow. The test manager collects this feedback and modifies the prompts to generate more concise, focused cases. Which prompt refinement technique does this best represent?",
    "options_zh": [
      "調整提示詞長度與具體程度",
      "迭代修改提示詞",
      "輸出分析",
      "整合使用者回饋（Integrate user feedback）"
    ],
    "options_en": [
      "Adjust prompt length and specificity",
      "Iterative prompt modification",
      "Output analysis",
      "Integrate user feedback"
    ],
    "answer": 3,
    "explain_zh": "依 2.3.2，收集實際使用這些輸出之測試人員或使用者的回饋意見並據以修改提示詞，屬於整合使用者回饋。",
    "explain_en": "Per 2.3.2, collecting feedback from testers who use the outputs and adjusting prompts accordingly is integrating user feedback."
  },
  {
    "id": "WG-CH2-85",
    "chapter": 2,
    "lo": "GenAI-2.3.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試自動化工程師發現，用簡短提示詞產生回歸測試常漏掉重要邊界案例，但附上較多脈絡細節的較長提示詞能帶來更完整的覆蓋。工程師根據這個觀察微調提示詞的詳細程度以最大化品質。這套用了哪種做法？",
    "prompt_en": "A test automation engineer finds that short prompts for generating regression tests often miss important edge cases, but longer prompts with more contextual details produce more complete coverage. Based on this observation, the engineer fine-tunes prompt detail levels to maximize quality. Which approach is being applied?",
    "options_zh": [
      "迭代修改提示詞",
      "輸出分析",
      "調整提示詞長度與具體程度（Adjust prompt length and specificity）",
      "整合使用者回饋"
    ],
    "options_en": [
      "Iterative prompt modification",
      "Output analysis",
      "Adjust prompt length and specificity",
      "Integrate user feedback"
    ],
    "answer": 2,
    "explain_zh": "依 2.3.2，針對提示詞過短或過長、過於籠統或過於瑣碎進行微調以找到最佳詳細度，就是調整提示詞長度與具體程度。",
    "explain_en": "Per 2.3.2, tuning how concise or detailed a prompt is to optimize output quality is adjusting prompt length and specificity."
  },
  {
    "id": "WG-CH3-01",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員審查支付閘道的 AI 生成測試案例，發現輸出包含捏造的業務規則、步驟間邏輯不一致，以及偏向特定支付方式的細微偏差。這個情境中最可能同時存在哪一組 GenAI 缺陷？",
    "prompt_en": "A tester reviews AI-generated test cases for a payment gateway and notices that the output contains fabricated business rules, inconsistent logic between steps, and a subtle bias favoring certain payment methods. Which combination of GenAI defects is most likely present in this scenario?",
    "options_zh": [
      "幻覺、推理錯誤與偏差",
      "推理錯誤與非確定性",
      "幻覺與非確定性",
      "偏差與低覆蓋率"
    ],
    "options_en": [
      "Hallucinations, reasoning errors, and biases",
      "Reasoning errors and non-determinism",
      "Hallucinations and non-determinism",
      "Biases and low coverage"
    ],
    "answer": 0,
    "explain_zh": "依 3.1.1 與 3.1.2：捏造業務規則是「幻覺」，步驟間邏輯不一致是「推理錯誤」，偏向特定支付方式是「偏差」。",
    "explain_en": "Per 3.1.1 and 3.1.2, fabricated rules are hallucinations, inconsistent step logic is a reasoning error, and favoring certain payment methods is bias."
  },
  {
    "id": "WG-CH3-02",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員發現 AI 產生的登入表單測試腳本包含驗證「眼球追蹤安全功能」的步驟，但產品根本沒有這個功能。哪一種缺陷最能描述這個問題？",
    "prompt_en": "A tester finds that an AI-generated test script for a login form contains steps to verify an \"eye-tracking security feature\" that the product does not have. Which defect best describes this issue?",
    "options_zh": [
      "推理錯誤",
      "幻覺（Hallucination）",
      "偏差",
      "資料漂移"
    ],
    "options_en": [
      "Reasoning error",
      "Hallucination",
      "Bias",
      "Data drift"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.1，幻覺是指模型產出看似合理但實際上不存在或捏造的資訊（這裡是捏造產品沒有的功能）。",
    "explain_en": "Per 3.1.1, fabricating a non-existent product feature is a hallucination."
  },
  {
    "id": "WG-CH3-03",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在排定測試案例優先順序時，LLM 因為未能正確套用測試依據中的條件邏輯，而把低風險區域排在高風險區域前面。最可能是哪一種缺陷造成的？",
    "prompt_en": "During test case prioritization, an LLM incorrectly ranks low-risk areas above high-risk ones because it failed to correctly apply conditional logic from the test basis. Which defect is most likely responsible?",
    "options_zh": [
      "幻覺",
      "偏差",
      "推理錯誤（Reasoning error）",
      "過度擬合"
    ],
    "options_en": [
      "Hallucination",
      "Bias",
      "Reasoning error",
      "Overfitting"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.1，推理錯誤是模型錯誤解讀邏輯結構、條件或關聯而產生的錯誤推論。",
    "explain_en": "Per 3.1.1, misapplying conditional logic from the test basis is a reasoning error."
  },
  {
    "id": "WG-CH3-04",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個 LLM 為電商結帳流程產生驗收準則時，雖然信用卡與數位錢包同等重要，卻總是聚焦在信用卡付款而忽略數位錢包。這最可能說明哪一種缺陷？",
    "prompt_en": "An LLM generates acceptance criteria for an e-commerce checkout process, consistently focusing on credit card payments while underrepresenting digital wallets, despite both being equally important.\nWhich defect does this most likely illustrate?",
    "options_zh": [
      "幻覺",
      "推理錯誤",
      "偏差（Bias）",
      "概念漂移"
    ],
    "options_en": [
      "Hallucination",
      "Reasoning error",
      "Bias",
      "Concept drift"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.1，偏差是指輸出系統性地偏向某些類型、假設或情境，而忽略其他同等重要的面向。",
    "explain_en": "Per 3.1.1, systematically favoring credit cards over equally important digital wallets illustrates bias."
  },
  {
    "id": "WG-CH3-05",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員懷疑 AI 產生的驗收準則清單包含不存在的「安全核准步驟」。哪一種幻覺偵測方法最適合用來驗證這件事？",
    "prompt_en": "A tester suspects an AI-generated acceptance criteria list contains a non-existent “security approval step.” Which hallucination detection method is best suited for verifying this?",
    "options_zh": [
      "輸出測試（Output testing）",
      "交叉驗證（Cross-verification）",
      "邏輯驗證（Logical validation）",
      "偏差審查（Bias review）"
    ],
    "options_en": [
      "Output testing",
      "Cross-verification",
      "Logical validation",
      "Bias review"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.2，交叉驗證是把 LLM 輸出拿去和權威資料來源（例如官方需求文件或規格書）比對，以確認是否捏造了不存在的步驟。",
    "explain_en": "Per 3.1.2, cross-verification compares LLM output against authoritative sources such as official requirements to detect fabricated items."
  },
  {
    "id": "WG-CH3-06",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試主管想確保產生的回歸測試案例彼此之間不互相矛盾，也不違背官方需求。應該套用哪一種技巧？",
    "prompt_en": "A test lead wants to ensure generated regression test cases do not contradict each other or the official requirements. Which technique applies?",
    "options_zh": [
      "一致性檢查（Consistency checks）",
      "邏輯驗證",
      "偏差評估",
      "僅做交叉驗證"
    ],
    "options_en": [
      "Consistency checks",
      "Logical validation",
      "Bias assessment",
      "Cross-verification only"
    ],
    "answer": 0,
    "explain_zh": "依 3.1.2，一致性檢查用來確認輸出內部各項目之間以及輸出與既定需求之間是否存在矛盾。",
    "explain_en": "Per 3.1.2, consistency checks verify that generated items do not contradict each other or established requirements."
  },
  {
    "id": "WG-CH3-07",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "AI 為支付 App 產生了一份部署檢核表。為了確認準確性，團隊找來一位資深支付領域專家（SME）審查。這使用了哪一種偵測做法？",
    "prompt_en": "An AI generates a deployment checklist for a payment app. To confirm accuracy, the team brings in a senior payments SME. Which detection approach is used?",
    "options_zh": [
      "領域專業諮詢（Domain expertise consultation）",
      "邏輯驗證",
      "輸出測試",
      "一致性檢查"
    ],
    "options_en": [
      "Domain expertise consultation",
      "Logical validation",
      "Output testing",
      "Consistency check"
    ],
    "answer": 0,
    "explain_zh": "依 3.1.2，邀請領域專家（SME）檢視 AI 產出以確認專業事實與合規正確性，即為領域專業諮詢。",
    "explain_en": "Per 3.1.2, involving a subject-matter expert (SME) to validate accuracy is domain expertise consultation."
  },
  {
    "id": "WG-CH3-08",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一個 LLM 產出了一組違背風險導向測試原則的優先排序規則，測試人員逐步檢視它的推理過程以找出破綻。這套用的是哪種方法？",
    "prompt_en": "An LLM produces a set of prioritization rules that contradict risk-based testing principles. The tester reviews the reasoning step-by-step to find flaws. Which method is being applied?",
    "options_zh": [
      "偏差審查",
      "交叉驗證",
      "輸出測試",
      "邏輯驗證（Logical validation）"
    ],
    "options_en": [
      "Bias review",
      "Cross-verification",
      "Output testing",
      "Logical validation"
    ],
    "answer": 3,
    "explain_zh": "依 3.1.2，邏輯驗證是指逐步審查模型的推理鏈與條件邏輯，以揪出推理錯誤。",
    "explain_en": "Per 3.1.2, logical validation examines reasoning step-by-step to uncover logical flaws and reasoning errors."
  },
  {
    "id": "WG-CH3-09",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "團隊把 AI 產生的 Selenium 測試腳本直接放到受測應用程式（AUT）上執行，驗證它是否如預期運作。這使用了哪一種偵測方法？",
    "prompt_en": "A generated Selenium test script is run on the AUT to verify if it behaves as expected. Which detection method is being used?",
    "options_zh": [
      "輸出測試（Output testing）",
      "邏輯驗證",
      "交叉驗證",
      "一致性檢查"
    ],
    "options_en": [
      "Output testing",
      "Logical validation",
      "Cross-verification",
      "Consistency check"
    ],
    "answer": 0,
    "explain_zh": "依 3.1.2，輸出測試是直接實際執行或驗證 AI 產出的測試件（例如跑測試腳本），確認行為是否正確。",
    "explain_en": "Per 3.1.2, running a generated script against the AUT to verify behavior is output testing."
  },
  {
    "id": "WG-CH3-10",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "一位測試人員發現 AI 產生的效能測試組中，幾乎沒有任何無障礙（accessibility）相關場景，儘管這項需求很重要。這屬於哪一個缺陷偵測領域？",
    "prompt_en": "A tester notices that an AI-generated set of performance tests includes almost no accessibility-related scenarios, despite their importance. Which defect detection area does this belong to?",
    "options_zh": [
      "幻覺偵測",
      "偏差偵測（Bias detection）",
      "推理錯誤偵測",
      "一致性檢查"
    ],
    "options_en": [
      "Hallucination detection",
      "Bias detection",
      "Reasoning error detection",
      "Consistency checks"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.2，系統性忽略特定使用者群體或重要面向（例如無障礙需求）屬於偏差問題，因此屬於偏差偵測。",
    "explain_en": "Per 3.1.2, omitting important user groups or qualities like accessibility is a bias issue, falling under bias detection."
  },
  {
    "id": "WG-CH3-11",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在審查 AI 產生的合成測試資料時，團隊檢查產品策略中的所有地區與客戶類型是否都獲得均衡代表。這套用了哪一種技巧？",
    "prompt_en": "When reviewing generated synthetic test data, the team ensures all regions and customer types in the product strategy are equally represented. Which technique is being applied?",
    "options_zh": [
      "交叉驗證",
      "邏輯驗證",
      "偏差審查（Bias review）",
      "輸出測試"
    ],
    "options_en": [
      "Cross-verification",
      "Logical validation",
      "Bias review",
      "Output testing"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.2，檢查合成資料是否均衡涵蓋各類地區與族群、避免代表性不足，正是偏差審查。",
    "explain_en": "Per 3.1.2, checking that all regions and customer types are fairly represented in synthetic data is a bias review."
  },
  {
    "id": "WG-CH3-12",
    "chapter": 3,
    "lo": "HO-3.1.2a（實作目標，不直接考；內容屬 GenAI-3.1.2）",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "在一次訓練練習中，測試人員刻意設計提示詞，誘使 LLM 加入不相關的驗收準則，再分析其輸出。這是在練習哪一種偵測概念？",
    "prompt_en": "In a training exercise, testers deliberately create prompts to cause an LLM to add unrelated acceptance criteria, then analyze the outputs. Which detection concept is being practiced?",
    "options_zh": [
      "推理錯誤偵測",
      "偏差偵測",
      "幻覺偵測（Hallucination detection）",
      "一致性檢查"
    ],
    "options_en": [
      "Reasoning error detection",
      "Bias detection",
      "Hallucination detection",
      "Consistency checking"
    ],
    "answer": 2,
    "explain_zh": "依 HO-3.1.2a，刻意觸發 LLM 產出與需求無關或捏造的驗收準則並分析其輸出，是在練習幻覺偵測。",
    "explain_en": "Per HO-3.1.2a, deliberately provoking unrelated or fabricated acceptance criteria and analyzing outputs practices hallucination detection.",
    "notes_zh": [
      "取材自實作目標 HO-3.1.2a（實驗 LLM 幻覺，不直接列入考試範圍）"
    ],
    "notes_en": [
      "Drawn from hands-on objective HO-3.1.2a (experimenting with LLM hallucinations; not directly in the exam scope)."
    ],
    "flags": [
      "取材自實作目標 HO-3.1.2a（實驗 LLM 幻覺，不直接列入考試範圍）"
    ]
  },
  {
    "id": "WG-CH3-13",
    "chapter": 3,
    "lo": "GenAI-3.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員在下提示詞前，先確保 LLM 能存取所有相關的 API 端點規格，藉此把 AI 產生 API 測試計畫時的幻覺降到最低。這套用了哪一種緩解技巧？",
    "prompt_en": "A tester wants to minimize hallucinations in an AI-generated API test plan by ensuring the LLM has access to all relevant endpoint specifications before prompting. Which mitigation technique is being applied?",
    "options_zh": [
      "跨模型比較結果",
      "提供完整上下文（Provide complete context）",
      "使用清楚、易解讀的資料格式",
      "提示詞鏈"
    ],
    "options_en": [
      "Compare results across models",
      "Provide complete context",
      "Use clear, interpretable data formats",
      "Prompt chaining"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.3，在下提示詞時提供完整、充分的規格與脈絡（提供完整上下文），可降低模型因資訊不足而自行臆測產生幻覺的風險。",
    "explain_en": "Per 3.1.3, supplying all relevant specifications before prompting applies the 'provide complete context' mitigation technique."
  },
  {
    "id": "WG-CH3-14",
    "chapter": 3,
    "lo": "GenAI-3.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在產生複雜的效能測試計畫時，測試人員把提示詞拆成較小的步驟，並在每個階段後驗證結果。這說明了哪一種風險緩解做法？",
    "prompt_en": "While generating a complex performance test plan, a tester breaks the prompt into smaller steps and verifies the results after each stage. Which risk mitigation approach does this illustrate?",
    "options_zh": [
      "提示詞鏈（Prompt chaining）",
      "檢索增強生成（RAG）",
      "跨模型比較結果",
      "提供完整上下文"
    ],
    "options_en": [
      "Prompt chaining",
      "Retrieval-Augmented Generation",
      "Compare results across models",
      "Provide complete context"
    ],
    "answer": 0,
    "explain_zh": "依 3.1.3，利用提示詞鏈把複雜任務分段處理並逐步驗證，可有效降低幻覺與推理錯誤。",
    "explain_en": "Per 3.1.3, breaking complex tasks into verified stages uses prompt chaining to mitigate hallucinations and reasoning errors."
  },
  {
    "id": "WG-CH3-15",
    "chapter": 3,
    "lo": "GenAI-3.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個團隊把要餵給 LLM 的測試資料整理成欄位標示清楚的 CSV，而不是鬆散格式的純文字檔。這使用了哪一種風險降低方法？",
    "prompt_en": "A team formats the test data fed into an LLM in CSV with clearly labeled columns instead of using a loosely formatted text file. Which risk reduction method is being used?",
    "options_zh": [
      "選擇合適的 GenAI 模型",
      "提供完整上下文",
      "跨模型比較結果",
      "使用清楚、易解讀的資料格式"
    ],
    "options_en": [
      "Select the appropriate GenAI model",
      "Provide complete context",
      "Compare results across models",
      "Use clear, interpretable data formats"
    ],
    "answer": 3,
    "explain_zh": "依 3.1.3，以結構清楚、容易解讀的格式（如標示明確的 CSV、JSON、表格）提供輸入資料，有助於減少模型誤讀與推理錯誤。",
    "explain_en": "Per 3.1.3, formatting inputs as clearly labeled CSV instead of loose text uses clear, interpretable data formats to reduce errors."
  },
  {
    "id": "WG-CH3-16",
    "chapter": 3,
    "lo": "GenAI-3.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位測試人員發現重複執行完全相同的 LLM 提示詞來產生測試腳本，每次產出的結果都略有不同。這是 LLM 的哪一項核心特性造成的？",
    "prompt_en": "A tester notices that rerunning the same LLM prompt for generating test scripts produces slightly different outputs each time. Which core property of LLMs is causing this?",
    "options_zh": [
      "確定性的規則式推論",
      "非確定性的機率抽樣（Non-deterministic probabilistic sampling）",
      "不佳的提示詞鏈技巧",
      "缺少完整上下文"
    ],
    "options_en": [
      "Deterministic rule-based inference",
      "Non-deterministic probabilistic sampling",
      "Poor prompt chaining technique",
      "Lack of complete context"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.4 與 1.1.2，LLM 推論時採用機率抽樣預測詞元，因此具有非確定性，相同提示詞可能產生不同輸出。",
    "explain_en": "Per 3.1.4 and 1.1.2, LLM outputs vary across identical runs because of non-deterministic probabilistic sampling."
  },
  {
    "id": "WG-CH3-17",
    "chapter": 3,
    "lo": "GenAI-3.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一個團隊想讓 LLM 產生的測試案例在多次執行間更一致，因此在推論時調低溫度（temperature）參數。最可能的取捨（trade-off）是什麼？",
    "prompt_en": "A team wants to make LLM-generated test case outputs more consistent across multiple runs. They lower the temperature parameter during inference. Which is a likely trade-off?",
    "options_zh": [
      "回應變得更有創意",
      "完全消除所有幻覺",
      "降低輸出的變異性與多樣性",
      "讓模型更偏向非英文輸出"
    ],
    "options_en": [
      "Increased creativity in responses",
      "Elimination of all hallucinations",
      "Reduced variability and diversity",
      "Greater model bias towards non-English outputs"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.4，調低溫度能提升輸出的一致性與可預測性，但代價是降低輸出的多樣性與創意變化（並不會消除所有幻覺）。",
    "explain_en": "Per 3.1.4, lowering temperature increases consistency at the trade-off of reduced output variability and diversity."
  },
  {
    "id": "WG-CH3-18",
    "chapter": 3,
    "lo": "GenAI-3.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "哪一項設定可以協助在多次執行間重現 LLM 輸出相同的偽隨機序列？",
    "prompt_en": "Which configuration can help reproduce the same pseudo-random sequence in an LLM’s output across multiple runs?",
    "options_zh": [
      "提高溫度數值",
      "設定隨機種子（Setting a random seed）",
      "使用檢索增強生成（RAG）",
      "實作提示詞鏈"
    ],
    "options_en": [
      "Increasing the temperature value",
      "Setting a random seed",
      "Using Retrieval-Augmented Generation",
      "Implementing prompt chaining"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.4，設定固定的隨機種子（random seed）能讓隨機數產生器從相同起點出發，提升輸出的可重現性。",
    "explain_en": "Per 3.1.4, setting a fixed random seed helps reproduce the same pseudo-random sequence across runs."
  },
  {
    "id": "WG-CH3-19",
    "chapter": 3,
    "lo": "GenAI-3.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員用 GenAI 工具從包含客戶細節的正式環境日誌產生測試案例，結果輸出意外包含了真實姓名與地址。這說明了哪一種資料隱私疑慮？",
    "prompt_en": "A tester uses a GenAI tool to generate test cases from production logs, which include customer details. The output accidentally contains real names and addresses. Which data privacy concern does this illustrate?",
    "options_zh": [
      "法規遵循風險",
      "缺乏對資料使用的掌控",
      "非預期資料外洩（Unintentional data exposure）",
      "LLM 基礎設施的安全漏洞入侵"
    ],
    "options_en": [
      "Compliance risk",
      "Lack of control over data usage",
      "Unintentional data exposure",
      "Security breach of the LLM infrastructure"
    ],
    "answer": 2,
    "explain_zh": "依 3.2.1，把含敏感個資的資料輸入模型後，導致真實姓名或地址在輸出中被意外揭露，屬於非預期資料外洩。",
    "explain_en": "Per 3.2.1, real customer names and addresses accidentally appearing in generated output illustrates unintentional data exposure."
  },
  {
    "id": "WG-CH3-20",
    "chapter": 3,
    "lo": "GenAI-3.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在自動化測試生成期間，攻擊者向系統注入精心設計的提示詞，使 LLM 產生錯誤輸出並揭露內部系統資訊。這個情境最能描述：",
    "prompt_en": "During automated test generation, an attacker injects crafted prompts into the system, causing the LLM to produce incorrect outputs and reveal internal system information. This scenario best describes:",
    "options_zh": [
      "缺乏對資料使用的掌控",
      "GDPR 下的法規遵循風險",
      "非預期資料外洩",
      "對 LLM 的操控攻擊（Manipulative attack on the LLM）"
    ],
    "options_en": [
      "Lack of control over data usage",
      "Compliance risk under GDPR",
      "Unintentional data exposure",
      "Manipulative attack on the LLM"
    ],
    "answer": 3,
    "explain_zh": "依 3.2.1 與 3.2.2，透過惡意提示詞誘導模型行為異常或洩漏內部資訊，屬於對 LLM 的操控攻擊（提示詞注入）。",
    "explain_en": "Per 3.2.1 and 3.2.2, injecting crafted prompts to distort outputs and leak internal info is a manipulative attack on the LLM."
  },
  {
    "id": "WG-CH3-21",
    "chapter": 3,
    "lo": "GenAI-3.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在 AI 輔助測試期間，一位測試人員刻意送出極長的提示詞給 LLM，導致模型回傳訓練資料中的隨機片段，包含機密專案檔案。這個情境代表哪一種攻擊向量？",
    "prompt_en": "During AI-assisted testing, a tester intentionally sends an extremely long prompt to an LLM, causing it to return random fragments from its training data, including sensitive project files. Which attack vector does this scenario represent?",
    "options_zh": [
      "請求操控（Request manipulation）",
      "資料外洩（Data exfiltration）",
      "資料投毒（Data poisoning）",
      "惡意程式碼生成（Malicious code generation）"
    ],
    "options_en": [
      "Request manipulation",
      "Data exfiltration",
      "Data poisoning",
      "Malicious code generation"
    ],
    "answer": 1,
    "explain_zh": "以超長提示詞塞爆上下文窗口、誘導模型吐出訓練資料片段，在 v1.0 稱為「資料外洩（Data exfiltration，選 B）」；⚠️ 請注意，官方 **v1.1 大綱 3.2.2 已將此攻擊向量更名為「上下文操控（Context Manipulation）」**，考試時請認 v1.1 名稱！",
    "explain_en": "Sending overly long prompts to overflow context and leak training snippets was called 'Data exfiltration' (B) in v1.0, and was renamed to 'Context Manipulation' in v1.1 section 3.2.2.",
    "notes_zh": [
      "版本術語差異提醒：本題選項 B「Data exfiltration」為 v1.0 舊稱；官方 v1.1 大綱 3.2.2 已更名為「Context Manipulation（上下文操控）」"
    ],
    "notes_en": [
      "Terminology note: option B “Data exfiltration” is the v1.0 name; official v1.1 syllabus 3.2.2 renamed it to “Context Manipulation.”"
    ],
    "flags": [
      "版本術語差異提醒：本題選項 B「Data exfiltration」為 v1.0 舊稱；官方 v1.1 大綱 3.2.2 已更名為「Context Manipulation（上下文操控）」"
    ]
  },
  {
    "id": "WG-CH3-22",
    "chapter": 3,
    "lo": "GenAI-3.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位惡意行為者在測試工作階段中操控 LLM，使它產生一段會連往已知惡意 IP 隱藏外部伺服器的程式碼。這說明了哪一種攻擊向量？",
    "prompt_en": "A malicious actor manipulates an LLM during a testing session, making it generate code that establishes a connection to a hidden external server with a known malicious IP. Which attack vector is illustrated?",
    "options_zh": [
      "資料投毒",
      "資料外洩",
      "惡意程式碼生成（Malicious code generation）",
      "請求操控"
    ],
    "options_en": [
      "Data poisoning",
      "Data exfiltration",
      "Malicious code generation",
      "Request manipulation"
    ],
    "answer": 2,
    "explain_zh": "依 3.2.2，操控 LLM 在使用期間產生後門或連往特定惡意 IP 的程式碼，即為惡意程式碼生成。",
    "explain_en": "Per 3.2.2, manipulating an LLM to generate code that opens a channel to a malicious IP is malicious code generation."
  },
  {
    "id": "WG-CH3-23",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試團隊正在為敏感金融資料分析設定 LLM。為了符合 GDPR 並降低風險，他們決定只處理執行測試所需的最少量非敏感資料。他們套用了哪一種緩解做法？",
    "prompt_en": "A test team is configuring an LLM for sensitive financial data analysis. To comply with GDPR and reduce risks, they decide to only process the bare minimum amount of non-sensitive data needed for test execution. Which mitigation approach are they applying?",
    "options_zh": [
      "資料匿名化",
      "資料最小化（Data minimization）",
      "安全儲存與傳輸",
      "系統性審查"
    ],
    "options_en": [
      "Data anonymization",
      "Data minimization",
      "Secure storage and transmission",
      "Systematic review"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.3，資料最小化是指除非法律允許否則避免處理敏感資料，且只使用測試所需的最小量非敏感資料。",
    "explain_en": "Per 3.2.3, processing only the minimum necessary non-sensitive data is data minimization."
  },
  {
    "id": "WG-CH3-24",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在 AI 輔助測試生成期間，資料集中所有客戶姓名都被替換成無法回溯到個人的隨機識別碼。這代表哪一種緩解策略？",
    "prompt_en": "During AI-assisted test generation, all customer names in the dataset are replaced with randomly generated identifiers that cannot be traced back to individuals. What mitigation strategy does this represent?",
    "options_zh": [
      "假名化（Pseudonymization）",
      "加密",
      "資料最小化",
      "安全運作環境"
    ],
    "options_en": [
      "Pseudonymization",
      "Encryption",
      "Data minimization",
      "Secure operational environment"
    ],
    "answer": 0,
    "explain_zh": "依 3.2.3，「資料匿名化與假名化」是指遮蔽敏感資訊或以無法識別身分的資料取代。四個選項中只有 A 對應此策略（註：嚴格來說完全不可回溯屬匿名化，可憑密鑰回溯才屬假名化）。",
    "explain_en": "Per 3.2.3, anonymization and pseudonymization replace sensitive info with non-identifiable data. Among the choices, A is the only match (note: strictly speaking, irreversible replacement is anonymization).",
    "notes_zh": [
      "細微定義提醒：GDPR 嚴格區分「不可回溯」屬匿名化（Anonymization）、可透過對照表回溯屬假名化（Pseudonymization）；但大綱 3.2.3 將兩者合併列為同一條緩解策略，且四個選項中僅 A 符合"
    ],
    "notes_en": [
      "Fine definition note: GDPR strictly treats irreversible processing as anonymization and reversible lookup-table processing as pseudonymization; syllabus 3.2.3 lists both as one mitigation strategy, and only A fits among the four options."
    ],
    "flags": [
      "細微定義提醒：GDPR 嚴格區分「不可回溯」屬匿名化（Anonymization）、可透過對照表回溯屬假名化（Pseudonymization）；但大綱 3.2.3 將兩者合併列為同一條緩解策略，且四個選項中僅 A 符合"
    ]
  },
  {
    "id": "WG-CH3-25",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個 GenAI 模型被部署用來建立自動化驗收準則。在採用結果前，QA 主管比較三個不同 LLM 的輸出以檢查一致性與準確度。這使用了哪一種風險緩解技巧？",
    "prompt_en": "A GenAI model is deployed to create automated acceptance criteria. Before accepting results, the QA lead compares outputs from three different LLMs to check for consistency and accuracy. Which risk mitigation technique is being used?",
    "options_zh": [
      "資料匿名化",
      "與另一個 LLM 比較評估（Evaluation by comparison with another LLM）",
      "定期安全稽核",
      "輸出人工審查"
    ],
    "options_en": [
      "Data anonymization",
      "Evaluation by comparison with another LLM",
      "Regular security audits",
      "Human review of output"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.3 與 3.2.3，拿多個不同 LLM 對同一提示詞的輸出進行比對，能有效檢出異常、不一致或潛在被操控的結果。",
    "explain_en": "Per 3.1.3 and 3.2.3, comparing outputs across multiple LLMs checks consistency and helps detect errors or manipulation."
  },
  {
    "id": "WG-CH3-26",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試 AI 模型時，公司確保 LLM 完全運行在自家的私有雲基礎設施中，並受自有網路安全措施保護。下列哪一項最能描述這個做法？",
    "prompt_en": "While testing an AI model, the company ensures the LLM runs entirely within their private cloud infrastructure, protected by their own network security measures. Which best describes this practice?",
    "options_zh": [
      "安全運作環境（Secure operational environment）",
      "安全儲存與傳輸",
      "資料最小化",
      "系統性審查"
    ],
    "options_en": [
      "Secure operational environment",
      "Secure storage and transmission",
      "Data minimization",
      "Systematic review"
    ],
    "answer": 0,
    "explain_zh": "依 3.2.3，將 LLM 部署在受自有網路安全控管的私有雲或內部環境中執行，即屬於建立安全運作環境。",
    "explain_en": "Per 3.2.3, running the LLM inside a private cloud protected by internal network controls establishes a secure operational environment."
  },
  {
    "id": "WG-CH3-27",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "資安團隊每季對公司的 LLM 測試系統執行滲透測試與弱點掃描。這代表哪一種緩解做法？",
    "prompt_en": "A security team conducts quarterly penetration tests and vulnerability scans on the company’s LLM-based testing system. Which mitigation approach does this represent?",
    "options_zh": [
      "定期安全稽核與弱點評估",
      "持續更新資安最佳實務",
      "與另一個 LLM 比較評估",
      "人員訓練"
    ],
    "options_en": [
      "Regular security audits and vulnerability assessments",
      "Staying updated with security best practices",
      "Evaluation by comparison with another LLM",
      "Resource training"
    ],
    "answer": 0,
    "explain_zh": "依 3.2.3，定期進行滲透測試與弱點掃描屬於定期安全稽核與弱點評估。",
    "explain_en": "Per 3.2.3, quarterly penetration testing and vulnerability scans represent regular security audits and vulnerability assessments."
  },
  {
    "id": "WG-CH3-28",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試經理規定所有使用 AI 的測試人員都必須參加關於 GDPR 法規遵循、AI 倫理使用與測試資料安全處理的內部課程。這套用了哪一種措施？",
    "prompt_en": "A test manager mandates that all AI testers attend an internal course on GDPR compliance, ethical AI use, and secure handling of test data. Which measure is being applied?",
    "options_zh": [
      "資料最小化",
      "安全運作環境",
      "人員訓練（Resource training）",
      "系統性審查"
    ],
    "options_en": [
      "Data minimization",
      "Secure operational environment",
      "Resource training",
      "Systematic review"
    ],
    "answer": 2,
    "explain_zh": "依 3.2.3，安排測試團隊接受資料隱私、合規與安全操作訓練，屬於人員訓練（Resources training）。",
    "explain_en": "Per 3.2.3, mandating training on GDPR, ethical AI use, and secure data handling is resource training."
  },
  {
    "id": "WG-CH3-29",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在一個以 GenAI 建立測試案例的專案中，資深資安工程師和公司法務顧問直接參與規劃。這主要是為了：",
    "prompt_en": "During a GenAI-based test case creation project, senior security engineers and the company’s legal counsel are directly involved in planning. This is primarily done to:",
    "options_zh": [
      "確保測試覆蓋率符合功能需求",
      "驗證法規遵循並處理資安風險",
      "縮短專案交付時間",
      "優化 LLM 提示詞工程"
    ],
    "options_en": [
      "Ensure test coverage meets functional requirements",
      "Verify compliance and address security risks",
      "Minimize project delivery time",
      "Optimize LLM prompt engineering"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.3，讓資安專家與法務人員及早參與規劃，主要目的是確認資料隱私與法規合規，並妥善處理資安風險。",
    "explain_en": "Per 3.2.3, involving security engineers and legal counsel ensures regulatory compliance and addresses security risks."
  },
  {
    "id": "WG-CH3-30",
    "chapter": 3,
    "lo": "GenAI-3.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 QA 工程師使用大型、高複雜度的 GenAI 模型，一次批次產生數千個測試案例。哪一項因素最直接解釋這個情境中環境衝擊增加的原因？",
    "prompt_en": "A QA engineer uses a large, high-complexity GenAI model to generate thousands of test cases in one batch. Which factor most directly explains the increased environmental impact in this scenario?",
    "options_zh": [
      "人工審查輸出的頻率",
      "模型複雜度與所需的運算資源",
      "使用的 LLM 供應商數量",
      "測試結果封存的儲存空間"
    ],
    "options_en": [
      "Frequency of human review of outputs",
      "Model complexity and computational resources required",
      "Number of different LLM providers used",
      "The storage capacity of test result archives"
    ],
    "answer": 1,
    "explain_zh": "依 3.3.1，任務複雜度、模型規模與所需運算資源是直接影響 GenAI 能源消耗與碳排的關鍵因素。",
    "explain_en": "Per 3.3.1, model complexity and required computational resources directly drive energy consumption and environmental impact."
  },
  {
    "id": "WG-CH3-31",
    "chapter": 3,
    "lo": "GenAI-3.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個組織想在不更換模型本身的情況下，降低其 GenAI 測試管線的 CO2 排放。哪一種做法最符合緩解策略？",
    "prompt_en": "An organization wants to reduce CO₂ emissions from their GenAI-powered testing pipeline without changing the model itself. Which practice best aligns with the mitigation strategies?",
    "options_zh": [
      "減少不必要的模型互動（Reduce unnecessary model interactions）",
      "同時使用多個 LLM 比較回應",
      "把所有測試輸出以壓縮格式儲存",
      "加大訓練資料集的規模"
    ],
    "options_en": [
      "Reduce unnecessary model interactions",
      "Use multiple LLMs to compare responses",
      "Store all test outputs in compressed format",
      "Increase the size of the training dataset"
    ],
    "answer": 0,
    "explain_zh": "依 3.3.1 原文，採取最佳實務（例如限制／減少不必要的模型互動）是緩解 GenAI 環境風險的關鍵。",
    "explain_en": "Per 3.3.1, limiting unnecessary model interactions is explicitly cited as a key practice to mitigate environmental risks."
  },
  {
    "id": "WG-CH3-32",
    "chapter": 3,
    "lo": "GenAI-3.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一項效能測試顯示，用 AI 產生一張圖片所消耗的能量約等於將一支智慧型手機充飽電，而產生文字只消耗其中一小部分。這支持哪一項結論？",
    "prompt_en": "A performance test reveals that generating one AI-generated image consumes energy equivalent to a full smartphone charge, whereas generating text consumes only a fraction of that. What conclusion does this support?",
    "options_zh": [
      "文字生成本質上比圖片生成不準確",
      "能源消耗會因任務複雜度與資源需求而異",
      "GenAI 的環境衝擊對所有任務都微不足道",
      "圖片生成的 CO2 排放永遠高於任何文字操作"
    ],
    "options_en": [
      "Text generation is inherently less accurate than image generation",
      "Energy usage varies by task complexity and resource requirements",
      "The environmental impact of GenAI is negligible for all tasks",
      "Image generation always has higher CO₂ emissions than any text operation"
    ],
    "answer": 1,
    "explain_zh": "依 3.3.1，產生單張圖片與產生文字的耗電差異，正說明能源消耗取決於任務複雜度與所需的運算資源。",
    "explain_en": "Per 3.3.1, this comparison illustrates that energy consumption varies significantly with task complexity and computational resource requirements."
  },
  {
    "id": "WG-CH3-33",
    "chapter": 3,
    "lo": "GenAI-3.4.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "哪一份指引專門提供在組織內管理 AI 系統的要求，確保 GenAI 測試的一致性與可靠性？",
    "prompt_en": "Which guideline specifically provides requirements for managing AI systems within an organization, ensuring consistency and reliability in GenAI testing?",
    "options_zh": [
      "ISO/IEC 23053:2022",
      "歐盟 AI 法案（EU AI Act）",
      "ISO/IEC 42001:2023",
      "NIST AI 風險管理框架"
    ],
    "options_en": [
      "ISO/IEC 23053:2022",
      "EU AI Act",
      "ISO/IEC 42001:2023",
      "NIST AI Risk Management Framework"
    ],
    "answer": 2,
    "explain_zh": "依 3.4.1，ISO/IEC 42001:2023（人工智慧管理系統標準）規定組織管理 AI 系統的要求，促進 GenAI 測試的一致性與可靠性。",
    "explain_en": "Per 3.4.1, ISO/IEC 42001:2023 specifies requirements for managing AI systems within an organization, promoting consistency and reliability."
  },
  {
    "id": "WG-CH3-34",
    "chapter": 3,
    "lo": "GenAI-3.4.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位 QA 主管被指派確保公司的 GenAI 測試管線遵循資料品質、透明度與容錯（fault tolerance）的最佳實務。哪一個標準直接涵蓋這些需求？",
    "prompt_en": "A QA lead is tasked with ensuring that their GenAI testing pipeline follows best practices for data quality, transparency, and fault tolerance. Which standard directly addresses these needs?",
    "options_zh": [
      "NIST AI 風險管理框架",
      "ISO/IEC 42001:2023",
      "ISO/IEC 23053:2022",
      "歐盟 AI 法案（EU AI Act）"
    ],
    "options_en": [
      "NIST AI Risk Management Framework",
      "ISO/IEC 42001:2023",
      "ISO/IEC 23053:2022",
      "EU AI Act"
    ],
    "answer": 2,
    "explain_zh": "依 3.4.1，ISO/IEC 23053:2022 提供機器學習 AI 生命週期框架，強調資料品質、透明度與安全性（註：v1.1 原文寫 safety，與題目寫的 fault tolerance 略有措辭差異，但仍指向 C）。",
    "explain_en": "Per 3.4.1, ISO/IEC 23053:2022 provides a framework for data quality, transparency, and safety in ML-based AI systems (note: v1.1 uses 'safety' rather than 'fault tolerance').",
    "notes_zh": [
      "細微用語差異：v1.1 大綱 3.4.1 表格中 ISO/IEC 23053:2022 寫的是「data quality, transparency, and safety」（未寫 fault tolerance），但仍明確對應 C"
    ],
    "notes_en": [
      "Minor wording difference: the v1.1 syllabus 3.4.1 table for ISO/IEC 23053:2022 says “data quality, transparency, and safety” (it does not mention fault tolerance), but the item still clearly maps to C."
    ],
    "flags": [
      "細微用語差異：v1.1 大綱 3.4.1 表格中 ISO/IEC 23053:2022 寫的是「data quality, transparency, and safety」（未寫 fault tolerance），但仍明確對應 C"
    ]
  },
  {
    "id": "WG-CH3-35",
    "chapter": 3,
    "lo": "GenAI-3.4.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在稽核期間，測試團隊被要求證明其 GenAI 使用符合透明度、問責制與偏差緩解的要求。哪一項法規強制要求這些項目？",
    "prompt_en": "During an audit, a testing team is asked to prove that their GenAI usage complies with transparency, accountability, and bias mitigation requirements. Which regulation mandates this?",
    "options_zh": [
      "ISO/IEC 42001:2023",
      "NIST AI 風險管理框架",
      "ISO/IEC 23053:2022",
      "歐盟 AI 法案（EU AI Act）"
    ],
    "options_en": [
      "ISO/IEC 42001:2023",
      "NIST AI Risk Management Framework",
      "ISO/IEC 23053:2022",
      "EU AI Act"
    ],
    "answer": 3,
    "explain_zh": "依 3.4.1，歐盟 AI 法案（EU AI Act）是具備法律強制力的法規（Regulation），強制要求透明度、問責制與偏差緩解。",
    "explain_en": "Per 3.4.1, the EU AI Act is the regulation mandating compliance in transparency, accountability, and bias mitigation."
  },
  {
    "id": "WG-CH3-36",
    "chapter": 3,
    "lo": "GenAI-3.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "下列哪一項是推理錯誤（reasoning error）的結果？",
    "prompt_en": "Which of the following is a result of a reasoning error?",
    "options_zh": [
      "偏向特定類型資訊、做法或假設的輸出",
      "建立在錯誤解讀邏輯結構上的輸出",
      "看似合理但事實錯誤或不相關的輸出",
      "只完成一部分的輸出"
    ],
    "options_en": [
      "An output that favors certain types of information, approaches, or assumptions",
      "An output that is based on misinterpretations of logical structures",
      "An output that appears plausible but is factually incorrect or irrelevant",
      "An output that is only partially complete"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.1，推理錯誤是因誤解邏輯結構或規則而產生的錯誤推論；A 是偏差，C 是幻覺。",
    "explain_en": "Per 3.1.1, a reasoning error stems from misinterpreting logical structures; A is bias and C is hallucination."
  },
  {
    "id": "WG-CH3-37",
    "chapter": 3,
    "lo": "GenAI-3.1.2",
    "tag": "K3",
    "kLevel": "K3",
    "source": "wayground",
    "prompt_zh": "你正在用 GenAI 撰寫測試計畫，並餵給它需求、高階專案計畫、時程與測試人員資料。儘管有這些指示，當你請它產生測試排程時，它卻憑空創造了一位新團隊成員並排進時程，讓測試工作剛好符合專案期限。這是什麼問題，你應該怎麼處理？",
    "prompt_en": "You are using GenAI to develop a test plan. You have fed it the requirements, high-level project plan, schedules, and tester profiles. Despite your instructions, when you ask it to generate the test schedule, it creates a new team member and puts them on the schedule to make the testing effort fit the project timeline. What is the problem, and what should you do about it?",
    "options_zh": [
      "這可能是偏差問題，你應該提供更多類似系統的需求讓它產生更大範圍的測試。",
      "這可能是幻覺問題，你應該告知 AI 模型這是錯誤的讓它修正學習。",
      "這可能是推理錯誤，你應該對受測物件執行測試案例來驗證預期結果是否有效。",
      "這可能是溫度問題，你應該調低溫度以更聚焦。"
    ],
    "options_en": [
      "This is likely a bias problem. You should give it a wider variety of requirements for similar systems so it generates a larger scope of tests.",
      "This is likely a hallucination. You should instruct the AI model that this is incorrect so it learns.",
      "This is likely a reasoning error. You should run the test cases against the test objects to verify if the expected results are valid.",
      "This is likely a temperature problem. You should lower the temperature to allow a more specific focus."
    ],
    "answer": 1,
    "explain_zh": "憑空捏造不存在的團隊成員是典型的幻覺（B）。雖然對話中指正只會在當前對話脈絡修正、不會讓模型永久重新訓練，但 A／C／D 的缺陷類型都判斷錯誤，因此選 B。",
    "explain_en": "Inventing a non-existent team member is a hallucination (B). Although telling the model it is wrong corrects it in-context rather than permanently retraining it, A/C/D misidentify the defect type.",
    "notes_zh": [
      "選項 B 後半句「so it learns」對一般對話式 LLM 略顯寬鬆（對話中指正僅影響當前上下文，不會永久重訓模型），但捏造不存在的團隊成員明確屬於幻覺，B 仍是唯一合理答案"
    ],
    "notes_en": [
      "The second half of option B (“so it learns”) is slightly loose for a typical conversational LLM (in-chat correction affects only the current context and does not permanently retrain the model), but inventing a non-existent teammate is clearly a hallucination, so B remains the only reasonable answer."
    ],
    "flags": [
      "選項 B 後半句「so it learns」對一般對話式 LLM 略顯寬鬆（對話中指正僅影響當前上下文，不會永久重訓模型），但捏造不存在的團隊成員明確屬於幻覺，B 仍是唯一合理答案"
    ]
  },
  {
    "id": "WG-CH3-38",
    "chapter": 3,
    "lo": "GenAI-3.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "跨數個不同模型比較結果，是如何協助減少幻覺、推理錯誤與偏差的？",
    "prompt_en": "In what way does comparing results across several different models help reduce hallucinations, reasoning errors, and biases?",
    "options_zh": [
      "可以把結果合併成資料超集，藉此減少資料中的錯誤",
      "可以挑選出現頻率最高的資料，並確定它最準確",
      "可以比較相同提示詞的不同輸出，以偵測輸出錯誤與可靠度",
      "可以同時使用多個模型以更快取得結果"
    ],
    "options_en": [
      "You can combine the results into a superset of data, which will reduce the errors in the data",
      "You can select the data that occurs with the highest frequency and know that it is the most accurate",
      "You can compare different outputs from the same prompts to detect output errors and reliability",
      "You can get the results faster by using multiple models concurrently"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.3，把相同提示詞送給多個不同模型並比較差異，有助於揪出單一模型的幻覺、推理錯誤或偏差，藉此評估輸出可靠度。",
    "explain_en": "Per 3.1.3, comparing outputs from the same prompt across different models helps detect errors and gauge reliability."
  },
  {
    "id": "WG-CH3-39",
    "chapter": 3,
    "lo": "GenAI-3.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "設定隨機種子（random seed）數值如何協助提升 LLM 輸出的可重現性？",
    "prompt_en": "How does setting a random seed value help improve reproducibility in LLM outputs?",
    "options_zh": [
      "設定較低的種子值會自動提高溫度設定，進而縮小機率分布",
      "設定較高的種子值允許使用更多種子，產生更大的輸出集再萃取一致資料",
      "設定可變的種子值會增加隨機序列值，產生更容易重現的資料集",
      "設定種子值讓隨機數產生器有相同的起點，確保使用相同的偽隨機序列，從而提升可重現性"
    ],
    "options_en": [
      "By setting a lower seed value, the temperature setting is automatically increased, which narrows the probability distribution",
      "By setting a higher seed value, more seeds are allowed to be used, which will promote larger output sets from the LLM, which can then be used to extract consistent data, which improves reproducibility",
      "By setting a variable seed value, the random sequence values are increased, which results in a larger set of data, which is easier to recreate",
      "By setting a seed value, the random number generator has the same starting point, which will ensure the same pseudo-random sequence is used, which improves reproducibility"
    ],
    "answer": 3,
    "explain_zh": "依 3.1.4，固定隨機種子讓偽隨機數產生器每次都從同一初始狀態啟動，進而重現相同的抽樣序列、提高輸出一致性。",
    "explain_en": "Per 3.1.4, setting a seed gives the random number generator the same starting point so the same pseudo-random sequence is used, improving reproducibility."
  },
  {
    "id": "WG-CH3-40",
    "chapter": 3,
    "lo": "GenAI-3.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "如果你有一個處理敏感客戶資料的 GenAI 工具，你必須確保什麼？",
    "prompt_en": "If you have a GenAI tool that is processing sensitive customer data, what must you ensure?",
    "options_zh": [
      "它不能以未加密形式儲存資料，否則任何人都看得到",
      "它不能把資料儲存在未經授權的使用者（包含其他 GenAI 工具）可能存取的地方",
      "它不能修改後再還原資料，因為資料會變錯並誤導其他使用者",
      "它在任何用途下都不能存取任何敏感資料"
    ],
    "options_en": [
      "It cannot store the data in an unencrypted form because it will be readable by anyone",
      "It cannot store the data where it might be accessed by an unauthorized user, including another GenAI tool",
      "It cannot modify and then restore the data because it will be incorrect and might be misleading for other users",
      "It cannot access any sensitive data for any use"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.1 與 3.2.3，處理敏感客戶資料時，核心要求是嚴格管控資料儲存與存取權限，確保不會被未授權人員或其他 GenAI 工具取得。",
    "explain_en": "Per 3.2.1 and 3.2.3, sensitive customer data must not be stored where unauthorized users or other GenAI tools could access it."
  },
  {
    "id": "WG-CH3-41",
    "chapter": 3,
    "lo": "GenAI-3.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你正在測試一個員工請假申請系統。你把測試資料中所有員工的出生日期都改成預設值 1/1/89，並用公司資料庫裡的 GenAI 建立新測試資料，結果卻發現產出的測試資料裡又出現了真實的出生日期。這是哪一種資料隱私問題的例子？",
    "prompt_en": "You’ve been working on an application that processes employee leave requests. The data you are using contains the birth date of the employee, but you have replaced all the birth dates with a default date of 1/1/89. You are using GenAI within your company’s databases to build new test data. You have now discovered that the test data contains birthdates again, and they are the real dates. This is an example of what type of data privacy issue?",
    "options_zh": [
      "缺乏對資料使用的掌控",
      "容易受到安全攻擊",
      "惡意植入假資料的證據",
      "非預期資料外洩（Unintentional data exposure）"
    ],
    "options_en": [
      "Lack of control over data usage",
      "Vulnerability to security attacks",
      "Evidence of a malicious introduction of false data",
      "Unintentional data exposure"
    ],
    "answer": 3,
    "explain_zh": "依 3.2.1，雖然測試人員已將輸入替換為預設值，但 GenAI 工具從企業內部資料庫或其他來源把真實個資重新帶回輸出中，屬於非預期資料外洩。",
    "explain_en": "Per 3.2.1, real birthdates reappearing in generated test data from connected company databases is unintentional data exposure."
  },
  {
    "id": "WG-CH3-42",
    "chapter": 3,
    "lo": "GenAI-3.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "當有人刻意對 AI 產生的資料結果給予錯誤評分時，這是利用哪一種攻擊向量？",
    "prompt_en": "What type of attack vector is being used when the results of AI-generated data are rated incorrectly, intentionally?",
    "options_zh": [
      "資料外洩",
      "請求操控",
      "資料投毒（Data poisoning）",
      "惡意程式碼生成"
    ],
    "options_en": [
      "Data exfiltration",
      "Request manipulation",
      "Data poisoning",
      "Malicious code generation"
    ],
    "answer": 2,
    "explain_zh": "依 3.2.2 表格原文，資料投毒（Data poisoning）的範例就是「在評價 AI 生成的測試報告結果時提供虛假評分」，藉此污染後續訓練或回饋資料。",
    "explain_en": "Per 3.2.2, providing fake evaluations when rating AI-generated outputs is the syllabus example of data poisoning."
  },
  {
    "id": "WG-CH3-43",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "資料匿名化（data anonymization）的目的是什麼？",
    "prompt_en": "What is the purpose of data anonymization?",
    "options_zh": [
      "只使用並處理法律允許且最小數量的資料",
      "遮蔽任何隱私資訊，或以無法識別身分的資料取代",
      "實作強加密並嚴格控制資料存取",
      "確保每個人都受過正確處理資料的訓練並最小化存取"
    ],
    "options_en": [
      "To only use and process the data that is legally permitted and use only the smallest amount needed",
      "To mask or replace any private information with non-identifiable data",
      "To implement strong encryption and strictly control data access",
      "To ensure everyone is trained in the proper handling of data and is minimizing access"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.3，資料匿名化（與假名化）的定義即為遮蔽敏感資訊或以不可識別身分的資料取代。A 是資料最小化，C 是安全儲存與傳輸，D 是人員訓練。",
    "explain_en": "Per 3.2.3, data anonymization masks or replaces private information with non-identifiable data (A = minimization, C = secure storage/transmission, D = training)."
  },
  {
    "id": "WG-CH3-44",
    "chapter": 3,
    "lo": "GenAI-3.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項 GenAI 活動消耗的電力大約等同於幫一支智慧型手機充飽電？",
    "prompt_en": "Which of the following GenAI activities takes about as much power as charging a smartphone?",
    "options_zh": [
      "寫一封給銀行的信",
      "為簡報產生多張「商務」企鵝圖片",
      "只產生一張企鵝圖片",
      "產生一份財務年度摘要報告"
    ],
    "options_en": [
      "Generating a letter to your bank",
      "Creating “business” penguin pictures for a presentation",
      "Creating only one penguin image",
      "Generating a financial year summary report"
    ],
    "answer": 2,
    "explain_zh": "依 3.3.1 原文，使用強大 AI 模型產生「單一張圖片（a single image）」所消耗的能量就大約等於把一支智慧型手機充飽電（選 C，注意 B 是複數張圖片）。",
    "explain_en": "Per 3.3.1, generating a single image using a powerful AI model can consume about as much energy as fully charging a smartphone (C, not multiple pictures in B)."
  },
  {
    "id": "WG-CH3-45",
    "chapter": 3,
    "lo": "GenAI-3.4.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "下列哪一項建立了處理 AI 風險並依風險等級分類應用的法律框架？",
    "prompt_en": "Which of the following establishes a legal framework addressing AI risks and classifying applications by risk level?",
    "options_zh": [
      "ISO/IEC 42001:2023",
      "ISO/IEC 23053:2022",
      "歐盟 AI 法案（EU AI Act）",
      "NIST AI 風險管理框架"
    ],
    "options_en": [
      "ISO/IEC 42001:2023",
      "ISO/IEC 23053:2022",
      "EU AI Act",
      "NIST AI Risk Management Framework"
    ],
    "answer": 2,
    "explain_zh": "依 3.4.1 原文，歐盟 AI 法案（EU AI Act）建立處理 AI 風險的法律框架，並依風險等級將 AI 應用分類。",
    "explain_en": "Per 3.4.1, the EU AI Act establishes a legal framework addressing AI risks and classifying applications by risk level."
  },
  {
    "id": "WG-CH3-46",
    "chapter": 3,
    "lo": "GenAI-3.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "生成式 AI 中的幻覺（hallucination）是什麼？",
    "prompt_en": "What is a hallucination in generative AI?",
    "options_zh": [
      "模型刻意製造的錯誤",
      "看似合理但其實不正確或捏造的回應",
      "軟體當機",
      "使用者回饋迴圈"
    ],
    "options_en": [
      "An intentional error by the model",
      "A plausible but incorrect or fabricated response",
      "A software crash",
      "User feedback loop"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.1 與附錄 D，幻覺是模型生成看似合理但事實錯誤、不相關或完全捏造的回應。",
    "explain_en": "Per 3.1.1 and Appendix D, a hallucination is a plausible-sounding but factually incorrect or fabricated response."
  },
  {
    "id": "WG-CH3-47",
    "chapter": 3,
    "lo": "GenAI-3.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "哪一項因素最容易導致 LLM 出現推理錯誤？",
    "prompt_en": "Which factor contributes most to reasoning errors in LLMs?",
    "options_zh": [
      "高昂的訓練成本",
      "溫度設定",
      "缺乏領域專屬上下文",
      "缺少詞元化"
    ],
    "options_en": [
      "High training cost",
      "Temperature settings",
      "Lack of domain-specific context",
      "Lack of tokenization"
    ],
    "answer": 2,
    "explain_zh": "依 3.1.1 與 3.1.3，缺乏完整的領域專屬上下文與規則脈絡，是導致 LLM 誤解邏輯結構並產生推理錯誤的主要因素之一。",
    "explain_en": "Per 3.1.1 and 3.1.3, lack of domain-specific context is a primary contributor to reasoning errors in LLMs."
  },
  {
    "id": "WG-CH3-48",
    "chapter": 3,
    "lo": "GenAI-3.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "緩解 LLM 回應非確定性（non-determinism）的一項關鍵做法是什麼？",
    "prompt_en": "What is a key mitigation for non-determinism in LLM responses?",
    "options_zh": [
      "隨機抽樣",
      "使用固定隨機種子（fixed seed）",
      "降低運算能力",
      "提示詞鏈"
    ],
    "options_en": [
      "Random sampling",
      "Using a fixed seed",
      "Lowering compute power",
      "Prompt chaining"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.4，設定固定隨機種子（以及調低溫度等）是緩解 LLM 非確定性、提升重現性的關鍵做法。",
    "explain_en": "Per 3.1.4, using a fixed random seed (along with lowering temperature) is a key mitigation for non-determinism."
  },
  {
    "id": "WG-CH3-49",
    "chapter": 3,
    "lo": "GenAI-3.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "為什麼偏差（biases）在用於測試的生成式 AI 中值得擔憂？",
    "prompt_en": "Why are biases a concern in generative AI for testing?",
    "options_zh": [
      "它們會造成測試工具出現幻覺",
      "它們可能扭曲測試覆蓋率或引入不公平的假設",
      "它們會降低運算效率",
      "它們會提高模型準確度"
    ],
    "options_en": [
      "They cause hallucinations in test tools",
      "They can skew test coverage or introduce unfair assumptions",
      "They reduce compute efficiency",
      "They improve model accuracy"
    ],
    "answer": 1,
    "explain_zh": "依 3.1.1，偏差會讓模型偏好特定情境、資料或假設，導致測試覆蓋率失衡或遺漏弱勢／重要使用族群。",
    "explain_en": "Per 3.1.1, biases can skew test coverage toward certain assumptions and overlook important scenarios or user groups."
  },
  {
    "id": "WG-CH3-50",
    "chapter": 3,
    "lo": "GenAI-3.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項是使用 GenAI 時常見的資安風險？",
    "prompt_en": "Which of the following is a common security risk in GenAI usage?",
    "options_zh": [
      "詞元溢位",
      "提示詞注入（Prompt injection）",
      "記憶體洩漏",
      "無損壓縮"
    ],
    "options_en": [
      "Token overflow",
      "Prompt injection",
      "Memory leak",
      "Lossless compression"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.1 與 3.2.2，提示詞注入（透過惡意輸入操控模型行為或洩漏資訊）是 GenAI 常見的資安風險。",
    "explain_en": "Per 3.2.1 and 3.2.2, prompt injection is a common security risk when using GenAI."
  },
  {
    "id": "WG-CH3-51",
    "chapter": 3,
    "lo": "GenAI-3.4.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "哪一項法規聚焦在 AI 系統的透明度與風險管理？",
    "prompt_en": "Which regulation focuses on transparency and risk in AI systems?",
    "options_zh": [
      "GDPR",
      "歐盟 AI 法案（EU AI Act）",
      "HIPAA",
      "ISO 9001"
    ],
    "options_en": [
      "GDPR",
      "EU AI Act",
      "HIPAA",
      "ISO 9001"
    ],
    "answer": 1,
    "explain_zh": "依 3.4.1，歐盟 AI 法案專門針對 AI 系統的風險分級、透明度與問責制制定法律規範。",
    "explain_en": "Per 3.4.1, the EU AI Act specifically addresses transparency and risk classification in AI systems."
  },
  {
    "id": "WG-CH3-52",
    "chapter": 3,
    "lo": "GenAI-3.2.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試期間，GenAI 可以如何協助保護敏感資料？",
    "prompt_en": "How can GenAI assist in protecting sensitive data during testing?",
    "options_zh": [
      "只使用加密過的資料集",
      "產生合成測試資料（synthetic test data）",
      "避免產生測試資料",
      "在提示詞中使用開發人員憑證"
    ],
    "options_en": [
      "Use encrypted datasets only",
      "Generate synthetic test data",
      "Avoid test data generation",
      "Use developer credentials in prompts"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.3 與 2.2.2，利用 GenAI 產生不含真實個資的合成測試資料，可在維持測試真實感的同時避免暴露敏感資料。",
    "explain_en": "Per 3.2.3 and 2.2.2, generating synthetic test data avoids exposing real sensitive data during testing."
  },
  {
    "id": "WG-CH3-53",
    "chapter": 3,
    "lo": "GenAI-3.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項最能描述模型投毒／資料投毒（model/data poisoning）？",
    "prompt_en": "Which of the following best describes model poisoning?",
    "options_zh": [
      "讓提示詞過載",
      "刻意破壞或污染訓練資料集",
      "使用模糊的提示詞",
      "串接過多提示詞"
    ],
    "options_en": [
      "Overloading a prompt",
      "Corrupting the training dataset intentionally",
      "Using ambiguous prompts",
      "Chaining too many prompts"
    ],
    "answer": 1,
    "explain_zh": "依 3.2.2，投毒攻擊是指刻意操弄或污染訓練資料集（或回饋評分），使模型學到錯誤或惡意行為。",
    "explain_en": "Per 3.2.2, poisoning refers to intentionally corrupting or manipulating the training dataset (or feedback ratings)."
  },
  {
    "id": "WG-CH3-54",
    "chapter": 3,
    "lo": "GenAI-3.3.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項是降低使用 GenAI 時能源消耗的最佳實務？",
    "prompt_en": "Which is a best practice to reduce energy consumption in GenAI use?",
    "options_zh": [
      "執行更多訓練週期",
      "使用詞元數更少的更長提示詞",
      "優化提示詞並避免不必要的模型呼叫",
      "只使用動態抽樣"
    ],
    "options_en": [
      "Run more training cycles",
      "Use longer prompts with fewer tokens",
      "Optimize prompts and avoid unnecessary model calls",
      "Use dynamic sampling only"
    ],
    "answer": 2,
    "explain_zh": "依 3.3.1，優化提示詞與避免不必要的模型呼叫（限制非必要互動）是降低 GenAI 能耗與碳排的最佳實務。",
    "explain_en": "Per 3.3.1, optimizing prompts and avoiding unnecessary model calls is a key best practice for reducing energy consumption."
  },
  {
    "id": "WG-CH4-01",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "LLM 驅動的測試工具和傳統 AI 聊天機器人之間，最主要的差別是什麼？",
    "prompt_en": "What is the primary difference between an LLM-powered test tool and a traditional AI chatbot?",
    "options_zh": [
      "LLM 驅動的工具只會回應對話式的提問。",
      "LLM 驅動的工具能強化軟體測試中的自動化、推理與決策。",
      "AI 聊天機器人可以處理測試相關的提問並產生測試案例。",
      "LLM 驅動的工具只能做出依規則寫死的回應。"
    ],
    "options_en": [
      "LLM-powered tools only respond to conversational queries.",
      "LLM-powered tools enhance automation, reasoning, and decision-making in software testing.",
      "AI chatbots can process test-related queries and generate test cases.",
      "LLM-powered tools are limited to rule-based scripted responses."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.1，LLM 驅動的測試工具是把 LLM 整合進測試流程，用來強化自動化、推理與決策；傳統 AI 聊天機器人則主要聚焦在對話互動。",
    "explain_en": "Per 4.1.1, an LLM-powered test tool integrates an LLM into the test process to enhance automation, reasoning, and decision-making, whereas a traditional AI chatbot focuses mainly on conversational interaction."
  },
  {
    "id": "WG-CH4-02",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你正在為一個有嚴格法規遵循要求的金融應用設計 LLM 驅動的測試基礎設施。LLM 會分析需求、產生測試案例並驗證輸出，但法規遵循團隊提醒所有測試資料都必須留在內部伺服器上。哪一種做法最能同時符合效能與法規遵循的要求？",
    "prompt_en": "You are designing an LLM-powered test infrastructure for a financial application with strict compliance requirements. The LLM will analyze requirements, generate test cases, and validate outputs. However, the compliance team warns that all test data must remain on internal servers.\nWhich approach aligns best with both performance and compliance requirements?",
    "options_zh": [
      "透過 API 使用第三方 LLM 服務，省去自建運算資源的需求。",
      "在本地使用規則式聊天機器人，確保輸出可預測且完全可控。",
      "部署客製化的內部自建 LLM，並與後端整合",
      "把 LLM 架在公有雲環境，並啟用靜態資料加密。"
    ],
    "options_en": [
      "Use a third-party LLM service via API to avoid the need for in-house computing.",
      "Use a rule-based chatbot locally to ensure predictable, fully controlled outputs.",
      "Deploy a custom in-house LLM integrated with the back-end",
      "Host the LLM in a public cloud environment with encryption at rest."
    ],
    "answer": 2,
    "explain_zh": "依 4.1.1，LLM 可以是透過 API 存取的第三方服務，也可以是客製化的內部自建模型。題目要求測試資料留在內部伺服器，所以選內部自建 LLM 並與後端整合最合適。",
    "explain_en": "Per 4.1.1, the LLM may be a third-party service accessed via API or a custom in-house model. Since test data must stay on internal servers, a custom in-house LLM integrated with the back-end fits best."
  },
  {
    "id": "WG-CH4-03",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在 LLM 驅動測試基礎設施的架構中，哪一個元件負責管理身分驗證、資料擷取與提示詞準備？",
    "prompt_en": "In the architecture of an LLM-powered test infrastructure, which component manages authentication, data retrieval, and prompt preparation?",
    "options_zh": [
      "前端（Front-end）",
      "後端（Back-end）",
      "LLM 模型",
      "外部資料來源"
    ],
    "options_en": [
      "Front-end",
      "Back-end",
      "LLM model",
      "External data sources"
    ],
    "answer": 1,
    "explain_zh": "依 4.1.1，後端負責處理使用者輸入，並管理身分驗證、資料擷取、提示詞準備，以及和 LLM 的互動等關鍵功能。原文題幹開頭的「n the architecture」是漏打 I 的錯字，建議匯入時修正為「In the architecture」。",
    "explain_en": "Per 4.1.1, the back-end processes user input and manages authentication, data retrieval, prompt preparation, and interaction with the LLM. The original stem starts with a typo, \"n the architecture\"; fix it to \"In the architecture\" on import.",
    "notes_zh": [
      "原文題幹開頭錯字「n the architecture」，匯入時已修正為「In the architecture」。"
    ],
    "notes_en": [
      "The original English stem started with the typo “n the architecture”; it was corrected to “In the architecture” on import."
    ],
    "flags": [
      "原文題幹開頭錯字「n the architecture」，建議匯入時修正為「In the architecture」"
    ]
  },
  {
    "id": "WG-CH4-04",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項最能說明為什麼這個架構不只是傳統的用戶端—伺服器模型？",
    "prompt_en": "Which statement best describes why the architecture goes beyond a traditional client-server model?",
    "options_zh": [
      "它只使用內部自建的 LLM，不做外部整合。",
      "它用多個聊天機器人取代伺服器以增加備援。",
      "它納入了 LLM 和多資料來源後端這類智慧處理元件。",
      "它不再需要區分前端和後端。"
    ],
    "options_en": [
      "It uses only in-house LLMs without external integration.",
      "It replaces the server with multiple chatbots for redundancy.",
      "It incorporates intelligent processing components like LLMs and multi-source back ends.",
      "It eliminates the need for front-end and back-end separation."
    ],
    "answer": 2,
    "explain_zh": "依 4.1.1，這個架構因為納入 LLM 與多資料來源後端等智慧處理元件，所以超越了傳統的用戶端—伺服器模型。",
    "explain_en": "Per 4.1.1, the architecture goes beyond a traditional client-server model by incorporating intelligent processing components such as LLMs and multi-source back ends."
  },
  {
    "id": "WG-CH4-05",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試自動化架構師想擴充 LLM 驅動的後端，讓測試案例檢索能做更進階的語意搜尋。他們目前把測試案例 ID、步驟和結果存在關聯式資料庫中。哪一項改動最能直接支援語意搜尋，又不會失去既有的結構化資料功能？",
    "prompt_en": "A test automation architect wants to extend the LLM-powered back-end to handle more advanced semantic search for test case retrieval. They already store test case IDs, steps, and results in a relational database. Which change would most directly support semantic search capabilities without losing existing structured data functions?",
    "options_zh": [
      "在關聯式資料庫之外，另外加一個向量資料庫。",
      "把關聯式資料庫整個換成向量資料庫。",
      "把關聯式和向量儲存都搬到同一個 NoSQL 文件資料庫。",
      "用 LLM 的記憶取代外部資料庫來儲存嵌入。"
    ],
    "options_en": [
      "Add a vector database alongside the relational database.",
      "Replace the relational database entirely with a vector database.",
      "Migrate both relational and vector storage into a single NoSQL document store.",
      "Use the LLM’s memory instead of external databases to store embeddings."
    ],
    "answer": 0,
    "explain_zh": "依 4.1.1，後端會整合多種資料來源：關聯式資料庫存結構化的測試資料，向量資料庫用嵌入做語意檢索。兩者並存，才能保留結構化功能又加上語意搜尋。",
    "explain_en": "Per 4.1.1, the back end integrates multiple data sources: relational databases for structured test data and vector databases for semantic retrieval using embeddings. Keeping both preserves structured functions while adding semantic search."
  },
  {
    "id": "WG-CH4-06",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "為什麼 LLM 驅動測試基礎設施的後端可能同時使用關聯式資料庫和向量資料庫？",
    "prompt_en": "Why might the back-end of an LLM-powered test infrastructure use both relational and vector databases?",
    "options_zh": [
      "只為了儲存對話紀錄。",
      "把結構化資料儲存和語意檢索能力結合起來。",
      "增加儲存備援，但不改善檢索品質。",
      "避免用嵌入來檢索內容。"
    ],
    "options_en": [
      "To store conversational history only.",
      "To combine structured data storage with semantic retrieval capabilities.",
      "To increase storage redundancy without improving retrieval quality.",
      "To avoid using embeddings for content retrieval."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.1，關聯式資料庫用來存結構化資料（例如測試案例），向量資料庫則用嵌入做相關內容的語意檢索，兩者搭配。",
    "explain_en": "Per 4.1.1, relational databases store structured data such as test cases, while vector databases support semantic retrieval of related content using embeddings."
  },
  {
    "id": "WG-CH4-07",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在這個架構中，後端的後處理（post-processing）目的是什麼？",
    "prompt_en": "What is the purpose of back-end post-processing in this architecture?",
    "options_zh": [
      "把所有 LLM 產生的回應加密。",
      "確保 LLM 的原始輸出符合測試流程的測試條件",
      "把測試案例轉成對話式摘要。",
      "降低使用第三方 LLM 服務的 API 成本。"
    ],
    "options_en": [
      "To encrypt all LLM-generated responses.",
      "To ensure the LLM’s raw output aligns with the test conditions",
      "To convert test cases into conversational summaries.",
      "To reduce API costs when using third-party LLM services."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.1，後端會透過後處理強化 LLM 的原始輸出，確保回應在送到前端之前符合測試流程的測試條件。",
    "explain_en": "Per 4.1.1, the back end enhances the LLM's raw output through post-processing so responses align with the test conditions before being presented to the front-end."
  },
  {
    "id": "WG-CH4-08",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "測試時，LLM 產生了詳細的缺陷描述，但 QA 團隊發現其中有時包含和實際測試條件無關的細節。目前的架構在 LLM 產生輸出後，直接把它送到前端。哪一項架構上的加強最能解決這個問題？",
    "prompt_en": "During testing, an LLM generates detailed defect descriptions, but the QA team notices they sometimes contain irrelevant details not tied to actual test conditions. The architecture currently sends the LLM output directly to the front-end after generation. What architectural enhancement would best address this issue?",
    "options_zh": [
      "提高 LLM 提示詞的複雜度，把所有測試條件都明確寫進去。",
      "加入後端的後處理步驟。",
      "改用輸出較確定的小型 LLM 模型。",
      "把所有產生的輸出存進向量資料庫，之後再分析。"
    ],
    "options_en": [
      "Increase LLM prompt complexity to include all test conditions explicitly.",
      "Implement a back-end post-processing step.",
      "Use a smaller LLM model with more deterministic outputs.",
      "Store all generated outputs in a vector database for later analysis."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.1，後端的後處理負責確保 LLM 的原始輸出符合測試條件，再送到前端，正好可以過濾和測試條件無關的內容。",
    "explain_en": "Per 4.1.1, back-end post-processing ensures the LLM's raw output aligns with the test conditions before it reaches the front-end, which filters out irrelevant details."
  },
  {
    "id": "WG-CH4-09",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在以 RAG 為基礎的測試基礎設施中，測試人員查詢某個功能的系統需求。RAG 流程從需求庫中取出數個 512 詞元的片段。為什麼文件在檢索前要先切成片段？",
    "prompt_en": "In a RAG-based test infrastructure, a tester queries system requirements for a specific feature. The RAG pipeline retrieves several 512-token chunks from the requirements repository. Why are the documents chunked before retrieval?",
    "options_zh": [
      "為了縮小用來預訓練 LLM 的訓練資料集大小。",
      "為了讓檢索保持聚焦、有效率，並且相容。",
      "為了避免同一筆資訊在多個向量嵌入中重複。",
      "為了讓 LLM 不靠任何外部檢索就能自己推理。"
    ],
    "options_en": [
      "To reduce the size of the training dataset used to pre-train the LLM.",
      "To ensure retrieval remains focused, efficient and compatible.",
      "To prevent duplication of information across multiple vector embeddings.",
      "To allow the LLM to independently reason without any external retrieval."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.2，前處理時會把大型文件切成較小的片段（例如 256–512 詞元），以確保檢索聚焦，並和模型的上下文窗口相容。",
    "explain_en": "Per 4.1.2, during preprocessing large documents are broken into smaller chunks (e.g., 256-512 tokens) to ensure focused retrieval and compatibility with the model context window."
  },
  {
    "id": "WG-CH4-10",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "RAG 的前處理過程中，會產生嵌入並存進向量資料庫。這些嵌入最主要的作用是什麼？",
    "prompt_en": "During preprocessing for RAG, embeddings are generated and stored in a vector database. What is the primary role of these embeddings?",
    "options_zh": [
      "在執行時用語意相似度搜尋，找出最相關的片段。",
      "把文件壓縮成較省記憶體的形式來儲存。",
      "不經檢索就自動產生測試案例。",
      "取代 LLM 在大型語料上預訓練的需要。"
    ],
    "options_en": [
      "To enable semantic similarity search for retrieving the most relevant chunks at runtime.",
      "To compress the documents into a lower-memory representation for storage.",
      "To generate test cases automatically without retrieval.",
      "To replace the LLM’s need for pre-training on large corpora."
    ],
    "answer": 0,
    "explain_zh": "依 4.1.2，嵌入可以存在向量資料庫中，讓執行（推論）時能有效率地做相似度檢索。",
    "explain_en": "Per 4.1.2, embeddings can be stored in vector databases and enable efficient similarity-based retrieval at runtime (inference)."
  },
  {
    "id": "WG-CH4-11",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "QA 團隊比較了有開 RAG 和沒開 RAG 的 LLM 輸出，發現沒開 RAG 的回應常常漏掉最新的規格更新。下列哪一項最能說明為什麼 RAG 在這種情況下能提升回應的準確度？",
    "prompt_en": "A QA team is comparing LLM outputs with and without RAG enabled. They notice that responses without RAG often omit the latest specification updates. Which statement best explains why RAG improves response accuracy in this case?",
    "options_zh": [
      "RAG 會把外部、最新的公司資料動態整合進 LLM 的推理。",
      "RAG 會增加微調時的訓練週期數。",
      "RAG 會強迫 LLM 忽略預訓練的知識，只看檢索到的片段。",
      "RAG 能確保 LLM 自動修正訓練語料中不正確的資料。"
    ],
    "options_en": [
      "RAG dynamically integrates external, up-to-date company data with the LLM’s reasoning.",
      "RAG increases the number of training epochs during fine-tuning.",
      "RAG forces the LLM to ignore its pre-trained knowledge in favor of retrieved chunks.",
      "RAG ensures that the LLM automatically corrects inaccurate data in its training corpus."
    ],
    "answer": 0,
    "explain_zh": "依 4.1.2，RAG 讓 LLM 驅動的測試基礎設施能即時存取公司的企業資料來源（資料庫、文件、儲存庫），讓測試分析或測試設計和最新的規格、需求保持一致。",
    "explain_en": "Per 4.1.2, RAG lets the infrastructure access enterprise data sources in real time so test tasks stay aligned with the latest specifications and requirements."
  },
  {
    "id": "WG-CH4-12",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在軟體測試情境中，測試人員問有 RAG 的系統：「模組 X 最新核准的驗收準則是什麼？」系統卻給了過時文件裡的準則。RAG 流程最可能的弱點是什麼？",
    "prompt_en": "In a software testing scenario, a tester asks the RAG-enabled system: “What are the latest approved acceptance criteria for module X?” The system provides criteria from outdated documentation. What is the most likely weakness in the RAG pipeline?",
    "options_zh": [
      "生成前的提示詞格式不正確。",
      "LLM 的訓練資料不夠多。",
      "片段大小不夠（太大）。",
      "語意檢索步驟失敗"
    ],
    "options_en": [
      "Incorrect prompt formatting before generation.",
      "The LLM not having enough training data.",
      "Insufficient chunk size (too large).",
      "Failure of the semantic retrieval step"
    ],
    "answer": 3,
    "explain_zh": "依 4.1.2，RAG 分兩步：先依語意相似度從向量資料庫檢索相關片段，再交給 LLM 生成。回傳過時內容，最可能是檢索步驟沒有取到最新的片段。不過如果資料來源本身沒更新，也會出現同樣結果，題目沒有交代這點，屬於輕微的模糊。",
    "explain_en": "Per 4.1.2, RAG has two steps: retrieval of relevant chunks by semantic similarity, then generation. Outdated criteria most likely indicate a retrieval failure, although a source that was never updated could give the same result, so the item is slightly ambiguous.",
    "notes_zh": [
      "輕微模糊：若知識庫本身未更新，也會回傳過時內容"
    ],
    "notes_en": [
      "Slightly ambiguous: if the knowledge base itself is not updated, outdated content can also be returned."
    ],
    "flags": [
      "輕微模糊：若知識庫本身未更新，也會回傳過時內容"
    ]
  },
  {
    "id": "WG-CH4-13",
    "chapter": 4,
    "lo": "HO-4.1.2（實作目標，不直接考；內容屬 GenAI-4.1.2）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位參加實作目標（Hands-On Objective）4.1.2 的學員發現，LLM 加上 RAG 有時反而比單用 LLM 得到較不準確的答案。最可能的原因是什麼？",
    "prompt_en": "A participant in Hands-On Objective 4.1.2 observes that the LLM+RAG sometimes produces less accurate answers than the LLM alone. Which factor most likely explains this?",
    "options_zh": [
      "檢索用的嵌入含有雜訊或不相關的匹配結果。",
      "LLM 完全忽略檢索到的片段，只靠預訓練知識。",
      "向量資料庫沒有有效壓縮片段。",
      "RAG 流程在設計上準確度一定優於一般 LLM。"
    ],
    "options_en": [
      "The embeddings used in retrieval contain noise or irrelevant matches.",
      "The LLM ignores the retrieved chunks entirely and relies on pre-training.",
      "The vector database failed to compress the chunks efficiently.",
      "RAG pipelines are designed to always outperform standard LLMs in accuracy."
    ],
    "answer": 0,
    "explain_zh": "HO-4.1.2 的目的是比較 LLM 有無 RAG 的輸出，找出 RAG 的優勢與限制。檢索到雜訊或不相關的片段，就可能讓結果變差。注意：HO 不直接列入考試範圍。",
    "explain_en": "HO-4.1.2 asks participants to compare LLM output with and without RAG and identify RAG's strengths and limitations. Noisy or irrelevant retrieved chunks can make results worse. Note: hands-on objectives are not directly examined.",
    "notes_zh": [
      "題目直接點名 HO-4.1.2"
    ],
    "notes_en": [
      "The item explicitly names HO-4.1.2."
    ],
    "flags": [
      "題目直接點名 HO-4.1.2"
    ]
  },
  {
    "id": "WG-CH4-14",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在測試設計流程中，加入 RAG 的系統同時檢索到資料庫結構描述的細節和最近的需求變更。這如何提升產生出來的測試案例的一致性？",
    "prompt_en": "In a test design workflow, the RAG-enhanced system retrieves both database schema details and recent requirement changes. How does this improve alignment of generated test cases?",
    "options_zh": [
      "用自動化測試產生取代探索性測試。",
      "讓測試案例的產生同時以結構性資料和上下文資料為依據。",
      "透過資料壓縮減少 LLM 的詞元用量。",
      "用公司專屬的測試案例永久訓練 LLM。"
    ],
    "options_en": [
      "By replacing exploratory testing with automated test generation.",
      "By grounding test case generation in both structural and contextual data.",
      "By reducing the LLM’s token usage through data compression.",
      "By training the LLM with company-specific test cases permanently."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.2，RAG 讓測試設計能取得資料庫、文件等企業資料，和最新的規格、需求及既有測試資料保持一致，也就是讓輸出有依據（grounded）。",
    "explain_en": "Per 4.1.2, RAG lets test design draw on enterprise data so generated test cases stay aligned with the latest specifications, requirements, and existing test data."
  },
  {
    "id": "WG-CH4-15",
    "chapter": 4,
    "lo": "HO-4.1.2（實作目標，不直接考；內容屬 GenAI-4.1.2）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試主管想評估 RAG 在軟體測試中的優勢與限制。哪一種評估方法和實作目標（Hands-On Objective）4.1.2 最一致？",
    "prompt_en": "A test lead wants to assess the strengths and limitations of RAG in software testing. Which evaluation method aligns best with Hands-On Objective 4.1.2?",
    "options_zh": [
      "比較 LLM 有 RAG 和沒有 RAG 時的表現。",
      "直接分析嵌入，檢查向量品質。",
      "不斷加大片段大小，直到不再出現檢索錯誤。",
      "衡量用 RAG 取代預訓練所減少的訓練時間。"
    ],
    "options_en": [
      "Compare the performance of LLM with and without RAG.",
      "Analyze embeddings directly to check vector quality.",
      "Increase chunk size until no retrieval errors occur.",
      "Measure training time reduction from using RAG instead of pre-training."
    ],
    "answer": 0,
    "explain_zh": "HO-4.1.2 明確寫到，學員會比較 LLM 在指定測試任務上有無 RAG 的輸出。注意：HO 不直接列入考試範圍。",
    "explain_en": "HO-4.1.2 states that participants compare the output of the LLM with and without RAG on the given test task. Note: hands-on objectives are not directly examined.",
    "notes_zh": [
      "題目直接點名 HO-4.1.2"
    ],
    "notes_en": [
      "The item explicitly names HO-4.1.2."
    ],
    "flags": [
      "題目直接點名 HO-4.1.2"
    ]
  },
  {
    "id": "WG-CH4-16",
    "chapter": 4,
    "lo": "GenAI-4.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項最能區分自主式和半自主式的 LLM 驅動代理？",
    "prompt_en": "Which statement best distinguishes autonomous from semi-autonomous LLM-powered agents?",
    "options_zh": [
      "自主式代理一定需要強化學習，半自主式代理則從不使用。",
      "半自主式代理可以完全不需人工介入就完成任務，但靠協作編排來監督。",
      "自主式代理以最少的人工輸入運作，半自主式代理則包含人工監督的檢查點。",
      "半自主式代理只依賴寫好的規則，自主式代理只依賴自然語言理解。"
    ],
    "options_en": [
      "Autonomous agents always require reinforcement learning, while semi-autonomous agents never use it.",
      "Semi-autonomous agents can perform tasks with no human intervention but rely on orchestration for oversight.",
      "Autonomous agents operate with minimal human input, while semi-autonomous agents include human oversight checkpoints.",
      "Semi-autonomous agents depend exclusively on scripted rules, whereas autonomous agents depend exclusively on natural language understanding."
    ],
    "answer": 2,
    "explain_zh": "依 4.1.3，自主式代理以最少的人工介入獨立執行任務；半自主式代理則會定期接受人工監督，確保輸出符合使用者定義的目標。",
    "explain_en": "Per 4.1.3, autonomous agents perform tasks with minimal human intervention, while semi-autonomous agents perform tasks with periodic human oversight."
  },
  {
    "id": "WG-CH4-17",
    "chapter": 4,
    "lo": "GenAI-4.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "QA 團隊用自主式 LLM 驅動代理來產生回歸測試，結果產生了幻覺內容。最好的緩解策略是什麼？",
    "prompt_en": "A QA team uses an autonomous LLM-powered agent for regression test generation. It produces hallucinated results. What is the best mitigation strategy?",
    "options_zh": [
      "把 LLM 換成傳統的 AI 聊天機器人。",
      "用多代理協作編排，讓其他代理自動修正錯誤。",
      "實作自動化驗證，或改用半自主模式。",
      "限制這個代理只做低優先順序的測試任務。"
    ],
    "options_en": [
      "Replace the LLM with a traditional AI chatbot.",
      "Use multi-agent orchestration so other agents correct errors automatically.",
      "Implement automated verification or switch to semi-autonomous mode.",
      "Restrict the agent to only low-priority testing tasks."
    ],
    "answer": 2,
    "explain_zh": "依 4.1.3，代理可能產生錯誤或誤導的結果；緩解方式是對代理的結果實作自動化驗證程序，或在關鍵任務改用半自主式代理。",
    "explain_en": "Per 4.1.3, these risks can be mitigated by implementing automated verification procedures for the agents' results or using semi-autonomous agents for critical tasks."
  },
  {
    "id": "WG-CH4-18",
    "chapter": 4,
    "lo": "GenAI-4.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一種情境最能展現測試中多代理協作編排的優勢？",
    "prompt_en": "Which scenario best shows the advantage of multi-agent orchestration in testing?",
    "options_zh": [
      "單一代理產生單元測試並驗證結果，不需人工監督。",
      "數個各有專長的代理協同合作。",
      "同一個 LLM 代理複製到多台伺服器上平行執行測試。",
      "單一的半自主式代理做探索性測試，並定期接受人工輸入。"
    ],
    "options_en": [
      "A single agent generates unit tests and validates results without human oversight.",
      "Several specialized agents collaborate.",
      "One LLM agent replicated on multiple servers for parallel test execution.",
      "A single semi-autonomous agent does exploratory testing with periodic human input."
    ],
    "answer": 1,
    "explain_zh": "依 4.1.3，多代理架構是由數個各有專長角色的代理互相溝通、協調，比單一代理更有效率地解決複雜問題；這種協調合作稱為協作編排（orchestration）。",
    "explain_en": "Per 4.1.3, multi-agent architectures let several agents with specialized roles communicate and coordinate to solve complex problems more efficiently; this is orchestration."
  },
  {
    "id": "WG-CH4-19",
    "chapter": 4,
    "lo": "HO-4.1.3（實作目標，不直接考；內容屬 GenAI-4.1.3）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "LLM 驅動代理的實作示範，主要重點是什麼？",
    "prompt_en": "What is the main focus of the hands-on demonstration of an LLM-powered agent?",
    "options_zh": [
      "和傳統自動化比較能源消耗。",
      "展示輸入資料、代理的行為，以及它行動後的結果。",
      "比較自主式和半自主式的表現。",
      "評估協作編排作為減少幻覺的方法。"
    ],
    "options_en": [
      "Measuring energy consumption compared to traditional automation.",
      "Demonstrating input data, the agent’s behavior, and its resulting actions.",
      "Comparing autonomous vs semi-autonomous performance.",
      "Evaluating orchestration as a method to reduce hallucinations."
    ],
    "answer": 1,
    "explain_zh": "HO-4.1.3 寫到，示範會展示傳給代理的輸入資料、代理的行為，以及它行動的結果。注意：HO 不直接列入考試範圍。",
    "explain_en": "HO-4.1.3 says the demonstration shows the input data passed to the agent, its behavior, and the results of its actions. Note: hands-on objectives are not directly examined.",
    "notes_zh": [
      "題目直接點名實作示範（HO-4.1.3）"
    ],
    "notes_en": [
      "The item explicitly names a hands-on demonstration (HO-4.1.3)."
    ],
    "flags": [
      "題目直接點名實作示範（HO-4.1.3）"
    ]
  },
  {
    "id": "WG-CH4-20",
    "chapter": 4,
    "lo": "GenAI-4.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "為什麼 LLM 驅動的代理可能降低測試流程的可靠性？",
    "prompt_en": "Why do LLM-powered agents risk lowering reliability in test processes?",
    "options_zh": [
      "它們和聊天機器人一樣只能做腳本式互動。",
      "它們無法一致地執行重複性任務。",
      "它們無法和外部系統整合。",
      "它們可能產生幻覺、引入錯誤，並擴散偏差。"
    ],
    "options_en": [
      "They are restricted to scripted interactions like chatbots.",
      "They cannot perform repetitive tasks consistently.",
      "They cannot integrate with external systems.",
      "They may hallucinate, introduce errors, and propagate biases."
    ],
    "answer": 3,
    "explain_zh": "依 4.1.3，代理同樣有 LLM 的幻覺、推理錯誤和偏差問題，可能產生錯誤或誤導的結果，削弱自動化測試流程的可靠性。",
    "explain_en": "Per 4.1.3, agents suffer from the same hallucinations, reasoning errors, and biases as LLMs and can produce incorrect or misleading results, weakening reliability."
  },
  {
    "id": "WG-CH4-21",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你的團隊決定用組織專屬的 User Story 和測試案例資料集，微調一個小語言模型（SLM）。部署後，模型產生的測試案例用語正確，但套用到訓練之後才推出的新功能時就失效。最可能的原因是什麼？",
    "prompt_en": "Your team decides to fine-tune a Small Language Model (SLM) on a dataset of user stories and test cases specific to your organization. After deployment, the model generates test cases that use correct terminology but fail when applied to new features introduced after training. What is the most likely cause of this issue?",
    "options_zh": [
      "模型沒有接受足夠的通用預訓練。",
      "模型對訓練資料集過度擬合，失去了泛化能力。",
      "微調過程減少了模型的參數數量。",
      "組織的領域詞彙沒有包含在資料集中。"
    ],
    "options_en": [
      "The model was not exposed to sufficient generic pre-training.",
      "The model has overfitted to the training dataset and lost generalization ability.",
      "The fine-tuning process reduced the number of model parameters.",
      "The organization’s domain vocabulary was not included in the dataset."
    ],
    "answer": 1,
    "explain_zh": "依 4.2.1，過度擬合是指模型對訓練資料太專精，導致處理新的、沒見過的資料時表現變差。",
    "explain_en": "Per 4.2.1, overfitting means the model becomes too specialized to the training data, negatively impacting its performance on new, unseen data."
  },
  {
    "id": "WG-CH4-22",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試組織需要產生領域專屬的測試案例，但 GPU 資源有限。團隊在考慮要微調大型 LLM 還是較小的 SLM。在這樣的限制下，哪一個選擇最合適？",
    "prompt_en": "A testing organization must generate domain-specific test cases but has only limited GPU resources. The team debates whether to fine-tune a large LLM or a smaller SLM. Which is the most appropriate choice given the constraints?",
    "options_zh": [
      "LLM，因為即使資源有限也能保證較高的準確度。",
      "LLM，因為微調後就不需要高運算能力。",
      "SLM，因為它需要的資源較少，而且一樣可以微調。",
      "兩者都不行，因為微調需要的運算資源永遠一樣多。"
    ],
    "options_en": [
      "LLM, because it guarantees higher accuracy even with limited resources.",
      "LLM, because fine-tuning eliminates the need for high computational power.",
      "SLM, because it requires fewer resources yet can still be fine-tuned.",
      "Neither, because fine-tuning always requires the same amount of computational resources."
    ],
    "answer": 2,
    "explain_zh": "依 4.2.1，微調也可以套用在資源需求較低的 SLM 上；微調 SLM 可以在特定任務上達到較高效能，而不需要 LLM 那麼大的運算負擔。",
    "explain_en": "Per 4.2.1, fine-tuning can be applied to SLMs, which are less resource intensive, achieving higher performance for specific tasks without the computational overhead of LLMs."
  },
  {
    "id": "WG-CH4-23",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "微調 LLM 來產生測試時，訓練資料集內容不一致：有些 User Story 不完整，有些測試案例和描述的功能對不上。微調後，模型常常產生不相關或有偏差的測試案例。這說明了微調的哪一項挑戰？",
    "prompt_en": "During fine-tuning of an LLM for test generation, the training dataset contains inconsistencies: some user stories are incomplete, and some test cases do not match the described functionality. After fine-tuning, the model frequently generates irrelevant or biased test cases. Which fine-tuning challenge does this illustrate?",
    "options_zh": [
      "資料集太小造成的過度擬合。",
      "模型推理過程不透明。",
      "處理大型模型的運算負擔。",
      "訓練資料品質不佳。"
    ],
    "options_en": [
      "Overfitting caused by small dataset size.",
      "Opacity in the model’s reasoning.",
      "Computational overhead in processing large models.",
      "Poor training data quality."
    ],
    "answer": 3,
    "explain_zh": "依 4.2.1，微調的挑戰之一是使用高品質、針對任務的訓練資料集，以避免有偏差或不準確的結果。資料不一致就是資料品質問題。",
    "explain_en": "Per 4.2.1, one fine-tuning challenge is ensuring high-quality, task-specific training datasets to avoid biased or inaccurate results."
  },
  {
    "id": "WG-CH4-24",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "微調 SLM 來產生測試之後，QA 團隊發現輸出雖然看起來符合領域用語，但看不出模型為什麼會產生某些邊界情境的測試場景，讓正確性驗證變得困難。最明顯的是微調的哪一項挑戰？",
    "prompt_en": "After fine-tuning an SLM for test generation, the QA team notices that while outputs look aligned with domain-specific language, it’s unclear why the model generates certain edge-case test scenarios. This complicates validation of correctness. Which fine-tuning challenge is most evident?",
    "options_zh": [
      "對領域專屬詞彙過度擬合。",
      "模型內部推理過程不透明。",
      "SLM 的運算效率不佳。",
      "訓練資料集有偏差。"
    ],
    "options_en": [
      "Overfitting to the domain-specific vocabulary.",
      "Opacity of the model’s internal reasoning.",
      "Computational inefficiency of the SLM.",
      "Bias in the training dataset."
    ],
    "answer": 1,
    "explain_zh": "依 4.2.1，不透明（opacity）是指缺乏透明度，看不出 LLM 如何做決定或產生輸出，這會讓除錯和驗證變得困難。",
    "explain_en": "Per 4.2.1, opacity is the lack of transparency in how an LLM makes decisions or produces outputs, which complicates debugging and validation."
  },
  {
    "id": "WG-CH4-25",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家公司在評估微調策略。選項 A：用完整的領域專屬資料微調 LLM。選項 B：用精心挑選、高品質的訓練資料微調較小的 SLM。公司的雲端 GPU 預算有限。哪一個選項最實際，又能確保領域適應？",
    "prompt_en": "A company is evaluating fine-tuning strategies.\nOption A: fine-tune an LLM with full domain-specific data.\nOption B: fine-tune a smaller SLM with carefully curated, high-quality training data.\nThe company has limited budget for cloud GPUs. Which option is the most practical while still ensuring domain adaptation?",
    "options_zh": [
      "選項 A，因為只有大型 LLM 能處理專業推理。",
      "選項 A，因為模型越大越不容易過度擬合。",
      "選項 B，因為較小的模型用較少資源仍能學會領域適應。",
      "兩者都不行，因為不管選哪種模型，微調一定超出預算。"
    ],
    "options_en": [
      "Option A, because only large LLMs can handle specialized reasoning.",
      "Option A, because overfitting is less likely with larger models.",
      "Option B, because smaller models can still learn domain adaptation with fewer resources.",
      "Neither, because fine-tuning always exceeds budget limits regardless of model choice."
    ],
    "answer": 2,
    "explain_zh": "依 4.2.1，微調 SLM 可以用較少的資源，在特定任務上達到較高效能；同時要使用高品質、針對任務的訓練資料。",
    "explain_en": "Per 4.2.1, fine-tuning an SLM can achieve higher task performance without the computational overhead of LLMs, and high-quality task-specific data matters."
  },
  {
    "id": "WG-CH4-26",
    "chapter": 4,
    "lo": "HO-4.2.1（實作目標，不直接考；內容屬 GenAI-4.2.1）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在一場訓練課程中，參加者依照微調流程進行：(1) 選擇 SLM，(2) 準備量身打造的資料集，(3) 套用機器學習框架，(4) 對模型下提示詞以評估輸出品質。這個示範主要想強調什麼重點？",
    "prompt_en": "In a training session, participants follow the fine-tuning process: (1) selecting an SLM, (2) preparing a tailored dataset, (3) applying a machine learning framework, and (4) prompting the model to evaluate output quality. What key lesson is this demonstration designed to emphasize?",
    "options_zh": [
      "微調一定能保證輸出沒有偏差而且透明。",
      "選擇正確的資料集和評估輸出品質是關鍵步驟。",
      "對任何領域任務來說，SLM 永遠比 LLM 好。",
      "微調後就完全不需要預訓練。"
    ],
    "options_en": [
      "That fine-tuning always guarantees unbiased and transparent outputs.",
      "That selecting the correct dataset and evaluating output quality are critical steps.",
      "That SLMs are always better choices than LLMs for any domain task.",
      "That fine-tuning eliminates the need for pre-training altogether."
    ],
    "answer": 1,
    "explain_zh": "HO-4.2.1 描述的示範步驟和題目一致，並特別強調訓練資料的品質。注意：HO 不直接列入考試範圍。",
    "explain_en": "HO-4.2.1 describes these demonstration steps and highlights in particular the quality of the training data. Note: hands-on objectives are not directly examined.",
    "notes_zh": [
      "內容對應 HO-4.2.1 示範"
    ],
    "notes_en": [
      "The content maps to the HO-4.2.1 demonstration."
    ],
    "flags": [
      "內容對應 HO-4.2.1 示範"
    ]
  },
  {
    "id": "WG-CH4-27",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個組織微調了一個 SLM 來產生回歸測試案例。六個月後，系統新增了很多功能，模型在舊功能上表現良好，但在新功能上表現很差。這個情況說明了什麼？",
    "prompt_en": "An organization fine-tunes an SLM for generating regression test cases. Six months later, many new features have been added, and the model performs poorly on them despite working well on older features. What does this situation demonstrate?",
    "options_zh": [
      "微調過的模型需要定期重新訓練，才能維持適用性。",
      "不透明讓模型無法有效使用舊的訓練資料。",
      "微調時的運算資源不足。",
      "SLM 無法在短期任務以外做到領域適應。"
    ],
    "options_en": [
      "That fine-tuned models require periodic re-training to maintain relevance.",
      "That opacity prevents the model from using old training data effectively.",
      "That computational resources were insufficient during fine-tuning.",
      "That SLMs cannot achieve domain adaptation beyond short-term tasks."
    ],
    "answer": 0,
    "explain_zh": "Wayground 標的答案是 A。這和 4.2.1 的「過度擬合會讓模型處理新資料時表現變差」方向一致，但大綱沒有明確提到「定期重新訓練」，而且 D 的說法（SLM 做不到長期領域適應）在大綱中也沒有依據。建議保留為參考題並在解析中補充這點。",
    "explain_en": "Wayground marks A. This is consistent with 4.2.1's point that overfitting hurts performance on new data, but the syllabus does not explicitly mention periodic re-training.",
    "notes_zh": [
      "大綱未明確提到「定期重新訓練」，屬延伸推論"
    ],
    "notes_en": [
      "The syllabus does not explicitly mention “periodic retraining”; this is an extension inference."
    ],
    "flags": [
      "大綱未明確提到「定期重新訓練」，屬延伸推論"
    ]
  },
  {
    "id": "WG-CH4-28",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家大型金融機構想導入 AI 聊天機器人，處理面向客戶的測試案例查詢。他們考慮 LLM 即服務（LLM-as-a-Service）供應商，但擔心法規遵循和客戶資料的保密性。在導入前，這個組織應該優先處理哪一項 LLMOps 考量？",
    "prompt_en": "A large financial organization wants to integrate an AI chatbot for customer-facing test case queries. They consider an LLM-as-a-Service provider but are concerned about regulatory compliance and client data confidentiality. Which LLMOps consideration should the organization prioritize before adoption?",
    "options_zh": [
      "評估運算資源使用的風險。",
      "嚴格評估供應商提供的保證。",
      "用領域專屬資料微調以提升準確度。",
      "靠外部支援降低員工訓練成本。"
    ],
    "options_en": [
      "Conducting a risk assessment of computational resource usage.",
      "Establishing rigorous evaluation of vendor assurances.",
      "Implementing fine-tuning with domain-specific data to improve accuracy.",
      "Reducing staff training costs through external support."
    ],
    "answer": 1,
    "explain_zh": "依 4.2.2，使用 AI 聊天機器人時，可以在供應商提供必要保證的前提下使用 LLM 即服務平台；嚴格評估供應商的保證，是降低資料隱私與資安風險的關鍵。",
    "explain_en": "Per 4.2.2, organizations might use LLM-as-a-Service platforms if the necessary assurances are given; a rigorous assessment of vendor assurances is critical to mitigate data privacy and security risks."
  },
  {
    "id": "WG-CH4-29",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家中型組織正在考慮在測試中導入生成式 AI。他們希望基礎設施建置最少、前期成本較低，但仍需要在效能和資料處理上得到保證。哪一種做法最適合？",
    "prompt_en": "A medium-sized organization is considering adopting generative AI in testing. They want minimal infrastructure setup and lower upfront costs but still need assurances on performance and data handling. Which approach is most suitable?",
    "options_zh": [
      "內部自行開發 GenAI 驅動的測試工具。",
      "在自家私有基礎設施部署開源 LLM。",
      "使用具備生成式 AI 功能的測試工具。",
      "建立結合聊天機器人和客製工具的混合模型。"
    ],
    "options_en": [
      "In-house development of a GenAI-powered test tool.",
      "Deploying open-source LLMs in their private infrastructure.",
      "Using a test tool with generative AI capabilities.",
      "Building a hybrid model combining chatbots and custom tools."
    ],
    "answer": 2,
    "explain_zh": "依 4.2.2，使用具備生成式 AI 功能的測試工具，通常是輔助既有測試流程，並需要評估測試工具供應商在資料安全和效能上的保證。相較於內部開發，前期建置負擔較小。",
    "explain_en": "Per 4.2.2, test tools with generative AI capabilities typically complement existing test processes, and organizations must evaluate the provider's data security and performance assurances."
  },
  {
    "id": "WG-CH4-30",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家軟體公司決定內部開發生成式 AI 工具做回歸測試。他們希望對資料隱私有最大的掌控，但又擔心營運成本不斷上升。在 LLMOps 中，哪一項成本因素必須仔細規劃？",
    "prompt_en": "A software company decides to build an in-house generative AI tool for regression testing. They want maximum control over data privacy but are concerned about escalating operational costs. Which cost factor must be carefully planned as part of LLMOps?",
    "options_zh": [
      "LLM 即服務的供應商訂閱費。",
      "網路頻寬和終端使用者授權成本。",
      "限制使用者查詢次數以降低費用。",
      "運算資源、資料儲存和員工訓練。"
    ],
    "options_en": [
      "Vendor subscription fees for LLM-as-a-Service.",
      "Network bandwidth and end-user licensing costs.",
      "Limiting the number of user queries to reduce expenses.",
      "Computational resources, data storage, and staff training."
    ],
    "answer": 3,
    "explain_zh": "依 4.2.2，內部開發以生成式 AI 為基礎的測試工具，要全面掌控資料隱私與資安風險，並仔細規劃 AI 資源的使用，例如運算資源、資料儲存和員工訓練。",
    "explain_en": "Per 4.2.2, in-house development emphasizes control of data privacy and security and careful planning for AI resource utilization such as computational resources, data storage, and staff training."
  },
  {
    "id": "WG-CH4-31",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家跨國企業導入 AI 聊天機器人來產生測試資料，同時開發客製化的 GenAI 缺陷分析工具，還整合了檢索增強生成（RAG）來處理測試文件。下列哪一項最能描述這個策略？",
    "prompt_en": "A global enterprise adopts an AI chatbot for test data generation and simultaneously develops a custom GenAI-based defect analysis tool. They also integrate Retrieval-Augmented Generation (RAG) for test documentation. Which statement best reflects this strategy?",
    "options_zh": [
      "企業同時採用多種做法，因為風險會互相衝突，所以不建議這樣做。",
      "這些做法互斥，不應該同時進行。",
      "企業運用互補的策略，來優化測試流程中的 GenAI。",
      "企業有被供應商綁定的風險，應該避免把 RAG 和微調結合。"
    ],
    "options_en": [
      "The enterprise is combining multiple approaches, which is not recommended due to conflicting risks.",
      "The approaches are mutually exclusive and should not be run simultaneously.",
      "The enterprise is leveraging complementary strategies to optimize GenAI in test processes.",
      "The enterprise risks vendor lock-in and should avoid combining RAG with fine-tuning."
    ],
    "answer": 2,
    "explain_zh": "依 4.2.2，這三種做法並不互斥，組織可能在某些任務用 AI 聊天機器人，同時為其他任務開發客製工具，也可以加入 RAG 和微調來提升效果。",
    "explain_en": "Per 4.2.2, the approaches are not mutually exclusive and can incorporate RAG and fine-tuning to enhance effectiveness."
  },
  {
    "id": "WG-CH4-32",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個組織開發了內部自建、以 LLM 為基礎的測試自動化框架。雖然隱私和掌控程度都最高，但 QA 主管發現輸出的驗證方式和長期維護做法不一致。哪一項 LLMOps 實務對解決這個問題最必要？",
    "prompt_en": "An organization develops an in-house LLM-based test automation framework. While privacy and control are maximized, the QA lead finds inconsistencies in how outputs are validated and maintained over time. Which LLMOps practice is essential to address this?",
    "options_zh": [
      "建立結構化的驗證與維護流程。",
      "把驗證工作外包給 LLM 即服務供應商。",
      "縮小資料集以減少驗證工作量。",
      "把模型重新訓練的頻率限制為一年一次。"
    ],
    "options_en": [
      "Establishing structured processes for validation and maintenance.",
      "Outsourcing validation tasks to the LLM-as-a-Service provider.",
      "Reducing dataset size to lower validation effort.",
      "Limiting model retraining cycles to once per year."
    ],
    "answer": 0,
    "explain_zh": "依 4.2.2，內部開發時，組織必須建立結構化流程，來驗證和維護 GenAI 專屬的開發成果。",
    "explain_en": "Per 4.2.2, organizations developing in-house must establish structured processes for validating and maintaining developments specific to GenAI."
  },
  {
    "id": "WG-CH4-33",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "QA 團隊採用了一個整合生成式 AI 的供應商測試工具，用來產生探索性測試場景。幾個月後，他們發現成本越來越高，也需要確認系統的可靠性。作為 LLMOps 決策的一部分，他們必須評估哪兩個因素？",
    "prompt_en": "A QA team adopts a vendor test tool that integrates generative AI to generate exploratory test scenarios. After some months, they observe growing costs and need reassurance about system reliability. Which dual factors must they evaluate as part of their LLMOps decisions?",
    "options_zh": [
      "供應商在資料安全和模型透明度上的保證。",
      "測試工具供應商在資料安全和效能上的保證。",
      "內部員工訓練，以及自建方案的成本效益比。",
      "用開源聊天機器人取代供應商工具的可行性。"
    ],
    "options_en": [
      "Vendor assurances on data security and model transparency.",
      "Test tool provider’s guarantees on data security and performance.",
      "Internal staff training and cost-benefit ratio of building in-house solutions.",
      "The feasibility of replacing the vendor tool with an open-source chatbot."
    ],
    "answer": 1,
    "explain_zh": "依 4.2.2，使用具備生成式 AI 功能的測試工具時，組織必須評估測試工具供應商在資料安全和效能上的保證。",
    "explain_en": "Per 4.2.2, organizations using a test tool with generative AI capabilities must evaluate the data security and performance assurances offered by the test tool provider."
  },
  {
    "id": "WG-CH4-34",
    "chapter": 4,
    "lo": "GenAI-4.1.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在 LLM 驅動測試基礎設施的架構中，哪一部分負責整合多個資料來源？",
    "prompt_en": "Which part of the architecture in an LLM-powered test infrastructure is responsible for integrating multiple data sources?",
    "options_zh": [
      "前端",
      "LLM 本身",
      "後端",
      "資料控制器"
    ],
    "options_en": [
      "The front-end",
      "The LLM itself",
      "The back-end",
      "The data controller"
    ],
    "answer": 2,
    "explain_zh": "依 4.1.1，後端會整合多個資料來源，例如關聯式資料庫和向量資料庫。",
    "explain_en": "Per 4.1.1, the back end integrates multiple data sources, such as relational databases and vector databases."
  },
  {
    "id": "WG-CH4-35",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "RAG 的處理包含哪兩個步驟？",
    "prompt_en": "What are the two steps in RAG processing?",
    "options_zh": [
      "輸入／檢索",
      "處理／輸出",
      "存取／處理",
      "檢索／生成"
    ],
    "options_en": [
      "Input / Retrieval",
      "Processing / Output",
      "Access / Processing",
      "Retrieval / Generation"
    ],
    "answer": 3,
    "explain_zh": "依 4.1.2，RAG 在處理使用者提示詞時分兩步：檢索（Retrieval）和生成（Generation）。",
    "explain_en": "Per 4.1.2, a RAG system works through a two-step process: Retrieval and Generation."
  },
  {
    "id": "WG-CH4-36",
    "chapter": 4,
    "lo": "GenAI-4.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "就 LLM 驅動的代理而言，「協作編排（orchestration）」是什麼意思？",
    "prompt_en": "What does “orchestration” mean regarding LLM-powered agents?",
    "options_zh": [
      "數個代理以協調的方式一起工作，更有效率地解決複雜問題",
      "超過三個 LLM 驅動的代理各自獨立產生輸出，再由另一個代理檢查正確性並做後處理",
      "RAG 是 LLM 驅動測試基礎設施中不可或缺的一部分",
      "一種背景處理的用語，結合自主式和半自主式代理"
    ],
    "options_en": [
      "It is when several agents work together in a coordinated manner to more efficiently solve complex problems",
      "It is when more than three LLM-powered agents work independently to generate outputs that are then reviewed by another agent for accuracy and post-processing",
      "It is when RAG is an integral part of an LLM-powered test infrastructure",
      "It is a term for background processing that uses a combination of autonomous and semi-autonomous agents"
    ],
    "answer": 0,
    "explain_zh": "依 4.1.3，多個 AI 代理之間協調合作稱為協作編排（orchestration）。",
    "explain_en": "Per 4.1.3, the coordinated effort among multiple AI agents is known as orchestration."
  },
  {
    "id": "WG-CH4-37",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "過度擬合（overfitting）會如何影響你微調的模型？",
    "prompt_en": "How can overfitting compromise your model during fine- tuning?",
    "options_zh": [
      "讓 LLM 變得太通用，無法實際應用也沒有效率",
      "引入幻覺和偏差",
      "讓模型在處理新資料時無法運作或不準確",
      "讓 LLM 的決策缺乏透明度"
    ],
    "options_en": [
      "It can make the LLM too generalized to be applicable and efficient",
      "It can introduce hallucinations and biases",
      "It can make the model unable or inaccurate when processing data that is new to it",
      "It can create a lack of transparency regarding LLM decision-making"
    ],
    "answer": 2,
    "explain_zh": "依 4.2.1，過度擬合是模型對訓練資料太專精，導致處理新的、沒見過的資料時表現變差。D 描述的是不透明（opacity）。",
    "explain_en": "Per 4.2.1, overfitting makes the model too specialized to training data, hurting performance on new, unseen data. D describes opacity."
  },
  {
    "id": "WG-CH4-38",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一種 LLM 部署類型最在意資料隱私？",
    "prompt_en": "Which of the following LLM deployment types is most concerned with data privacy?",
    "options_zh": [
      "聊天機器人",
      "含 AI 元件的商業測試工具",
      "內部開發、含 AI 元件的測試工具",
      "以上所有部署類型都非常在意資料隱私"
    ],
    "options_en": [
      "Chatbots",
      "Commercial testing tools with AI components",
      "In-house developed commercial test tools with AI components",
      "Data privacy is a critical concern for all of these deployment types"
    ],
    "answer": 3,
    "explain_zh": "依 4.2.2，三種做法都涉及資料隱私與資安：聊天機器人要管理資料隱私與資安風險；測試工具要評估供應商的資料安全保證；內部開發則強調全面掌控資料隱私與資安風險。",
    "explain_en": "Per 4.2.2, all three approaches involve data privacy and security considerations."
  },
  {
    "id": "WG-CH4-39",
    "chapter": 4,
    "lo": "GenAI-4.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在軟體測試中使用檢索增強生成（RAG）最主要的好處是什麼？",
    "prompt_en": "What is the primary benefit of using Retrieval-Augmented Generation (RAG) in software testing?",
    "options_zh": [
      "增加模型訓練時間",
      "減少 LLM 的儲存需求",
      "提供更準確、更貼近上下文的回應",
      "完全不需要任何使用者輸入"
    ],
    "options_en": [
      "Increases model training time",
      "Reduces storage requirements for LLMs",
      "Provides more accurate and context-aware responses",
      "Eliminates the need for any user input"
    ],
    "answer": 2,
    "explain_zh": "依 4.1.2，RAG 把額外的資料來源納入回應生成過程，提升輸出的相關性和準確度，產生貼近上下文的回應。",
    "explain_en": "Per 4.1.2, RAG incorporates additional data sources into response generation, increasing relevance and accuracy and producing context-aware responses."
  },
  {
    "id": "WG-CH4-41",
    "chapter": 4,
    "lo": "GenAI-3.3.1（跨章：第 3 章）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "下列哪一項環境影響和 GenAI 的使用有關？",
    "prompt_en": "Which environmental impact is linked to GenAI usage?",
    "options_zh": [
      "模型訓練和推論產生的 CO2 排放",
      "GPU 壽命縮短",
      "測試案例失敗",
      "資料詞元損毀"
    ],
    "options_en": [
      "CO2 emissions from model training and inference",
      "Decreased GPU lifespan",
      "Test case failures",
      "Data token corruption"
    ],
    "answer": 0,
    "explain_zh": "這題屬於第 3 章 3.3.1（GenAI 對能耗與 CO2 排放的影響），卻放在 CH4 題庫裡。標的答案 A 符合 3.3 的內容：GenAI 的模型訓練與推論會消耗能源並產生 CO2 排放。",
    "explain_en": "This item belongs to Chapter 3, section 3.3.1 (energy consumption and CO2 emissions), although it sits in the CH4 quiz. A matches 3.3.",
    "notes_zh": [
      "跨章題：內容屬第 3 章 3.3.1"
    ],
    "notes_en": [
      "Cross-chapter item: the content belongs to Chapter 3, section 3.3.1."
    ],
    "flags": [
      "跨章題：內容屬第 3 章 3.3.1"
    ]
  },
  {
    "id": "WG-CH4-42",
    "chapter": 4,
    "lo": "GenAI-4.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "針對特定測試任務微調 LLM 時，主要調整的是什麼？",
    "prompt_en": "In fine-tuning LLMs for specific test tasks, what is primarily adjusted?",
    "options_zh": [
      "LLM 的使用者介面配置",
      "用領域專屬資料調整模型預訓練的權重",
      "LLM 的耗電量",
      "執行 LLM 的作業系統"
    ],
    "options_en": [
      "The LLM's user interface layout",
      "The model's pre-trained weights using domain-specific data",
      "The LLM's power consumption",
      "The OS used to run the LLM"
    ],
    "answer": 1,
    "explain_zh": "依 4.2.1，微調是在針對性的資料集上進一步訓練預訓練的語言模型，讓它學會領域專屬的知識，也就是調整模型的參數（權重）。",
    "explain_en": "Per 4.2.1, fine-tuning further trains a pre-trained language model on a targeted dataset so it learns domain-specific knowledge, i.e., it adjusts the model's weights."
  },
  {
    "id": "WG-CH4-43",
    "chapter": 4,
    "lo": "GenAI-4.2.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在生成式 AI 測試基礎設施中，LLMOps 的關鍵功能是什麼？",
    "prompt_en": "What is the key function of LLMOps in generative AI test infrastructure?",
    "options_zh": [
      "設計 UI 線框圖",
      "管理和自動化 LLM 的生命週期",
      "產生 Gherkin 場景",
      "維護業務規則"
    ],
    "options_en": [
      "Designing UI wireframes",
      "Managing and automating lifecycle of LLMs",
      "Generating Gherkin scenarios",
      "Maintaining business rules"
    ],
    "answer": 1,
    "explain_zh": "依 4.2.2，LLMOps 是一套實務、工具和流程，用來簡化 LLM 在正式環境中的開發、部署和維護，也就是管理 LLM 的生命週期。",
    "explain_en": "Per 4.2.2, LLMOps is the set of practices, tools, and processes that streamline the development, deployment, and maintenance of LLMs in production."
  },
  {
    "id": "WG-CH5-01",
    "chapter": 5,
    "lo": "GenAI-5.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位 QA 工程師開始使用免費且未經核准的 AI 工具為銀行應用程式產生測試案例。幾個月後，法規遵循團隊發現該工具不符合產業資料保護標準。這個情境說明的主要風險是什麼？",
    "prompt_en": "A QA engineer starts using a free, unapproved AI tool to generate test cases for a banking application. Months later, the compliance team identifies that the tool does not meet industry data protection standards. What is the primary risk illustrated in this scenario?",
    "options_zh": [
      "維護內部基礎設施的成本增加。",
      "未符合法規與產業標準，可能導致法律問題。",
      "AI 產生的測試案例準確度下降。",
      "測試執行期間過度消耗運算資源。"
    ],
    "options_en": [
      "Increased cost of maintaining internal infrastructure.",
      "Non-compliance with regulatory standards, leading to potential legal issues.",
      "Reduced accuracy in AI-generated test cases.",
      "Excessive computational resource usage during test execution."
    ],
    "answer": 1,
    "explain_zh": "依 5.1.1，使用未經核准的影子 AI 工具可能違反產業標準與法規（Compliance and regulatory issues），進而引發法律後果。",
    "explain_en": "Per 5.1.1, using unapproved shadow AI tools risks non-compliance with industry standards and regulations, potentially resulting in legal consequences."
  },
  {
    "id": "WG-CH5-02",
    "chapter": 5,
    "lo": "GenAI-5.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一家軟體供應商把授權條款不清楚的 AI 工具整合進測試流程，後來因為發現該 AI 使用了受著作權保護的資料集而引發爭議。這個情況說明了哪一種風險？",
    "prompt_en": "A software vendor integrates an AI tool with unclear licensing terms into their testing process. Later, a dispute arises when copyrighted datasets used by the AI are discovered. Which risk does this situation demonstrate?",
    "options_zh": [
      "資訊安全薄弱導致資料外洩。",
      "未符合政府稽核標準。",
      "因授權協議模糊而導致智慧財產權爭議風險。",
      "過度依賴 LLM 即服務而沒有內部備援方案。"
    ],
    "options_en": [
      "Weak information security leading to data breaches.",
      "Non-compliance with government auditing standards.",
      "Intellectual property exposure due to vague licensing agreements.",
      "Over-reliance on LLM-as-a-Service without internal fallback options."
    ],
    "answer": 2,
    "explain_zh": "依 5.1.1，使用授權條款不明的影子 AI 工具屬於「模糊的智慧財產權（Vague intellectual property）」風險，特別是未經授權處理受著作權保護的資料時容易引發爭議。",
    "explain_en": "Per 5.1.1, AI tools with unclear licensing agreements expose users to intellectual property disputes (vague intellectual property)."
  },
  {
    "id": "WG-CH5-03",
    "chapter": 5,
    "lo": "GenAI-5.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試組織計畫在流程中導入 GenAI，但領導團隊只提出「多用 AI」這類模糊目標，沒有可量測的成果指標，導致後來很難評估 GenAI 是否真的改善了測試流程。他們漏掉了哪一個關鍵步驟？",
    "prompt_en": "A testing organization is planning to introduce GenAI into its process. The leadership team proposes vague goals such as “use AI more” without measurable outcomes. Later, they struggle to evaluate whether GenAI improved their testing process. Which key step did they fail to follow?",
    "options_zh": [
      "定義可量測的目標。",
      "選擇符合系統擴展性需求的 LLM。",
      "對員工進行 GenAI 工具的倫理使用訓練。",
      "為 GenAI 產出的測試件建立品質把關（quality gates）。"
    ],
    "options_en": [
      "Defining measurable objectives.",
      "Selecting an LLM compatible with system scalability requirements.",
      "Conducting staff training on ethical use of GenAI tools.",
      "Establishing quality gates for GenAI-generated artifacts."
    ],
    "answer": 0,
    "explain_zh": "依 5.1.2，制定 GenAI 測試策略時，必須先定義清楚且可量測的目標，才能在導入後客觀評估效益。",
    "explain_en": "Per 5.1.2, defining clear, measurable objectives is a key aspect of a GenAI testing strategy so progress and value can be evaluated."
  },
  {
    "id": "WG-CH5-04",
    "chapter": 5,
    "lo": "GenAI-5.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一家公司把 LLM 整合進自動化測試生成流程，但產出的測試案例常常包含錯誤的業務規則。調查後發現，用來微調的輸入資料既過時又不完整。導致測試案例結果不佳的主要原因是什麼？",
    "prompt_en": "A company integrates an LLM into their automated test generation process. However, test cases frequently contain incorrect business rules. Investigation reveals that the input data used for fine-tuning was outdated and incomplete. What is the primary reason for the poor test case results?",
    "options_zh": [
      "缺乏可量測的測試目標。",
      "資料品質問題降低了結果的可信度。",
      "缺乏員工的 GenAI 工具訓練。",
      "與既有基礎設施不相容。"
    ],
    "options_en": [
      "Lack of measurable test objectives.",
      "Data quality issues reducing trustworthiness of results.",
      "Absence of staff training in GenAI tools.",
      "Incompatibility with existing infrastructure."
    ],
    "answer": 1,
    "explain_zh": "依 5.1.2，高品質且最新的輸入資料是確保 GenAI 測試輸出可靠與可信的基礎；資料過時或不完整會直接拉低結果品質。",
    "explain_en": "Per 5.1.2, poor or outdated input data quality directly reduces the trustworthiness and accuracy of GenAI test outputs."
  },
  {
    "id": "WG-CH5-05",
    "chapter": 5,
    "lo": "GenAI-5.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在稽核期間，監管機關詢問某組織在 GenAI 測試生成中使用客戶資料的情況，但團隊既無法證明符合倫理與法規要求，也說不清楚哪些測試件是 AI 產生的。事前應該落實哪一個步驟才能避免這種情況？",
    "prompt_en": "During an audit, a regulator questions an organization about their use of customer data in GenAI-powered test generation. The team cannot prove compliance with ethical or legal requirements, nor can they explain which parts of testware were AI-generated. Which step should have been implemented to prevent this?",
    "options_zh": [
      "建立流程指引，包含敏感資料規範、透明度義務與品質把關。",
      "只選擇社群支援強大的開源 LLM。",
      "只提供提示詞工程技巧的訓練。",
      "只收集測試生產力指標，忽略合規指標。"
    ],
    "options_en": [
      "Establishing process guidelines including sensitive data rules, transparency obligations, and quality gates.",
      "Choosing only open-source LLMs with strong community support.",
      "Providing training only on prompt engineering techniques.",
      "Collecting only test productivity metrics and ignoring compliance metrics."
    ],
    "answer": 0,
    "explain_zh": "依 5.1.2，導入 GenAI 策略應建立清楚的流程指引與治理規範，涵蓋敏感資料處理規則、AI 產出透明度義務與品質把關（quality gates）。",
    "explain_en": "Per 5.1.2, establishing process guidelines covering sensitive data rules, transparency obligations, and quality gates prevents audit and compliance gaps."
  },
  {
    "id": "WG-CH5-06",
    "chapter": 5,
    "lo": "GenAI-5.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個軟體測試部門導入了 GenAI 工具，卻發現結果不一致，還偶爾誤用敏感資料。根因追查到測試人員缺乏足夠的 GenAI 技術與倫理認知。什麼做法最能預防這個問題？",
    "prompt_en": "A software testing department adopts GenAI tools but notices inconsistent results and occasional misuse of sensitive data. The root cause is traced to testers lacking sufficient technical and ethical understanding of GenAI systems. What would have best prevented this issue?",
    "options_zh": [
      "選擇針對擴展性與效能優化的 LLM。",
      "在專案初期定義可量測的目標。",
      "只使用高品質輸入資料集。",
      "為測試團隊辦理完整的訓練計畫。"
    ],
    "options_en": [
      "Selecting LLMs optimized for scalability and performance.",
      "Defining measurable objectives at the start of the project.",
      "Using only high-quality input datasets.",
      "Conducting comprehensive training programs for the test team."
    ],
    "answer": 3,
    "explain_zh": "依 5.1.2，全面的人員訓練（涵蓋技術操作、風險與倫理規範）是避免誤用工具與敏感資料外洩的關鍵策略要素。",
    "explain_en": "Per 5.1.2, comprehensive training covering both technical and ethical aspects of GenAI directly addresses inconsistent usage and sensitive data misuse."
  },
  {
    "id": "WG-CH5-07",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位 QA 經理正在評估不同的 LLM 以進行自動化測試案例生成。某個模型在一般 NLP 基準測試（benchmarks）上表現極佳，但在測試專屬任務上卻表現不佳。經理應該得出什麼結論？",
    "prompt_en": "A QA manager is evaluating different LLMs for automated test case generation. One model performs very well on NLP benchmarks but shows weak results when applied to testing-specific tasks. What should the manager conclude?",
    "options_zh": [
      "一般 NLP 基準測試已足夠用來選擇測試工具。",
      "軟體測試任務需要專屬的基準測試才能做出可靠評估。",
      "不需要微調，因為高 NLP 效能就保證良好的測試表現。",
      "社群支援比任務專屬效能更重要。"
    ],
    "options_en": [
      "General NLP benchmarks are sufficient for test tool selection.",
      "Software test tasks require their own benchmarks for reliable evaluation.",
      "Fine-tuning is unnecessary because high NLP performance guarantees good test performance.",
      "Community support is more important than task-specific performance."
    ],
    "answer": 1,
    "explain_zh": "依 5.1.3，選擇模型時不能只看一般 NLP 基準分數，必須使用針對軟體測試任務的專屬基準測試來評估模型表現。",
    "explain_en": "Per 5.1.3, general NLP benchmarks are insufficient; software testing tasks require task-specific benchmarks for reliable model evaluation."
  },
  {
    "id": "WG-CH5-08",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個團隊用 LLM 為金融應用程式產生領域專屬回歸測試，但初期結果太籠統，常漏掉關鍵法規遵循規則。提升準確度的最佳做法是什麼？",
    "prompt_en": "A team is using an LLM to generate domain-specific regression tests for a financial application. The initial results are generic and often miss critical compliance rules. What is the best approach to improve accuracy?",
    "options_zh": [
      "把 LLM 換成上下文窗口更小的 SLM。",
      "限制詞元用量以降低經常性成本。",
      "用領域專屬的金融測試資料微調模型。",
      "只專注於擴大訓練資料集規模，不做微調。"
    ],
    "options_en": [
      "Replace the LLM with an SLM that has a smaller context window.",
      "Reduce the recurring cost by limiting token usage.",
      "Fine-tune the model with domain-specific financial test data.",
      "Focus only on increasing the size of the training dataset without fine-tuning."
    ],
    "answer": 2,
    "explain_zh": "依 5.1.3（微調潛力）與 4.2.1，若通用模型對金融合規等領域任務表現過於籠統，以領域專屬測試資料進行微調可顯著提升準確度。",
    "explain_en": "Per 5.1.3 and 4.2.1, fine-tuning the model on domain-specific financial test data improves accuracy and compliance rule coverage."
  },
  {
    "id": "WG-CH5-09",
    "chapter": 5,
    "lo": "HO-5.1.3（實作目標，不直接考；內容屬 GenAI-5.1.3）",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試架構師需要估算每天執行 GenAI 測試生成的成本，他考量了提示詞頻率、輸入／輸出詞元長度以及供應商定價結構。哪一個步驟與實作目標（Hands-On Objective）5.1.3（H1）直接一致？",
    "prompt_en": "A test architect needs to estimate the cost of running GenAI-based test generation daily. They consider prompt frequency, input/output token length, and vendor pricing structures. Which step aligns directly with Hands-On Objective 5.1.3 (H1)?",
    "options_zh": [
      "在回歸測試基準上評估模型的準確度。",
      "依據詞元用量估算經常性成本並比較供應商定價模式。",
      "評估微調是否提升金融測試案例的效能。",
      "選擇社群支援最活躍的模型以便排錯。"
    ],
    "options_en": [
      "Evaluating the accuracy of the model on regression testing benchmarks.",
      "Estimating recurring costs based on token usage and comparing vendor pricing models.",
      "Assessing whether fine-tuning increases performance on financial test cases.",
      "Choosing a model with the most active community support for troubleshooting."
    ],
    "answer": 1,
    "explain_zh": "依 HO-5.1.3 原文，該實作目標聚焦於依據輸入／輸出詞元數、提示詞與執行頻率估算經常性成本，並比較不同商業與開源供應商的定價模式。",
    "explain_en": "Per HO-5.1.3, the exercise focuses on estimating recurring costs from token usage and frequency and comparing vendor pricing models.",
    "notes_zh": [
      "取材自實作目標 HO-5.1.3（估算 GenAI 經常性成本，不直接列入考試範圍）"
    ],
    "notes_en": [
      "Drawn from hands-on objective HO-5.1.3 (estimating GenAI recurring cost; not directly in the exam scope)."
    ],
    "flags": [
      "取材自實作目標 HO-5.1.3（估算 GenAI 經常性成本，不直接列入考試範圍）"
    ]
  },
  {
    "id": "WG-CH5-10",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個組織在 AI 測試方面的預算有限。商業 LLM 效能極佳但授權與維運成本高昂；開源 SLM 較便宜但需要更多建置與支援工夫。在這個情境下最恰當的考量是什麼？",
    "prompt_en": "An organization has limited funds for AI-based testing. A commercial LLM offers excellent performance but comes with high licensing and operational costs. An open-source SLM is cheaper but requires more setup and support. What is the most appropriate consideration in this situation?",
    "options_zh": [
      "不管成本一律優先選商業 LLM，因為效能是唯一重要因素。",
      "若開源 SLM 的經常性成本更符合組織預算，就選擇它。",
      "兩個選項都不要用，等基準分數提升再導入 GenAI。",
      "忽略授權成本，因為生產力提升一定能抵銷。"
    ],
    "options_en": [
      "Prioritize the commercial LLM regardless of cost, as performance is the only important factor.",
      "Select the open-source SLM if recurring costs align better with the organization’s budget.",
      "Avoid both options and delay GenAI adoption until benchmarks improve.",
      "Ignore licensing costs since they are outweighed by productivity gains."
    ],
    "answer": 1,
    "explain_zh": "依 5.1.3，挑選 LLM／SLM 必須綜合評估效能、經常性成本、微調潛力與社群支援；在預算受限時，應選擇經常性成本符合組織預算且能滿足需求的方案。",
    "explain_en": "Per 5.1.3, model selection must balance performance against recurring costs and organizational budget constraints."
  },
  {
    "id": "WG-CH5-11",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試團隊選了高效能的 LLM，但實作時因文件模糊且排錯資源有限而困難重重，導致整合延誤並增加錯誤。在選型時忽略了哪一項準則？",
    "prompt_en": "A testing team selects a high-performing LLM but struggles with implementation due to vague documentation and limited troubleshooting resources. This delays integration and increases errors. Which criterion was overlooked during selection?",
    "options_zh": [
      "以領域專屬資料微調的潛力。",
      "大規模測試的經常性成本估算。",
      "社群與支援的可用性（Community and support availability）。",
      "軟體測試任務的基準效能。"
    ],
    "options_en": [
      "Fine-tuning potential with domain-specific data.",
      "Recurring cost estimation for large-scale testing.",
      "Community and support availability.",
      "Benchmark performance on software testing tasks."
    ],
    "answer": 2,
    "explain_zh": "依 5.1.3，社群與支援（Community and support）準則強調選擇具備活躍社群支援與詳盡文件的模型，以利實作與問題排除。",
    "explain_en": "Per 5.1.3, community and support availability (active community and detailed documentation) aids implementation and troubleshooting."
  },
  {
    "id": "WG-CH5-12",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試總監想為自動化測試設計挑選最佳 GenAI 方案，並強調以下流程：比較軟體測試專屬基準上的效能、依詞元用量與供應商定價估算經常性成本、評估以測試領域資料微調的潛力、確保強大的社群支援與文件。這位總監正在做什麼？",
    "prompt_en": "A test director wants to select the best GenAI solution for automated test design. They emphasize the following process:\nCompare performance on software test-specific benchmarks.\nEstimate recurring costs based on token usage and vendor pricing.\nAssess fine-tuning potential with test-domain data.\nEnsure strong community support and documentation.\nWhat is the director doing?",
    "options_zh": [
      "遵循為測試任務選擇 LLM／SLM 的建議準則。",
      "只關注效能而不考慮長期永續性。",
      "過度重視社群支援而犧牲技術效能。",
      "只用一般 NLP 基準來挑選模型。"
    ],
    "options_en": [
      "Following the recommended criteria for selecting LLMs/SLMs for test tasks.",
      "Focusing only on performance without considering long-term sustainability.",
      "Over-prioritizing community support at the expense of technical performance.",
      "Using only general NLP benchmarks to choose a model."
    ],
    "answer": 0,
    "explain_zh": "依 5.1.3，這四項正好完整涵蓋大綱建議選擇 LLM／SLM 的關鍵準則。",
    "explain_en": "Per 5.1.3, those four steps match the recommended criteria for selecting LLMs/SLMs for software test tasks."
  },
  {
    "id": "WG-CH5-13",
    "chapter": 5,
    "lo": "GenAI-5.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一家大型企業正在多個測試領域探索 GenAI：測試報告分析已經受惠於 AI 洞察，而測試自動化使用案例仍處於早期實驗階段。哪一項敘述最能反映這個情況？",
    "prompt_en": "A large enterprise is exploring GenAI for multiple testing areas. Their test report analysis is already benefiting from AI-driven insights, while test automation use cases are still in early experimentation. Which statement best reflects this situation?",
    "options_zh": [
      "所有使用案例都必須先依序完成所有導入階段，才能進入實際運用。",
      "不同的使用案例可以同時處於不同的導入階段。",
      "一旦某個使用案例進入運用階段，其他所有案例都必須同步切換到運用階段。",
      "平行導入會導致不一致，應該避免。"
    ],
    "options_en": [
      "GenAI adoption phases must always be completed sequentially across all use cases before utilization.",
      "Different use cases can be in different adoption phases simultaneously.",
      "Once utilization is reached in one use case, all others must also be transitioned to utilization.",
      "Parallel adoption leads to inconsistency and should be avoided."
    ],
    "answer": 1,
    "explain_zh": "依 5.1.4 原文，三個導入階段可以針對不同使用案例平行進行（例如測試報告分析走得較前面，而測試自動化仍在早期階段）。",
    "explain_en": "Per 5.1.4, adoption phases can run in parallel for different use cases—e.g., report analysis may be further along while test automation is still early."
  },
  {
    "id": "WG-CH5-14",
    "chapter": 5,
    "lo": "GenAI-5.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在導入 GenAI 的初期階段，數名測試人員表達對工作保障的擔憂，害怕被自動化取代，團隊士氣下滑且生產力受影響。測試經理應該聚焦在什麼？",
    "prompt_en": "During the initiation phase of GenAI adoption, several testers express concerns about job security, fearing displacement by automation. Morale is decreasing, and productivity is impacted. What should the test manager focus on?",
    "options_zh": [
      "忽略這些擔憂，因為一旦 GenAI 證明有用，它們就會自然消失。",
      "加速導入以展現生產力提升，藉此壓過擔憂。",
      "延後導入，直到所有測試人員都毫無阻力地完全接受 GenAI。",
      "提供透明度並及早正面回應這些恐懼。"
    ],
    "options_en": [
      "Ignoring concerns since they will naturally disappear once GenAI proves useful.",
      "Accelerating adoption to demonstrate productivity gains and override concerns.",
      "Delaying adoption until all testers fully accept GenAI without resistance.",
      "Providing transparency and addressing fears early."
    ],
    "answer": 3,
    "explain_zh": "依 5.1.4 原文，及早辨識並處理團隊的擔憂（例如害怕工作被取代）非常重要，否則會衝擊導入成效與團隊士氣。",
    "explain_en": "Per 5.1.4, it is important to recognize and address early concerns such as fear of job displacement through transparency so adoption and morale do not suffer."
  },
  {
    "id": "WG-CH5-15",
    "chapter": 5,
    "lo": "GenAI-5.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一個測試組織正在為團隊進行 GenAI 基礎概念訓練、提供模型存取權限，並鼓勵以小規模測試任務進行實驗。這個組織目前處於哪一個導入階段？",
    "prompt_en": "A test organization is training its teams on GenAI fundamentals, granting access to models, and encouraging experimentation with small-scale test tasks. Which adoption phase is the organization currently in?",
    "options_zh": [
      "探索階段（Discovery）",
      "啟動與使用定義階段（Initiation and usage definition）",
      "運用與迭代階段（Utilization and iteration）",
      "平行導入（Parallel adoption）"
    ],
    "options_en": [
      "Discovery",
      "Initiation and usage definition",
      "Utilization and iteration",
      "Parallel adoption"
    ],
    "answer": 0,
    "explain_zh": "依 5.1.4 原文，第一階段「探索（Discovery）」聚焦在認知與能力建立，活動包括訓練團隊了解 GenAI 概念、提供 LLM／SLM 存取權限，以及以初期使用案例進行實驗。",
    "explain_en": "Per 5.1.4, Discovery is the first phase, covering GenAI training, providing access to LLMs/SLMs, and experimenting with initial use cases."
  },
  {
    "id": "WG-CH5-16",
    "chapter": 5,
    "lo": "GenAI-5.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一位測試人員使用 LLM 產生回歸測試案例，但因為模型忘記輸入前段的內容，回應常漏掉重要系統細節。為了提升準確度，測試人員開始重構提示詞、把複雜指令拆成較小部分並使用摘要。這位測試人員主要在運用哪一項技能？",
    "prompt_en": "A tester is using an LLM to generate regression test cases. The responses often miss important system details because the model forgets earlier parts of the input. To improve accuracy, the tester starts restructuring prompts, breaking down complex instructions into smaller parts, and using summarization. Which skill is the tester primarily applying?",
    "options_zh": [
      "測試審查方法調適",
      "上下文窗口最佳化（Context window optimization）",
      "提示詞工程優化",
      "資料淨化技巧"
    ],
    "options_en": [
      "Test review method adaptation",
      "Context window optimization",
      "Prompt engineering refinement",
      "Data sanitization techniques"
    ],
    "answer": 1,
    "explain_zh": "依 5.2.1，理解並妥善管理模型的上下文窗口（例如拆解長輸入、善用摘要以避免遺忘前段內容）是有效運用 GenAI 的核心技能之一。",
    "explain_en": "Per 5.2.1, restructuring prompts, splitting long instructions, and summarizing to avoid forgetting earlier input directly applies context window management/optimization."
  },
  {
    "id": "WG-CH5-17",
    "chapter": 5,
    "lo": "GenAI-5.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個團隊把包含客戶地址與系統憑證的原始缺陷報告直接分享給 LLM 進行自動分類，事後擔心敏感資料可能已外洩。事前應該先採取哪一種緩解策略？",
    "prompt_en": "A team shares raw defect reports, including customer addresses and system credentials, directly with an LLM for automated classification. Later, concerns arise that sensitive data may have been exposed. Which mitigation strategy should have been applied?",
    "options_zh": [
      "優化模型大小以降低運算負擔",
      "在把測試件分享給 LLM 之前執行資料淨化（data sanitization）",
      "使用測試審查方法人工驗證 LLM 輸出",
      "優化提示詞以減少不相關結果"
    ],
    "options_en": [
      "Optimizing model size to reduce computational overhead",
      "Performing data sanitization before sharing testware with the LLM",
      "Using test review methods to manually validate LLM outputs",
      "Refining prompts to reduce irrelevant results"
    ],
    "answer": 1,
    "explain_zh": "依 5.2.1，測試人員應了解與 LLM 分享測試件的資安影響，並在分享前落實資料淨化（移除或遮蔽敏感、個人或機密資訊）。",
    "explain_en": "Per 5.2.1, testers should implement proper data sanitization—removing or masking sensitive, personal, or confidential data—before sharing testware with LLMs."
  },
  {
    "id": "WG-CH5-18",
    "chapter": 5,
    "lo": "GenAI-5.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "一個測試組織用商業 LLM 產生大量測試資料，雖然準確度不錯，但雲端帳單和能源消耗快速攀升。經理考慮把例行測試生成改用較小的開源模型，複雜的測試報告分析則保留使用大型 LLM。這項策略對應哪一項能力？",
    "prompt_en": "A test organization is generating large volumes of test data using a commercial LLM. While accuracy is good, cloud bills and energy consumption are rising quickly. The manager considers switching to a smaller open-source model for routine test generation tasks, while keeping the large LLM for complex test report analysis. What competency is this strategy addressing?",
    "options_zh": [
      "發展進階缺陷審查方法",
      "套用保護資料隱私的提示詞工程",
      "確保 AI 工具符合法規要求",
      "優化 GenAI 的環境與成本效益"
    ],
    "options_en": [
      "Developing advanced defect review methods",
      "Applying data privacy-preserving prompt engineering",
      "Ensuring regulatory compliance with AI tools",
      "Optimizing environmental and cost efficiency of GenAI"
    ],
    "answer": 3,
    "explain_zh": "依 5.2.1 與 3.3.1，依任務複雜度選用合適規模的模型（例行任務用較小模型、複雜任務才用大模型），能同時優化成本與能源／環境效益。",
    "explain_en": "Matching model size to task complexity—smaller models for routine generation, large LLMs only for complex analysis—optimizes both cost and environmental efficiency."
  },
  {
    "id": "WG-CH5-19",
    "chapter": 5,
    "lo": "GenAI-5.2.2",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一個測試團隊剛開始接觸 GenAI：他們先從基本提示詞撰寫開始實驗，接著進階到測試專屬提示技巧，之後開始採用可重複使用的提示詞範本以跨專案標準化結果。這個演進過程說明了什麼？",
    "prompt_en": "A test team has just started working with GenAI. They begin with experimenting on basic prompt creation and then move on to using test-specific prompt techniques. Later, they start adopting reusable prompt templates to standardize results across projects. What does this progression illustrate?",
    "options_zh": [
      "資料淨化實務的落實",
      "沿著結構化 GenAI 學習路徑成長演進",
      "法規遵循框架的套用",
      "將 GenAI 整合進缺陷分類自動化"
    ],
    "options_en": [
      "Implementation of data sanitization practices",
      "Evolution along a structured GenAI learning path",
      "Application of regulatory compliance frameworks",
      "Integration of GenAI into defect triage automation"
    ],
    "answer": 1,
    "explain_zh": "依 5.2.2，測試團隊透過結構化學習路徑循序成長：從掌握基本提示詞建立，進階到測試專屬提示詞，再到使用可重複的提示詞模式（prompt patterns）。",
    "explain_en": "Per 5.2.2, progressing from basic prompts to test-specific techniques and reusable prompt templates illustrates evolution along a structured GenAI learning path."
  },
  {
    "id": "WG-CH5-20",
    "chapter": 5,
    "lo": "GenAI-5.2.2",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位資深測試人員為缺陷報告分析提示詞建立了一個可重複使用的範本，跨不同專案的測試人員都開始套用這個範本，讓輸出更一致。哪一個名詞最能描述這個可重複使用的範本？",
    "prompt_en": "A senior tester creates a reusable template for defect-report analysis prompts. Other testers across different projects start using this same template, ensuring more consistent outputs. Which best describes this reusable template?",
    "options_zh": [
      "提示詞模式（Prompt pattern）",
      "測試審查指引",
      "實務社群章程",
      "結構化學習里程碑"
    ],
    "options_en": [
      "Prompt pattern",
      "Test review guideline",
      "Community of practice charter",
      "Structured learning milestone"
    ],
    "answer": 0,
    "explain_zh": "依 5.2.2 原文，提示詞模式（prompt pattern）是指用來撰寫有效提示詞的可重複使用範本，可引導 GenAI 產出一致且可靠的結果。",
    "explain_en": "Per 5.2.2, a prompt pattern is a reusable template for crafting effective prompts to guide GenAI toward consistent, reliable outputs."
  },
  {
    "id": "WG-CH5-21",
    "chapter": 5,
    "lo": "GenAI-5.2.2",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在某組織中，測試人員每月舉辦聚會，展示有效的 GenAI 測試案例、討論失敗經驗並優化可重複使用的提示詞範本，久而久之累積出團隊專業與提示詞模式庫。這描述的是哪一種實務做法？",
    "prompt_en": "In one organization, testers hold monthly sessions where they showcase effective GenAI test use cases, debate failures, and refine reusable prompt templates. Over time, these meetings build collective expertise and create a library of prompt patterns. What practice is being described?",
    "options_zh": [
      "結構化個人學習路徑",
      "軟體測試 GenAI 實務社群（Community of practice）",
      "LLM 使用成本最佳化",
      "法規遵循驅動的 GenAI 治理"
    ],
    "options_en": [
      "Structured individual learning path",
      "Community of practice for GenAI in testing",
      "Cost optimization of LLM usage",
      "Compliance-driven GenAI governance"
    ],
    "answer": 1,
    "explain_zh": "依 5.2.2 原文，內部實務社群（communities of practice）透過定期會議分享成功案例、討論挑戰、精進最佳實務並維護提示詞模式庫。",
    "explain_en": "Per 5.2.2, internal communities of practice hold regular meetings to share successes, discuss challenges, and build shared prompt pattern libraries."
  },
  {
    "id": "WG-CH5-22",
    "chapter": 5,
    "lo": "GenAI-5.2.3",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位過去主要專注於設計與執行手動及自動化測試案例的測試人員，現在負責優化提示詞、審查 AI 生成的測試報告，並維護可重複使用的提示詞範本。哪一項最能描述這種角色轉型？",
    "prompt_en": "A tester who previously focused mainly on designing and executing manual and automated test cases is now responsible for refining prompts, reviewing AI-generated test reports, and maintaining reusable prompt templates. Which best describes this role transformation?",
    "options_zh": [
      "轉型為法規稽核員角色",
      "演進為 AI 輔助測試專家（AI-assisted test specialist）",
      "轉向風險管理職責",
      "轉變為 GenAI 驅動的測試代理"
    ],
    "options_en": [
      "Transition into a compliance auditor role",
      "Evolution into an AI-assisted test specialist",
      "Shift toward risk management responsibilities",
      "Transition into a GenAI-powered test agent"
    ],
    "answer": 1,
    "explain_zh": "依 5.2.3 原文，測試人員會從傳統的測試設計與執行專家，演進為「AI 輔助測試專家（AI-assisted test specialists）」，職責擴展到審查 AI 輸出、優化提示詞與維護提示詞庫。",
    "explain_en": "Per 5.2.3, testers evolve from test design and execution specialists into AI-assisted test specialists who review AI outputs, refine prompts, and maintain prompt libraries."
  },
  {
    "id": "WG-CH5-23",
    "chapter": 5,
    "lo": "GenAI-5.2.3",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在大型測試組織中，測試經理負責確保 AI 生成的測試計畫符合組織目標、導入 GenAI 採用治理框架，並平衡測試人員與 AI 工具之間的工作量。測試經理最直接處理的是哪一項職責？",
    "prompt_en": "In a large test organization, the test manager is tasked with ensuring that AI-generated test plans align with organizational goals, introducing a governance framework for GenAI adoption, and balancing workload between testers and AI tools. Which responsibility is the test manager MOST directly addressing?",
    "options_zh": [
      "以 AI 為基礎的測試策略與治理",
      "傳統回歸測試執行",
      "維護測試專屬提示詞庫",
      "用領域專屬資料微調 GenAI"
    ],
    "options_en": [
      "AI-based test strategy and governance",
      "Traditional regression test execution",
      "Maintenance of test-specific prompt libraries",
      "Fine-tuning GenAI with domain-specific data"
    ],
    "answer": 0,
    "explain_zh": "依 5.2.3，測試經理的新職責包含制定 AI 測試策略、AI 風險管理、建立使用案例治理框架，以及平衡人力與 AI 能力。",
    "explain_en": "Per 5.2.3, test managers' updated responsibilities include AI-based test strategy, governance frameworks, and balancing human and AI capabilities."
  },
  {
    "id": "WG-CH5-24",
    "chapter": 5,
    "lo": "GenAI-5.2.3",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "一位測試經理帶領的團隊中，人類測試人員與會產生初步測試資料及報告的 GenAI 測試代理協作，經理確保測試人員持續運用傳統測試技能並協調 AI 工具產出。在這個情境下，哪一項新管理技能最關鍵？",
    "prompt_en": "A test manager is overseeing a team where human testers collaborate with GenAI-powered test agents that generate initial test data and reports. The manager ensures testers still apply traditional skills while coordinating AI tool output. What new management skill is MOST essential in this situation?",
    "options_zh": [
      "降低 AI 授權成本",
      "淘汰傳統測試實務",
      "親自撰寫詳細提示詞工程",
      "領導人機混合團隊（Leading hybrid human–AI teams）"
    ],
    "options_en": [
      "Reducing AI licensing costs",
      "Eliminating traditional testing practices",
      "Performing detailed prompt engineering",
      "Leading hybrid human–AI teams"
    ],
    "answer": 3,
    "explain_zh": "依 5.2.3 原文，測試經理不僅領導人類測試人員，還要協調 GenAI 驅動的測試代理，因此需要管理「人機混合團隊（hybrid teams of people and GenAI tools）」的新技能。",
    "explain_en": "Per 5.2.3, test managers must develop new management skills for overseeing hybrid teams of human testers and GenAI-powered tools/agents."
  },
  {
    "id": "WG-CH5-25",
    "chapter": 5,
    "lo": "GenAI-5.1.1",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "在使用影子 AI（shadow AI）時，未經適當授權就使用受著作權保護的資料，這項風險被歸類為哪一類？",
    "prompt_en": "How is the risk of using copyrighted data without proper authorization categorized when using shadow AI?",
    "options_zh": [
      "資訊安全薄弱",
      "資料隱私薄弱",
      "法規遵循問題",
      "模糊的智慧財產權（Vague intellectual property）"
    ],
    "options_en": [
      "Information security weakness",
      "Data privacy weakness",
      "Compliance issues",
      "Vague intellectual property"
    ],
    "answer": 3,
    "explain_zh": "依 5.1.1 原文，「Vague intellectual property（模糊的智慧財產權）」明確指出授權協議不明的 AI 工具會讓使用者面臨智財爭議，特別是未經適當授權處理受著作權保護的資料時。",
    "explain_en": "Per 5.1.1, unauthorized processing of copyrighted data under unclear licensing is categorized under 'Vague intellectual property'."
  },
  {
    "id": "WG-CH5-26",
    "chapter": 5,
    "lo": "GenAI-5.1.2",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "在實施 LLM 驅動的測試做法時，為什麼高品質的輸入資料很重要？",
    "prompt_en": "Why is high-quality input data important when implementing an LLM-powered testing approach?",
    "options_zh": [
      "好資料會跑得比較快、錯誤較少",
      "它能產出可靠的結果",
      "它能建立盡可能最大的資料集",
      "它能確保存取受保護且只限正確使用者"
    ],
    "options_en": [
      "It will be faster with good data that produces fewer errors",
      "It will produce reliable results",
      "It will allow the largest possible data set to be built",
      "It will ensure access is protected and limited to only the correct users"
    ],
    "answer": 1,
    "explain_zh": "依 5.1.2（與 2.2 開頭），高品質輸入資料是讓 LLM 產生有意義、可靠且可信測試結果的關鍵。",
    "explain_en": "Per 5.1.2, high-quality input data is essential so the LLM produces reliable, trustworthy test results."
  },
  {
    "id": "WG-CH5-27",
    "chapter": 5,
    "lo": "GenAI-5.1.3",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "你正在說服主管 GenAI 工具能協助撰寫測試報告。主管覺得找實習生寫可能比導入新工具更快，而你有信心工具能寫得更快、更準確，釋出寶貴的測試時間。為了證明你是對的，你應該評估 LLM 的哪一項重要能力？",
    "prompt_en": "You are working to convince your manager that a GenAI tool would be helpful in generating test reports. One of his issues is that he feels he could hire interns to write the test reports, and that would be faster than incorporating a new tool. You are sure that it will be able to write the reports faster and more accurately, freeing critical testing time. What is an important capability of the LLM that you should evaluate to be sure it will prove you right?",
    "options_zh": [
      "模型效能（Model performance）",
      "微調潛力",
      "直接成本",
      "社群與支援"
    ],
    "options_en": [
      "Model performance",
      "Fine-tuning potential",
      "Direct cost",
      "Community and support"
    ],
    "answer": 0,
    "explain_zh": "依 5.1.3，主管質疑的是速度與準確度，因此應優先評估「模型效能（Model performance）」，以測試任務專屬基準驗證工具確實能寫得更快更準。",
    "explain_en": "Per 5.1.3, proving the LLM writes test reports faster and more accurately requires evaluating Model performance on relevant test tasks."
  },
  {
    "id": "WG-CH5-28",
    "chapter": 5,
    "lo": "GenAI-5.1.4",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "測試組織導入 GenAI 的第一個關鍵階段是什麼？",
    "prompt_en": "What is the first key phase when adopting GenAI into the test organization?",
    "options_zh": [
      "探索（Discovery）",
      "啟動與訓練",
      "使用定義",
      "開發運用與迭代"
    ],
    "options_en": [
      "Discovery",
      "Initiation and Training",
      "Usage Definition",
      "Exploitation and Iteration"
    ],
    "answer": 0,
    "explain_zh": "依 5.1.4，導入 GenAI 的三個關鍵階段依序是：1. 探索（Discovery）、2. 啟動與使用定義（Initiation and usage definition）、3. 運用與迭代（Utilization and iteration）。",
    "explain_en": "Per 5.1.4, the three phases are (1) Discovery, (2) Initiation and usage definition, and (3) Utilization and iteration."
  },
  {
    "id": "WG-CH5-29",
    "chapter": 5,
    "lo": "GenAI-5.2.1",
    "tag": "K2",
    "kLevel": "K2",
    "source": "wayground",
    "prompt_zh": "為什麼測試人員需要了解「提示詞工程（prompt engineering）」才能有效與 GenAI 合作？",
    "prompt_en": "Why does a tester need to understand “prompt engineering” in order to work effectively with GenAI?",
    "options_zh": [
      "因為這樣能更了解神經網路的內部層級",
      "因為他們需要了解哪些使用者提示詞需要測試以及各自的相對風險",
      "因為他們會被要求根據 AI 設計的 UI 產生新的使用者提示詞",
      "因為他們需要設計並優化輸入提示詞來引導 LLM"
    ],
    "options_en": [
      "Because they will have a better grasp of the internal layers of the neural network",
      "Because they need to understand what user prompts will need to be tested and the relative risk of each",
      "Because they will be asked to generate new user prompts based on the AI-designed UI",
      "Because they will need to design and refine the input prompts to guide the LLM"
    ],
    "answer": 3,
    "explain_zh": "依 5.2.1，測試人員必須掌握提示詞工程與提示詞優化技巧，才能設計並調整輸入提示詞，有效引導 LLM 產出符合測試目標的結果。",
    "explain_en": "Per 5.2.1, testers need prompt engineering skills to design and refine input prompts that effectively guide the LLM."
  },
  {
    "id": "WG-CH5-30",
    "chapter": 5,
    "lo": "GenAI-5.2.2",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "與測試團隊舉行 GenAI 訓練與交流會議時，哪一項是重要的學習方法？",
    "prompt_en": "When conducting GenAI training meetings with the testing team, what is an important learning method?",
    "options_zh": [
      "討論遇到的挑戰與解決方案",
      "點出團隊中誰用了錯誤的提示詞",
      "處理 AI 輸出以更深入分析手動測試缺口",
      "推廣 AI 方法並提名「每週 AI 冠軍」"
    ],
    "options_en": [
      "Discussing challenges and their resolutions",
      "Highlighting erroneous prompts used within the team",
      "Processing AI outputs to better analyze manual testing gaps",
      "Promoting the use of AI methods and nominating an “AI champion of the week”"
    ],
    "answer": 0,
    "explain_zh": "依 5.2.2 原文，團隊與內部實務社群透過定期會議展示成功應用、討論挑戰與解決方式、並持續精進最佳實務。",
    "explain_en": "Per 5.2.2, regular team and community-of-practice meetings focus on highlighting successful applications, discussing challenges and resolutions, and refining best practices."
  },
  {
    "id": "WG-CH5-31",
    "chapter": 5,
    "lo": "GenAI-5.2.3",
    "tag": "K1",
    "kLevel": "K1",
    "source": "wayground",
    "prompt_zh": "通常由誰負責確保測試團隊同時維持傳統測試能力與 AI 素養？",
    "prompt_en": "Who is usually responsible for ensuring that test teams maintain both traditional testing competencies and AI literacy?",
    "options_zh": [
      "每位測試人員",
      "資深測試人員",
      "測試經理（The test manager）",
      "AI 大師（The AI master）"
    ],
    "options_en": [
      "Each tester",
      "The senior testers",
      "The test manager",
      "The AI master"
    ],
    "answer": 2,
    "explain_zh": "依 5.2.3 原文，測試經理（test manager）的職責之一就是確保測試團隊同時維持傳統測試專業能力與 AI 素養。",
    "explain_en": "Per 5.2.3, test managers are responsible for ensuring their test teams maintain both traditional testing competencies and AI literacy."
  }
];
