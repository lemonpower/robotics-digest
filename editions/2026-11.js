// One edition per official arXiv announcement date (ET).
issues.push({
  "key": "arxiv-2026-11-26",
  "date": "2026-11-26",
  "batch": "2026-11-26",
  "aliases": ["2026-11-27", "2026-11-28", "2026-11-29", "beijing-2026-11-27", "beijing-2026-11-28", "beijing-2026-11-29"],
  "title": "Agentic Robots & Robot RL",
  "curated": true,
  "scope": "arXiv Robotics：89 条主分类新提交、20 条交叉收录、51 条版本替换。主精读、阅读分组与补充精读均来自本批次。",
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
    ],
    [
      "agentic",
      "Reading Note",
      "X-Harness 的对照显示，运行时干预不一定提高成功率；应先约束触发条件，再衡量干预是否挽救任务。"
    ],
    [
      "rl",
      "Reading Note",
      "iMFPO 的一步对照有助于分辨收益来自更少积分步数，还是训练目标本身；动作生成耗时不等于整机控制延迟。"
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
  ],
  "supplemental": [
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
    },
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
    },
    {
      "id": "2611.34915",
      "name": "Memory Is Not Ground Truth",
      "en": "Memory Is Not Ground Truth: Revising Navigation Authority under Unreliable VLM Evidence for Persistent Semantic Navigation",
      "titleZh": "记忆不是真值：不可靠视觉语言证据下，如何修正长期语义导航对记忆的依赖",
      "authors": ["Sumukh Shrote", "Shenbagaraj Kannapiran", "Eric Eaton", "Camillo Jose Taylor"],
      "org": "宾夕法尼亚大学 GRASP 实验室。",
      "track": "agentic",
      "keywords": ["Agentic Robots", "Persistent Memory", "Semantic Navigation", "Active Perception"],
      "first": "2026-11-25",
      "batch": "2026-11-26",
      "summary": "Spot 找不到曾经确认的物体时，不删除记忆，而是暂时撤销它直接决定导航目的地的资格。三个配对真机起点中，基线有 3/3 次仍选择旧位置，本文 3/3 次转向新的搜索边界；对照衡量的是下一目标，不是端到端成功率。",
      "cardSummary": "Spot 找不到曾经确认的物体时，不删除记忆，而是暂时撤销它直接决定导航目的地的资格。三个配对真机起点中，基线有 3/3 次仍选择旧位置，本文 3/3 次转向新的搜索边界；对照衡量的是下一目标，不是端到端成功率。",
      "abstractZh": "机器人重复没看到目标，可能是因为目标被挪走，也可能是同一模型在相近视角反复漏检。作者在配有四个固定相机的 Spot 上发现，两种情形可以留下完全相同的漏检历史。系统因此把是否存储一条历史观测，与是否让它决定下一站分开：暂时不信任并不等于断定物体不存在，后续新观测仍可恢复记忆的作用。",
      "why": "历史画面只能说明物体曾出现在某个视角，不能作为任务完成的证据。每轮重置负反馈会让机器人反复返回失效位置；反过来，把每次漏检都当作独立证据又会误删有效记忆。作者把问题改写成：这条记忆现在还值得直接驱动导航吗？",
      "method": "机载 CLIP 检索历史画面并初筛当前帧；同一个 Qwen3-VL-8B-Instruct 实例负责复核、对几何可达的候选搜索边界做语义排序，以及移动途中验证。可信记忆给导航栈发布的是过去拍到目标时机器人的位姿，不是从历史图直接推算的物体坐标。按观测位姿对近邻漏检去重，记忆可从可信到存疑、再到暂停信任；后两态均不直接驱动导航，直至新鲜的正证据恢复资格。这里的智能体贡献是高层目标选择与验证，不是新的底层运动控制器。",
      "result": "E1：256 张观测中有 63 张目标可见，VLM 正确检测 42 张，召回率 66.7%；蓝椅漏检率 66.7%，橙色锥桶 16/16 被检出。E2：40 个连续复访转移中 36 个重复前一次结果（90.0%）。E3 冻结观测诊断：仅按几何区分视角的规则拒绝了 48/48 条已移除目标的轨迹，却只保留 30/48 条目标仍在轨迹；换提问或给历史图也没救回这些误判。E4 三个配对真机决策起点，回合内记忆基线 3/3 选择旧位置，本文 3/3 选择语义搜索边界。E5 单独一趟实际行走中异步确认目标并更新记忆；不是复现三次的真机任务成功率。",
      "caveat": "测试只覆盖一个室内工作区、少数物体类别与一个主要 VLM。按位移和朝向分组只能近似估计观测相关性，不能算独立证据。三组配对在发布导航目标时即结束，未比较搜寻总时长、路程或最终成功率。下一步宜在跨房间、跨日重复试验中量化无效复访代价、错误降权率和最终找回率。",
      "metric": "真机配对选旧址：本文 0/3，基线 3/3（只测目标选择）",
      "picture": "https://arxiv.org/html/2611.34915v1/figures/memory.jpg",
      "caption": "原文图 1：没验证到旧目标时保留历史画面，但改走有语义线索的搜索边界，等待新观测复核。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-11-30",
  "date": "2026-11-30",
  "batch": "2026-11-30",
  "title": "Compiled Robot Reasoning & Learning from Physical Feedback",
  "curated": true,
  "scope": "arXiv Robotics：143 条主分类新提交、34 条交叉收录、69 条版本替换；本期精读 5 篇主分类首发预印本，均已核对 v1 全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：PCW 把经过故障检验的规则留给执行时回退；COMPASS 把高层判断编译为动作段筛选规则。二者都不用在控制循环中反复查询大模型，但只有 PCW 显式复查并回退已完成的子目标。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：GroundedDream 用真机指标检验视频世界模型能否改善策略；COACT 把接触纳入参考和伙伴训练；VIRGO 检验仿真专家向机载视觉学生的迁移。三篇都依赖具体物理或视觉反馈，不应仅用外观或单一平均分判断。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：后续宜在相同低层策略下比较编译式控制与在线重规划，把部署前准备时间、执行时延、误回退率和真实任务成功率分开。世界模型也应同时检查任务事件预测和下游真机效果。"
    ]
  ],
  "papers": [
    {
      "id": "2611.36808",
      "name": "PCW",
      "en": "Predictive Code Worlds: Write the World First, Then Predict It, for Robot Code Agents",
      "titleZh": "预测式代码世界：先写出任务世界，再检验动作结果",
      "authors": [
        "Ge Wang",
        "Zhixin Mai",
        "Zheng Sun",
        "Mingkai Jia",
        "Ziyue Zhu",
        "Zhen Li"
      ],
      "org": "香港中文大学（深圳）、香港中文大学、香港科技大学、南开大学",
      "track": "agentic",
      "keywords": [
        "Code-as-Policy",
        "Failure Recovery",
        "Programmatic World Models"
      ],
      "first": "2026-11-27",
      "batch": "2026-11-30",
      "summary": "PCW 让机器人程序在执行中用事先验证过的规则检查子目标，失效时回到最早失败的一步。80 项 LIBERO-Pro 仿真任务中，同用 Qwen3.8-Flash 并启用自改进时，89.4% 对 ASPIRE 的 63.8%。",
      "cardSummary": "PCW 让机器人程序在执行中用事先验证过的规则检查子目标，失效时回到最早失败的一步。80 项 LIBERO-Pro 仿真任务中，同用 Qwen3.8-Flash 并启用自改进时，89.4% 对 ASPIRE 的 63.8%。",
      "abstractZh": "直接把分割、深度和框交给智能体，程序容易缺少明确的状态与成功条件。论文让同一个智能体先写可执行的任务模型，再写策略；它自行提出的检查不能直接接管执行，先在开发回合中接受针对性故障检验。",
      "why": "机器人即使刚确认抽屉已打开，也可能在转身拿碗后面对被推回的抽屉。如果程序只记进度，不重新看物理状态，就可能把碗放到抽屉外。",
      "method": "代码世界把观测转成命名事实、定义动作效果和目标；技能先依托这些事实开发。开发时用故障注入收集检查器的真假标签，达标的判定才有资格在运行时触发回退。机器人会重查已完成子目标，并从最早失效处重新执行；评测执行阶段不用再次查询语言模型。这是可执行规则模型，不是视频生成式世界模型。",
      "result": "LIBERO-Pro 80 项任务，每项 50 个留出种子：同模型带自改进为 89.4% 对 ASPIRE 63.8%。关掉自改进后，原始感知接口 49.4%，加入代码世界 78.2%，再加预测检查达到 83.4%。六项配对扰动测试中，已确认子目标被撤销时，只有代码世界为 11%，完整 PCW 为 29%；把相同程序的预测在执行时关掉则为 14%。Robosuite 和 BEHAVIOR-1K 带自改进分别为 95.1% 和 96.0%，也是仿真。",
      "caveat": "人工注入的失效模式和可从传感器观察到的子目标限定了检查器能验证什么。撤销子目标条件下即使改进也只有 29%；没有真机结果。下一步应以未知扰动和感知失误检验误回退及恢复代价。",
      "metric": "同模型 LIBERO-Pro 仿真：89.4% vs 63.8%",
      "picture": "https://arxiv.org/html/2611.36808v1/fig_method_v10.png",
      "caption": "原文图 2：故障注入先验证检查器；执行时只有通过验证的失败判定才能触发回退。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.37941",
      "name": "COMPASS",
      "en": "COMPASS: Bridging Agentic Reasoning and Dexterous Policies via Compiled Task Fields",
      "titleZh": "COMPASS：用编译式任务场连接智能体推理与灵巧策略",
      "authors": [
        "Xiaoshen Han",
        "Jiahang Cao",
        "Xinghang Li",
        "Tao Kong",
        "Hang Lai",
        "Weinan Zhang"
      ],
      "org": "上海交通大学、小米机器人",
      "track": "agentic",
      "keywords": [
        "Compiled Task Fields",
        "Bimanual Manipulation",
        "Closed-Loop Control"
      ],
      "first": "2026-11-27",
      "batch": "2026-11-30",
      "summary": "COMPASS 把视觉语言智能体的决策写入任务场，执行时筛选或纠正冻结策略的动作段。双 ARX X5 真机四项任务各 15 个布局，平均成功率从 6.7% 升至 76.7%。",
      "cardSummary": "COMPASS 把视觉语言智能体的决策写入任务场，执行时筛选或纠正冻结策略的动作段。双 ARX X5 真机四项任务各 15 个布局，平均成功率从 6.7% 升至 76.7%。",
      "abstractZh": "在线逐段询问大模型往往使机器人等待，而底层策略虽擅长接触动作，却可能选错目标、顺序或数量。COMPASS 尝试在开始前完成高层判断，在控制时保留策略的局部反应能力。",
      "why": "机器人会抓物体，却可能把相似干扰物当作正确拼图块；让同一个大模型逐动作接管也可能因延迟而无法完成长任务。",
      "method": "智能体由初始图像和指令编译带阶段状态的任务势场：吸引正确目标、避开干扰，并为接触操作划定工作区。执行时检查冻结策略提出的动作段；进展合适则保留，偏离则用场纠正，在目标附近将控制交还策略。运行时不发起智能体查询，因此有动作级闭环，但没有在线高层重规划。",
      "result": "双 ARX X5，装箱、耳机入盒、水果计数、拼图，各 15 个随机测试布局，含已见和未见的目标组合。完整方法 46/60（76.7%），冻结策略单独 4/60（6.7%）。拼图为 11/15，没有对照超过 2/15。耳机入盒中只按路点引导为 1/15，完整任务场为 11/15；逐段在线智能体在 20 分钟限额下为 0/60。拼图默认智能体编译平均 339±55 秒，不计作控制循环延迟。",
      "caveat": "任务场依赖初始布局；物体被大幅挪动时需要重新编译，自动触发还没验证。分割和单目深度误差会影响目标位置。下一步应把编译等待算进总时间，并做意外扰动下的在线重编译对照。",
      "metric": "四项真机双臂任务：76.7% vs 6.7%",
      "picture": "https://arxiv.org/html/2611.37941v1/figure2-puzzle-overview-v23.png",
      "caption": "原文图 2：任务场在运行中选择、纠正动作段，到目标附近由原策略处理接触。",
      "sourceDepth": "Reviewed paper",
      "project": "https://compass-field.github.io/"
    },
    {
      "id": "2611.36926",
      "name": "GroundedDream",
      "en": "GroundedDream: Aligning Physical Dynamics in World Models for Policy Optimization",
      "titleZh": "GroundedDream：对齐世界模型物理动力学以优化策略",
      "authors": [
        "Hui Liu",
        "Fangqi Zhu",
        "Junhao Li",
        "Xiaoyi Pang",
        "Huang Jiarui",
        "Zhuo Han",
        "Yue Lin",
        "Ying Chen",
        "Hongrui Yin",
        "Xuanzhi Feng",
        "Jie Zhang",
        "Song Guo"
      ],
      "org": "香港科技大学",
      "track": "rl",
      "keywords": [
        "Model-Based RL",
        "Video World Models",
        "Physical Dynamics Alignment"
      ],
      "first": "2026-11-27",
      "batch": "2026-11-30",
      "summary": "GroundedDream 对齐多段动作视频的潜在动力学，再在模型内优化策略。AgileX 双臂四项真机任务各 50 次，平均成功率 51%，未对齐模型内 RL 为 39%，初始监督策略为 31%。",
      "cardSummary": "GroundedDream 对齐多段动作视频的潜在动力学，再在模型内优化策略。AgileX 双臂四项真机任务各 50 次，平均成功率 51%，未对齐模型内 RL 为 39%，初始监督策略为 31%。",
      "abstractZh": "视频看起来真实并不保证动作后果正确；夹爪抓空仍可能生成物体被带走的画面。作者以跨动作段的动力学一致性作为世界模型训练信号，再用真实执行检验在想象中优化出的策略。",
      "why": "像素级去噪偏重占画面较大的视觉细节，接触状态变化可能只占很小区域。逐段优化也无法约束前一段的错误沿后续片段积累。",
      "method": "在初始图像、动作和指令一致的条件下，用冻结 V-JEPA 2 提取潜在轨迹。可微条件 critic 用 Wasserstein 目标区分真实与生成的多段轨迹，共同对齐各段；逐段流匹配保留画面质量。对齐模型作为想象环境评估 WAM/VLA，并训练策略。与 SuperMimic 的相似点是重视动力学预测；这里可微 critic 主要训练视频世界模型，并非 SuperMimic 的直接复现或后续。",
      "result": "LIBERO 等受控实验评价预测与闭环策略表现。预测对照：未对齐 0.791 AUROC、物体中心误差 8.06 px；配对特征回归 0.813、7.23 px；完整 PDA 0.849、5.47 px。AgileX 双臂的世界模型用 80 条真机交互轨迹训练；扶瓶、抓笔、叠杯、插试管，每条件每项 50 次，平均 51% 对未对齐 RL 39%、初始 SFT 31%。其中抓笔为 30/50、20/50、13/50。Spatial 默认模型训练用 8 张 H100，墙钟约 1–2 天，不是策略训练时间或环境交互步数。",
      "caveat": "真机仍是一个平台和四项任务，完整系统均值只有 51%。外推到未见形态、接触机制和长任务仍需验证；可优先测试想象模型是否保留不同策略的排序，以及优化后是否利用了想象环境的漏洞。",
      "metric": "四项真机：51% vs 未对齐 RL 39% vs SFT 31%",
      "picture": "https://arxiv.org/html/2611.36926v1/method.png",
      "caption": "原文图 2：在匹配动作条件下对齐多段潜在轨迹，再用世界模型评测与优化策略。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.35808",
      "name": "COACT",
      "en": "COACT: Learning Human-Humanoid Collaborative Carrying via Contact-Guided Motion Tracking",
      "titleZh": "COACT：用接触引导的运动跟踪学习人形机器人协作搬运",
      "authors": [
        "Yibo Xia",
        "Rui Li",
        "RongSheng Qu",
        "Weixin Li",
        "Yunhong Wang"
      ],
      "org": "北京航空航天大学、中关村学院（原文列 Zhongguancun Academy）",
      "track": "rl",
      "keywords": [
        "Humanoid Control",
        "Contact-Guided Tracking",
        "Human–Robot Collaboration",
        "Sim-to-Real"
      ],
      "first": "2026-11-26",
      "batch": "2026-11-30",
      "summary": "COACT 让同一策略从未接触状态学会抬起、搬运、放下和松手。Unitree G1 与三名人类搭档在 7 个物体、12 条动作序列上完成 92/120 次；仿真大幅扰动仍明显影响成功率。",
      "cardSummary": "COACT 让同一策略从未接触状态学会抬起、搬运、放下和松手。Unitree G1 与三名人类搭档在 7 个物体、12 条动作序列上完成 92/120 次；仿真大幅扰动仍明显影响成功率。",
      "abstractZh": "从人—物—人的动捕数据中，仅模仿姿态无法保证双手贴住物体。方法同时改进参考运动和训练搭档的模拟方式，让人形机器人在共享物体的动力学反馈下学习完整搬运。",
      "why": "在许多协作设定中，测试开始时已经抓好物体，绕开了真正困难的接触建立、松手和协调。本文要求从无预接触状态开始，且不手写抬、搬、放的策略切换。",
      "method": "把 CORE4D 真人协作动作经 OmniRetarget 重定向到 29 自由度 G1，再用多尺度接触奖励与身体分部穿透约束精修轨迹。Isaac Lab 中的物理搭档根据接触与物体动态施力，与人形策略通过共享载荷耦合；以 PPO 训练跟踪控制，训练和真机策略控制频率均为 50 Hz。不是 SuperMimic 的直接后续。",
      "result": "50 条训练参考和由 12 条参考构建的扰动集（平移 0.2 m、偏航 ±45°），每轨迹 3 种子、每种子 512 并行环境。完整 Carry SR：83.86%／46.78%；无搭档 56.37%／6.01%；只换参考来源、用 OmniRetarget 为 75.38%／36.25%。真机用 VIVE 外部追踪，三名人类搭档、7 物体、12 序列各 10 次，成功 92/120。教师、学生各训练 20,000 迭代，分别用 4 张和 2 张 RTX 4090，每卡 4,096 环境、每次更新 24 步；这里不把迭代数写成总交互步数或 GPU 小时。",
      "caveat": "仿真扰动是已演示参考的变形，不等于全新任务或物体类别；真机搭档执行示范中的角色，并依赖外部物体与骨盆跟踪，没有同口径真机基线。后续可验证机载感知和搭档意图改变时的表现。",
      "metric": "G1 真机：92/120；扰动仿真 46.78% vs 无搭档 6.01%",
      "picture": "https://arxiv.org/html/2611.35808v1/teaser.png",
      "caption": "原文图 1：真机从未接触开始完成抬、搬、放和释放，并展示不同物体与载荷。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.35328",
      "name": "VIRGO",
      "en": "VIRGO: A Visuomotor Generalist for Whole-Body Humanoid Interaction",
      "titleZh": "VIRGO：用统一视觉运动策略实现人形机器人全身交互",
      "authors": [
        "Jinxian Zhou",
        "Lin Wu",
        "Xiangyu Huang",
        "Yifan Sun",
        "Siyuan Li",
        "Peiqi Yu",
        "Ziyu Xu",
        "Changliu Liu"
      ],
      "org": "卡内基梅隆大学、格拉斯哥大学",
      "track": "rl",
      "keywords": [
        "Humanoid Motion Tracking",
        "Sim-to-Real",
        "DAgger",
        "Visuomotor Policies"
      ],
      "first": "2026-11-25",
      "batch": "2026-11-30",
      "summary": "VIRGO 把多组状态型 RL 专家蒸馏成一套用第一视角点云的策略。30 条留出物体交互参考的仿真平均轨迹完成比例 0.828，同架构离线 BC 为 0.259；真机为零样本演示。",
      "cardSummary": "VIRGO 把多组状态型 RL 专家蒸馏成一套用第一视角点云的策略。30 条留出物体交互参考的仿真平均轨迹完成比例 0.828，同架构离线 BC 为 0.259；真机为零样本演示。",
      "abstractZh": "纯运动跟踪器可能准确模仿身体，却不看正在移动的物体。VIRGO 依靠人类示范训练仿真专家，再蒸馏到一个利用视觉反馈的扩散策略，不需要遥操作机器人数据。",
      "why": "条件参考负责说清要做什么；执行时仍需要感知身体和物体的相对偏差。论文研究如何在不丢失多类动作的同时，把有特权状态的专家能力迁移给只读机载感知的学生。",
      "method": "将人类动捕重定向为机器人参考，训练按动作族组织的 PPO 跟踪专家；混合行为克隆与 DAgger，在学生实际访问的状态补教师动作。统一扩散学生以参考、本体感知和分割后的第一视角点云为输入；部署用同一冻结策略跟踪动捕或视频重建的参考。此工作不是 SuperMimic 的直接后续。",
      "result": "Isaac Sim / G1：物体交互 40 条已见和 30 条留出参考，攀爬 10/7、坐下 7/4。留出物体平均轨迹完成比例 0.828，对 SONIC 0.365、OmniRetarget 0.269、同架构离线 BC 0.259；特权专家为 0.848，且本文物体位置误差 17.35 cm，高于离线 BC 的 13.55 cm，不能只看完成比例。已见物体任务保留轨迹扰动时进度 0.849，去掉降至 0.521。专家使用 RTX 3090 共 64 GPU 小时；视觉蒸馏一张 RTX A4000 加一张 RTX A6000，墙钟 24 小时、合计 48 GPU 小时。",
      "caveat": "0.828 是轨迹完成比例，不是成功率。真实 G1 展示零样本跟踪，不把展示换算成整队列成功率；大偏差需要换交互方式时可能不能恢复。下一步可用真机固定留出场景和明确终止指标，区分仅跟完轨迹与完成物理任务。",
      "metric": "留出物体仿真：完成比例 0.828 vs 离线 BC 0.259",
      "picture": "https://arxiv.org/html/2611.35328v1/Fig2_pipeline_v20.png",
      "caption": "原文图 2：按动作族训练仿真专家，再通过混合 BC 与 DAgger 蒸馏为视觉学生。",
      "sourceDepth": "Reviewed paper",
      "project": "https://virgo-humanoid.github.io/"
    }
  ]
});
