issues.push({
  "key": "arxiv-2026-12-01",
  "date": "2026-12-01",
  "batch": "2026-12-01",
  "title": "Tactile Supervision & Contact-Aware Policy Learning",
  "curated": true,
  "scope": "arXiv Robotics：224 条主分类新提交、50 条交叉收录、85 条版本替换；五篇均是主分类首发，已核对 v1 全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：CaTS 用触觉监督动作和阶段；Harness² 用仿真诊断定位与接触控制瓶颈，再在部署中调度专用工具。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：三篇一阶优化工作分别处理接触梯度的可信度、尖峰和地形边缘问题。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：固定低层控制器评估新增观察与工具路由的独立收益；训练效率同时报告墙钟、硬件、仿真步和模型内步。"
    ]
  ],
  "papers": [
    {
      "id": "2611.38632",
      "name": "CaTS",
      "en": "Code as Tactile Supervisor: Grounding Robot Agents with Demonstration Priors and Tactile Supervision",
      "titleZh": "以示范和触觉约束机器人智能体",
      "authors": [
        "Zhuoran Li",
        "Yizhe Wu",
        "Rui Li",
        "Hao Ma",
        "Yi Ma"
      ],
      "org": "香港大学、ViTai Robotics",
      "track": "agentic",
      "first": "2026-11-28",
      "batch": "2026-12-01",
      "keywords": [
        "Tactile Perception",
        "Code-as-Policy",
        "Contact-Rich Manipulation"
      ],
      "summary": "单段人类 RGB-D 示范被编译为带触觉检查的本地程序；Franka 真机六项各十次，完整方法 40/60，同示范对照 13/60。",
      "cardSummary": "单段人类 RGB-D 示范被编译为带触觉检查的本地程序；Franka 真机六项各十次，完整方法 40/60，同示范对照 13/60。",
      "abstractZh": "夹爪遮挡会盖住接触过程，透明物体也难稳定追踪。示范能规定任务顺序，但不能说明当前是否已正确接触。 单段人类 RGB-D 示范被编译为带触觉检查的本地程序；Franka 真机六项各十次，完整方法 40/60，同示范对照 13/60。",
      "why": "夹爪遮挡会盖住接触过程，透明物体也难稳定追踪。示范能规定任务顺序，但不能说明当前是否已正确接触。",
      "method": "先用智能体把单条 RGB-D 示范改成机器人阶段计划，再为各阶段合成监督规则。触觉图像通过解析管线转成接触斑、标记运动和方向性力矩等；本地程序基于这些信息做有界微调、核验和切换，无需在线调用大模型。这里直接用触觉指导动作，没有重建整幅无夹爪图像。",
      "result": "Franka Research 3 配 GF220 指尖和 D435 相机，6 项各 10 次：66.7%（40/60）vs Agent0 + D 21.7%（13/60）、Agent0 18.3%（11/60）。安全盖、抽顶杯和透明试管转向插入分别 8/10、5/10、6/10，两对照均 0/10。8 项 UniVTAC 和 12 项 NeoSim 仿真，每法每项 90 次，三法均值 61.8%、43.1%、30.6%。固定阶段计划并去掉监督器的示范先验，阶段成功率 80% 降到 40%。",
      "caveat": "同协议真机对照不是同预算训练的 ACT、VLA 或触觉世界模型；一套机械臂、每任务十次。透明试管或叠杯适合进一步对照原图、触觉直连、触觉补全；固定策略并分别测阶段和整任务成功。",
      "metric": "六项真机：40/60 vs 13/60",
      "picture": "https://arxiv.org/html/2611.38632v1/cats_framework.png",
      "caption": "原文图 1：单段示范决定阶段计划，触觉监督规则编译进本地闭环。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.41846",
      "name": "Harness²",
      "en": "Harness²: Building Robotic Harnesses with a VLM Harness for Fine-Grained Manipulation",
      "titleZh": "为精细操作自动构建机器人执行框架",
      "authors": [
        "Zekai Li",
        "Jiayi Yu",
        "Jinlu Zhang",
        "Leyao Wei",
        "Xinze Liu",
        "Zekun Qi",
        "Yuxuan Wan",
        "Luyang Niu",
        "Sikai Liang",
        "Ruixi Yu",
        "Xuchuan Chen",
        "Zhuo Cao",
        "Dairu Liu",
        "Yintianrun Zhang",
        "YingSheng Zhang",
        "He Wang",
        "Yizhou Wang",
        "Li Yi"
      ],
      "org": "清华大学、北京大学、北京航空航天大学、上海交通大学、南开大学、Galbot",
      "track": "agentic",
      "first": "2026-11-30",
      "batch": "2026-12-01",
      "keywords": [
        "Tool Routing",
        "Fine-Grained Manipulation",
        "Sim-to-Real"
      ],
      "summary": "外层智能体定位失败阶段并构建工具，内层运行时调度。双臂插电源、插钥匙均 9/10，真机示范微调基线分别 2/10、0/10。",
      "cardSummary": "外层智能体定位失败阶段并构建工具，内层运行时调度。双臂插电源、插钥匙均 9/10，真机示范微调基线分别 2/10、0/10。",
      "abstractZh": "毫米级插接既要求定位准确，也要求抓取、交接和接触控制及时。直接让 VLM 多试几次，并不能补齐这些能力。 外层智能体定位失败阶段并构建工具，内层运行时调度。双臂插电源、插钥匙均 9/10，真机示范微调基线分别 2/10、0/10。",
      "why": "毫米级插接既要求定位准确，也要求抓取、交接和接触控制及时。直接让 VLM 多试几次，并不能补齐这些能力。",
      "method": "外层 Claude 在仿真分阶段找出首个失败点，用专家接管确定是前段运动还是后段定位受限；按需构建受 RL 专家监督的视觉运动技能、关键点定位器或脚本。部署时冻结的内层 Astra 依 RGB、本体感知调度工具；用关键点与已知 CAD 做 PnP。外层的创造性工作发生在开发阶段，但内层保留真机决策。",
      "result": "RoboDojo 八项官方精细操作均值 69.0%，逐任务榜单最佳拼接为 38.5%。零真机示范的系统在双臂平台上插电源、插钥匙、放鸡蛋分别 9/10、9/10、5/10；每任务用 100 条真机示范微调的 π0.5 为 2/10、0/10、5/10。固定布局换成 Auriga 定位器，插电源由 52/55 降至 14/55。",
      "caveat": "依赖任务仿真和已知 CAD，没有跨形态验证，单项 10 次仍有不确定性。无真机示范不等于没有任务信息；该工作可启发把定位误差与接触控制失误分开评估。",
      "metric": "真机插电源／钥匙：9/10、9/10 vs 2/10、0/10",
      "picture": "https://arxiv.org/html/2611.41846v1/teaser-arxiv.png",
      "caption": "原文图 1：外层构建工具；内层根据阶段调度定位器、策略和脚本。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.39343",
      "name": "ObjMimic",
      "en": "Amortizing Object-Trajectory Tracking with a Differentiable Contact World Model",
      "titleZh": "用可微接触世界模型分摊物体轨迹跟踪训练成本",
      "authors": [
        "Zhewen He",
        "Junyi Hu",
        "Jiazhao Liang",
        "Haomian Huang",
        "Shuaihang Yuan",
        "Yi Fang"
      ],
      "org": "纽约大学",
      "track": "rl",
      "first": "2026-11-29",
      "batch": "2026-12-01",
      "keywords": [
        "Differentiable World Models",
        "Contact Dynamics",
        "Object Tracking"
      ],
      "summary": "将 SuperMimic 式训练环迁移到物体六自由度轨迹跟踪；同成功阈值 207 对约 2,100 GPU 小时，reBot 真机 43/60 对 PPO 22/60。",
      "cardSummary": "将 SuperMimic 式训练环迁移到物体六自由度轨迹跟踪；同成功阈值 207 对约 2,100 GPU 小时，reBot 真机 43/60 对 PPO 22/60。",
      "abstractZh": "指尖、外物和支撑面之间的接触比足地跟踪多出物体滑动、支撑和插入等模式。直接以通用 MLP 建模可能使策略收到不可靠梯度。 将 SuperMimic 式训练环迁移到物体六自由度轨迹跟踪；同成功阈值 207 对约 2,100 GPU 小时，reBot 真机 43/60 对 PPO 22/60。",
      "why": "指尖、外物和支撑面之间的接触比足地跟踪多出物体滑动、支撑和插入等模式。直接以通用 MLP 建模可能使策略收到不可靠梯度。",
      "method": "用非可微 ManiSkill3 采集转移，拟合共享可微接触世界模型后在短想象轨迹中反传。物体坐标系接触补丁与指尖和支撑面连边，预测摩擦约束下的冲量；用局部仿真探针学梯度可信度，在不可靠区降权。明确沿用 SuperMimic 的训练循环，并把原式 MLP 加未门控 BPTT 当迁移基线，不是原论文修订。",
      "result": "Franka Panda，1 万条程序轨迹覆盖 37 种接触签名，另加视频训练轨迹。成功要求平均平移误差<3 cm、旋转<15°且不提前终止。已见 78.2%，PPO 74.0%、MLP/BPTT 79.4%；未见物体 61.8% vs 47.8%／45.2%；未见接触组合 57.8% vs 41.9%／37.8%，取消门控后 44.7%。同阈值 207 vs 约 2,100 GPU 小时，均为同型 8 卡节点；仿真 14 亿 vs 178 亿步，本文另用 381 亿模型内步。reBot 数字孪生上分别重训后，六项真机各十次：本文 43/60、PPO 22/60、MLP/BPTT 23/60。",
      "caveat": "需要仿真接触冲量、可恢复状态和部署端物体位姿估计。遮挡和薄物滑脱会失败；未覆盖变形及多物体接触。轨迹跟踪成功不能替代插接终态检查。",
      "metric": "207 vs 约 2,100 GPU 小时；reBot 43/60",
      "picture": "https://arxiv.org/html/2611.39343v1/method.png",
      "caption": "原文图 2：用接触补丁预测动力学，再对不可靠的想象梯度降权。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.39503",
      "name": "∇PO",
      "en": "∇PO: Ultra-Efficient Policy Optimization Through Environment Gradients",
      "titleZh": "用环境梯度高效优化策略",
      "authors": [
        "Weyl Lu",
        "Gao Zhu",
        "Weijie Lai",
        "Zaishuo Xia",
        "Yubei Chen"
      ],
      "org": "加州大学戴维斯分校",
      "track": "rl",
      "first": "2026-11-29",
      "batch": "2026-12-01",
      "keywords": [
        "Differentiable Physics",
        "Humanoid Control",
        "First-Order Optimization"
      ],
      "summary": "单张 RTX PRO 6000 跟踪 40 条 G1 动作：1.5 min 到 PPO 的 0.721 阈值，5.3 min 到 SuperMimic 文献的 0.866 阈值。",
      "cardSummary": "单张 RTX PRO 6000 跟踪 40 条 G1 动作：1.5 min 到 PPO 的 0.721 阈值，5.3 min 到 SuperMimic 文献的 0.866 阈值。",
      "abstractZh": "仿真能给出动作到回报的梯度，但接触突变会让少数极大梯度压倒其他样本。作者同时改优化过程和物理后端吞吐。 单张 RTX PRO 6000 跟踪 40 条 G1 动作：1.5 min 到 PPO 的 0.721 阈值，5.3 min 到 SuperMimic 文献的 0.866 阈值。",
      "why": "仿真能给出动作到回报的梯度，但接触突变会让少数极大梯度压倒其他样本。作者同时改优化过程和物理后端吞吐。",
      "method": "NablaEngine 用融合 GPU 核计算 MuJoCo 接触动力学精确伴随；按批内中位值裁剪逐样本动作梯度，再将其转成关节动作单位下的多步回归目标。框架亦支持解析替代梯度或学习世界模型。直接复现对比 SuperMimic 官方代码，主方案却用可微仿真，不是 SuperMimic 新版。",
      "result": "同 G1、40 条 LAFAN1、单 RTX PRO 6000：归一化平台回报 0.929±0.002（5 种子），InstantTrack 0.890±0.001、SuperMimic 代码复现 0.838±0.021（各 3 种子）。0.721／0.866／0.890 阈值用时 1.5／5.3／17.2 min，从首步更新开始，不含预编译与评估；平台 0.929 阈值用时 78 min。4,000 次更新处，精确梯度 0.883，裁剪世界模型路线 0.869，未裁剪且窗口较短 0.828。30 条 >200 s 仿真动作中，平均根节点漂移约为 InstantTrack 的 1/2.1、SuperMimic 代码的 1/7.6。两枚早期检查点真机各做 7 次、涵盖 5 条动作，均无跌倒。",
      "caveat": "40 条测试动作都属于训练库，不能外推到大动作库或未见动作。文献的 0.866 与本地代码复现的 0.838 不同；比较的是到阈值时间，不是普遍的样本效率。真机也不是最终方案的大批量测试。",
      "metric": "平台 0.929 vs 0.890／0.838；1.5 min 到 0.721",
      "picture": "https://arxiv.org/html/2611.39503v1/fig_teaser.png",
      "caption": "原文图 1：三类环境梯度及 40 条人形动作的训练时间与漂移比较。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2611.41771",
      "name": "TGI",
      "en": "Terrain-Grounded Imagination: A Recipe for Training Perceptive Legged Locomotion through a World Model",
      "titleZh": "用地形约束的世界模型学习感知型腿足运动",
      "authors": [
        "Matthias Heyrman",
        "Marco Hutter"
      ],
      "org": "苏黎世联邦理工学院机器人系统实验室",
      "track": "rl",
      "first": "2026-11-30",
      "batch": "2026-12-01",
      "keywords": [
        "Legged Locomotion",
        "Model-Based RL",
        "Terrain Perception"
      ],
      "summary": "在想象轨迹中直接查已知地形，只让模型学接触响应；同卡同迭代 G1 训练 4.9 h 对 PPO 29.9 h。",
      "cardSummary": "在想象轨迹中直接查已知地形，只让模型学接触响应；同卡同迭代 G1 训练 4.9 h 对 PPO 29.9 h。",
      "abstractZh": "让世界模型猜地形和机器人响应会把两类误差叠在一起；尤其脚落到台阶边缘，回报对动作的梯度可能不可靠。 在想象轨迹中直接查已知地形，只让模型学接触响应；同卡同迭代 G1 训练 4.9 h 对 PPO 29.9 h。",
      "why": "让世界模型猜地形和机器人响应会把两类误差叠在一起；尤其脚落到台阶边缘，回报对动作的梯度可能不可靠。",
      "method": "将地形从学习模型里拆出来，用可微几何查询获得高度、障碍表面或体素；接触模型学习机器人如何响应，四足实验用冲量模型。足端支撑不足时截断梯度，用 critic 估计余下回报。在 SuperMimic 等可微模型路线之外增加环境几何支撑，不是其代码复现。",
      "result": "G1 约 2,990 仿真回合，13 类地形中 5 类留出；PhysX 跨仿真器成功率 86.5±2.2% vs PPO 85.1±2.3%，跌倒 1.0±0.2% vs 0.8±0.1%。取消截断跌倒 2.6%，移除模型地形输入成功仅 15.8%。同卡同迭代，G1 4 万次墙钟 4.9 vs 29.9 h，ANYmal-D 3 万次 5.0 vs 24.4 h；ANYmal-D 到同一课程级别消耗 2.3 亿 vs 23.6 亿仿真转移。G1 真机上楼、跨床垫是展示，未提供对照成功率。",
      "caveat": "柔性地面和重载增大模型误差和跌倒；模拟几何可直接取用，而实际地图会漂移。相同迭代的墙钟比较不是相同训练结果门槛。可在同工况逐项报告地图误差、载荷和跌倒率。",
      "metric": "同卡 G1 4.9 vs 29.9 h；PhysX 86.5% vs 85.1%",
      "picture": "https://arxiv.org/html/2611.41771v1/fig1_teaser.png",
      "caption": "原文图 1：直接查询已知地形，让可微模型专注于机器人接触响应。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-02",
  "date": "2026-12-02",
  "batch": "2026-12-02",
  "title": "Tactile Memory, Interactive Navigation & Robot RL",
  "curated": true,
  "scope": "arXiv Robotics：115 条主分类新提交、35 条交叉收录、73 条版本替换；五篇均为主分类首发，已核对 v1 全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：TouchMem 用结构化触觉和记忆更新动作；HarnessNav-0 用语义地图及执行反馈做交互重规划。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：三篇分别用可微世界模型、基础策略残差、团队运动场，约束不同层级的策略搜索。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：固定感知器、控制器或资源预算，再单独替换记忆、残差和运动场，更容易定位真正收益。现有真机证据不能外推到跨任务泛化。"
    ]
  ],
  "papers": [
    {
      "id": "2612.01109",
      "name": "TouchMem",
      "en": "TouchMem: Improving Embodied Coding Agents with Tactile Memory",
      "titleZh": "用触觉记忆增强具身代码智能体",
      "authors": [
        "Jizhong Li",
        "Mufan Shi",
        "Nan Min",
        "DaLi Zhou",
        "Shunlin Lu",
        "Ziyi Ye",
        "Zuxuan Wu",
        "Yu-Gang Jiang"
      ],
      "org": "复旦大学可信具身智能研究院、上海多模态具身智能重点实验室、NeoteAI",
      "track": "agentic",
      "first": "2026-12-01",
      "batch": "2026-12-02",
      "keywords": [
        "Tactile Perception",
        "Code-as-Policy",
        "Contact Memory"
      ],
      "summary": "遮挡下，RGB 难以判断接触、受力和滑移。TouchMem 把触觉转成物理量、把成功尝试存成分层记忆，让智能体能在执行中查询并调整。8 项仿真各 30 次，结构化触觉成功率 86.3%，纯视觉 10.8%；真机拧灯泡为 16/20 对 2/20。",
      "cardSummary": "遮挡下，RGB 难以判断接触、受力和滑移。TouchMem 把触觉转成物理量、把成功尝试存成分层记忆，让智能体能在执行中查询并调整。8 项仿真各 30 次，结构化触觉成功率 86.3%，纯视觉 10.8%；真机拧灯泡为 16/20 对 2/20。",
      "abstractZh": "代码智能体能调用机器人接口，但难以从原始触觉图判断接触是否可靠，更难记住前一次失败时何种动作有效。TouchMem 在 CaP-X 上提供结构化触觉接口，把经过验证的接触记录和控制技能分开储存。正文分别做了触觉表示和记忆消融，二者的增益不应混为一谈。",
      "why": "透明部件、夹爪遮挡和受力不可见时，机器人需要在过程中决定何时继续转动、何时调整，预先编好的动作轨迹无法给出答案。",
      "method": "从接触深度与标记运动等信号提取物理特征，代码策略在执行时读取；下层记忆按情境索引接触经验，上层保存经证据验证的可复用技能。不同于把原始触觉交给视觉模型，也不试图重建被遮挡的 RGB 像素。",
      "result": "TouchMem-Bench 8 项仿真、每项 30 个种子：结构化触觉 86.3%，纯视觉 10.8%，原始触觉图 12.5%，触觉文字 20.0%。独立记忆对照为 77.5% 对普通技能库 68.3%。真机每任务 20 次，表示对照中称重分类 15/20 对纯视觉 8/20，拧灯泡 16/20 对 2/20；记忆对照中的称重分类是 13/20，对 SkillOpt 为 14/20。",
      "caveat": "同框架表示对照有辨别力，真机只覆盖两项。结构化触觉不是所有条件下都优于最强记忆基线；值得固定策略，对比触觉直连、原图与视觉补全在接触判定及整任务上的收益。",
      "metric": "8 项仿真：86.3% vs 10.8%；真机拧灯泡：16/20 vs 2/20",
      "picture": "https://arxiv.org/html/2612.01109v1/TouchMem_Figure1_two_tier_compact_v10.png",
      "caption": "原文图 1：结构化触觉如何进入代码执行和两层记忆。",
      "sourceDepth": "Reviewed paper",
      "project": "https://flyingc2004.github.io/TouchMem/"
    },
    {
      "id": "2612.01281",
      "name": "HarnessNav-0",
      "en": "HarnessNav-0: A Generalizable Agentic Framework for Interactive Vision-Language Navigation",
      "titleZh": "面向交互式视觉语言导航的通用智能体框架",
      "authors": [
        "Yifei Wang",
        "Delun Li",
        "Rui Chen",
        "Xueyao Wei",
        "Xiheng Yu",
        "Qi Wang",
        "Xingyu Chen",
        "Junzhi Yu"
      ],
      "track": "agentic",
      "first": "2026-12-01",
      "batch": "2026-12-02",
      "keywords": [
        "Interactive Navigation",
        "Semantic Mapping",
        "Replanning"
      ],
      "summary": "当导航任务要求先开柜门或绕开障碍，单次路径规划不够。HarnessNav-0 让视觉语言智能体管理子任务、调用导航和交互工具，并用执行反馈重规划。MultiNav-Bench 交互任务成功率 22.73%，迁移复跑 SPOC 为 10.16%。",
      "cardSummary": "当导航任务要求先开柜门或绕开障碍，单次路径规划不够。HarnessNav-0 让视觉语言智能体管理子任务、调用导航和交互工具，并用执行反馈重规划。MultiNav-Bench 交互任务成功率 22.73%，迁移复跑 SPOC 为 10.16%。",
      "abstractZh": "系统把语言导航与对象交互放在同一运行回路。高层利用语义拓扑图、环境反馈和任务进度决定下一步；底层通过工具接口执行，保留替换控制器和接入 ROS 2 的能力。真实部署展示了导航迁移，但未验证自主物理交互。",
      "why": "只把机器人带到目标附近不足以完成涉及容器、工具或环境状态变化的任务；动作失败后还要能修正任务计划。",
      "method": "VLM 根据当前观测、语义拓扑图与已完成／进行中／待执行子任务决策；感知、导航和交互作为独立工具调用，观察执行反馈后更新地图、切换子任务或重规划。ROS 2 适配器承接真机执行。",
      "result": "MultiNav-Bench（MolmoSpaces／MuJoCo）：纯导航 34.1%，对照原榜单 DualVLN 21.0%（评测口径不与迁移复跑等同）。交互任务 22.73% 对迁移复跑 SPOC 10.16%；去掉 VLN 模块为 11.92%，去掉高层 Agent 为 19.82%。真实 Go2 做了两个室内案例，由人完成需要机械臂的物理交互。",
      "caveat": "仿真交互成功率仍低于四分之一；真机案例不能当作自主操作或定量试验。v1 全文首页第一作者写作 Yifei Wang，摘要元数据写作 Yiei Wang；这里用全文拼写。后续宜固定工具并加入扰动，单独测失败恢复。",
      "metric": "交互仿真：22.73% vs 10.16% SPOC",
      "picture": "https://arxiv.org/html/2612.01281v1/fig2.png",
      "caption": "原文图 2：计划、语义地图、工具执行和反馈构成在线循环。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.01123",
      "name": "DexIC",
      "en": "DexIC: Dexterous Humanoid Agile Object Interaction Control and Skill Composition via World Models",
      "titleZh": "基于世界模型的人形机器人灵巧物体交互控制与技能组合",
      "authors": [
        "Dongting Li",
        "Shilong Tao",
        "Tianyi Zhang",
        "Jie Hu",
        "Zipeng Ye",
        "Yuchen Xie"
      ],
      "org": "美团、清华大学、北京大学、北京工业大学",
      "track": "rl",
      "first": "2026-12-01",
      "batch": "2026-12-02",
      "keywords": [
        "Differentiable World Models",
        "Humanoid Whole-Body Control",
        "Dexterous Manipulation"
      ],
      "summary": "人形机器人既要保持全身平衡，也要在正确时机建立手指接触。DexIC 用可微世界模型优化低层技能，再用脚本串联技能。G1-Inspire 固定起点的未见轨迹成功 6/10，同奖励 PPO 为 0/10。",
      "cardSummary": "人形机器人既要保持全身平衡，也要在正确时机建立手指接触。DexIC 用可微世界模型优化低层技能，再用脚本串联技能。G1-Inspire 固定起点的未见轨迹成功 6/10，同奖励 PPO 为 0/10。",
      "abstractZh": "作者将人形全身运动、手指和被操作物体放进可微动力学预测，并将短滚动优化用于技能训练。上层可组合移动、抓取和放置。与 SuperMimic 属于相邻优化路线，原文未建立直接后续关系。",
      "why": "灵巧手和全身一起控制时，单纯缩小手与物体的距离不能保证接触时机和手指对握，普通 PPO 在稀疏成功条件下也可能难以起步。",
      "method": "分组建模机器人、手指和物体状态，显式使用正向运动学；对接触时机和拇指对握设置奖励，在预测的短轨迹末端接入价值估计。LLM 编写的技能脚本先静态检查、执行时再核验阶段边界。HOI-Retarget 有八类、4,881 条轨迹。",
      "result": "约 9 小时墙钟、两种子、20 条训练和 5 条未见 G1-Inspire 轨迹，同奖励 PPO：固定起点已见 34/40 对 0/40，未见 6/10 对 0/10；参考状态初始化分别 93/120 对 13/120、23/30 对 0/30。H2 仿真固定低层控制器，GPT 脚本 8/10 对随机脚本 2/10。真机 G1 搬运 1.3 kg 箱子 10/10。",
      "caveat": "约 9 小时是墙钟，不是 GPU 小时或样本效率。真机用标准非灵巧手及外部物体位姿，无同协议实机基线；不能据此推断灵巧技能也已定量迁移。",
      "metric": "未见轨迹固定起点：6/10 vs 0/10 PPO",
      "picture": "https://arxiv.org/html/2612.01123v1/method.png",
      "caption": "原文图 2：低层世界模型优化与上层技能组合是两个阶段。",
      "sourceDepth": "Reviewed paper",
      "project": "https://ldt29.github.io/DexIC/"
    },
    {
      "id": "2612.01035",
      "name": "RRL-AC",
      "en": "Regularized Online Residual RL for High-Dimensional Action Chunks",
      "titleZh": "高维动作块的正则化在线残差强化学习",
      "authors": [
        "Minsung Yoon",
        "Yonghoon Dong",
        "Seonil Son",
        "Seongmin Lee",
        "Jeongwon Pyo",
        "Sung-Eui Yoon"
      ],
      "org": "KAIST、RLWRLD",
      "track": "rl",
      "first": "2026-12-01",
      "batch": "2026-12-02",
      "keywords": [
        "Residual Reinforcement Learning",
        "Action Chunking",
        "Online Adaptation"
      ],
      "summary": "整段动作一起微调会遇到高维估值和在线训练瓶颈。RRL-AC 冻结基础策略，仅学习动作块残差，并对 critic 做正则化。真实双臂水壶装配的 580 维动作块，在线约 150 分钟后由 10/30 提升到 24/30。",
      "cardSummary": "整段动作一起微调会遇到高维估值和在线训练瓶颈。RRL-AC 冻结基础策略，仅学习动作块残差，并对 critic 做正则化。真实双臂水壶装配的 580 维动作块，在线约 150 分钟后由 10/30 提升到 24/30。",
      "abstractZh": "该方法以冻结动作策略为先验，只学如何修改它输出的一段未来动作。通过保守价值学习与不确定度约束避免夸大未见动作的收益，并用异步采集和缓存降低高维训练开销。",
      "why": "高维动作块虽能让技能运动更连贯，但逐块在线优化时，即使很小的价值误差也可能把策略拉出训练分布；昂贵的冻结模型反复推理也会拖慢迭代。",
      "method": "残差 actor 修正整个动作块，critic 使用保守约束及分布内 bootstrap；用先验集成的分歧抑制不可靠动作，动态约束偏离行为克隆先验的幅度。采集、回放和学习解耦，缓存可复用的基础策略输出。",
      "result": "DexJoCo 六项仿真动作块为 264 或 528 维；同预算各 3 小时，资源为 2 张学习 H100、2 张处理 H100、8 张采集 L40S。单独学习器从 0.262 到 22.79 次更新/秒，显存 30.75 到 7.49 GiB；不是整体训练提速 87 倍。三项消融中削弱 critic 或集成会损及效果。真机双臂装配约 150 分钟、200 条轨迹、133,502 个转移后，从 10/30 到 24/30。",
      "caveat": "真实定量只覆盖一个任务，未与其他在线 RL 方法做同协议真机对照。优势是纠正已有技能，不是从零发现新技能。应继续测基础策略换域与接触失败时残差是否仍有效。",
      "metric": "真机装配：10/30 → 24/30",
      "picture": "https://arxiv.org/html/2612.01035v1/fig1_image.png",
      "caption": "原文图 1：真实双臂水壶装配与高维动作块的应用。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.01924",
      "name": "TeamField",
      "en": "TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields",
      "titleZh": "利用协作运动场训练人形机器人团队",
      "authors": [
        "Jinwoo Jang",
        "Jaewon Lee",
        "Mangyu Kong",
        "Minsu Jeon",
        "HyungGi Jo",
        "Euntai Kim"
      ],
      "org": "延世大学、全北国立大学",
      "track": "rl",
      "first": "2026-12-01",
      "batch": "2026-12-02",
      "keywords": [
        "Multi-Robot RL",
        "Cooperative Transport",
        "Configuration Space"
      ],
      "summary": "多人形机器人搬桌时，任务约束的是桌子与整个团队，而不只是每个机器人避障。TeamField 先在团队配置空间计算平移和旋转，再给个体 RL 控制器下发指令。8 台仿真人形机器人在分布外障碍布局的成功率为 99.3%，HOTICE 为 83.5%。",
      "cardSummary": "多人形机器人搬桌时，任务约束的是桌子与整个团队，而不只是每个机器人避障。TeamField 先在团队配置空间计算平移和旋转，再给个体 RL 控制器下发指令。8 台仿真人形机器人在分布外障碍布局的成功率为 99.3%，HOTICE 为 83.5%。",
      "abstractZh": "该方法将团队和载荷当作共享规划几何单元，再把整体运动分解为个体速度。实验关注协同运输时的绕障、转向和较大桌面的迁移；论文没有物理多人形机器人评测。",
      "why": "只用个体目标或局部避障，可能让机器人相互拉扯，也可能让桌面边缘撞上障碍，即使所有机器人自己的中心都避开了它。",
      "method": "对团队及载荷的联合占用几何，在配置空间计算全局平移和转动运动场，转换为每个个体的速度命令；用两阶段 RL 训练协作控制。在相同框架下测试去掉团队级命令的影响。",
      "result": "Isaac Gym，默认 8 台人形机器人、60.5 kg 的 2×1.2 m 桌、控制 30 Hz。表 1：同分布 99.5±0.1% 对 HOTICE 87.4±1.1%，分布外 99.3±0.1% 对 83.5±1.6%。换到 3×1.4 m 桌、不重训，分布外 75.8% 对 3.9%。表 4 独立消融：仍保留两阶段训练但无团队指令，分布外 55.5% 对完整方法 99.4%。",
      "caveat": "全为仿真，从已抬起桌子的状态开始，依赖已知地图、精确位姿和固定队形。下一步应测试地图误差、通信延迟、个体掉队和不稳定抓握。",
      "metric": "8 台仿真、分布外：99.3% vs 83.5%",
      "picture": "https://arxiv.org/html/2612.01924v1/fig1_teaser.png",
      "caption": "原文图 1：团队协作搬运；规划对象包含载荷及周围机器人。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});
