"use strict";

{
  const batch = issues.find(issue => issue.batch === "2026-11-26");
  batch.readingSets = [
    {id:"2026-11-27", title:"Control, Recovery & Tracking", papers:batch.papers.map(p=>p.id), notes:[
      "本组保留 11 月 27 日原有的五篇精读。直接观察：SOLVE、SEEK 研究高层决策如何与低层控制衔接；另外三篇分别改进可微动力学、示范后的强化学习采样和弹性地形迁移。",
      "跨论文判断：同样是闭环，智能体重规划、策略在线采样和物理控制反馈不能用一个成功率指标替代。下列每篇给出各自任务和对照条件。"
    ]},
    {id:"2026-11-28", title:"Agentic Robots: Feedback, Verification & Skills", papers:["2611.34778","2611.33560","2611.33739","2611.34675","2611.34416"], notes:[
      "直接观察：X-Harness 比较执行框架的设计选择，Skeptic 记录动作的实际效果，RegHarness 区分单步提交与跨次技能更新；RoboEvo² 和 CHASE 进一步研究如何利用已验证的执行来训练策略或建立技能。",
      "读法：区分同次任务能否恢复、跨次能否复用、策略权重能否吸收纠错。共享同名基准不等于使用了相同模型、任务划分和统计协议，不能直接按成功率排榜。"
    ]},
    {id:"2026-11-29", title:"Robot RL: Actions, Control & Transfer", papers:["2611.33922","2611.33229","2611.33828","2611.34655","2611.34046"], notes:[
      "直接观察：iMFPO 压低动作生成成本，Effect-Driven Skills 用动作后果划分技能，Pivot Walking 学习全身协调，Nav4Manip 用抓取反馈修正导航终点，Image-Goal Flight 用仿真强化学习完成视觉飞行控制。",
      "读法：仿真内的消融、真机单平台的量化和完整系统泛化是三层不同证据。尤其不要把动作头耗时当整机延迟，或把箱子搬动距离当安全完成率。"
    ]}
  ];
  batch.readingPapers = [
    {
      id:"2611.33560", name:"Skeptic", en:"Skeptic: Grounding Failure Diagnosis for Robot Skill Discovery", titleZh:"Skeptic：用可观测的执行结果诊断机器人技能发现失败",
      authors:["Wenfang Sun","Jianghao Deng","Wenzhe Yin","Yingjun Du","Cees G. M. Snoek"], org:"原文列明的机构包括阿姆斯特丹大学、华南师范大学。", track:"agentic", first:"2026-11-25", keywords:["Agentic Robots","Failure Diagnosis","Skill Discovery"],
      cardSummary:"Skeptic 把实际抓取、位移和终态写进反馈，再用成功回合与独立复现管住共享技能库。冻结同一模型、修改预算不变，80 项 LIBERO-Pro 仿真成功率从 63.4% 提至 78.3%。",
      abstractZh:"程序报错或动作 API 返回完成，并不意味着任务不可行或已经做成。当程序智能体把一次空抓当成抽屉打不开时，错误归因还可能传播到后续任务。Skeptic 不改模型权重，改的是诊断反馈和跨任务入库门槛。",
      why:"已有程序搜索能迭代纠错，但语言模型可能在仍有修改预算时停止，并把猜测写进技能库。论文用同一 Qwen3.8-27B、同一初始库与修改预算，测试把观测和物理推断分开是否更有效。",
      method:"用深度图和本体感知记录动作造成的物体变化与回合终态；执行器返回的状态不是物理事件本身。保留独立复现检查，并新增来源程序必须达到开发任务成功要求的条件，才允许经验晋升为共享技能。创新是让‘诊断失败’与‘记住解决办法’各自受可观测结果约束。",
      result:"LIBERO-Pro 80 项任务、每项 50 个种子，两次独立活动取均值：63.4%→78.3%，提升 14.9 个百分点，95% 置信区间 8.4–21.6 个百分点。Robosuite 7 项任务、每项 100 个种子：35.3%→47.0%。在 60 项消融中，基线 70.1%，单用技能晋升 81.3%，单用事件与终态日志 80.8%，组合 86.9%；误判为不可行的任务每次活动平均由 19.5 降到 8.5。",
      caveat:"只有两个仿真基准和一个正式评估的模型；其他模型在初查中无法跑完原发现循环。Robosuite 螺母装配仍为 0%，不能把日志带来的平均提升外推到所有精细操作。下步可用真机传感噪声测试错误证据进入技能库的频率。",
      metric:"LIBERO-Pro 仿真：78.3% vs 63.4%",
      picture:"https://arxiv.org/html/2611.33560v1/teaser.png", caption:"原文图 1：事件日志区分空抓与抽屉确实被卡住。"
    },
    {
      id:"2611.33739", name:"RegHarness", en:"RegHarness: Regulating What Code-as-Policy Agents Keep from Steps to Skills", titleZh:"RegHarness：分别治理机器人程序的动作提交与技能更新",
      authors:["Shengming Liu","Yunyi Gao","Xinyi Wang","Jianyong Sun","Shuai Wang","Yi Deng","Li Chenye","Mingcai Zhou","Sim Kuan Goh"], org:"原文列明的机构包括厦门大学马来西亚分校、中国科学院自动化研究所及北京中科慧灵机器人科技。", track:"agentic", first:"2026-11-25", keywords:["Agentic Robots","Code-as-Policy","Skill Refinement"],
      cardSummary:"RegHarness 分开控制单步是否提交、失败后改出的技能是否跨次启用。配对 LIBERO-PRO 仿真为 158/180，对 RATs 的 71/180；三项小样本真机任务是 28/45 对 21/45，但真机不具备完整重置回放。",
      abstractZh:"论文把 Code-as-Policy 的改进拆成两层：当次任务用什么证据决定保留一个动作，今后的运行又应该保留哪些技能。实验用同一运行模型比较两层贡献，发现技能修订增益大于单独增加执行治理。",
      why:"执行程序有两类持久化风险：一次误动作被认定为有效进度，或一次未经充分验证的代码修改被后续试验反复复用。直接给智能体增加重试并不能区分这两者。",
      method:"仿真中从重置场景回放已提交动作，候选步骤同时经 RATs 自带验证器和贯穿任务的审计者同意后，由固定规则提交；失败日志则交给编码智能体离线改技能、原语和规则。跨次改动默认关闭，由作者明确启用，因此不能称完全自动上线或真机支持回滚。",
      result:"180 次配对 LIBERO-PRO 仿真，同用 deepseek-flash：RATs 71/180，原生逐步回放 46/180，仅治理 105/180，仅技能修订 135/180，完整 158/180（87.8%）。扩到五个初始状态为 260/300（86.7%）。三项真机任务每项 15 次：28/45 对 21/45；单独的 MolmoSpaces 仿真成功率 72.0%。",
      caveat:"180 次配对试验含用于调试的状态 0（占三分之一），可能放大技能修订的收益；重置回放仅在仿真实现。比起假定实物能重置，更值得单独验证限定恢复动作能否复现这部分增益。",
      metric:"LIBERO-PRO：158/180 vs 71/180；真机：28/45 vs 21/45",
      picture:"https://arxiv.org/html/2611.33739v1/fig1_teaser_v7.png", caption:"原文图 1：同一仿真任务中，抓取失误后的重规划与实际进展。"
    },
    {
      id:"2611.34675", name:"RoboEvo²", en:"RoboEvo²: Recursive Robot Self-Improvement via Harness–Policy Co-Evolution", titleZh:"RoboEvo²：执行框架与机器人策略共同迭代",
      authors:["Chenzhi Liu","Jiehong Lin","Wei Huang","Xuzhao Huang","Haoyuan Li","Yang Zhang","Junchao Huang","Chenyeyang Cai","Bo Wang","Kazuhiro Kosuge","Zhongrui Wang","Xiaojuan Qi"], org:"原文列明的机构包括香港大学、浙江大学、南方科技大学、香港中文大学（深圳）、香港城市大学。", track:"agentic", first:"2026-11-25", keywords:["Agentic Robots","Policy Distillation","Counterfactual Feedback"],
      cardSummary:"RoboEvo² 用低层策略的失败驱动程序智能体找纠错路线，再把通过验证的纠错反哺策略。四项 G1-D 双臂任务各 10 次，单策略 85%，混合执行 95%，200 条遥操作示范训练的基线 80%。",
      abstractZh:"冻结策略之外加一个高层智能体能处理少见失败，但每次都调用推理模型会变慢。RoboEvo² 让智能体收集纠错后再训练低层策略，用更新后的失误分布指导下一轮搜索。",
      why:"单独改执行框架，低层策略不会因一次成功恢复而变强；单独自训练，初始策略又很可能收不到原本不会做的轨迹。论文设计两个方向交替更新并分别评估单策略和混合部署。",
      method:"P2H 用实际失败搜索纯代码、代码加上下文示例以及代码加策略三条执行路线，保留已验证技能、路由和经验。H2P 用成功轨迹监督训练，并比较同一初态的成功纠正和失败行为，做反事实偏好蒸馏。低层习得部分纠错后，高层把预算转向仍失败的场景。",
      result:"LIBERO-PRO 八轮迭代：单策略 11.0%→84.1%，混合 30.4%→90.5%；三轮消融的混合结果为完整 68.3%、固定策略 46.1%、固定执行框架 49.0%。RoboTwin C2R 中初始 2,500 条干净示范加 5,000 条自动验证轨迹达到单策略 77.5%。Unitree G1-D 四项双臂任务每项 10 次：固定框架 47.5%，200 条遥操作示范基线 80.0%，120 条自动轨迹训练的单策略 85.0%，混合 95.0%。",
      caveat:"真机采集失败纠正时有人把场景和机器人近似恢复到动作前状态，但不遥操作纠正；因此不是无人干预的数据闭环。每项 10 次真机试验也不宜外推至未知任务。文中的 API 账单不是 GPU 小时，也不是总训练成本。",
      metric:"LIBERO-PRO 混合 90.5%；G1-D 混合 95.0%",
      picture:"https://arxiv.org/html/2611.34675v1/main_qualitative_real_g1d.png", caption:"原文图 4：G1-D 的真机双臂执行示例；定量对照见表 8。", project:"https://kaiknower.github.io/RoboEvo2/"
    },
    {
      id:"2611.34416", name:"CHASE", en:"CHASE: Curiosity-Guided Skill Acquisition for Embodied Task Execution", titleZh:"CHASE：通过主动取证按需学习机器人技能",
      authors:["Zixuan Wang","Wei Zhang","Chenlei Zhu","Naiyu Chen","Xihua Wang","Jie Chen"], org:"阿尔伯塔大学、哈尔滨工业大学、复旦大学。", track:"agentic", first:"2026-11-25", keywords:["Agentic Robots","Active Perception","Skill Acquisition"],
      cardSummary:"CHASE 分别验证物体是否真的移动、遮挡后的信息是否真的看到，并按需练习缺失技能。240 次仿真/方法的设置中，最难条件跨场景成功率为 50–80%；Split Aloha 真机三类查找/检查任务报告 55–85%。",
      abstractZh:"机器人不能从没有看到目标推断目标不存在。CHASE 把当前世界知识和当前会做的操作分开记录，允许智能体选择有价值的观察、调用技能改变可见性，或在确实缺技能时进入有限的技能学习。",
      why:"固定技能库在物体可见但不会操作、或知道应检查某处但不能打开遮挡时，都会停止。论文检验需要同时解决信息缺口和能力缺口时，主动取证与技能学习能否互相促进。",
      method:"更新场景证据后提出待检验假设，按信息增益、技能潜在复用及成本选择调查动作。缺失技能触发有限探索，收集通过检查的训练片段并用独立配置做准入。执行后分别核查物理状态变化与待验证信息，合格技能才扩充下轮可执行动作集。",
      result:"六个仿真场景，每场景–条件–方法 20 次，总计每种方法 240 次；同时有双重缺口的 T3，方法成功率跨配置 50–80%，仅搜索加学习 45–70%，固定技能搜索 0–10%。合并两类检查后，T3 证据解决率由 70–90% 降到 50–80%。Split Aloha 真机的遮挡硬盘搜索为 60–85%，适配 SSF 为 45–70%；办公室搜索和容器检查分别为 55–80%、55–85%。",
      caveat:"范围是跨配置最小和最大值，不是置信区间。真机执行耗时不含技能训练和准入；原文部分技能获取可达 30–40 分钟。成功查看容器也不等于在真机新学会打开技能。后续应单列首次获取总耗时和冻结复用后的耗时。",
      metric:"双缺口 T3 仿真 50–80%；真机硬盘搜索 60–85%",
      picture:"https://arxiv.org/html/2611.34416v1/curiosity_comparison.png", caption:"原文图 1：先提出位置假设，再验证视野和操作能力；缺失能力进入独立的学习分支。"
    },
    {
      id:"2611.33229", name:"Effect-Driven Skills", en:"Effect-Driven Skill Abstractions for Offline Reinforcement Learning", titleZh:"面向离线强化学习的动作后果驱动技能抽象",
      authors:["Burcu Kilic","David Drexel","Emre Ugur","Justus Piater"], org:"原文列明的机构包括博阿齐奇大学、因斯布鲁克大学和中东技术大学。", track:"rl", first:"2026-11-24", keywords:["Robot RL","Offline RL","Skill Abstraction"],
      cardSummary:"用相异的动作后果而非动作外形来压缩连续动作块。OGBench 的 antmaze-medium-navigate 上，五种子消融为 72±2%，全状态预测量化 27±3%，动作重建量化 21±13%；最困难 stitch 仍为 0%。",
      abstractZh:"长程离线控制常先把连续动作压成离散技能，再用高层策略做选择。论文提出用预计到达的未来状态训练词表，让高层代码代表可达结果，而不是让低层动作相似的样本自然聚类。",
      why:"同样的关节指令从不同初态执行，可能对应不同位移；看起来差异很大的动作也可能达到同一个目标。动作重建误差小不代表产生的技能能覆盖多种目标结果。",
      method:"第一阶段用当前状态和动作块的离散代码预测未来任务相关状态，视觉任务则预测未来观测；第二阶段学连续低层执行器；第三阶段把 GCBC、GCIQL、GCIVL、QRL 等高层方法接成离散动作选择。核心创新是改变量化监督，固定高层策略比较词表本身。",
      result:"OGBench 及 D4RL Kitchen、Push-T 使用离线数据。表 1 在 antmaze-medium-navigate、固定 D-GCBC、5 种子下，成功率均值±标准差为 72±2%，全状态预测 27±3%、单步量化 10±1%、重建量化 21±13%；视觉 antmaze-medium-navigate 为 93±2%，对应可用对照 26±6%、16±6%。困难 antmaze-giant-stitch 四种方法均为 0%。作者报告复现实验总计算量约 2,000 GPU 小时，不是单个策略的训练耗时。",
      caveat:"没有真机定量。状态任务的预测目标由任务成功变量人工指定，不能假定未知任务也能找到同样好的目标；此外动作块和离线数据覆盖限制技能的范围。最难任务的零成功率反映出抽象改善并未解决探索覆盖问题。",
      metric:"antmaze-medium-navigate 仿真：72±2% vs 重建 21±13%",
      picture:"https://arxiv.org/html/2611.33229v1/Stage1_visualization.png", caption:"原文图 3：按技能代码着色的位移分布，对比预测目标与重建量化产生的词表。", project:"https://burcukilic.github.io/projects/effect-driven-skill-abstractions/"
    },
    {
      id:"2611.33828", name:"Pivot Walking", en:"Learning a Whole-Body Pivot-Walking Gait for Heavy-Box Transport with a Humanoid", titleZh:"学习人形机器人全身支点步态以搬运重箱",
      authors:["Rikuto Hidaka","Tsung-Yuan Chen","Kento Kawaharazuka"], org:"东京大学。", track:"rl", first:"2026-11-25", keywords:["Robot RL","Humanoid Control","Sim-to-Real","Contact-Rich Manipulation"],
      cardSummary:"单一强化学习策略同步协调脚步、平衡和推箱，真机用周期相位代替箱体状态。Unitree G1 推动 14.9 kg 箱体，5 次都前进超过 1 m，5 次也都触发底座倾角保护后倒下。",
      abstractZh:"支点步态把箱体重量留在地面上，通过左右交替倾斜、绕底角旋转向前推进。论文试图用一个人形全身策略连续协调脚步和手臂，而不是每次摆箱后完全停下再跨步。",
      why:"设置一个固定的摆动周期，会在真实动作慢于预期时催促策略反向，箱体尚未到位就进入下一步。作者检验跟实际推进绑定的相位能否形成更连续的步态，再将它转换成不需测箱体状态的版本。",
      method:"仿真策略同时优化交替转箱、平衡、前进和步态，通过加重箱体的训练流程适应更高载荷。训练参考相位随箱体推进改变；部署时再微调为仅用机载本体观察和周期时钟的策略。它是强化学习全身协调工作，不是 SuperMimic 的复现或直接后续。",
      result:"14.9 kg 箱、20 秒仿真、128 个初始箱体朝向：推进相位路线前进 4.12 m，没有观测到终止；手设 4 秒时钟为 0.84 m、调快的稳定时钟为 1.51 m。真机 5 次，卷尺测起点至最终静止的位移为 1.93±0.41 m，活动步态 16.2±3.0 秒；5/5 触发倾角保护并在切到被动状态后倒下，2/5 箱子同时翻倒。",
      caveat:"真机只验证短程重复性，不能把箱子前进解释为完成安全搬运。箱底实际支撑角未仪器化；仿真推进相位没有直接部署。后续应把稳定停止和触地状态验证加入成功定义。",
      metric:"真机 1.93±0.41 m；5/5 触发倾角保护",
      picture:"https://arxiv.org/html/2611.33828v1/figures/hardware_oblique_sequence.png", caption:"原文图 1：G1 用同一个全身控制器交替倾斜箱体、换支撑侧。"
    },
    {
      id:"2611.34655", name:"Nav4Manip", en:"Nav4Manip: From Navigation to Dexterous Mobile Manipulation through Co-Evolution", titleZh:"Nav4Manip：用导航与灵巧操作的反馈共同优化移动操作",
      authors:["Yusen Feng","Zixi Kang","Zhijun Yin","Changxiao Liu","Tianhong Gao","Jiazhao Zhang","Jiahang Liu","Libin Liu","Zhizheng Zhang","He Wang"], org:"原文列明的机构包括北京大学、Galbot、Qwen。", track:"rl", first:"2026-11-25", keywords:["Robot RL","Mobile Manipulation","RLAIF","World Action Models"],
      cardSummary:"Nav4Manip 用终点是否真能抓取训练导航，而不只奖励‘离目标更近’。Nav-N-Manip 仿真消融表中，RFT 后加 RLAIF 将端到端成功率从 31.79% 提至 52.13%；真机图例不作为同规模对照。",
      abstractZh:"移动机器人到达目标附近，并不说明灵巧手的位置和朝向允许抓取。Nav4Manip 用导航终点和实际操作结果构建反事实偏好，将下游反馈用于导航策略，同时针对更新后的终点分布训练操作模型。",
      why:"单独优化导航半径会鼓励停在遮挡或不可操作的姿态。用一套共同下游操作接口对比导航策略，可以更直接地测量终点质量。本文归入 Robot RL，因为核心对照是 AI 反馈的强化学习训练，部署不必保留在线推理智能体。",
      method:"先用 233 小时配对数据协同微调导航与操作可供性预测，再从策略回合做拒绝采样微调。反事实模块比较原停点和替代停点的抓取后果，构造偏好供 RLAIF 优化；最后用新导航器的终点分布收集操作数据，训练世界动作模型。",
      result:"Nav-N-Manip 指令跟随仿真测试，入口采用相同抓取接口、每个末端位姿独立重置评估 16 次：本文 0.6 m 以内导航成功率 71.3%，端到端 56.31%，Uni-NaVid 为 5.0% 和 1.94%。分开看表 3 的训练消融：RFT 后 31.79%，推理时反事实修正 47.10%，RLAIF 后 52.13%。真机展示取物、运送和调整停点，其证据不能替代上述仿真统计。",
      caveat:"作者的生成训练数据和仿真测试分布有共同设计假设，不应将大幅提升外推到任意真实楼层、物体或移动平台。应对等比较只优化停点与同时重训操作的收益，并增加跨场景真机配对重复测试。",
      metric:"Nav-N-Manip 消融：RLAIF 52.13% vs RFT 31.79%",
      picture:"https://arxiv.org/html/2611.34655v1/nav4manip_title_1.png", caption:"原文图 1：导航产出终点，操作侧反馈终点是否可执行，后者再回到训练回路。", project:"https://nav4manip.github.io/"
    },
    {
      id:"2611.34046", name:"Image-Goal Flight", en:"End-to-End Image-Goal Navigation for Agile Quadrotors via Recurrent State Distillation", titleZh:"用循环状态蒸馏实现四旋翼端到端图像目标导航",
      authors:["Simone Nascivera","Ismail Geles","Davide Scaramuzza"], org:"苏黎世大学 Robotics and Perception Group。", track:"rl", first:"2026-11-25", keywords:["Robot RL","Image-Goal Navigation","Recurrent Distillation","Sim-to-Real"],
      cardSummary:"从带真实状态的教师蒸馏到只用图像和历史控制的学生，再用 PPO 微调。HM3D 100 栋未见建筑、1,000 次仿真为 82.3%（蒸馏后未做 RL 为 64.8%）；单一室内场地零样本真机 21/25。",
      abstractZh:"给定目标照片，策略要找到产生相似视角的位置并停住。单帧画面无法分清运动与尺度，论文用时序视觉和历史指令学习隐式运动状态，减少对独立地图或状态估计器的依赖。",
      why:"几何控制可在观测可靠时精确对准，但跨大视角或运动较快时对应关系容易失效。作者希望让学习控制器同时利用图像几何、历史运动和闭环任务反馈，而不是只学习平面航点。",
      method:"四阶段依次训练有真值状态的教师、通过几何与运动监督训练循环视觉编码器、蒸馏教师给图像学生，再端到端 PPO 微调。学生在部署中用图像序列和自身过去的控制量形成隐状态，不依赖显式 SLAM；该方法不需要把大语言模型接入控制。",
      result:"HM3D 100 栋留出建筑、1,000 次轨迹：方法成功率 82.3%，SIFT IBVS 在 1 m/s 限制下 40.8%，真值特征 IBVS 同限制下 74.6%；成功回合平均终点误差 0.10 m。蒸馏阶段 64.8%，PPO 后 82.3%，从头 PPO 在初级课程停滞。单一未见室内真机 25 次成功 21 次；成功回合末位置误差均值 0.118 m。四阶段用单张 RTX 5090；阶段迭代次数不能当所有实验的交互步数。",
      caveat:"仿真仍有 89 次碰撞和 88 次超时；不同基线速度上限与时间预算不完全相同。真机只有单一室内场地，且误差只统计成功回合，不能据此断言复杂室外环境下的鲁棒性。",
      metric:"HM3D 仿真 82.3% vs 未做 RL 64.8%；真机 21/25",
      picture:"https://arxiv.org/html/2611.34046v1/image_goal_method.png", caption:"原文图 2：从有特权状态的教师到视觉学生，最终用任务回报闭环微调。"
    }
  ].map(paper => ({...paper, batch:batch.batch, sourceDepth:"Reviewed paper", summary:paper.cardSummary}));
}
