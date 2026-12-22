/**
 * ISTQB 8-day sprint reading materials — English edition
 * Mirrors the Traditional Chinese readings: objectives, concepts, cases, and practice.
 */

window.ISTQB_SPRINT_READINGS_EN = {
  days: {
    1: {
      title: "AI spectrum, LLM basics, and testing application types",
      intro: "Day 1 builds a shared vocabulary: distinguish symbolic AI, classical machine learning, deep learning, and generative AI, and understand why an LLM can look plausible without being correct. Fintech QA maps these ideas to identity checks, customer-service dialogue, document recognition, and draft test generation.",
      objectives: [
        "Distinguish the four AI types and explain where the rules come from",
        "Explain tokenization, embeddings, Transformers, context windows, and non-determinism",
        "Compare when to use foundation, instruction-tuned, and reasoning LLMs",
        "Give examples of LLM capabilities for test tasks, and the difference between chatbots and API applications"
      ]
    },
    2: {
      title: "Structured prompts and core prompting techniques",
      intro: "Day 2 moves from “I can use ChatGPT” to “I can reliably produce reviewable testware.” Focus on the six prompt components, prompt chaining, few-shot prompting, meta prompting, and the split between system and user prompts.",
      objectives: [
        "Write a prompt that includes role, context, instruction, input, constraints, and output format",
        "Differentiate prompt chaining, few-shot prompting, and meta prompting",
        "Explain how a system prompt fixes team rules while a user prompt carries the current task"
      ]
    },
    3: {
      title: "Test analysis, test design, and automated regression",
      intro: "Day 3 connects GenAI to the front of the test lifecycle: derive test conditions from requirements, turn them into cases and data, then help maintain the regression suite. Financial scenarios emphasize de-identification, amount calculation, and exception flows.",
      objectives: [
        "Use GenAI to support test analysis and prioritize test conditions by risk",
        "Turn test conditions into executable test cases and synthetic test data",
        "Explain how GenAI supports regression testing and why human review cannot be skipped"
      ]
    },
    4: {
      title: "Test monitoring, technique selection, and output evaluation",
      intro: "Day 4 adds test management and quality metrics: how GenAI can summarize progress, how to choose a prompting technique for the task, and how to judge output with accuracy, recall, and execution success.",
      objectives: [
        "Explain GenAI uses in test monitoring and test control",
        "Choose prompt chaining, few-shot, or meta prompting based on the task",
        "Evaluate GenAI test output with a set of metrics and iteratively refine the prompt"
      ]
    },
    5: {
      title: "Hallucinations, reasoning errors, bias, and non-determinism",
      intro: "Day 5 focuses on four ways GenAI can throw testing off course. Financial QA should treat a confident model statement as a signal to verify, not as a conclusion.",
      objectives: [
        "Recall the definitions of hallucination, reasoning error, and bias",
        "Identify these three problems in LLM output",
        "List mitigation techniques and explain the effect of lowering temperature and setting a random seed"
      ]
    },
    6: {
      title: "Privacy, security, energy use, and AI regulatory frameworks",
      intro: "Day 6 expands risk from model output to data, systems, and governance. When a financial institution adopts GenAI, test data, prompt logs, and vendor environments all belong in the checklist.",
      objectives: [
        "Explain the main privacy and security risks of using GenAI",
        "Give examples of context manipulation, request manipulation, data poisoning, and malicious code generation",
        "List privacy protection strategies and recall common AI regulation and standard examples"
      ]
    },
    7: {
      title: "Test infrastructure, RAG, agents, fine-tuning, and LLMOps",
      intro: "Day 7 moves from a single conversation to operable test infrastructure. Focus on how front end, back end, and model connect; how RAG cites internal knowledge; how agents call tools; and the trade-offs of fine-tuning and LLMOps.",
      objectives: [
        "Describe the key components of LLM-powered test infrastructure",
        "Summarize RAG preprocessing and the retrieval-then-generation steps",
        "Explain the roles of agents, fine-tuning, and LLMOps in a test organization"
      ]
    },
    8: {
      title: "Organizational adoption, capability building, and review",
      intro: "The last day brings technical skills back to the organization: avoid shadow AI, define a test strategy, select models, plan adoption phases, and complete cross-chapter review plus a mock exam.",
      objectives: [
        "Recall the three categories of shadow AI risk",
        "Explain GenAI test strategy, model selection, and adoption phases",
        "Describe how tester and test manager responsibilities shift",
        "Complete the review and run a cross-chapter practice exam"
      ]
    }
  },

  extras: {
    8: [
      {
        id: "day8-review",
        title: "Review and mock exam guide",
        k: "Review",
        lo: "Cross-chapter integration",
        summary: "Connect the ideas from Day 1 through Day 7 into one fintech QA workflow, then prepare to take a cross-chapter practice exam in the question bank.",
        objectives: [
          "Restate the core theme of the eight-day sprint in your own words",
          "Map prompting, risk mitigation, and organizational adoption onto the same test flow",
          "Complete one cross-chapter practice exam and reread the sections that match missed questions"
        ],
        concepts: [
          "First decide whether the task is analysis, design, execution, monitoring, or organizational adoption, then choose the model and prompting technique.",
          "Any GenAI output that will enter formal testware needs fact checking, logic checking, format alignment, and compliance review.",
          "The minimum bar in finance is: do not send real customer data to unapproved tools, and do not let a model make the final credit or claims decision.",
          "The mock exam is not about memorizing answers; it is about finding gaps in K1 recall, K2 understanding, and K3 application."
        ],
        caseTitle: "Sprint checks in the week before go-live",
        caseBody: "A payments team is preparing to introduce a GenAI test assistant into regression testing. QA first uses the Day 2 structured prompt to draft cases, then applies the Day 5 hallucination checks to amounts and exception flows, and finally uses the Day 6 data-minimization rule to confirm the prompt contains no real card numbers. The Day 8 mock exam confirms that team members can explain why those steps cannot be skipped.",
        checkpoints: [
          "Can you state LLM non-determinism, the two RAG steps, and the three shadow AI risks without notes?",
          "Can you write a complete prompt skeleton for “use GenAI to generate transfer-limit test cases”?",
          "Can you name at least three financial test-data fields that must not be pasted into an external model?",
          "Is mock-exam accuracy at least 70%, and have missed questions been reread in the matching sections?"
        ],
        practice: "Spend 20 minutes rereading the sections that match this week’s missed questions, then open Question Bank and answer a cross-chapter set. Afterward, copy each miss into three columns: what the question asked, the correct idea, and what you originally thought."
      }
    ]
  },

  sections: {
    "1.1.1": {
      objectives: [
        "Recall the differences among symbolic AI, classical machine learning, deep learning, and generative AI",
        "Decide whether a rule engine or model inference in a financial system is closer to which AI type"
      ],
      concepts: [
        "Symbolic AI uses human-written rules and fits clearly defined checks, such as blocking a transfer above a limit.",
        "Classical machine learning learns patterns from tabular data and is common in fraud scores and credit risk.",
        "Deep learning uses multi-layer neural networks to learn features and suits images, speech, and complex text.",
        "Generative AI produces new content from learned patterns, such as draft test cases, defect summaries, or service replies."
      ],
      caseTitle: "Rule engines and GenAI in the same account-opening flow",
      caseBody: "In digital account opening, age and ID format are still checked by a rule engine; a machine-learning model calculates the risk score; customer-service summaries and draft test cases go to generative AI. If QA mixes the three layers, the wrong test method follows: rules need boundary values, models need data-distribution checks, and GenAI needs hallucination and prompt-stability checks.",
      checkpoints: [
        "Are the decision rules written by people, or learned from data?",
        "Is the output a class/score, or newly generated text or images?",
        "When it fails, should you inspect the rule version, training data, or the prompt and model version?"
      ],
      practice: "Pick three product features and label each as symbolic AI, machine/deep learning, or generative AI, then write the single most important test focus for each."
    },
    "1.1.2": {
      objectives: [
        "Explain how an LLM turns text into tokens and vectors before predicting the next token",
        "Explain why output can be fluent but incorrect, and the limits of the context window"
      ],
      concepts: [
        "Tokenization splits a sentence into units the model can process; different splits can change understanding.",
        "Embeddings place similar meanings close together in vector space, and the model reasons from that representation.",
        "Transformer attention can look at surrounding context, but it is still limited by context-window length.",
        "An LLM generates text probabilistically, so the same prompt can yield different answers. That is non-determinism."
      ],
      caseTitle: "A long product specification gets truncated",
      caseBody: "QA pasted a 40-page payment API specification into a model and asked for test conditions. The model returned a list that looked complete but omitted refund and reconciliation rules from the later pages. The model did not “choose to skip” them; the context window could not hold the full input, so those conditions were never seen.",
      checkpoints: [
        "Does the input exceed the length the model can handle? Were important rules truncated?",
        "If you rerun the same prompt twice, are the key test conditions consistent?",
        "Can proper nouns, error codes, and amount formulas be traced back to the original specification?"
      ],
      practice: "Take a long requirement, first send the whole document, then send only the three paragraphs about refunds. Compare which items each run missed."
    },
    "1.1.3": {
      objectives: [
        "Distinguish foundation, instruction-tuned, and reasoning LLMs",
        "Choose a more suitable model type based on test-task complexity"
      ],
      concepts: [
        "A foundation LLM is good at continuing text, but may not follow “list the test cases in a table.”",
        "An instruction-tuned LLM follows role, format, and constraints more reliably and fits everyday test documents.",
        "A reasoning LLM is better at multi-step logic such as interest calculation, permission matrices, or state transitions.",
        "A stronger model is not automatically the right model; cost, latency, and where data is processed also matter."
      ],
      caseTitle: "Using the wrong model for a fee calculation",
      caseBody: "The team asked a general chat model, “What is the fee for this cross-border remittance?” The model returned a plausible number without breaking down tiers, intermediary-bank fees, or the FX timestamp. After switching to a model better at stepwise reasoning and requiring the formula first, the missing intermediary fee appeared.",
      checkpoints: [
        "Is the task rewriting text, following a fixed format, or requiring multi-step reasoning?",
        "Did you ask the model to list steps before giving a conclusion?",
        "Have you compared stability and cost across at least two models for the same task?"
      ],
      practice: "Prepare an “can this account still transfer after a freeze?” scenario. Ask once with a short instruction and once with a stepwise reasoning instruction, then compare completeness."
    },
    "1.1.4": {
      objectives: [
        "Explain which data types multimodal LLMs and vision-language models can handle",
        "Write an executable test prompt for a screen or document image"
      ],
      concepts: [
        "Multimodal models can process text, images, audio, or video together.",
        "Vision-language models are suited to comparing app screenshots and wireframes with the expected UI.",
        "ID capture, receipt recognition, and accessibility contrast in a finance app may all use image understanding.",
        "Image quality, lighting, occlusion, and personal-data masking all affect the judgment, so test data must cover those variables."
      ],
      caseTitle: "Reviewing a mobile-banking transfer confirmation screenshot",
      caseBody: "QA uploaded a transfer confirmation screenshot and asked the model to check whether the payee account was masked, the amount included a currency, and the confirm button was recognizable. The model caught an unmasked account number, but treated grey helper text in dark mode as missing. Vision models can do a first scan; a person still has to compare against the design.",
      checkpoints: [
        "Does the prompt provide both the screen and the expected rules?",
        "Do the screenshots include dark mode, enlarged type, and error states?",
        "Can every UI issue the model reports be reproduced on a real device?"
      ],
      practice: "Capture a login or transfer screen, write a prompt asking for five visible acceptance checks, then manually confirm which ones are real issues."
    },
    "1.2.1": {
      objectives: [
        "Give examples of the seven LLM capability areas for test tasks",
        "Decide which capabilities are suitable for drafts and which must be finalized by a person"
      ],
      concepts: [
        "An LLM can help improve requirements and generate test conditions, cases, data, and scripts.",
        "It can also help analyze failures, group defect patterns, and draft test reports.",
        "All of these capabilities assume a clear input; when the specification is vague, the model fills gaps with complete-sounding sentences.",
        "Financial QA should treat the model as an accelerator. Final risk judgment and release responsibility stay with people."
      ],
      caseTitle: "Generating a first draft of test cases from a user story",
      caseBody: "A product manager wrote “users can set a daily transfer limit.” The model quickly produced normal setup, over-limit, and cancel cases, but missed “the limit is lower than an already scheduled transfer” and “the reset timezone across midnight.” After QA added those two points back into the requirement and generated again, coverage improved clearly.",
      checkpoints: [
        "Does the output cover normal, boundary, exception, and permission scenarios?",
        "Does the test data use synthetic values rather than real customer data?",
        "Can the expected results suggested by the model be traced to a requirement or rule?"
      ],
      practice: "Pick a real user story, list test conditions yourself, then ask the model to list them, and compare what each side missed."
    },
    "1.2.2": {
      objectives: [
        "Compare AI chatbots with LLM-powered testing applications",
        "Choose conversational exploration or API-integrated automation based on the task"
      ],
      concepts: [
        "Chatbots suit exploration, Q&A, and one-off drafts; the barrier is low and non-technical colleagues can use them.",
        "LLM-powered testing applications connect through APIs, which makes fixed formats, records, and process integration easier.",
        "Both need prompt engineering; the difference is repeatability, access control, and audit trail.",
        "Financial institutions usually put formal output in a controlled tool, not a personal chat window."
      ],
      caseTitle: "A personal chat window versus a team test assistant",
      caseBody: "A colleague pasted a defect ticket into a public chatbot for a summary. The ticket contained a customer name and the last four digits of an account. The team later switched to an internal test assistant: the system prompt fixed “do not restate personal data,” and users pasted only de-identified steps. It is still an LLM; the risk difference is integration style and data boundary.",
      checkpoints: [
        "Does this task need to run repeatedly and leave a record?",
        "Has the tool been approved by security and compliance?",
        "Can the output format enter the existing test-management flow directly?"
      ],
      practice: "List three things you currently do with a chatbot and decide which ones should move to a controlled team tool."
    },
    "2.1.1": {
      objectives: [
        "Name the six components of a prompt used in testing",
        "Rewrite a vague request into a structured prompt"
      ],
      concepts: [
        "Role: ask the model to answer as a senior financial QA, test analyst, or automation engineer.",
        "Context: provide product scope, channel, currency, regulatory limits, and known risks.",
        "Instruction and input: say clearly what to do, and attach the requirement, screen, or error message.",
        "Constraints and output format: forbid invented content and specify table columns or Gherkin."
      ],
      caseTitle: "Turning “help me write tests” into a reviewable prompt",
      caseBody: "The original request was only “help me write transfer tests.” After rewriting: the role is payments QA; the context is scheduled transfers in corporate online banking; the instruction is to list cases; the input is the limit rules; the constraint is no real account numbers; the output is a table with preconditions, steps, expected results, and risk level. The output became immediately easier to review.",
      checkpoints: [
        "Are all six components present, or is there a reason one is missing?",
        "Do the constraints cover personal data, amount precision, and business rules that must not be invented?",
        "Is the output format something a second person can execute or review directly?"
      ],
      practice: "Split your most recent prompt into the six components, fill any gap, rerun, and compare the difference."
    },
    "2.1.2": {
      objectives: [
        "Differentiate prompt chaining, few-shot prompting, and meta prompting",
        "Choose or combine these techniques for a test task"
      ],
      concepts: [
        "Prompt chaining splits a large task into steps and verifies each step before continuing; it fits high-risk flows.",
        "Few-shot prompting supplies examples so the model imitates an existing case format; zero-shot supplies none.",
        "Meta prompting asks the model to rewrite or check the prompt itself first.",
        "Financial testing often combines all three: meta-prompt to improve the prompt, few-shot to lock the format, then chaining to produce output step by step."
      ],
      caseTitle: "Using prompt chaining on refund rules",
      caseBody: "QA did not ask for “all refund tests” in one shot. The model first extracted the rules, a person confirmed them, then test conditions were generated, and only then were they turned into cases. At each step, vague sentences the model added, such as “refunds are generally allowed,” were removed so errors would not travel forward.",
      checkpoints: [
        "Was the complex task split into verifiable steps?",
        "Do the examples represent the format you actually want, rather than a random web sample?",
        "After a meta-prompt rewrite, does the prompt still keep the original business constraints?"
      ],
      practice: "Pick a cross-system flow and write a three-step chain: extract rules, list conditions, write cases. Check each step by hand before continuing."
    },
    "2.1.3": {
      objectives: [
        "Distinguish system prompts from user prompts",
        "Explain how a team uses a system prompt to lock quality and compliance requirements"
      ],
      concepts: [
        "A system prompt is set by a developer or test lead to fix role, prohibitions, and output rules.",
        "A user prompt is the current task, such as one defect or one requirement.",
        "The model considers both; if the system prompt is weak, one user sentence can override team rules.",
        "A financial system prompt usually includes: do not restate personal data, do not invent regulations, do not give investment advice."
      ],
      caseTitle: "A system prompt that blocks restating sensitive data",
      caseBody: "The internal test assistant’s system prompt says: “If the input contains a full card number, reply that it must be de-identified first, and do not repeat the number.” Even if a user pastes a card number by mistake, later summaries do not write it again. A user prompt cannot provide that control; it belongs at the system layer.",
      checkpoints: [
        "Does the shared team tool have an explicit system prompt?",
        "Does the system prompt cover personal data, confidential information, and prohibited actions?",
        "Do users know which content must not go into the current prompt?"
      ],
      practice: "Draft a system prompt of eight lines or fewer for your test assistant, including role, output format, and two financial-data prohibitions."
    },
    "2.2.1": {
      objectives: [
        "Use GenAI to find and prioritize test conditions from the test basis",
        "Point out requirement defects instead of only rewriting the original text"
      ],
      concepts: [
        "Test analysis turns requirements, specifications, and risks into testable conditions.",
        "GenAI can help find omissions, contradictions, and sentences that cannot be verified.",
        "Priority should follow business risk, such as funds movement, permissions, and regulatory disclosure, not the order the model listed.",
        "Input quality determines output quality; an outdated specification produces outdated conditions."
      ],
      caseTitle: "Finding an untestable “notify as soon as possible” requirement",
      caseBody: "The requirement said “notify the user as soon as possible after an abnormal login.” The model first only rewrote it as a test case. After QA asked which sentences could not be verified, the model pointed out missing notification timing, channel, and retry on failure. Those gaps should go back to product, not be written into cases as if the requirement were already clear.",
      checkpoints: [
        "Did you first list untestable or contradictory requirement sentences?",
        "Are test conditions tagged with risk level and source paragraph?",
        "Do high-risk conditions cover funds, permissions, personal data, and reconciliation?"
      ],
      practice: "Take a requirement and ask the model for two columns: conditions that can be tested now, and sentences that must be clarified first. You decide which items go back."
    },
    "2.2.2": {
      objectives: [
        "Turn test conditions into test cases and test data",
        "Use synthetic data and avoid sending production customer data into the model"
      ],
      concepts: [
        "Test design expands conditions into steps, data, and expected results.",
        "Test implementation prepares the scripts, data, and environment notes needed to execute.",
        "GenAI is suited to drafts and synthetic data, such as fake ID formats and test-account patterns.",
        "Synthetic data still has to follow format rules and boundaries, otherwise you only test fake problems in fake data."
      ],
      caseTitle: "Generating de-identified KYC test data",
      caseBody: "The team needed to test account opening for different nationalities and ID expiry dates. QA asked the model for synthetic names, ID-number patterns, and expiry combinations, and explicitly forbade any real customer likeness. A person then sampled date formats, required fields, and the under-age boundary.",
      checkpoints: [
        "Can every case be traced back to one test condition?",
        "Is the test data synthetic, and does it cover boundary values?",
        "Are expected results specific enough to judge pass or fail?"
      ],
      practice: "Pick three test conditions, ask the model for a case table, and only add the boundary data it missed."
    },
    "2.2.3": {
      objectives: [
        "Explain how GenAI supports automated regression testing",
        "Point out the risk that self-healed scripts still need human confirmation"
      ],
      concepts: [
        "GenAI can help create or update automation scripts, analyze failure causes, and summarize regression reports.",
        "After a UI change, the model may suggest a new locator, but that does not guarantee the business assertion is still correct.",
        "If self-healing only turns the script green again, it may also “fix away” a real defect.",
        "Regression scope should follow change impact, not unlimited expansion by the model."
      ],
      caseTitle: "The self-healing trap after a button rename",
      caseBody: "The transfer confirm button changed from “Confirm” to “Confirm transfer.” After the automation failed, the model suggested a new locator and the rerun passed. QA then found the new screen no longer showed the fee field. If the team had accepted a green script, that display defect would have been dismissed as an environment issue.",
      checkpoints: [
        "After the script is repaired, do business assertions still check amount, status, and permissions?",
        "Does the root cause proposed by the model have log or screenshot evidence?",
        "Is the regression list narrowed to the impact of this change?"
      ],
      practice: "Take a recently failed automation case, ask the model for possible causes, then use logs to verify which one is real."
    },
    "2.2.4": {
      objectives: [
        "Explain how GenAI supports test monitoring and test control",
        "Treat a model summary as decision support, not as an automatic plan change"
      ],
      concepts: [
        "Test monitoring watches progress, defect trends, environment stability, and risk changes.",
        "Test control adjusts priority, schedule, or resources based on monitoring results.",
        "GenAI is good at organizing large unstructured records, such as defect descriptions and daily standup notes.",
        "Changing the test plan still needs the test lead; the model cannot declare the release ready."
      ],
      caseTitle: "Seeing one root cause across defect descriptions",
      caseBody: "In one week the team saw defects titled “balance display delay,” “transfer succeeded but details not updated,” and “reconciliation file missing one record.” The model summarized them as a possible asynchronous posting issue. The test manager moved reconciliation and message-queue tests earlier instead of spreading people evenly across unrelated screens.",
      checkpoints: [
        "Does the summary keep original defect IDs so items can be traced?",
        "Does the priority suggested by the model match funds and customer impact?",
        "Does any schedule or scope change take effect only after the owner confirms it?"
      ],
      practice: "Collect the last 10 defect titles, ask the model to cluster them, then check by hand for items that were merged incorrectly."
    },
    "2.2.5": {
      objectives: [
        "Choose prompt chaining, few-shot, or meta prompting for a given situation",
        "Explain why the same task sometimes needs more than one technique"
      ],
      concepts: [
        "High-risk tasks that need stepwise verification should prefer prompt chaining.",
        "Fixed-format, repetitive tasks such as Gherkin or defect tickets suit few-shot prompting.",
        "When the task is still unclear and the question itself must be framed, start with meta prompting.",
        "A common result of the wrong technique is too much unreviewable output at once, or a format that changes every time."
      ],
      caseTitle: "Same job of writing cases, different techniques",
      caseBody: "“Turn these 20 confirmed conditions into the team’s standard Gherkin” suits few-shot because the format is already fixed. “Find test conditions in a new cross-border payment specification” should start with chaining to extract rules. If the model is asked to write complete cases immediately, it is hard to tell later whether the error was in analysis or design.",
      checkpoints: [
        "Does this task most need consistent format, correct steps, or a clearer question first?",
        "When failure cost is high, did you switch to stepwise verification?",
        "Did you keep the technique and prompt version so the work can be reused?"
      ],
      practice: "Choose one primary prompting technique for each of three tasks, and write one sentence explaining why."
    },
    "2.3.1": {
      objectives: [
        "Explain common metrics for evaluating GenAI test output",
        "Understand that one attractive output is not enough to call a model reliable"
      ],
      concepts: [
        "Accuracy asks whether the result is right overall; precision asks how much of the output is actually useful; recall asks whether required items were missed.",
        "Relevance asks whether the content fits the current situation; diversity asks whether different case types are covered.",
        "Execution success asks whether the output can run as-is; time efficiency asks whether hours were really saved.",
        "Because output is unstable, metrics must be based on repeated samples, not a single demo."
      ],
      caseTitle: "Many cases, but high-risk conditions were missed",
      caseBody: "The model produced 30 transfer cases that looked complete. After mapping them to test conditions, QA found many repeated happy paths and missing “over daily limit” and “payee account already closed.” Counting output volume would suggest high quality; a recall check revealed the gap.",
      checkpoints: [
        "Are you looking at both correctness and omissions, not only length?",
        "Do the samples include different prompts and repeated runs?",
        "Was the time saved later consumed by human correction?"
      ],
      practice: "Take one model-generated case list and count usable cases, incorrect cases, and missed high-risk conditions."
    },
    "2.3.2": {
      objectives: [
        "Give examples of evaluating and iteratively refining prompts",
        "Keep a reusable record of prompt changes"
      ],
      concepts: [
        "Iterative editing changes one variable at a time and watches how the output changes.",
        "A/B testing compares two prompt versions on the same batch of tasks.",
        "Output analysis records error types, such as missed boundaries, wrong format, or invented rules.",
        "When a team shares a prompt library, keep version, applicable scope, and known limits."
      ],
      caseTitle: "Changing only the output format made review faster",
      caseBody: "The first prompt only said “list the test cases,” and the columns changed every time. After the second version locked table columns, review time dropped. The third version added “if the requirement has no expected result, mark it pending confirmation and do not invent a rule,” and invented content also decreased.",
      checkpoints: [
        "Did this change move only one main variable?",
        "Did you compare before and after with the same inputs?",
        "Has an effective prompt been written back into the team template?"
      ],
      practice: "Pick a frequently used prompt and revise it twice. Test each version with the same requirement and note whether error types decreased."
    },
    "3.1.1": {
      objectives: [
        "Recall the definitions of hallucination, reasoning error, and bias",
        "Use financial examples to tell the three problems apart"
      ],
      concepts: [
        "A hallucination is factually wrong or irrelevant content that the model still states with confidence.",
        "A reasoning error is a logic step that does not hold, even if the cited fragments look correct.",
        "Bias is output that systematically favors certain groups, products, or assumptions.",
        "All three can appear together; record them separately so you know whether to add data, change the prompt, or strengthen human review."
      ],
      caseTitle: "Three error types in one claims summary",
      caseBody: "When summarizing claims rules, the model invented a non-existent “auto-approve within three days” (hallucination), then used the wrong day count to compute the deadline (reasoning error), and assumed every applicant used the same account type, ignoring joint accounts (bias). If QA only writes “content is incorrect,” later fixes have no target.",
      checkpoints: [
        "Is this sentence an invented fact, a bad inference, or an unfair default?",
        "Was the error written in a confident tone?",
        "Has it been checked against the original specification or official document?"
      ],
      practice: "Take a model-generated rule summary and label suspicious sentences as hallucination, reasoning error, or bias."
    },
    "3.1.2": {
      objectives: [
        "Identify hallucinations, reasoning errors, and bias in LLM output",
        "Decide from risk whether to use cross-checking, logic review, or live testing"
      ],
      concepts: [
        "Hallucinations can be identified by cross-checking, comparing source documents, or asking a domain expert.",
        "Reasoning errors require walking the logic again and, when needed, recalculating with real data.",
        "Bias checks whether testware covers only the mainstream customer group and ignores underserved or exception channels.",
        "The higher the risk, the less you can pass an item just because it “reads smoothly.”"
      ],
      caseTitle: "Credit-limit advice that only covers payroll accounts",
      caseBody: "Almost every test case the model generated assumed a customer with regular salary deposits. QA found little mention of freelancers, joint accounts, or manual review for a temporary limit increase. This is not necessarily a single hallucinated sentence; the test design was pulled toward the default group in training data or the prompt.",
      checkpoints: [
        "Can key numbers and rules all be found in the source documents?",
        "Can the calculation and process inference be redone?",
        "Do the cases cover different customer groups, channels, and permission roles?"
      ],
      practice: "Take a model-generated case set and mark three colors: no source found, skipped logic step, and customer group too narrow."
    },
    "3.1.3": {
      objectives: [
        "Summarize common techniques for mitigating hallucinations, reasoning errors, and bias",
        "Write those techniques into test prompts and review checklists"
      ],
      concepts: [
        "Provide complete and correct context so the model fills fewer gaps on its own.",
        "Use prompt chaining to split the task and verify each step.",
        "Require a clear data format so the model does not misread fields.",
        "Choose a model that fits the task and compare across models when needed; RAG or fine-tuning can reinforce later."
      ],
      caseTitle: "Give the rule table first, then ask for cases",
      caseBody: "Originally QA only sent “help me test FX reporting,” and the model added many reporting thresholds that do not exist. Later QA attached the internal rule table and required “cite only thresholds in the appendix; if not found, write pending confirmation.” Hallucinations dropped, and remaining issues were easier to see.",
      checkpoints: [
        "Does the prompt attach the necessary rules, rather than only the task name?",
        "Is the model forbidden from filling gaps when data is insufficient?",
        "Has high-risk output been cross-checked by a second person or a second model?"
      ],
      practice: "Rewrite a hallucination-prone prompt as “attach the source + mark pending if not found,” and compare the two outputs."
    },
    "3.1.4": {
      objectives: [
        "Recall ways to mitigate non-deterministic LLM behavior",
        "Explain the effects and limits of lowering temperature and setting a random seed"
      ],
      concepts: [
        "Non-determinism means the same input can produce different output.",
        "Lowering temperature usually makes output more concentrated and stable, but can also reduce variation and exploration.",
        "If the tool supports it, setting a random seed can improve reproducibility.",
        "Even with those settings, full reproduction is not guaranteed; critical tasks still need a verification step."
      ],
      caseTitle: "The same prompt produced two different limit-case sets",
      caseBody: "QA generated daily-limit tests twice with the same prompt. One run included “exactly equal to the limit,” the other did not. The team later fixed a lower temperature in the shared tool and required the output to include a boundary-value list. Stability improved, and a person still checked that required boundaries were present.",
      checkpoints: [
        "Does this task need reproducibility, such as formal regression or audit sampling?",
        "Does the tool allow temperature or seed changes?",
        "Even if output is stable, do you still check that required boundaries appear?"
      ],
      practice: "Run the same prompt three times and record differences. Then lower temperature or add a required list and see whether the differences shrink."
    },
    "3.2.1": {
      objectives: [
        "Explain the main privacy and security risks of using GenAI in testing",
        "Point out possible paths for test-data leakage and for the model being misled"
      ],
      concepts: [
        "Pasting real customer data, internal code, or unpublished defects into an external model can cause leakage.",
        "The organization may not fully control how a vendor stores and uses prompt content.",
        "LLM test infrastructure itself can become an attack surface.",
        "An attacker can mislead the model with malicious input so it produces wrong test conclusions or dangerous scripts."
      ],
      caseTitle: "Uploading a production reconciliation file to find differences",
      caseBody: "To speed up reconciliation testing, someone uploaded a production file containing customer accounts and amounts to an external model. Even if the conversation was deleted later, the data had already left the controlled environment. The correct approach is to de-identify first or use a synthetic reconciliation file, and to process it only in an approved tool.",
      checkpoints: [
        "Does this input contain personal data, accounting data, keys, or unpublished vulnerabilities?",
        "Is the tool on the company approved list?",
        "Do the storage locations of output and conversation logs meet internal rules?"
      ],
      practice: "Review the last three inputs you sent to a model and list any fields that should have been masked or replaced with synthetic data."
    },
    "3.2.2": {
      objectives: [
        "Give examples of context manipulation, request manipulation, data poisoning, and malicious code generation",
        "Map those examples to protection needs of test tools"
      ],
      concepts: [
        "Context manipulation may use very long or special prompts to extract content that should not be disclosed.",
        "Request manipulation can use misleading text or images so the model makes a wrong judgment.",
        "Data poisoning contaminates training or knowledge-base data so later output is skewed.",
        "Malicious code generation tricks the model into writing backdoored or unsafe scripts."
      ],
      caseTitle: "An obsolete operating rule was placed in the knowledge base",
      caseBody: "Someone placed a retired “old remittance limit” document in the internal RAG assistant’s folder. The model later cited the old threshold with confidence when generating test cases. This is not a simple hallucination; the knowledge source was contaminated. QA needs to include knowledge-base version control in the test scope.",
      checkpoints: [
        "Are the internal documents cited by the model the currently effective versions?",
        "Could uploaded images or attachments contain misleading instructions?",
        "Are model-generated scripts security-reviewed before they can run?"
      ],
      practice: "Assume you have a test assistant that reads internal rules. List three abuse or contamination scenarios you would test."
    },
    "3.2.3": {
      objectives: [
        "Summarize mitigation strategies that protect privacy and strengthen security",
        "Explain when security, compliance, or privacy owners should review together"
      ],
      concepts: [
        "Data minimization: provide only the least information needed to finish the task.",
        "Anonymization and pseudonymization: replace identifiable personal data with codes.",
        "Secure storage and transmission, staff training, output review, and regular audits matter as well.",
        "High-risk adoption should be reviewed by security, compliance, and the system owner, not decided by a single QA."
      ],
      caseTitle: "Minimum disclosure in defect reproduction steps",
      caseBody: "The team rule is: when asking a model to analyze a defect, provide only the system code, error message, and de-identified steps. Customer names become “Customer A,” and accounts keep only the last three digits. Analysis quality barely changed, but the leakage surface shrank sharply.",
      checkpoints: [
        "Did you first ask “if we withhold this field, can the task still be completed?”",
        "Was the output checked again for restored masked data?",
        "Before a new tool goes live, were permissions, logging, and retention confirmed?"
      ],
      practice: "De-identify a real defect ticket and confirm the model can still understand the problem, with no directly identifying data left in the text."
    },
    "3.3.1": {
      objectives: [
        "Explain how task characteristics and usage patterns affect GenAI energy consumption",
        "Propose testing practices that reduce unnecessary model calls"
      ],
      concepts: [
        "The more complex the task, the more frequent the calls, and the larger the model, the higher the energy use usually is.",
        "Generating images usually consumes more energy than generating text.",
        "Unlimited reruns and repeatedly pasting long documents amplify both cost and environmental impact.",
        "A test team can use a smaller model for drafts and upgrade to a larger model only when needed."
      ],
      caseTitle: "Wasteful reruns during regression",
      caseBody: "A pipeline asked a large model to rewrite every test summary on every commit, even when the change was only wording. Later it called the model only when requirements or cases changed, and used a smaller model for drafts. Quality did not drop, and call volume fell clearly.",
      checkpoints: [
        "Is this call truly necessary, or can the previous result be reused?",
        "Can a smaller model or a rule script finish the job first?",
        "Are you avoiding repeatedly sending an untrimmed full document into the model?"
      ],
      practice: "Inventory a test flow that calls a model and mark steps that could use cache, sampling, or a smaller model."
    },
    "3.4.1": {
      objectives: [
        "Recall examples of regulations, standards, and frameworks related to GenAI",
        "Explain how those frameworks remind test teams to watch risk and governance"
      ],
      concepts: [
        "ISO/IEC 42001 focuses on AI management systems and how an organization governs AI.",
        "ISO/IEC 23053 provides a lifecycle framework for AI systems.",
        "The EU AI Act manages by risk class; the NIST AI RMF emphasizes govern, map, measure, and manage.",
        "Regulations change, so the test strategy should keep a tracking mechanism rather than treating one memorization pass as finished."
      ],
      caseTitle: "Turning a framework question into a test question",
      caseBody: "A compliance colleague asked whether the model counted as high risk. QA did not give a legal conclusion. Instead they collected testable facts: whether the model affects customer rights, whether it uses personal data, whether output is explainable, and whether a person reviews failures. Those facts help the organization map to internal governance requirements.",
      checkpoints: [
        "Does the team know which internal and external requirements currently apply to the product?",
        "Can test records explain data sources, human review, and monitoring?",
        "Is someone responsible for tracking regulation and standard updates?"
      ],
      practice: "Write one sentence for each of four framework names: “this reminds the test team to look more closely at ___.” You do not need to memorize clause details."
    },
    "4.1.1": {
      objectives: [
        "Explain the front-end, back-end, and model roles in LLM-powered test infrastructure",
        "Explain why the back end must integrate multiple data sources and post-process output"
      ],
      concepts: [
        "The front end lets testers enter tasks and view results.",
        "The back end handles login, permissions, data retrieval, prompt assembly, and model calls.",
        "The model may be an external API or an internally deployed system.",
        "The back end often connects both a relational database and a vector database, and turns raw model output into a reviewable format."
      ],
      caseTitle: "Why a test assistant cannot be only a chat box",
      caseBody: "The first version was only a chat box. Everyone pasted a different specification version, and nobody recorded who generated which cases and when. The second version added login, project permissions, specification versions, and saved output, so GenAI results could enter the formal test record.",
      checkpoints: [
        "Who can call this tool? Which project data can they see?",
        "Is the prompt assembled in the front end, or by the back end according to permissions?",
        "Is raw model output checked for format and scanned for sensitive data?"
      ],
      practice: "Draw the three layers of your ideal test assistant: front end, back end, and model/database, and mark the two interfaces that most need testing."
    },
    "4.1.2": {
      objectives: [
        "Summarize RAG preprocessing and the retrieval and generation steps",
        "Explain how RAG lets a test task cite internal enterprise knowledge"
      ],
      concepts: [
        "Preprocessing splits documents into suitable chunks, turns them into embeddings, and stores them in a vector database.",
        "Retrieval finds chunks related to the question by semantic similarity.",
        "Generation sends the retrieved results together with the question to the model to produce an answer or testware.",
        "RAG quality depends on chunking, permissions, versions, and whether retrieval found the right data, not only on the model."
      ],
      caseTitle: "Retrieval returned an old API specification",
      caseBody: "The test assistant was asked “how long until a refund is posted?” RAG retrieved an old specification that said T+3; the current specification is T+1. The model generated test cases from the retrieved text, and the whole batch of expected results was wrong. QA therefore made “cited document version” a required RAG test check.",
      checkpoints: [
        "Does the knowledge base contain only currently effective documents?",
        "Does the answer cite source and version?",
        "When retrieval finds nothing, does the model admit it does not know instead of filling the gap?"
      ],
      practice: "Design three RAG tests: the correct document is found, only an outdated document is found, and nothing is found. Write the expected behavior for each."
    },
    "4.1.3": {
      objectives: [
        "Explain how LLM-powered agents perform actions through tools",
        "Explain the differences among autonomous agents, semi-autonomous agents, and multi-agent collaboration"
      ],
      concepts: [
        "An agent does more than answer questions; it can call predefined tools, such as searching a case library or opening a defect.",
        "An autonomous agent can run actions in sequence; a semi-autonomous agent needs human confirmation at key steps.",
        "A multi-agent setup divides work, for example one agent analyzes requirements and another generates cases.",
        "Agents still have hallucination and privilege risks; high-risk actions should keep a human gate or automatic verification."
      ],
      caseTitle: "The risk of an agent closing defect tickets directly",
      caseBody: "A team let an agent close defects automatically after a rerun passed. One environment false positive caused the agent to close a funds defect that was still reproducible. The flow later became semi-autonomous: the agent may only recommend closure, and a tester confirms the evidence before it takes effect.",
      checkpoints: [
        "Which tools is the agent allowed to call? Does it have write or delete permission?",
        "Is human confirmation required before a key action?",
        "If the agent fails or retries, will it create duplicate records?"
      ],
      practice: "List five tools a test agent might have, and mark which ones must be semi-autonomous."
    },
    "4.2.1": {
      objectives: [
        "Explain why a language model may be fine-tuned for a test task",
        "Explain challenges such as overfitting, opacity, and data quality"
      ],
      concepts: [
        "Fine-tuning retrains a model on domain data so output better matches organizational format or terminology.",
        "It fits tasks that already have many high-quality examples and that prompts still cannot achieve stably.",
        "If training data is biased or wrong, the model learns those problems.",
        "Overfitting makes the model imitate old cases and perform worse when new product rules appear."
      ],
      caseTitle: "After fine-tuning on old cases, the model cannot test a new payment method",
      caseBody: "The team fine-tuned a model on two years of card-payment cases, and the output format was very tidy. After account-based payments went live, the model still wrote card-authorization steps and missed account debit and returned remittance. That is a signal that the training data was too specialized.",
      checkpoints: [
        "Does the fine-tuning data cover the new situations the team will face?",
        "Is there a held-out case set that was not used in training?",
        "Can fine-tuned output still be explained and sampled by a person?"
      ],
      practice: "Decide whether a task should first improve the prompt, switch to RAG, or consider fine-tuning, and write the reason."
    },
    "4.2.2": {
      objectives: [
        "Explain the role of LLMOps in deploying and managing LLMs used for testing",
        "Compare chatbots, off-the-shelf test tools, and in-house tools"
      ],
      concepts: [
        "LLMOps covers development, deployment, monitoring, versioning, and operations, not only putting a model online.",
        "Three common approaches are using a chatbot, using a test tool with GenAI capability, and building in-house.",
        "The three approaches can coexist and can also be combined with RAG or fine-tuning.",
        "Whichever approach is used, permissions, logs, cost, model version, and failure monitoring still have to be handled."
      ],
      caseTitle: "Case style changed after a quiet model upgrade",
      caseBody: "After a vendor updated the model, a previously stable case generator started omitting preconditions. Because the team did not record the model version and did not regress a golden prompt set, the problem was found only at review. The value of LLMOps is making that kind of change detectable.",
      checkpoints: [
        "Do you record the model and prompt versions currently in use?",
        "After a model or tool update, do you rerun a baseline task set?",
        "Is someone monitoring cost, latency, and error rate?"
      ],
      practice: "For a GenAI test tool you might adopt, write three operations metrics to review every week after go-live."
    },
    "5.1.1": {
      objectives: [
        "Recall the definition of shadow AI and its three risk categories",
        "Give examples of shadow AI that can appear in financial testing"
      ],
      concepts: [
        "Shadow AI is the use of GenAI tools without formal approval or supervision.",
        "The first risk category is information-security and data-privacy weakness.",
        "The second risk category is regulatory compliance and supervisory issues.",
        "The third risk category is intellectual property and unclear ownership of output. A formal strategy helps reduce these risks."
      ],
      caseTitle: "Using a personal account to organize formal defects",
      caseBody: "During a crunch, someone used a personal chatbot to compile the weekly defect report, including unpublished vulnerabilities and customer impact. The report was finished faster, but the data had entered an unapproved service. That is classic shadow AI: efficiency looks higher, and governance is fully out of control.",
      checkpoints: [
        "Do team members clearly know which tools may be used and which may not?",
        "When an unapproved tool is found, is there a reporting path and an alternative?",
        "Is the official tool usable enough that people do not look elsewhere in private?"
      ],
      practice: "Anonymously inventory three possible shadow-AI uses in your own work or the team, and write a safer alternative for each."
    },
    "5.1.2": {
      objectives: [
        "Explain the key aspects of defining a GenAI strategy for software testing",
        "Turn strategy aspects into executable team rules"
      ],
      concepts: [
        "First define measurable test goals, such as shorter case-design time or better defect-summary quality.",
        "Choose a suitable model that can integrate with existing tools.",
        "Treat input-data quality and security seriously, and provide training.",
        "Collect metrics, and set sensitive-data rules, transparency requirements, and output-review gates."
      ],
      caseTitle: "Write the strategy before buying tools",
      caseBody: "A team bought several GenAI testing plugins first, then discovered nobody had defined success criteria or decided whether output should enter the formal case library. After writing the strategy, they kept only one approved tool and required QA review before an AI draft could be stored.",
      checkpoints: [
        "Are the goals measurable, rather than only “adopt AI”?",
        "Is it defined which outputs may enter the formal process?",
        "Are there training and review mechanisms, rather than only issuing accounts?"
      ],
      practice: "Write a minimum GenAI test strategy for your team in six bullets: goals, tools, data, training, metrics, and review."
    },
    "5.1.3": {
      objectives: [
        "Summarize the key criteria for selecting an LLM or SLM",
        "Explain for a test task why the largest model is not always the right choice"
      ],
      concepts: [
        "Model performance should be evaluated with the organization’s own tasks and metrics.",
        "Fine-tuning potential determines whether the model can later adapt to internal format and domain language.",
        "Recurring cost includes licensing, inference, and operations.",
        "Community and support affect how quickly problems are solved; public benchmarks aimed specifically at software testing are still few."
      ],
      caseTitle: "A small model classifies; a large model analyzes",
      caseBody: "Initial defect-severity classification was stable enough on a smaller model; cross-system root-cause analysis went to a larger model. That controlled cost and avoided sending every task to wait on the same expensive model.",
      checkpoints: [
        "Did you compare candidate models with real test tasks, rather than only advertised scores?",
        "Does cost include long-term call volume, not only the price of one call?",
        "Does the vendor provide enough documentation, version notes, and support channels?"
      ],
      practice: "Pick two test tasks and write the criteria you would use to compare models, including at least performance, cost, and support."
    },
    "5.1.4": {
      objectives: [
        "Recall the three phases of GenAI adoption in a test organization",
        "Explain that different uses can be in different phases at the same time"
      ],
      concepts: [
        "The exploration phase focuses on awareness and basic capability.",
        "The initiation and use-definition phase finds real uses and prioritizes them.",
        "The utilization and iteration phase integrates fully and continuously monitors effect and risk.",
        "Adoption should address “will I be replaced?” concerns early, to avoid quiet resistance or shadow use."
      ],
      caseTitle: "Case generation is already iterating; agents are still exploring",
      caseBody: "The team already uses GenAI case generation in daily iteration, while automated ticket opening by a test agent is still a small trial. Applying the same control strength to both would either over-restrict or grant authority too early. Managing by use is more practical.",
      checkpoints: [
        "Is each use closer to exploration, trial, or daily operation?",
        "Are review strength and permissions adjusted by phase?",
        "Is there a channel for colleagues to raise concerns and improvement ideas?"
      ],
      practice: "Place the GenAI uses your team is trying into the three phases, and write the entry conditions for the next phase."
    },
    "5.2.1": {
      objectives: [
        "Explain the core skills testers need to use GenAI effectively",
        "Bring data security and environmental considerations into daily work"
      ],
      concepts: [
        "Testers must be able to evaluate model capability instead of assuming it can do everything.",
        "Prompt optimization and output review become as basic as test design.",
        "Testers must understand hallucination, privacy, and security risks, and know how to mitigate them.",
        "Clean data before sharing testware with a model, and choose a model of suitable size."
      ],
      caseTitle: "Knowing how to write a prompt is not enough; you also need to reject output",
      caseBody: "A new QA quickly learned to ask the model for cases, but was not yet used to rejecting drafts. The team later made “find three sentences that cannot be used as-is” a practice exercise, and people started treating model output as a draft to review rather than a finished product.",
      checkpoints: [
        "Can you judge whether this task is suitable to give to a model?",
        "Can you point out errors, omissions, and overreaching content in the output?",
        "Did you minimize and de-identify data before sending it?"
      ],
      practice: "Take a model-generated case and practice writing a rejection: what is wrong, why it is wrong, and what data must be added."
    },
    "5.2.2": {
      objectives: [
        "Recall strategies for building GenAI capability in a test team",
        "Explain the role of hands-on practice, learning paths, and a community of practice"
      ],
      concepts: [
        "Capability building should be hands-on, so members actually operate different models and tools.",
        "A structured learning path is more effective than scattered video sharing.",
        "Prompt patterns can become reusable templates and reduce rewrite cost.",
        "An internal community of practice can regularly share successes, failures, and review standards."
      ],
      caseTitle: "Collecting effective prompts into team templates",
      caseBody: "Originally everyone had a personal “magic prompt,” and quality varied widely. Later the team picked one effective template every two weeks, added applicable scope and failure examples, and stored it in a shared library. Newcomers no longer start from zero, and review standards became more consistent.",
      checkpoints: [
        "Do newcomers have exercises they can follow, not only observation?",
        "Are effective prompts saved, with version and limits labeled?",
        "Does the team regularly share failures, not only successes?"
      ],
      practice: "Turn the test prompt you find most useful into a template, and write the applicable task, required fields, and known limits."
    },
    "5.2.3": {
      objectives: [
        "Describe how test processes and responsibilities shift after GenAI adoption",
        "Explain the new work focus for testers and test managers"
      ],
      concepts: [
        "Testers move from mainly designing and executing by hand to also guiding and reviewing AI output.",
        "New tasks include optimizing prompts, maintaining a prompt library, and deciding which results may enter formal testware.",
        "Test managers need to define an AI test strategy, manage AI risk, and coordinate a mixed team of people and agents.",
        "Testing expertise does not disappear; it puts more weight on risk judgment, evidence, and accountability."
      ],
      caseTitle: "The review gate becomes the new test design",
      caseBody: "After adopting GenAI, the team did not reduce testers. Some time moved from “writing cases from a blank page” to “reviewing model drafts, adding high-risk scenarios, and confirming data compliance.” Defect counts did not fall automatically because output became faster; what fell was repetitive writing time.",
      checkpoints: [
        "Who approves AI output into the formal case library?",
        "Does the test manager track AI-related risk, not only progress?",
        "Does the process still keep a human final judgment on high-risk results?"
      ],
      practice: "Draw the test-process difference before and after adoption, and mark the new review points and owners."
    }
  }
};

(function mergeEnglishSprintReadings() {
  const base = window.ISTQB_SPRINT_READINGS;
  const en = window.ISTQB_SPRINT_READINGS_EN;
  if (!base || !en) return;

  Object.keys(en.days || {}).forEach((day) => {
    if (!base.days[day]) return;
    base.days[day].title_en = en.days[day].title;
    base.days[day].intro_en = en.days[day].intro;
    base.days[day].objectives_en = en.days[day].objectives;
  });

  Object.keys(en.sections || {}).forEach((id) => {
    if (!base.sections[id]) return;
    Object.assign(base.sections[id], {
      objectives_en: en.sections[id].objectives,
      concepts_en: en.sections[id].concepts,
      caseTitle_en: en.sections[id].caseTitle,
      caseBody_en: en.sections[id].caseBody,
      checkpoints_en: en.sections[id].checkpoints,
      practice_en: en.sections[id].practice
    });
  });

  (en.extras?.[8] || []).forEach((extraEn) => {
    const extra = (base.extras?.[8] || []).find((item) => item.id === extraEn.id);
    if (!extra) return;
    extra.title_en = extraEn.title;
    extra.k_en = extraEn.k;
    extra.lo_en = extraEn.lo;
    extra.summary_en = extraEn.summary;
    extra.objectives_en = extraEn.objectives;
    extra.concepts_en = extraEn.concepts;
    extra.caseTitle_en = extraEn.caseTitle;
    extra.caseBody_en = extraEn.caseBody;
    extra.checkpoints_en = extraEn.checkpoints;
    extra.practice_en = extraEn.practice;
  });
})();
