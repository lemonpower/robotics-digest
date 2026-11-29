// Beijing editions; the official batch date is separate.
issues.push({
  "key": "beijing-2026-11-27",
  "date": "2026-11-27",
  "batch": "2026-11-26",
  "title": "Agentic Robots & Robot RL",
  "curated": true,
  "time": "08:11（北京时间）",
  "scope": "arXiv Robotics：89 条主分类新提交、20 条交叉收录、51 条版本替换。以下五篇首发均核对全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：SOLVE 通过稀疏关键位姿减少单次操作的推理请求；SEEK 通过可修改程序与执行记忆减少下次尝试的重复摸索。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：肌肉驱动工作直接扩展 SuperMimic，但长动作仍有漂移；WISER-RL 和 RIPPLE 分别改进训练采样和弹性支撑仿真，不是 SuperMimic 后续。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：固定低层控制器再比较高层调用、恢复成功率和端到端耗时；长动作跟踪应单列漂移与早停，不能只报短片段平均值。"
    ]
  ],
  "papers": [
    {
      "id": "2611.34750",
      "name": "SOLVE",
      "en": "SOLVE: Sparse, Ordered Keyposes Make LLM Agents Versatile and Efficient Robot Manipulator",
      "authors": [
        "Xiang Li",
        "Hongyu Zhou",
        "Ya-Li Li",
        "Tao Li",
        "Rui Zhang",
        "Junjie Lai",
        "Weihua Zhang",
        "Shengjin Wang"
      ],
      "track": "agentic",
      "first": "2026-11-25",
      "keywords": [
        "Agentic Robots",
        "Keypose Control",
        "Robot Manipulation"
      ],
      "batch": "2026-11-26",
      "summary": "SOLVE 让智能体一次生成多个六自由度末端关键位姿，低层规划器连接各点，再根据新图像纠错。UR12e 上 16 项零样本任务共完成 75/85 回合；同任务没有真机基线。仿真中将单次位姿上限由 1 增到 5，调用从 56.6 降至 33.7 次／回合。",
      "cardSummary": "SOLVE 让智能体一次生成多个六自由度末端关键位姿，低层规划器连接各点，再根据新图像纠错。UR12e 上 16 项零样本任务共完成 75/85 回合；同任务没有真机基线。仿真中将单次位姿上限由 1 增到 5，调用从 56.6 降至 33.7 次／回合。",
      "abstractZh": "机器人操作常在抓取、放置和转换接触等少数时刻需要高层决策。SOLVE 用稀疏深度查询定位这些关键点，并让智能体按需决定同一轮输出多少位姿。执行器负责位姿间的运动，智能体再读取新观测纠正；整个闭环不更新模型权重。",
      "why": "逐步向大模型请求动作会放大推理开销，直接生成长程序又不易观察中途错误。作者分析 57,534 条成功的 DROID 示范，发现大多数末端移动距离可由较长的直线段表示，因此测试用稀疏关键位姿作为决策和执行之间的接口。",
      "method": "根据当前图像查询少量像素的公制深度，生成有序绝对末端位姿；执行后读取图像决定下一段。系统可按任务调整位姿数量与间距，绘图可用较密的点，搬运可用较稀的点。\n\n仿真中的经验版本还把既往回合反思压缩成少量提示规则，不对模型做微调。真机任务没有任务专用演示、提示笔记或控制代码。",
      "result": "RoboDojo 官方仿真 2,100 回合：带经验笔记为 74.5%，最佳榜单基线为 56.4%。RoboLab 120 项、每项 5 回合：84.5%，SenseNova-RoboRSI 57.1%。位姿上限由 1 增到 5 时，调用由 56.6 降至 33.7 次／回合，成功率 69.8% 对 68.2%。\n\nUR12e 真机 16 项合计 75/85，全部任务至少成功一次。真机结果是零样本绝对表现，不能用仿真基线计算真机增益。",
      "caveat": "真机没有同任务基线，每项试验数也不同。持续受力或高频接触反馈难由离散位姿表达；可进一步比较稀疏高层接口接入低层力控后的成功率和耗时。",
      "metric": "真机 75/85（16 项；无同任务真机基线）",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2611.34750v1/fig2_framework_v3.png",
      "caption": "原文图 2：查询稀疏深度，生成多组关键位姿，由低层执行，执行结果返回下一轮决策。"
    },
    {
      "id": "2611.33915",
      "name": "SEEK",
      "en": "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation",
      "authors": [
        "Zeyang Guan",
        "Qihao Zhao",
        "Rui Gong",
        "Zhang Haitian",
        "Yalun Dai",
        "Yangyu Huang",
        "Lingao Xiao",
        "Haozhe Du",
        "Xuehui Yu",
        "Ye Lu",
        "Jianjun Gao",
        "Ruoyu Wang",
        "Haowen Bai",
        "Hao Li",
        "Scarlett Li",
        "Kim-Hui Yap"
      ],
      "track": "agentic",
      "first": "2026-11-25",
      "keywords": [
        "Agentic Robots",
        "Robot Memory",
        "Code as Policy"
      ],
      "batch": "2026-11-26",
      "summary": "SEEK 不回放旧坐标，而是保存可修改的执行程序和动作效果证据。Franka Panda 四项任务、每项 10 个未见回合中，同模型真机进度分从 66.9 升至 83.3（满分 100），模型请求从 52.2 降到 34.4 次／回合。",
      "cardSummary": "SEEK 不回放旧坐标，而是保存可修改的执行程序和动作效果证据。Franka Panda 四项任务、每项 10 个未见回合中，同模型真机进度分从 66.9 升至 83.3（满分 100），模型请求从 52.2 降到 34.4 次／回合。",
      "abstractZh": "机器人常能在单回合中利用图像纠错，却在上下文清空后重犯。SEEK 保留能读现场信息的可执行程序，以及成功和失败动作的效果证据；遇到已有程序无法解决的情形，再由固定的模型查证据并修改行为。仿真和小规模真机试验分别验证了跨回合经验的收益。",
      "why": "旧轨迹的动作依赖原布局，不能直接搬到新布局。这个工作关心跨回合的迁移：保留一段能根据现场状态重新计算动作的程序，是否比只保存日志或只靠模型临时推理更有效？",
      "method": "自演化程序策略（SEPP）将技能表示为可执行且可修订的过程，持续读取 RGB 与本体状态，产生末端目标并检查条件。持久动作效果库（PAEB）记录执行效果，包括失败。当程序不适用或执行卡住，固定权重的模型查找相关证据以修改后续动作或程序。\n\n程序可跨尝试修改，当前布局状态每次重新初始化；机制不依赖在原任务上微调模型权重。",
      "result": "RoboDojo 42 项仿真任务，相比每回合清空经验，保留十轮经验后平均任务分 27.0→54.4、成功率 19.7%→48.0%。九个消融任务中，不保留 30.3 分，只留程序 47.5 分，只留证据 57.3 分，两者兼用 70.4 分。\n\n真机先在不同布局尝试五次，再在四项任务各测十个未见回合。同模型直接控制相比，进度分 66.9→83.3／100，调用 52.2→34.4 次／回合。进度分并非成功率。",
      "caveat": "证据以逐任务积累为主；跨任务复用、陈旧记忆处理和长期数据库增长未充分验证。感知模型与执行工具不随经验一起更新。",
      "metric": "未见真机布局 83.3 vs 66.9 分",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2611.33915v1/SEEK_framework_ppt2_method.png",
      "caption": "原文图 2：程序读取当前观测运行，证据库保存实际动作效果，异常时才调用模型更新程序。",
      "project": "https://zeyangguan.github.io/SEEK-Agentic-Robot-Manipulation/"
    },
    {
      "id": "2611.33460",
      "name": "Muscle-driven SuperMimic",
      "en": "Fast Muscle-Driven Whole-Body Motion Tracking with a Differentiable World Model",
      "authors": [
        "Kaibo He",
        "Maciej Bakowicz",
        "Shihe Zhou",
        "Yusen Feng",
        "Yanan Sui",
        "Dhanush Radhakrishnan"
      ],
      "track": "rl",
      "first": "2026-11-24",
      "keywords": [
        "Robot RL",
        "World Models",
        "Humanoid Control",
        "Motion Tracking"
      ],
      "batch": "2026-11-26",
      "summary": "这篇直接扩展 SuperMimic，把肌肉激活动力学放进可微世界模型。在同一张 RTX 5090 上，达到相同 KIT 未见短动作回报，训练从 3.9 小时缩至 6.3 分钟。分钟级未见长动作仍会漂移；两种肌肉模型都只在仿真中验证。",
      "cardSummary": "这篇直接扩展 SuperMimic，把肌肉激活动力学放进可微世界模型。在同一张 RTX 5090 上，达到相同 KIT 未见短动作回报，训练从 3.9 小时缩至 6.3 分钟。分钟级未见长动作仍会漂移；两种肌肉模型都只在仿真中验证。",
      "abstractZh": "作者将 SuperMimic 训练方案迁移到 MS-Human-700 和 MyoFullBody 两个全身肌肉驱动模型，把 MuJoCo 肌肉激活动力学放进世界模型，再并行采样和更新，以较低控制频率训练。速度和短动作误差均得到改善，但长动作仍会出现根位姿漂移。",
      "why": "超过数百个肌肉激励通道的动作空间，很难直接复用原 Unitree G1 关节控制的训练设置。作者要区分哪些优化只是减少每次迭代耗时，哪些确实改善策略学习，以及两者对未见动作的作用。",
      "method": "把激励到激活的更新按 MuJoCo 规则写入模型，网络预测速度增量与接触，再沿短想象轨迹对跟踪回报反传。并行环境采样与模型更新重叠执行；Beta 探索限制激励范围，控制从 100 Hz 调到 50 Hz 并重配探索。\n\n推理时还能冻结权重，沿世界模型做数步动作修正。两种身体模型分别有 700 和 354 个肌肉。",
      "result": "KIT 的 108 条未见短动作，单 RTX 5090 达到归一化回报 0.83：原超参移植基线 3.9 小时，新方案 6.3 分钟（约 0.105 GPU 小时；预热缓存）。分步对照：加入 Beta 为 13.7→8.7 分钟，再改 50 Hz 为 6.3 分钟。\n\n同一评估拆分上，20 分钟训练策略 MPJPE 为 18.2 mm，10.1 小时基线为 22.4 mm；推理修正后 13.5 mm、无失败。LAFAN1 的 7 条未见长动作，原配方全部在 7–25 秒因漂移终止；新增相对根位姿目标加推理修正后平均完成 5.5/7。",
      "caveat": "约 37 倍是相同显卡下的墙钟比，不是环境样本比；并行环境、迭代数和控制频率不同。推理修正增加每步计算，且没有物理肌肉驱动机器人评估。长动作结果不支持普遍泛化。",
      "metric": "1 张 RTX 5090：6.3 分钟 vs 3.9 小时（同目标回报）",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2611.33460v1/wm_accuracy.png",
      "caption": "原文图 S2：在未见 KIT 短动作上比较世界模型多步误差，以及想象回报与仿真回报的一致性。",
      "project": "https://muscle-supermimic.beanpow.top/"
    },
    {
      "id": "2611.34043",
      "name": "WISER-RL",
      "en": "WISER-RL: A Wake-Sleep Learning Mechanism for Robot Reinforcement Learning from One Demonstration",
      "authors": [
        "Kwunhang Wong",
        "Yang Bai",
        "Qingyang Bao",
        "Liudi Yang",
        "Chenzhi Liu",
        "Jiehong Lin",
        "Wei Huang",
        "Lin Li",
        "Ziyuan Liu",
        "Yujie Yang",
        "Gitta Kutyniok",
        "Zhongrui Wang",
        "Xiaojuan Qi"
      ],
      "track": "rl",
      "first": "2026-11-25",
      "keywords": [
        "Robot RL",
        "Sample Efficiency",
        "Offline RL",
        "Robot Manipulation"
      ],
      "batch": "2026-11-26",
      "summary": "WISER-RL 从一次人类示范起步，候选动作分歧大时由视觉语言模型接管，之后用积累的轨迹改进自主策略。SO-101 两项真机任务在在线 PPO 精调后各 20/20；训练额外采了多轮轨迹，且仍需人工复位。",
      "cardSummary": "WISER-RL 从一次人类示范起步，候选动作分歧大时由视觉语言模型接管，之后用积累的轨迹改进自主策略。SO-101 两项真机任务在在线 PPO 精调后各 20/20；训练额外采了多轮轨迹，且仍需人工复位。",
      "abstractZh": "单次示范训练出的策略很少成功时，稀疏奖励不足以让它改进。WISER-RL 在练习阶段用更强模型接管有分歧的动作，在训练阶段重加权冲突示范并学习价值，最后关闭接管以自主交互精调。结果覆盖六项仿真任务和两项真机操作。",
      "why": "问题不是只靠一条轨迹完成全部训练，而是如何从很少的人类操作起步，降低后续采集一直失败的概率。相似场景中的两条成功轨迹也可能给出矛盾动作，直接模仿两者会拖慢学习。",
      "method": "用一条人类示范引导扩散策略起步。采样时，若扩散策略输出的候选互相冲突，冻结的视觉语言模型检索过去经验并接管。回放阶段在视觉相似的成功片段之间比较距完成任务的剩余步数，给较慢的冲突动作较小的模仿权重，离线 RL 则同时用成功和失败轨迹。\n\n最后关闭接管，以完全由自主策略生成的新轨迹做 PPO。智能体是训练采样助手，而不是最终部署架构。",
      "result": "LIBERO 六项各 50 次，最佳离线阶段，引导采样版 248/300、加入重加权 260/300，在线 PPO 后 300/300。SO-101 的叠块与双物体入篮初始 5/20、6/20，最佳离线 15/20、17/20，在线 PPO 后各 20/20。\n\n真机用一条人类演示引导生成 20 条起步轨迹。RL100 用 20 条人工演示作为对照，双方再各采五轮，每轮十条；第五轮 WISER 为 15/20、16/20，RL100 两项均 12/20。",
      "caveat": "两种方法的人类示范量和轨迹来源不匹配，不能把全部增益单独归因于接管或重加权。实机每回合仍要人工复位、处理硬件故障，最终成功率仅两项任务。",
      "metric": "在线 PPO 后两项真机任务各 20/20",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2611.34043v1/Figure2_new_latest.png",
      "caption": "原文图 2：早期由模型按需接管收集经验，最终关闭接管，策略独立评估。"
    },
    {
      "id": "2611.34569",
      "name": "RIPPLE",
      "en": "Riding the Wave: Sim-to-Real Humanoid Control on Elastic Terrain",
      "authors": [
        "Yinglei Zhu",
        "Qin Li",
        "Honghao Pan",
        "Bozhao Wang",
        "Binghui Xu",
        "Jie Lu",
        "Wentao Song",
        "Xiyu Wang",
        "Xinyu Zhu",
        "Wei Liu",
        "Xinjun Liu",
        "Kai Lu",
        "Huichan Zhao"
      ],
      "track": "rl",
      "first": "2026-11-25",
      "keywords": [
        "Robot RL",
        "Humanoid Control",
        "Sim-to-Real",
        "Elastic Terrain"
      ],
      "batch": "2026-11-26",
      "summary": "RIPPLE 在仿真中建模弹性地面的载荷传播与回弹，再以本体感知训练人形全身策略。MagicBot Z1 零样本上蹦床，三场累计 657.5 秒未跌倒，从硬台进入成功 2/2；定量真机证据仅一套平台。",
      "cardSummary": "RIPPLE 在仿真中建模弹性地面的载荷传播与回弹，再以本体感知训练人形全身策略。MagicBot Z1 零样本上蹦床，三场累计 657.5 秒未跌倒，从硬台进入成功 2/2；定量真机证据仅一套平台。",
      "abstractZh": "弹性地面的形变会在脚离地后继续演变，一个落脚点也会改变旁边的支撑。RIPPLE 用预张力网格建模这两类效应，再用分阶段强化学习练习平衡和跳跃。仿真对照显示动态支撑的建模方式影响泛化，单套真机实验验证了零样本迁移的可行性。",
      "why": "固定软平面可模拟落脚时变软，但不能储存并释放机械能，也表现不出另一只脚踩下时地面的反馈。论文比较具有空间耦合的支撑模型和几种较简单的近似，判断哪些物理因素对策略有用。",
      "method": "用带预张力的质量—弹簧网格和可碰撞表面共享节点，使支撑可下沉、回弹并在节点间传递力。先在硬地学策略，再用 PPO 在可变形支撑上继续训练；实机只用本体感知，不需视觉或力传感输入。\n\n对照区分固定软接触、独立弹簧和整块上下运动的弹跳板。RIPPLE 是支撑动力学建模改进，不是 SuperMimic 的直接后续。",
      "result": "仿真在 IndependentSprings 支撑和 0.3 m/s 水平速度增量扰动下，三种子各 50 回合平均为 98.7%（标准差 2.3 个百分点），独立弹簧随机化为 88.7%，弹跳板随机化为 60.0%。固定软平面上弹跳板随机化反而为 90.7%，高于弹性膜训练的 77.3%。\n\nMagicBot Z1 定量实测：三场累计 657.5 秒未跌倒，从硬台进入 2/2；弹跳板随机化基线在一次试验中进入 1/1。连续跳跃是演示，不是成功率。",
      "caveat": "真机仅一个机器人和一张蹦床，基线部署的种子及进入次数有限。模型参数没有与该蹦床的力—位移及回弹进行定量验证，不宜解读为已证明对任意软地形稳健。",
      "metric": "真机累计 657.5 秒未跌倒；硬台进入 2/2",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2611.34569v1/author_springnet_exploded.png",
      "caption": "原文图 2：预张力弹簧与接触面共享节点，载荷传播会影响相邻落脚点。",
      "project": "https://fly-pigth.github.io/wave_rider/"
    }
  ]
});

issues.push({
  "key": "beijing-2026-11-28",
  "date": "2026-11-28",
  "batch": null,
  "curated": true,
  "readingOnly": true,
  "sourceBatch": "2026-11-26",
  "title": "Latest Batch · X-Harness",
  "time": "08:59（北京时间）",
  "scope": "检索时最新官方公布批次仍为美东 2026-11-26，与上一期相同；本期选自这一最新批次，补充解读之前尚未精读的论文。",
  "insights": [
    [
      "agentic",
      "Batch status",
      "最新批次与上一期相同。从该批次选取尚未精读的 X-Harness，对比在同一 VLA 上改变高层执行框架能带来多少收益。"
    ],
    [
      "agentic",
      "Reading note",
      "选题线索，不是今日趋势：运行时干预并不必然更好；先约束何时触发，再衡量干预是否实际挽救了任务。"
    ]
  ],
  "papers": [
    {
      "id": "2611.34778",
      "name": "X-Harness",
      "en": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
      "authors": [
        "Yuxiang Lai",
        "Jike Zhong",
        "Yu-Jhe Li",
        "Lan Wang",
        "Chengzhi Liu",
        "Youbao Tang",
        "Ming Li",
        "Xi Xiao",
        "Xiaofeng Yang",
        "Liang Zhao",
        "Zheda Mai",
        "Ruixi Fan"
      ],
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Robot Manipulation",
        "Closed-Loop Control"
      ],
      "first": "2026-11-25",
      "batch": "2026-11-26",
      "summary": "X-Harness 不更新模型权重，比较生成闭环代码、调用低层 VLA 和按需恢复的设计。VLABench 未见测试中，从同口径重跑 π₀.₅ 的 25.5% 提到 68.3%；标准 LIBERO 不增反降（97.2%→96.1%）。",
      "cardSummary": "X-Harness 不更新模型权重，比较生成闭环代码、调用低层 VLA 和按需恢复的设计。VLABench 未见测试中，从同口径重跑 π₀.₅ 的 25.5% 提到 68.3%；标准 LIBERO 不增反降（97.2%→96.1%）。",
      "abstractZh": "作者把机器人闭环执行框架拆成可控制的组件，跨八个仿真基准和多种模型比较。当低层 VLA 能做好动作而缺乏记忆或规划时，显式程序和验证有价值；每步在线问大模型或做一次性接管却常降低效率。真机证据主要是录制数据回放及有限的硬件迁移展示，不能等同于仿真全套对照。",
      "why": "直接让视觉语言模型输出夹爪位姿不总可靠；让它每步叫一次 VLA 也会被推理时延拖慢。论文要在相同低层模型和未见测试条件下，判断应该委托什么、写怎样的程序、何时现场接管。",
      "method": "先用训练回合迭代 Python 闭环程序，再锁定程序和低层策略在未见种子上评估。程序通过视觉定位、子目标和手爪反馈驱动低层；需要额外恢复时，触发器允许模型逐步观察结果再行动，而不是一次性覆盖整个既有程序。\n\n七组设计研究分别改变空间工具、代码结构、低层路由、离线改写和在线干预。上榜结果不能不加区分地当作同种子对照；优先看作者同一协议重新跑过的基线。",
      "result": "主要证据为仿真：八个基准、超过 47 万回合。VLABench 从同协议重跑 π₀.₅ 的 25.5% 到 68.3%（+42.8 个百分点），LIBERO-PRO 从 58.6% 到 95.4%；不过标准 LIBERO 从 97.2% 到 96.1%。在长程 RoboCasa365，触发后逐步恢复可接近全在线方案，模型 token 少 42%；一次性接管常破坏原本会成功的程序。\n\n附录的双臂 YAM 评估中，分箱记忆和舀豆两项的大部分数值来自未见录像回放和动作接口检查；现场展示了按闪灯次数完成多次舀豆，不提供同规模的端到端真机成功率对照。",
      "caveat": "训练回合用于搜索和验证代码，不是完全无需交互。跨多平台的因果证据主要来自仿真；应继续在同一真实任务上比较无框架、固定代码、配触发器、多轮恢复，单报挽救和误触发。",
      "metric": "VLABench 仿真 68.3% vs 25.5%",
      "picture": "https://arxiv.org/html/2611.34778v1/fig_improve.png",
      "caption": "原文图 7：离线策略代码随迭代轮次改善；曲线来自未见仿真评测。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "beijing-2026-11-29",
  "date": "2026-11-29",
  "batch": null,
  "curated": true,
  "readingOnly": true,
  "sourceBatch": "2026-11-26",
  "title": "Latest Batch · iMFPO",
  "time": "08:11（北京时间）",
  "scope": "检索时最新官方公布批次仍为美东 2026-11-26，与上一期相同；本期选自这一最新批次，补充解读之前尚未精读的论文。",
  "insights": [
    [
      "rl",
      "Batch status",
      "最新批次与上一期相同。从该批次选取尚未精读的 iMFPO，区分生成动作的推理时延、整机控制时延和训练效率。"
    ],
    [
      "rl",
      "Reading note",
      "选题线索，不是今日趋势：对照一步 RFPO 和一步 MFPO，才能看出提升来自减少积分步数，还是训练目标本身。"
    ]
  ],
  "papers": [
    {
      "id": "2611.33922",
      "name": "iMFPO",
      "en": "iMFPO: Improving Mean Flow Policy Optimization with Drift-Aware Velocity Alignment for Embodied Control",
      "authors": [
        "Lisiyu Pan",
        "Ting Huang",
        "Zeyu Zhang",
        "Hao Tang"
      ],
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Flow Policies",
        "Locomotion",
        "Inference Efficiency"
      ],
      "first": "2026-11-25",
      "batch": "2026-11-26",
      "summary": "iMFPO 将生成式流策略压成一步动作生成，同时用强化学习保持控制回报。Go2 仿真 256 回合中，GPU actor 中位耗时是 0.41 ms，64 步 RFPO 为 15.57 ms；同为一步时，RFPO 是 0.39 ms，iMFPO 的优势是回报而非时延。",
      "cardSummary": "iMFPO 将生成式流策略压成一步动作生成，同时用强化学习保持控制回报。Go2 仿真 256 回合中，GPU actor 中位耗时是 0.41 ms，64 步 RFPO 为 15.57 ms；同为一步时，RFPO 是 0.39 ms，iMFPO 的优势是回报而非时延。",
      "abstractZh": "在线强化学习不断改变动作分布，使学习到的瞬时流速和部署时的一步生成速度不一致。iMFPO 用同一 actor 学习瞬时速度与区间平均速度，并在奖励优化时用导数校正两者的关系。四种机器人仿真上给出量化对照；Go2 只提供部署演示。",
      "why": "迭代生成策略可以表达多样动作，却会抬高每次控制的计算成本。论文要解决的是如何在更新奖励目标的同时保持一次前向即可得到可用动作，而不是用世界模型生成未来状态。",
      "method": "actor 接收流时间区间，可拟合瞬时速度，也可直接估计整个区间的平均速度。训练把导数校正（JVP）的速度回归、奖励驱动的策略优化和冻结 PPO 教师的动作指导结合起来。部署时直接用区间平均速度生成动作，不做多步积分。\n\n它与 SuperMimic 都研究高自由度控制，但这是生成式策略优化，不是 SuperMimic 的复现或可微动力学扩展。",
      "result": "Go2 仿真零初始潜变量、256 回合：iMFPO 回报 35.69，GPU batch=1 actor p50 0.41 ms；64 步 RFPO 为 35.58 和 15.57 ms。一步 RFPO 为 35.16 和 0.39 ms，原 MFPO 为 35.54 和 0.41 ms。去掉 JVP 校正，iMFPO 回报降至 29.21；去掉区间损失降至 21.00。\n\nG1、H1、Spot 等有仿真回报；真机 Go2 的移动和语言导航是演示，不是独立统计的成功率。",
      "caveat": "延迟只含 GPU 动作网络，不含机器人 I/O、模拟步进、感知及导航模块，也不是训练提速。主要仿真任务是平地速度跟踪，未系统测试扰动和复杂地面；回报来自选中的检查点。",
      "metric": "Go2 actor p50：0.41 ms；64 步 RFPO 15.57 ms",
      "picture": "https://arxiv.org/html/2611.33922v1/pipeline.png",
      "caption": "原文图 2：共享 actor 学习瞬时速度并以区间平均速度一步生成动作。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});
