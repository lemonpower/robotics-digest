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

issues.push({
  "key": "arxiv-2026-12-03",
  "date": "2026-12-03",
  "batch": "2026-12-03",
  "title": "Verified Recovery & Contact-Aware Robot Learning",
  "curated": true,
  "scope": "arXiv Robotics：86 条主分类新提交、26 条交叉收录、59 条版本替换；五篇均为主分类首发，已核对 v1 全文。SuperMimic 最新为 2026-11-19 v3，本期不重复收录。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：ActiveMoMa 用实跑过的结果教智能体判断失败是否值得重试；ANCHOR 运行时核验目标与执行结果，同主干对照可分辨框架的贡献。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：从源示范切换到学习动作、避障时暂时偏离参考、按落点目标切换击球技能；三个工作都用对照说明什么时候不该照着参考做。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：把错误恢复、任务成功和执行精度分开计量。对触觉研究尤其值得加入直接力反馈基线，并区分换物体后的零样本表现与在线适应后表现。"
    ]
  ],
  "papers": [
    {
      "id": "2612.03729",
      "name": "ActiveMoMa",
      "en": "ActiveMoMa: Distilling Verified Active Recovery for Efficient Agentic Mobile Manipulation",
      "titleZh": "用执行验证蒸馏移动操作机器人的主动恢复能力",
      "authors": [
        "Lin Qian",
        "Yuehao Huang",
        "Xinhai Li",
        "Xiaotao Zhang",
        "Xuanrui Cui",
        "Hujun Yin",
        "Chenjia Bai",
        "Xuelong Li"
      ],
      "org": "中国电信人工智能研究院（TeleAI）、曼彻斯特大学、浙江大学、上海交通大学、Gamma Robotics",
      "track": "agentic",
      "keywords": [
        "Failure Recovery",
        "Mobile Manipulation",
        "Execution-Verified Distillation"
      ],
      "first": "2026-12-02",
      "batch": "2026-12-03",
      "summary": "面对抓取或放置失败，机器人需要判断重试还是换目标。ActiveMoMa 从仿真失败快照实际试跑候选，并把验证结果蒸馏给学生。BEHAVIOR-1K 六项未见实例平均进度得分 72.4%，未验证学生 66.4%；真机 Astribot S1 展示了重试与换目标。",
      "cardSummary": "面对抓取或放置失败，机器人需要判断重试还是换目标。ActiveMoMa 从仿真失败快照实际试跑候选，并把验证结果蒸馏给学生。BEHAVIOR-1K 六项未见实例平均进度得分 72.4%，未验证学生 66.4%；真机 Astribot S1 展示了重试与换目标。",
      "abstractZh": "教师能生成候选修复，却未必知道哪条实际能执行。ActiveMoMa 在可恢复的仿真快照中分别执行候选，将有效的动作参数和目标以及未找到有效重试时的重规划决策作为监督。最终部署的学生直接根据图像、历史和工具的实测报告发出下一次调用，不需在线运行仿真验证。",
      "why": "盲目多试既浪费时间也可能把系统留在不可达目标上；只留成功修复的训练样本，又训练不出及时放弃的能力。",
      "method": "把候选生成和结果核验分离，按决策、动作参数、替代目标逐层验证。部署时感知、规划、抓取等工具回报实测结果。与模仿教师的首选不同，学生从同一失败状态下执行过的备选方案学习。",
      "result": "BEHAVIOR-1K 表 1：完整学生在不可恢复／可恢复测试状态的重规划率 54%／13%，教师 38%／24%，未验证同学生 3%／0%。六项各 20 个未见实例，学生双轮均值：平均任务得分 72.4%，未验证 66.4%，教师 73.4%；三个难任务无效调用 5.2 次/回合，未验证 8.9。单张 RTX 5090 上每次决策中位数 1.65 秒。真机换目标案例 16 次调用完成；同一混合搬运任务与教师各 26 次调用，10.4 对 17.4 分钟。",
      "caveat": "可恢复性只相对所试候选与工具定义。真机换目标与计时是案例，不是大规模对照；后续可按失败类别报告重复真机试验和误判代价。",
      "metric": "六项未见仿真进度：72.4% vs 66.4%（未验证）",
      "picture": "https://arxiv.org/html/2612.03729v1/teaser.png",
      "caption": "原文图 1：仿真中执行候选以产生监督；部署时根据工具报告选择重试、换目标或重规划。",
      "sourceDepth": "Reviewed paper",
      "project": "https://activemoma.github.io/"
    },
    {
      "id": "2612.02981",
      "name": "ANCHOR",
      "en": "ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language Navigation and Mobile Manipulation",
      "titleZh": "用于零样本视觉语言导航与移动操作的运行时执行框架",
      "authors": [
        "Aathman Tharmasanthiran",
        "Robin M. A. Eshraghi",
        "Jayanth Srinivasa",
        "Akshay Jajoo",
        "Upinder Kaur"
      ],
      "org": "普渡大学、Cisco Systems",
      "track": "agentic",
      "keywords": [
        "Vision-Language Navigation",
        "Runtime Verification",
        "Mobile Manipulation"
      ],
      "first": "2026-12-02",
      "batch": "2026-12-03",
      "summary": "语言模型说对了下一步，不代表机器人真的穿过了正确的门。ANCHOR 独立检查动作目标、审核运动结果并管理空间记忆。R2R-CE 同 Qwen3.8-27B 对照，成功率 63.0% 对 AgenticNav 48.0%；实验证据来自仿真。",
      "cardSummary": "语言模型说对了下一步，不代表机器人真的穿过了正确的门。ANCHOR 独立检查动作目标、审核运动结果并管理空间记忆。R2R-CE 同 Qwen3.8-27B 对照，成功率 63.0% 对 AgenticNav 48.0%；实验证据来自仿真。",
      "abstractZh": "ANCHOR 把高层视觉语言规划从执行责任中拆开。底层把图像和地图提示变成度量目标并调用导航、分割和抓取组件；执行框架自己做核验、缓存和恢复。研究通过固定主干与逐项移除模块，检验提升是否真来自运行时。",
      "why": "规划器提出了语义正确的目的地，底层到达容差却不懂门进错了没有；在长任务里这种错误会向后累积。",
      "method": "无状态 VLM 只能调用带类型的语义原语。移动前通过几何与语义检查拒绝或修正目的点；移动中监控是否停滞；结束后用沿途关键帧审计是否走错门。持久化地点访问记忆与诊断能触发重定位或后退。",
      "result": "同一 Qwen3.8-27B 主干的 R2R-CE：SR 63.0% vs AgenticNav 48.0%，SPL 43.80 vs 33.57，停止误差 4.33 m vs 5.65 m；去掉运动后审计 SR 28.0%，去掉访问记忆 32.0%。OmniGibson 五项适配 R1Pro 家务任务各五种随机配置，部分完成 q-score 均值 67.3% vs 示范训练 RLC 26.6%，不是整任务成功率。",
      "caveat": "无实体机器人评测；操作前核验主要是几何检查，不能解决封闭柜门、抽屉等接触任务。更换 Gemma 主干无需改工具，但 SR 降至 24.0%，说明架构可换模型不代表性能不依赖模型。",
      "metric": "同主干导航仿真：63.0% vs 48.0%",
      "picture": "https://arxiv.org/html/2612.02981v1/x1.png",
      "caption": "原文图 3：一次 R2R-CE 导航中，系统在运动前核验门口目标，在运动后确认是否穿过正确的门。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.02847",
      "name": "Replay and Reinforce",
      "en": "Replay and Reinforce: Reusing One Demonstration to Learn Cross-Object Contact-Rich Manipulation",
      "titleZh": "复用单条示范学习跨物体接触操作",
      "authors": [
        "Chengyandan Shen",
        "Wilbert Peter Empleo",
        "Iñigo Iturrate"
      ],
      "org": "南丹麦大学 SDU Robotics、Maersk McKinney Møller Institute",
      "track": "rl",
      "keywords": [
        "Real-World RL",
        "Demonstration Reuse",
        "Force Feedback"
      ],
      "first": "2026-12-01",
      "batch": "2026-12-03",
      "summary": "原示范在新物体上会过力或脱离接触。R²RL 用力和力矩状态及不确定性感知价值门控，每步选择回放还是换成学习动作。UR5e 真机上，OpenBox、PlugIn 无目标示范各 10/10，直接回放均 0/10。",
      "cardSummary": "原示范在新物体上会过力或脱离接触。R²RL 用力和力矩状态及不确定性感知价值门控，每步选择回放还是换成学习动作。UR5e 真机上，OpenBox、PlugIn 无目标示范各 10/10，直接回放均 0/10。",
      "abstractZh": "一条源物体示范即使不能在目标物体上复现，也可以作为在线探索的候选行为。R²RL 保留时间索引回放策略，再按当前接触状态判断要不要执行对应动作。真实训练不经过仿真；两条源示范覆盖两个迁移组。",
      "why": "物体刚度、摩擦及装配公差不同，直接复现原轨迹可能推力过大或提前滑脱；持续使用示范当固定残差底座也可能限制探索。",
      "method": "UR5e 状态含运动和力／力矩。每步用五个 critic 的估计及分歧比较示范动作与 RL 动作，由胜出者直接控制；不必叠加到示范动作上。在线收集的目标域经验用 IQL 价值更新与行为正则训练。",
      "result": "20 Hz 笛卡尔速度控制，真机训练重复 3 次。表 I 每项 10 次：SnapOpen 100%、OpenBox 100%、PegInHole 90%、PlugIn 100%；回放分别 100%、0%、20%、0%。无目标示范的 OpenBox、PlugIn，对照 RLPD 即使用十条源示范仍 0/10、0/10，IBRL 为 5/10、1/10。另有 SnapOpenNew 力曲线和五任务总体 90–100%、10–30 分钟在线训练报告。OpenBox 消融中，两种残差变体回报接近零；不确定门控加行为正则更早获得回报。",
      "caveat": "目标物体仍需在线交互；迁移组依赖人为设定的任务坐标与接触时序相近，并非零样本跨任意物体。状态是力／力矩而非触觉图，适合作为触觉补全方案的直接接触反馈对照。",
      "metric": "真机跨物体：OpenBox、PlugIn 各 10/10 vs 回放 0/10",
      "picture": "https://arxiv.org/html/2612.02847v1/figures/fx_snapopen_openbox_three_trajectory_comparison.png",
      "caption": "原文图 3：直接回放的过力与脱离接触，对比在线学习后维持接触的法向力曲线。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.03087",
      "name": "Safety-Conditioned Motion Tracking",
      "en": "Safety-Conditioned Motion Tracking for Humanoid Robots",
      "titleZh": "人形机器人的安全条件化运动跟踪",
      "authors": [
        "Daniel Morton",
        "Marco Pavone",
        "Carmelo Sferrazza",
        "Koushil Sreenath"
      ],
      "org": "Amazon FAR、斯坦福大学、NVIDIA Research、加州大学伯克利分校",
      "track": "rl",
      "keywords": [
        "Humanoid Motion Tracking",
        "Safety Curriculum",
        "Sim-to-Real"
      ],
      "first": "2026-12-02",
      "batch": "2026-12-03",
      "summary": "跟踪参考动作时，机器人应只在障碍附近改动作。该工作给预训练跟踪策略加入局部近障信息，先罚碰撞再引入终止。LAFAN1 八种动作仿真中，球障场景累计违约量平均下降 97.35%；G1 仅做实机演示。",
      "cardSummary": "跟踪参考动作时，机器人应只在障碍附近改动作。该工作给预训练跟踪策略加入局部近障信息，先罚碰撞再引入终止。LAFAN1 八种动作仿真中，球障场景累计违约量平均下降 97.35%；G1 仅做实机演示。",
      "abstractZh": "在不放弃已有全身跟踪能力的前提下，作者将障碍信息接入既有控制策略，并用碰撞惩罚和提前终止训练让步行为。用训练中未出现的圆柱和围栏评估障碍几何泛化。它与 SuperMimic 共享全身跟踪问题，但不是可微世界模型，也未核实为直接后续。",
      "why": "敏捷参考动作与避障冲突时，单纯追踪会撞；简单停住也可能因姿态和动量而站不稳。",
      "method": "用球体近似身体，编码与障碍的距离、方向及相对运动。新增输入零初始化以保留初始策略行为；先用穿透惩罚微调，再结合概率终止，并保留少量从已违规状态起步的训练以练习脱离冲突。",
      "result": "八种 LAFAN1 参考动作，MuJoCo 评测。球障累计违约量均值 1.75 → 0.46 → 0.06 m·s（原策略／加惩罚／完整课程）。表 II 报告按动作的平均降幅：球障 97.35%、未见几何圆柱 97.62%、围栏 99.40%。最难 sprint1 球障降幅 86.02%。训练用 4 张 L40S、每卡 4,096 个环境，名义／惩罚／终止分别 30k／20k／20k 次迭代，不是环境步或 GPU 小时。真机 G1 在 3×4 m 动捕区域跟踪 dance1 并避让移动锥桶。",
      "caveat": "累计违约量降低不等于无碰撞保证；高速冲刺仍难，G1 依赖外部动捕、没有系列对照的碰撞率。后续可在相同目标动作上测试感知误差和延迟下的最差违约。",
      "metric": "球障仿真：1.75 → 0.06 m·s",
      "picture": "https://arxiv.org/html/2612.03087v1/headline.png",
      "caption": "原文图 2：球障是训练分布相近的几何，圆柱与围栏用来检查对未见几何的泛化。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.03794",
      "name": "Beyond Hitting",
      "en": "Beyond Hitting: Learning Diverse Humanoid Badminton Skills with Targeted Return Control",
      "titleZh": "不只打到球：学习多种人形羽毛球技能与定向回球",
      "authors": [
        "Chenhao Liu",
        "Ningyuan Tian",
        "Leyun Jiang",
        "Kairan Yao",
        "Jincheng Fu",
        "Yu Zhang",
        "Xiaoyu Ren"
      ],
      "org": "Phybot Technology（广州）",
      "track": "rl",
      "keywords": [
        "Humanoid Whole-Body Control",
        "Skill Selection",
        "Sim-to-Real"
      ],
      "first": "2026-12-02",
      "batch": "2026-12-03",
      "summary": "碰到羽毛球与把球送到指定区域是两件事。Beyond Hitting 以三个风格先验训练单一全身策略，再按来球与目标落点选择技能。5 个目标区真机测试，有效击球率 81.0%，但按目标回球成功率只有 25.5%。",
      "cardSummary": "碰到羽毛球与把球送到指定区域是两件事。Beyond Hitting 以三个风格先验训练单一全身策略，再按来球与目标落点选择技能。5 个目标区真机测试，有效击球率 81.0%，但按目标回球成功率只有 25.5%。",
      "abstractZh": "作者把上手击球、下手正手和下手反手放进同一控制策略，并分阶段从移动、击球训练到落点控制。对照表显示，只把击中作为目标会得到更高击球率，却明显牺牲落点控制。",
      "why": "运动策略既要及时到达截击点、保持稳定，又要控制拍面与出球状态，打到球不能代替对任务目标的检验。",
      "method": "用 2 分 44 秒重定向人体动作建立三个独立 AMP 风格判别器；非对称 actor-critic PPO 训练 24 关节全身策略，按球的预测截击状态、机器人状态和目标区域选技能，挥拍过程保持技能编号。",
      "result": "Isaac Gym 仿真按训练轨迹库采样来球：有效击球率 88.9%，定向回球成功率 81.5%；最弱上手技能分别 75.2% 与 68.5%。去掉学习式选择器回球降至 74.0%；去掉落点奖励，有效击球升至 97.7% 但定向回球降到 19.1%。5 个真机目标区各约 40 球：81.0% 击球、25.5% 定向回球，平均落点误差 1.218 m（仿真 0.450 m）。固定回球区域的人机对拉另计，三位对手都出现超过 40 拍的回合，平均为 11 拍。",
      "caveat": "仿真来球来自训练轨迹生成分布，不是未见轨迹基准；真机依赖 8 台外部动捕相机并缺少同协议硬件基线。回合长度不能替代定向落点成功；值得先补上碰撞与气动建模、早期球轨迹估计的对照。",
      "metric": "真机击球 81.0%，定向回球 25.5%",
      "picture": "https://arxiv.org/html/2612.03794v1/system_overview_1.png",
      "caption": "原文图 2：三个风格先验、击球技能选择和目标落点如何接入全身控制。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-04",
  "date": "2026-12-04",
  "batch": "2026-12-04",
  "title": "Tactile Verification, Adaptive Control & SuperMimic Follow-up",
  "curated": true,
  "scope": "arXiv Robotics：106 条主分类新提交、21 条交叉收录、48 条版本替换。五篇均为主分类首发，已核对 v1 全文；Taming First-Order Gradients 是直接改进工作，而非 SuperMimic 新版本（原论文仍为 11 月 19 日 v3）。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：ADLIB 在编辑动作和重规划间按需切换，SnowBall 用带证据的经验改写执行；TACMI 只负责动作核验，不是完整智能体。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：可微世界模型的梯度修正降低达到原版 SuperMimic 误差阈值的 GPU 小时；DexTacHIL-RL 的视触觉真机消融改善遮挡下抓稳判定。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：可固定动作专家，比较直接接触信号、候选动作重排和图像补全。单独拆开触觉进入策略还是进入训练奖励。"
    ]
  ],
  "papers": [
    {
      "id": "2612.05318",
      "name": "Taming First-Order Gradients",
      "en": "Taming First-Order Gradients in Differentiable World Models for Agile Humanoid Control",
      "titleZh": "改善可微世界模型的一阶梯度以实现敏捷人形控制",
      "authors": [
        "Han Yu",
        "Yubiao Ma"
      ],
      "org": "Humanoid Robotics (Shanghai)、北京理工大学",
      "track": "rl",
      "keywords": [
        "Differentiable World Models",
        "Humanoid Motion Tracking",
        "SuperMimic"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "直接改进 SuperMimic 的训练环：抑制接触梯度尖峰、校准终端价值导数、提高困难起点的采样权重。G1 仿真 440 个动作、同单卡 RTX 4090，达到原版收敛误差所需 GPU 小时分别缩短 2.7 倍和 3.1 倍。",
      "cardSummary": "直接改进 SuperMimic 的训练环：抑制接触梯度尖峰、校准终端价值导数、提高困难起点的采样权重。G1 仿真 440 个动作、同单卡 RTX 4090，达到原版收敛误差所需 GPU 小时分别缩短 2.7 倍和 3.1 倍。",
      "abstractZh": "沿用 SuperMimic 的策略架构、世界模型、奖励和模拟器，将改进集中在训练梯度。对两种坐标表示都使用同一套算法，在三种子试验中改善收敛跟踪和扰动鲁棒性；未做真机验证。",
      "why": "接触会引起梯度尖峰，短时想象又截断长期影响；拟合值函数标量不保证其导数正确，均匀采样还会漏掉困难状态。",
      "method": "将世界模型滚动延长到 48 步并用中位数约束尖峰；把失败风险与跟踪价值拆开，用真实模拟器窗口对齐终端导数；优先选择高误差起点，并让早期逆动力学残差先验随训练衰减至零。辅助模块都只在训练期使用。",
      "result": "29 自由度 G1、MuJoCo-Warp 4,096 个环境、1 张 RTX 4090，440 个参考动作含 81 个敏捷动作，三种子均用 20,000 次更新、每次相同外部模拟器步数。最终全库 MPJPE-L：广义坐标 38.76→29.00 mm，最大坐标 36.29→28.00 mm；同目标 GPU 小时少 2.7/3.1 倍，但跑满更新的用量分别为 2.02 vs 1.23、1.94 vs 1.15 GPU·h。对未见摩擦、负载和推扰，误差约低 15–25%。早期移除分解 critic 的消融损失最大。",
      "caveat": "这是直接改进论文，不是原论文新版本。两种表示均只有仿真证据；81 条敏捷动作是训练动作库的子集，未见的是物理扰动。比较的是同目标算力，不是相同更新数下更省算力；早期消融不能替代完整收敛消融。",
      "metric": "同目标：GPU 小时少 2.7/3.1 倍；G1 仿真",
      "picture": "https://arxiv.org/html/2612.05318v1/fig1_qualitative_strip.png",
      "caption": "原文图 4：模拟 G1 的六类敏捷动作比较，两种坐标表示都与原版对照。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.05756",
      "name": "DexTacHIL-RL",
      "en": "DexTacHIL-RL: Task-Constrained Human Intervention for Visuo-Tactile Dexterous Reinforcement Learning",
      "titleZh": "任务约束的人机干预式视触觉灵巧强化学习",
      "authors": [
        "Ruiqiang Wang",
        "Fucai Zhu",
        "Yanhou Lai",
        "Koichi Hashimoto"
      ],
      "org": "日本东北大学",
      "track": "rl",
      "keywords": [
        "Tactile Perception",
        "Human-in-the-Loop RL",
        "Dexterous Manipulation"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "把 16 自由度手部动作压缩成任务路径上的进度，人和策略用同一个接口纠错；让指尖触觉同时进入策略和奖励判定。Denso＋LEAP 四项真机、每项 20 次，加入触觉后平均成功率 43%→90%。",
      "cardSummary": "把 16 自由度手部动作压缩成任务路径上的进度，人和策略用同一个接口纠错；让指尖触觉同时进入策略和奖励判定。Denso＋LEAP 四项真机、每项 20 次，加入触觉后平均成功率 43%→90%。",
      "abstractZh": "作者针对人工接管难以同时控制许多指关节、视觉又常看不清抓持是否建立的问题，先用少量关键手型定义低维路径，再用 HIL-SERL 在线学习。触觉形变热图既辅助选择动作，也改善接触成功的训练标签。",
      "why": "手指遮挡目标会让视觉奖励误判抓稳；直接遥操作 16 个关节又难在短时间内做稳定调整。",
      "method": "人工示教关键手型，在线投影到分段线性路径，以一维进度控制手指，并与机械臂笛卡尔位姿增量一起输出。9DTact 原始信号转成形变热图，与图像和本体状态融合；接管片段额外进示范缓冲。",
      "result": "四项各 20 次，触觉前后成功率：拿球放置 15→85%、扭瓶盖 80→85%、翻转 40→90%、插管 35→100%。同动作接口下 HG-DAgger 和扩散策略平均 23%、45%，完整法 90%。单台 RTX 5090 工作站训练墙钟均值 3.8→2.8 小时，以选定的评测检查点计；两项任务按两段子策略训练时间求和。",
      "caveat": "手型路径需要按任务人工设计，无跨任务通用手策略证据。触觉同时改变策略输入和奖励分类器，43→90% 不能归因于其中任一项；可固定策略和奖励分别做 2×2 消融。",
      "metric": "四项各 20 次真机：43%→90%（视觉→视触觉）",
      "picture": "https://arxiv.org/html/2612.05756v1/tactile.png",
      "caption": "原文图 5：在拿球等任务中，触觉区分遮挡下是否实际抓稳。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.05833",
      "name": "ADLIB",
      "en": "ADLIB: Agentic Motion Adaptation on Demand for Humanoid Loco-Manipulation with Improvised Behaviors",
      "titleZh": "按需重规划与动作改写的人形移动操作",
      "authors": [
        "Wontaek Kim",
        "Daesol Cho",
        "Jeongeun Park",
        "Minjung Kim",
        "Chan Lee",
        "Jennifer G. Kim",
        "Sehoon Ha"
      ],
      "org": "佐治亚理工学院、Neuromeka",
      "track": "agentic",
      "keywords": [
        "On-Demand Reasoning",
        "Humanoid Loco-Manipulation",
        "Motion Editing"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "目标有小幅变化时，让快模块直接改写动作；改不到才叫慢速语言智能体重想。15 项仿真、150 回合成功率 80.7%，改进后最好基线 36.7%；真机移动托盘案例 6 次局部更新无需重新问语言模型。",
      "cardSummary": "目标有小幅变化时，让快模块直接改写动作；改不到才叫慢速语言智能体重想。15 项仿真、150 回合成功率 80.7%，改进后最好基线 36.7%；真机移动托盘案例 6 次局部更新无需重新问语言模型。",
      "abstractZh": "ADLIB 用慢语言模型从动作库决定做什么，并让快速、非生成式视觉语言模块不断检查正在执行的动作还能否适配当前场景。可行时直接编辑动作，不可行时停止并触发新的计划。",
      "why": "固定程序不能覆盖意外变化，逐步询问大模型又来不及追随移动目标。",
      "method": "动作库存储控制点、节奏与姿态参考。快模块根据机载 RGB-D 调整手部轨迹，能根据目标运动做预判；无可行编辑才把决策交还给语言智能体。步行、跪下和爬行仍调用已有控制器。",
      "result": "15 项仿真、每项 10 种子：ADLIB 80.7%，经练习的 HuGo+ 36.7%、AgP+ 33.3%；去掉静默重编辑降到 39.3%，去掉重想降到 58.7%。单次场景变化测试中，可达位置变化正确处理 45/47（中位 0.3 秒），不可达 15/17（新动作中位 7.5 秒）。真机托盘总移动 34 cm，局部改写 6 次，每次约滞后 0.35 秒；另有钻桌和摘摆动香蕉案例。",
      "caveat": "真机是案例而非重复试验成功率。手部编辑受手工动作库限制；慢层仍可能等数秒，无法把案例外推为任意全身动作。",
      "metric": "15 项仿真：80.7% vs 36.7% HuGo+",
      "picture": "https://arxiv.org/html/2612.05833v1/teaser_fig.png",
      "caption": "原文图 1：机载视觉驱动的摘香蕉、跟随托盘、双手迷宫与钻桌取物真机案例。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.05284",
      "name": "SnowBall",
      "en": "Robots Should Not Start Over",
      "titleZh": "机器人不应每次从头做起",
      "authors": [
        "Zeyu Lou",
        "Yanhong Zeng",
        "Shaohan Yu",
        "Yong Wang",
        "Ken Li",
        "Jiazhe Wei",
        "Wende Tan",
        "Yujun Shen",
        "Yukang Cao",
        "Chenyang Si"
      ],
      "org": "南京大学、蚂蚁集团、浙江大学、帝国理工学院、南洋理工大学",
      "track": "agentic",
      "keywords": [
        "Robot Memory",
        "Evidence-Grounded Reuse",
        "Closed-Loop Control"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "将过往执行整理成有适用条件、能追溯证据的经验；执行 VLM 根据新画面决定照搬还是重新测量。Franka 四任务各 10 次，同执行主干对照 30/40 vs Native Codex 17/40。",
      "cardSummary": "将过往执行整理成有适用条件、能追溯证据的经验；执行 VLM 根据新画面决定照搬还是重新测量。Franka 四任务各 10 次，同执行主干对照 30/40 vs Native Codex 17/40。",
      "abstractZh": "SnowBall 分离执行 VLM 与记忆智能体，模型权重固定。前者决定末端动作和观察边界，后者从成功与失败记录中整理带条件的案例并按结果修订。已有知识并非固定轨迹，而是下一次控制决策的参考。",
      "why": "简单保留完整日志既耗上下文，也可能把上一个物体的位姿误用到当前物体。经验必须说明什么时候、为什么能用。",
      "method": "检索先返回带适用条件的知识及链接的案例和图像。执行 VLM 根据坐标系、物体和接触条件决定复用参数或重新测量，并记录引用。记忆代理保存支持与冲突证据，经来源和一致性检查后修订。",
      "result": "RoboDojo 42 项×50 轮：按维度宏平均 56.50%，合并为 1,167/2,100。固定主干、工具和调用预算的四项留出试验，任务均值 27.3%→35.5%（133/480→171/480）。去几何工具的独立消融 52.4%→29.4%。Franka 放鸭、推苹果、写数字、倒水各十次，完整系统 30/40 vs Native Codex 17/40；Piper 经验迁移到 UR、ARX 为 14/20、9/20，对空库 11/20、7/20。",
      "caveat": "真机完整系统对照不只差一个记忆模块；隔离记忆效果要看仿真留出对照。后来成功试验调用减少的分析只计成功样本，不能推断全部试验都更快。",
      "metric": "Franka 四任务：30/40 vs 17/40，同执行主干",
      "picture": "https://arxiv.org/html/2612.05284v1/fig2_execution.png",
      "caption": "原文图 2：带视觉证据的执行检查如何产生新经验并反馈给未来决策。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.05625",
      "name": "TACMI",
      "en": "Act with Sight, Verify by Touch: Adapting VLAs to Object Insertion via Tactile Memory Retrieval",
      "titleZh": "以视觉提议动作、以触觉验证：通过触觉记忆适配插入任务",
      "authors": [
        "Takuma Tsukakoshi",
        "Yang-Sen Lin",
        "Toshihiko Fukushima",
        "Masashi Hamaya",
        "Mai Nishimura"
      ],
      "org": "OMRON SINIC X、早稻田大学、阳明交通大学",
      "track": "agentic",
      "keywords": [
        "Tactile Verification",
        "Contact-Rich Insertion",
        "Action Reranking"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "VLA 只用视语言产生候选，不直接读触觉；外部验证器按实时触力和经验重排动作块。UR5e 五种插销每配置各 32 次，未见星形 18.8%→75.0%。只覆盖闭环的动作核验模块。",
      "cardSummary": "VLA 只用视语言产生候选，不直接读触觉；外部验证器按实时触力和经验重排动作块。UR5e 五种插销每配置各 32 次，未见星形 18.8%→75.0%。只覆盖闭环的动作核验模块。",
      "abstractZh": "在不改 VLA 输入的前提下，TACMI 用小型非参数记忆为动作候选打分。公开结果比较同一微调 VLA 有无核验器，以及记忆是否包含脱困原语。",
      "why": "插销卡住和已对齐在相机里可能相近；仅用少量示范微调很难让预训练模型学好罕见的纠偏动作。",
      "method": "π0.5-LoRA 看视觉和指令并采样多个动作块；TACMI 将每个候选与当前腕部力／力矩及分布式指尖力配对，在插入与恢复原语库中做近邻检索，选择最匹配动作后执行。",
      "result": "UR5e、Hand-e、PapillArray、打印插销配孔公差 2 mm。每种各 32 次：圆形 84.4→100%、方形 65.6→84.4%；未见三角 59.4→87.5%、五边 65.6→93.8%、星形 18.8→75.0%。方形用含恢复库比仅插入库高 12.5 个百分点；换用另一批示范微调的较弱 VLA，完整库 31.2→75.0%，仅插入库仅到 34.4%。",
      "caveat": "它是动作核验与恢复模块，不是完整智能体；不能选出 VLA 没提出的动作。评测集中在单臂插入及同传感器，几何泛化不能外推到其他任务，部分条件下仍有保护停机。",
      "metric": "未见星形插销：18.8%→75.0%，各 32 次",
      "picture": "https://arxiv.org/html/2612.05625v1/inference.png",
      "caption": "原文图 3：候选动作来自 VLA，触觉和力只进入外部排序器。",
      "sourceDepth": "Reviewed paper"
    }
  ],
  "supplemental": [
    {
      "id": "2612.04415",
      "name": "InSync",
      "en": "InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning",
      "titleZh": "用强化学习对齐智能体机器人的高层规划与低层执行",
      "authors": [
        "Junwei Yu",
        "Tsung-Han Wu",
        "Zirui Wang",
        "Fangzhou Zhao",
        "Guanyou Li",
        "Joseph E. Gonzalez",
        "Adam Yala",
        "David M. Chan",
        "XuDong Wang",
        "Trevor Darrell"
      ],
      "org": "加州大学伯克利分校、加州大学旧金山分校、杜克大学（按原文列示）",
      "track": "agentic",
      "keywords": [
        "Planner–Executor Alignment",
        "Turn-Level Credit",
        "World-State Verification"
      ],
      "first": "2026-12-01",
      "batch": "2026-12-04",
      "summary": "低层抓取失败后，高层不该继续下达放置指令。InSync 冻结执行策略，用模拟器核验每轮状态，专门惩罚造成不一致的高层决策。Qwen3.5-4B 的 EB-ALFRED 仿真成功率 83.7%，对 GRPO 72.7%；未见 EB-Habitat 为 56.3% 对 43.3%。",
      "abstractZh": "在高层 VLM 发指令、低层技能执行的系统里，实际执行跟计划可能不同。作者使用模拟器可验证的状态转换定位错误发生在哪一轮，再以强化学习训练高层规划器。目标是让规划器在下一轮根据执行结果决策，而非把子技能指令当成已发生的事实。",
      "why": "仅有任务成败会把多个决策混为一谈，无法指出哪一轮忽略了抓取未实现、物体状态未变化等低层反馈。",
      "method": "冻结 System 1（符号技能、VLA 或世界动作模型），由 System 2 VLM 与环境多轮交互。训练时状态核验器识别预定义的规划—执行不一致；总任务成功仍有主奖励，对不一致单独扣分，并把信用分配到发生错误的轮次，而不是只改变回合平均回报。",
      "result": "Qwen3.5-4B 在 EB-ALFRED 官方 300 回合：InSync 83.7%／不一致率 2.18%，GRPO 72.7%／7.65%；若只加回合级不一致惩罚，是 75.7%／7.85%。到 GRPO 最佳成功率及最低不一致分别用约 1/3.9、1/4.5 的训练 FLOPs，不是墙钟或 GPU 小时。EB-Habitat 300 回合不重训：56.3% 对 43.3%，每百次动作违规 0.69 对 2.16。冻结 π0.5 的 RoboLab 模糊指令 97 项留出任务：27.1% 对 23.0% GRPO。",
      "caveat": "全部为仿真；训练期核验依赖特权状态，只能标注预定义错误，不能证明传感器在遮挡中可靠识别接触。可用腕力、触觉或视觉估计替换状态核验，单独量化误报、漏报及闭环成果。",
      "metric": "EB-ALFRED 仿真：83.7% vs 72.7%（GRPO）",
      "picture": "https://arxiv.org/html/2612.04415v1/insync_fig2_v4.png",
      "caption": "原文图 2：比较高层计划与实际执行状态，给造成不一致的轮次提供定向训练信号。",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "低层抓取失败后，高层不该继续下达放置指令。InSync 冻结执行策略，用模拟器核验每轮状态，专门惩罚造成不一致的高层决策。Qwen3.5-4B 的 EB-ALFRED 仿真成功率 83.7%，对 GRPO 72.7%；未见 EB-Habitat 为 56.3% 对 43.3%。"
    },
    {
      "id": "2612.05206",
      "name": "DC-HIL + VRA",
      "en": "Dual-Channel Human Intervention Learning and Variable Residual Authority for Frozen-VLA Residual RL",
      "titleZh": "冻结 VLA 的残差强化学习：双通道人类干预与自适应修正幅度",
      "authors": [
        "Shohei Kamiguchi",
        "Fabio Cuccaro",
        "Cristian C. Beltran Hernandez",
        "Masashi Hamaya"
      ],
      "org": "OMRON SINIC X",
      "track": "rl",
      "keywords": [
        "Human-in-the-Loop RL",
        "Residual Policy",
        "Frozen VLA"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "summary": "冻结 π0.5 后，不把人工接管只当普通回放数据：同时监督残差、纠正接管前的价值估计，并学习修正幅度。UR5e 真机 6,000 步插销 24/30 vs 冻结 EXPO-FT 6/30；移动烤面包机后的拨杆任务在同幅度上限和 4,000 步下为 21/30 vs 2/30。",
      "abstractZh": "作者研究单张 GPU 上如何更新小型残差控制器而保留大模型。关键是把人工干预拆成三种可学习信息：操作者如何改动作、什么原动作导致接管，以及策略应允许多大修正。",
      "why": "普通回放告诉策略人做了什么，却没有区分纠正的是哪个候选动作，或接管前的动作是否导致失误。预设残差太小又可能无法纠正分布变化。",
      "method": "每项任务用 15 条示范微调 π0.5 后冻结；基础 VLA 提议动作块，actor 添加有界残差，critic 同时给原候选与修正候选评分。接管时用相对原动作的纠偏量监督 actor，下调与接管矛盾的 critic 目标，并按人的修正是否超界学习残差上限。",
      "result": "UR5e 10 Hz、平移和夹爪控制，单张 RTX PRO 6000 Blackwell。6,000 环境步：抓方块 23/35 vs EXPO-FT 12/35；固定幅度 DC-HIL 为 20/35，冻结 π0.5 为 15/35。插销 24/30 vs 6/30，冻结 π0.5 零成功。拨杆 4,000 步、同修正幅度 β=1.0，21/30 vs 2/30。robosuite 抓取 6,000 步：25/30 vs 19/30。真机结果是无人接管评测，不是训练中含人工救场的成功率。",
      "caveat": "任务级结果来自单次训练曲线，不能推断多种子效率；作者也未在三项真机任务都做完整组件消融。同幅度拨杆对照排除了仅靠较大幅度，但不能单独量化 actor、critic 各贡献多少。",
      "metric": "真机插销：24/30 vs 6/30（6,000 环境步）",
      "picture": "https://arxiv.org/html/2612.05206v1/figures/task_cube_cell.jpg",
      "caption": "原文图 4(a)：用于无人接管评测的 UR5e 抓方块工位。",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "冻结 π0.5 后，不把人工接管只当普通回放数据：同时监督残差、纠正接管前的价值估计，并学习修正幅度。UR5e 真机 6,000 步插销 24/30 vs 冻结 EXPO-FT 6/30；移动烤面包机后的拨杆任务在同幅度上限和 4,000 步下为 21/30 vs 2/30。"
    },
    {
      "id": "2612.04919",
      "name": "Post-Grasp Retrieval",
      "en": "Post-Grasp Retrieval in Cluttered Scenes via Zero-Shot VLM-guided Spatial Reasoning and Active Perception",
      "titleZh": "利用零样本视觉语言空间推理与主动感知，从杂乱场景取出已抓住的物体",
      "authors": [
        "Seung Hoon Jeong",
        "Eric Minjun Kim",
        "Hansol Ryu",
        "Jeongho Noh",
        "Ayoung Kim"
      ],
      "org": "首尔大学机械工程系",
      "track": "agentic",
      "keywords": [
        "Post-Grasp Retrieval",
        "Active Perception",
        "Spatial Reasoning"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "cardSummary": "抓住物体后有时不能直接往上提。该模块主动换视角，用 VLM 判断周围物体关系，再用几何间隙筛选实际取出方向。Franka Panda 同十个场景完成 10/10，垂直提取为 6/10；平均周边位移不一定全项目占优。",
      "abstractZh": "本文只解决抓稳之后如何取出的问题。周围物体可能压住目标、支撑目标或遮挡边缘，点云也不一定完整。作者将主动观察、跨视角语义方向判断与几何空间检查结合，在不训练任务策略的情况下决定取出方向。",
      "why": "把提取当成单纯的避障路径规划，可能因为初始接触判定无解或因为重建有缺口而误判安全。有些低扰动方向需结合材质、遮挡和周边物体的物理关系。",
      "method": "体素地图选能补齐目标周边未知区域的观察位姿；若某次观测未消除目标体素的不确定性，对它降权。VLM 对候选方向在多个视图中的投影打分，汇回三维，再用 TSDF 重建表面对扫掠体积的间隙作二次评分并执行。该模块不接管整任务，也未演示执行卡住后的恢复。",
      "result": "Isaac Sim 表 I：30 场景、270 次尝试的对照中，完整法提取成功率 96.2%，FetchBench 89.6%，带目标几何的 cuRobo 91.5%；非目标物体平移／旋转扰动 4.05 cm／40.44°，FetchBench 9.38 cm／83.10°、带目标 cuRobo 7.93 cm／65.02°。去掉观察失败惩罚，扰动升到 6.002 cm／56.22°，成功率仍 96.2%。真机 Franka Panda＋L515 同十场景：完整法 10/10，垂直和 RRT-C 均 6/10，几何单用 8/10，单视角 GPT-5.5 也是 10/10 但 ArUco 位移 17.50 cm，完整法 9.39 cm；垂直 8.02 cm 不能解读为完整法全指标优胜。",
      "caveat": "初始抓取不计入任务成功率；扰动口径与成功率有不同筛选条件。真机只有十场景，主要用 ArUco 间接估计扰动；未证明拥挤货架、抽屉或隐藏力约束下也能恢复。对遮挡研究，可固定控制器比较主动视角、几何与触觉补全。",
      "metric": "真机抓后取出：10/10 vs 垂直 6/10",
      "picture": "https://arxiv.org/html/2612.04919v1/fig2_5.png",
      "caption": "原文图 2：主动取景、VLM 三维方向评分和 TSDF 间隙检查组成抓后取出模块。",
      "sourceDepth": "Reviewed paper",
      "summary": "抓住物体后有时不能直接往上提。该模块主动换视角，用 VLM 判断周围物体关系，再用几何间隙筛选实际取出方向。Franka Panda 同十个场景完成 10/10，垂直提取为 6/10；平均周边位移不一定全项目占优。"
    },
    {
      "id": "2612.04822",
      "name": "UA-WMP",
      "en": "UA-WMP: Uncertainty-Aware World Models toward Robust Perceptive Legged Locomotion over Challenging Terrains",
      "titleZh": "以不确定性感知的世界模型改善复杂地形中的足式运动",
      "authors": [
        "Jimin Song",
        "Yongsik Jin",
        "Sang Jun Lee"
      ],
      "org": "全北国立大学、大邱庆北科学技术院",
      "track": "rl",
      "keywords": [
        "World Model Perception",
        "Uncertainty",
        "Quadruped Locomotion"
      ],
      "first": "2026-12-03",
      "batch": "2026-12-04",
      "cardSummary": "深度越不可靠，策略越不应把它当真。UA-WMP 将预测不确定性输入 PPO，并让旧观测按置信度加权。A1 仿真六类地形每类 100 条评测，平面速度均方误差 0.044→0.029 (m/s)²，同为 10,000 次更新。",
      "abstractZh": "在世界模型驱动的四足感知控制中，深度预测有误时，单一隐状态不告诉策略是否应该相信它。UA-WMP 在世界模型里学习位置相关的深度不确定性，再把该信号同时用于历史融合、控制输入、风险速度惩罚。",
      "why": "斜窄通道和低净空需要精确地形感知，深度边缘或旧观察出错时仍以同样权重决策可能浪费可用信息。",
      "method": "世界模型输出深度和空间不确定度，也估计后验与先验隐状态分歧。历史循环状态置信加权后与本体、当前隐状态一起给 PPO；低置信度时高速运动受到额外惩罚。PPO 梯度不经不确定性估计器反传，因此这不是 SuperMimic 式的可微想象策略优化。",
      "result": "Isaac Lab 的 Unitree A1，4,096 个并行模拟体，控制 50 Hz、深度与模型每五步更新。WMP 与 UA-WMP 同为第 10,000 次迭代，每地形 100 条：六地形平均速度 MSE 0.044→0.029 (m/s)²；Tilt 0.114→0.020，Crawl 0.048→0.005；Gap 反而由 0.071→0.107，Tilt 回报也由 34.99→31.30。两个以 3DGS 重建的场景共四个上下行条件，MSE 平均 0.0213→0.0149 (m/s)²，但两项下行略差。",
      "caveat": "全部是仿真，真实重建不等于真机。基线原论文训练到 100,000 次，这里只能说明同 10,000 次迭代的效果，不能断言收敛或 GPU 小时优势；未见逐项移除不确定性特征、历史加权、风险惩罚的对照。适合借鉴到遮挡补全：把补全置信度作为单独变量，观察控制器是否在补全不可靠时退回原图。",
      "metric": "六地形速度 MSE：0.044→0.029 (m/s)²",
      "picture": "https://arxiv.org/html/2612.04822v1/Figure/Figure1.jpg",
      "caption": "原文图 2：相对 WMP 的新增模块以红色示出，不确定性进入历史融合、策略和速度惩罚。",
      "sourceDepth": "Reviewed paper",
      "summary": "深度越不可靠，策略越不应把它当真。UA-WMP 将预测不确定性输入 PPO，并让旧观测按置信度加权。A1 仿真六类地形每类 100 条评测，平面速度均方误差 0.044→0.029 (m/s)²，同为 10,000 次更新。"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-07",
  "date": "2026-12-07",
  "batch": "2026-12-07",
  "curated": true,
  "title": "Closing the Loop from Task Plans to Contact Dynamics",
  "scope": "arXiv Robotics：61 条主分类新提交、13 条交叉收录、36 条版本替换。五篇均为主分类首发并已核对 v1 全文。SuperMimic 原文最新仍是 v3（11 月 19 日），本期两篇 Robot RL 不是直接后续。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：三份工作分别把故障反馈、技能结果和实际物体响应接回控制。一个是多机器人端到端系统，另外两个是落在不同环节的模块。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：两篇分别把深度残差接入人形策略的部署端，以及把接触力先验接入 PPO 的训练端；两者不应都当成真机力反馈。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：对触觉与闭环控制，最值得做的是保持控制器不变，单独引入主动探测或直接接触信号，对比整任务成功、恢复正确率与最差场景。"
    ]
  ],
  "papers": [
    {
      "id": "2612.06597",
      "name": "Context-Aware Failure Recovery",
      "en": "Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution",
      "titleZh": "面向长程智能体机器人任务的上下文感知失败恢复",
      "authors": [
        "Gyuree Kang",
        "David Hyunchul Shim"
      ],
      "org": "韩国科学技术院（KAIST）电气工程系",
      "track": "agentic",
      "keywords": [
        "Failure Recovery",
        "Replanning",
        "Mobile Manipulation"
      ],
      "first": "2026-12-03",
      "cardSummary": "长程执行里，规划出错和动作没执行到位都会让机器人停住。作者用同一个恢复模块读目标、当前状态和失败历史，再决定重规划、补一步动作或终止。100 条留出恢复样本上正确率 87%，直接生成基线 70%；真机 30 次执行故障中 28 次响应正确，按故障事件而非整任务计。",
      "abstractZh": "机器人规划和物理执行通常各有一套错误处理。本文把两种故障放到同一个上下文接口：恢复器判断原计划是否还可用、选择可落地的修补动作，必要时把控制权交回规划器。验证覆盖独立测试集与移动操作机器人。",
      "why": "同一个抓取失败，可能要先调整站位，也可能说明原计划根本不可行。只根据报错标签重试会重复错误；让大模型整段重写则可能丢掉仍然有效的步骤。",
      "method": "VLM 生成技能序列，符号 Plan Critic 检查前置条件，执行器调用导航、接近和操作等技能。两个环节的失败都转交恢复器，输入任务目标、现场状态、失败动作与历史。模型先判恢复类型，再做动作选择或给已有、与现场对象绑定的候选动作排序；辅助监督预测状态谓词。新增点是让规划与执行共享恢复接口，并约束恢复动作必须在已有技能里可执行。",
      "result": "训练 10,139 条，验证 200 条，测试 100 条。完整法正确率 87%，直接微调生成 70%，同结构去掉谓词监督 80%；单样本恢复推理 0.025 秒，直接生成 0.277 秒，不含机器人动作。三项真机任务、42 次任务规划尝试中，规划阶段 59/60 个恢复触发处理正确；物理执行阶段 28/30 个恢复事件响应正确，其中 Approach 类 24/26。",
      "caveat": "恢复事件正确率不等于任务完成率；执行证据偏向重新接近或调整站位，跨楼层送咖啡是演示，不是成组对照。下一步应用同一规划器、技能库与故障脚本，对比统一恢复、单一重试和完整重规划的端到端成功率及恢复耗时。",
      "metric": "恢复分类：87% vs 直接生成 70%；真机执行恢复 28/30",
      "picture": "https://arxiv.org/html/2612.06597v1/figures/overview.jpg",
      "caption": "原文图 1：规划检查与物理执行把错误反馈到同一个恢复模块，再决定如何继续。",
      "batch": "2026-12-07",
      "summary": "长程执行里，规划出错和动作没执行到位都会让机器人停住。作者用同一个恢复模块读目标、当前状态和失败历史，再决定重规划、补一步动作或终止。100 条留出恢复样本上正确率 87%，直接生成基线 70%；真机 30 次执行故障中 28 次响应正确，按故障事件而非整任务计。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.06958",
      "name": "Genie Master-Harness",
      "en": "Genie Master-Harness: An Embodied Continual Harness for Persistent Multi-Robot Work",
      "titleZh": "Genie Master-Harness：面向持续多机器人作业的具身执行框架",
      "authors": [
        "JianHeng Song",
        "Mingjie Pan",
        "Yue Zhou",
        "Sukai Wang",
        "Runkun Ju",
        "Xiaowei Cai",
        "Shijie Wu",
        "Shaowei Li",
        "Long Zhang",
        "Youlun Peng",
        "Wangzheng Wang",
        "JiangHan",
        "Yifei Wei",
        "Xiaoya Lu",
        "Sen Chen",
        "Zonghua Chen",
        "Xindong He",
        "Maoqing Yao",
        "Guanghui Ren"
      ],
      "org": "智元机器人（上海）、北京大学、北京航空航天大学、上海交通大学、同济大学",
      "track": "agentic",
      "keywords": [
        "Multi-Robot Orchestration",
        "Execution Feedback",
        "Persistent Memory"
      ],
      "first": "2026-12-04",
      "cardSummary": "机器人团队做服务任务时，发出指令还不够，系统得知道每台机器人能做什么、刚才是否做成以及中断后从哪里继续。Genie 用结构化的执行协议连接智能体与低层策略，读回结果并重新选择动作；六项真机任务的端到端平均成功率为 78.67%，VLM 双系统基线为 38.83%。",
      "abstractZh": "论文研究持续多机器人作业：把任务分配、视觉指引、低层动作、结果核验与持久状态串到同一运行框架。实际比较了系统能否完成整项任务与能推进多少步骤，而不是只看规划文本。",
      "why": "自然语言接口很难同时传清楚目标物、操作姿态、动作完成条件和跨机器人的交接状态。复杂任务中的失败，有些其实出在接口与反馈，并非规划器不知道下一步。",
      "method": "EEP 约定四类信息：技能能力、目标指引、执行反馈和任务连续性。高层智能体选机器人与技能，可以下发文本、标注图像或参考图；控制器完成动作后回传可核验状态，框架据此重试、继续或交接。任务状态跨时间和机器人保存。与只传文本指令的双系统相比，改进点是使提示、执行结果和持续状态可被后续决策直接使用。",
      "result": "六项真实场景任务等权平均：完整任务成功率 78.67%，VLM Dual-system 38.83%；部分完成度 89.71% vs 61.31%。完整系统表现最低的接待客人任务只有 45% 成功。独立拣货消融：每种配置 100 次随机摆放，目标引导 83%，再加参考图 94%；成功试次所用时间 32→16 秒。",
      "caveat": "主结果对比的是完整系统：调度、提示与低层策略都可能贡献增益，不能归因于长期记忆单一模块；成功试次耗时也不能代表包含失败的平均工时。适合借鉴的是固定技能控制器，只切换执行反馈或跨机器人状态，测交接和恢复的独立贡献。",
      "metric": "六项真机宏平均成功率：78.67% vs VLM Dual-system 38.83%",
      "picture": "https://arxiv.org/html/2612.06958v1/gm_framework-styled.png",
      "caption": "原文图 2：执行协议把机器人能力、动作指引、结果反馈和跨任务状态连起来。",
      "batch": "2026-12-07",
      "summary": "机器人团队做服务任务时，发出指令还不够，系统得知道每台机器人能做什么、刚才是否做成以及中断后从哪里继续。Genie 用结构化的执行协议连接智能体与低层策略，读回结果并重新选择动作；六项真机任务的端到端平均成功率为 78.67%，VLM 双系统基线为 38.83%。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.07122",
      "name": "AP-SysID",
      "en": "Same Look, Different Physics: Active Online Physical Identification for Precise Manipulation",
      "titleZh": "外观相同、物理特性不同：面向精细操作的在线主动辨识",
      "authors": [
        "Weixing Chen",
        "Yue Chen",
        "Tianhao Cai",
        "Tao Pu",
        "Yang Liu",
        "Liang Lin"
      ],
      "org": "X-Era AI Lab、中山大学、鹏城实验室",
      "track": "agentic",
      "keywords": [
        "Online System Identification",
        "Active Probing",
        "Model Predictive Control"
      ],
      "first": "2026-12-04",
      "cardSummary": "颜色和形状相同的物体也可能有不同摩擦和质心。AP-SysID 观察物体对短动作的响应，更新控制器的物理参数。Franka T 形物体实验每配置仅 3 次：固定参数 MPC 终点 IoU 38.3%，在线辨识 56.0%，再加 20 mm 探测为 74.6%。",
      "abstractZh": "固定动力学假设在遮挡配重或摩擦变化时会失效。本文识别闭环控制所需的少数物理参数，推理时不更新辨识器权重。它可接到模型预测控制器或给上层物理智能体提供状态，不是独立的完整机器人智能体。",
      "why": "单帧看不出隐藏配重，高清补全也不一定能解决；关键证据是物体对已知动作的响应。显式地让机器人试探，有助于区分外观相同的物体。",
      "method": "轻量冻结 MLP 读短窗口里的动作与几何观测，不依赖测力，回归四个物理参数，再投影到物理可行范围。估计更新下游 MPC 的动力学，也可转换为文本给 PhyAgentOS；动作反馈随后再次进入辨识器。创新在于把物理辨识做成共享、可在执行中干预控制的接口。",
      "result": "VIP-Bench 的固定位置设置比较可见与隐藏配重，每设置 15 个试次：与固定参数 MPC 相比终点 IoU 分别提高 10.23、8.44 个百分点，但严格成功率两者都仅从 0% 升到 6.7%。随机位置每设置 30 次，IoU 上升，严格成功率没有提高。Franka Research 3 每配置 3 次：固定 MPC、在线辨识、加 20 mm 主动探测，平均终点 IoU 依次 38.3%、56.0%、74.6%，成功 1/3、2/3、3/3；PhyAgentOS 接入辨识后 IoU 31.8%→56.9%，成功 0/3→2/3。",
      "caveat": "真机样本小，不能把 3/3 当稳定成功率。方法还用 10 条真实轨迹的 23 段响应配合模拟回放做训练适配，不是完全零样本迁移。建议在相同 MPC 下比较纯视觉、主动探测和直接触觉或力反馈，并同时报告末端对齐误差与严格任务成功。",
      "metric": "真机平均终点 IoU：38.3%→56.0%→74.6%，各 3 次",
      "picture": "https://arxiv.org/html/2612.07122v1/method.png",
      "caption": "原文图 2：动作和短时观测先估计物理参数，估计结果再反馈给下游控制。",
      "batch": "2026-12-07",
      "summary": "颜色和形状相同的物体也可能有不同摩擦和质心。AP-SysID 观察物体对短动作的响应，更新控制器的物理参数。Franka T 形物体实验每配置仅 3 次：固定参数 MPC 终点 IoU 38.3%，在线辨识 56.0%，再加 20 mm 探测为 74.6%。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.06923",
      "name": "CURRY",
      "en": "CURRY: A Vision-Conditioned Residual Learning Framework for Agile Whole-Body Loco-Manipulation",
      "titleZh": "CURRY：基于视觉条件残差学习的敏捷全身运动操作",
      "authors": [
        "Zhixing Zhang",
        "Yinhuai Wang",
        "Zixuan Zhuang",
        "Yansong Zhang",
        "Qihan Zhao",
        "Jiayang He",
        "Koukou Luo",
        "Ping Tan"
      ],
      "org": "香港科技大学、深圳河套学院",
      "track": "rl",
      "keywords": [
        "Whole-Body Control",
        "Residual Policy",
        "Sim-to-Real"
      ],
      "first": "2026-12-04",
      "cardSummary": "让人形机器人一边保持平衡一边跟踪物体。CURRY 用强化学习先学稳定的全身动作，再从第一视角深度学习对关节动作的残差。MuJoCo 零样本跨仿真中，搬箱、接抛球、单手运球分别成功 7/10、10/10、4/10，直接视觉行为克隆三项都是 0/10；真机未能成功运球。",
      "abstractZh": "一个端到端视觉策略要同时重学平衡和物体反馈，容易对仿真图像和动力学过拟合。CURRY 把动作主体留给本体运动策略，只把需要响应物体的部分交给视觉。",
      "why": "已学会稳定接球或搬箱的动作先验，不应只因输入多了摄像头就完全重训。关键是把教师知道物体位置时会做的额外动作提取出来。",
      "method": "先用 PPO 训练不见物体的本体动作跟踪器及能读仿真物体状态的专家。沿专家运行状态同时查询两个冻结策略，以相同状态下的关节指令差作为监督。部署时只用最近四帧机载深度、本体信息和基础动作，预测残差并相加；视觉残差是行为克隆，不是用视觉直接跑 RL。",
      "result": "Isaac Gym 搬箱、接抛球、运球成功率 86.0%/95.5%/50.5%，直接视觉 BC 79.5%/94.0%/49.0%，视觉 DAgger 60.0%/93.0%/22.5%；无残差三项均 0%。直接与残差 BC 共用 10,000 条教师回合；DAgger 和视觉 RL 各 2,000 万环境步，文中报告 RTX 4090，未给可比的总耗时或 GPU 小时。跨到 MuJoCo 分别 7/10、10/10、4/10，直接 BC 三项 0/10。Unitree G1 以 50 Hz 演示搬箱与接抛球，运球未成功。",
      "caveat": "三项任务不是同一个任务泛化策略；真实深度缺失、噪声和有限视场使精准的手球接触失败。跨仿真领先值得关注，但没有足量真机对照，不能宣称真机成功率同样提高。可用同一基础策略评估深度、触觉残差与二者组合。",
      "metric": "MuJoCo 迁移：7/10、10/10、4/10 vs 直接视觉 BC 三项 0/10",
      "picture": "https://arxiv.org/html/2612.06923v1/figure/framework_overview.png",
      "caption": "原文图 2：先分别训练本体基础策略和可见物体的专家，再对同状态动作之差做行为克隆。",
      "batch": "2026-12-07",
      "summary": "让人形机器人一边保持平衡一边跟踪物体。CURRY 用强化学习先学稳定的全身动作，再从第一视角深度学习对关节动作的残差。MuJoCo 零样本跨仿真中，搬箱、接抛球、单手运球分别成功 7/10、10/10、4/10，直接视觉行为克隆三项都是 0/10；真机未能成功运球。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.07133",
      "name": "Adversarial Force Priors",
      "en": "Beyond Motion Priors: Adversarial Force Priors for Generalizable Humanoid Parkour",
      "titleZh": "超越运动先验：用对抗式力先验改善人形机器人跑酷泛化",
      "authors": [
        "Haizhou Wang",
        "Yiting He",
        "Chaoyue Xing",
        "Cailan Ling",
        "Yulong Fu",
        "Daqi Liu",
        "Yiding Ji",
        "Chencheng Dong"
      ],
      "org": "香港科技大学（广州）、智元机器人、澳大利亚国立大学",
      "track": "rl",
      "keywords": [
        "Adversarial Force Prior",
        "Humanoid Parkour",
        "Contact Dynamics"
      ],
      "first": "2026-12-04",
      "cardSummary": "人形机器人翻越时，手摸到障碍物不代表借力方向正确。作者把仿真中取得的接触力和链节加速度加入对抗奖励。A3 Ultra 在四个训练范围边界条件各做 5 次真机测试，共成功 19/20，最难的 130 cm 正向障碍为 4/5。",
      "abstractZh": "研究如何让单个跑酷动作示范迁移到不同高度和角度的障碍。只模仿姿态时，轨迹看着像，实际接触的方向和负载却可能完全不同。力先验让强化学习在训练中模仿相应的接触动力学。",
      "why": "碰到箱顶和碰到正面都可以记为接触，但前者能提供向上的法向反力，后者可能主要向后顶。二值接触或纯关节姿态难以区分这两种情况。",
      "method": "在 MJLab 重放一条越过 100 cm 障碍的重定向动作，配以前走、后走、站立片段，获取接触力和线／角加速度。PPO 同时优化任务奖励、运动判别和力判别；判别器按相对障碍的位置和阶段做条件化，课程逐步扩大障碍变体。力是训练信号，部署策略只读本体、机载深度和速度指令。",
      "result": "31 自由度 A3 Ultra，2 张 RTX 5090 训练 20,000 次迭代，部署 50 Hz。固定仿真消融每配置 100 次：仅运动先验 0%；加入加速度 80%；加入接触力 100%；完整法 100%。在训练范围边界四条件（70 cm、130 cm 正向，100 cm 左右各 30°），完整法每条件仿真 100 次均成功；真机各 5 次共 19/20，130 cm 为 4/5。不能用迭代数替代环境步数、墙钟或 GPU 小时。",
      "caveat": "真机条件在训练几何范围边界，并非分布外障碍；真机没有逐项复现仿真消融。参考轨迹跟踪沿用 BeyondMimic 设定，不是 SuperMimic 直接后续。下一步应在受控真机条件下分离力先验与课程的影响，并检验材料、形状变化。",
      "metric": "真机四个范围边界条件：19/20，最差 130 cm 为 4/5",
      "picture": "https://arxiv.org/html/2612.07133v1/contact_force_guidance.png",
      "caption": "原文图 3：箱顶和正面接触的法向反力方向不同；箭头为示意，不是真机测得的力。",
      "batch": "2026-12-07",
      "summary": "人形机器人翻越时，手摸到障碍物不代表借力方向正确。作者把仿真中取得的接触力和链节加速度加入对抗奖励。A3 Ultra 在四个训练范围边界条件各做 5 次真机测试，共成功 19/20，最难的 130 cm 正向障碍为 4/5。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-08",
  "date": "2026-12-08",
  "batch": "2026-12-08",
  "curated": true,
  "title": "Contact Feedback, Shared Dynamics, and Executable Transitions",
  "scope": "arXiv Robotics：212 条主分类新提交、41 条交叉收录、82 条版本替换。五篇均为主分类首发，已核对 v1 全文。SuperMimic 原文最新仍为 11 月 19 日 v3；ContactForge 是灵巧操控的方法延伸，不是 SuperMimic 的版本修订。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：ToaSt 在技能代码内响应触觉，LoopVLN 将完成、中断与局部反馈交还高层。两篇都验证执行接口，而非只评价推理。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：ContactForge 共享接触动力学，LuBan 在四足想象轨迹中处理触地梯度，PhysBridge 以执行结果训练技能衔接。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：触觉应分别评估它对高层决策、低层及时停手和世界模型的价值；效率也要分别记账，不混用 GPU 小时、墙钟和环境步。"
    ]
  ],
  "papers": [
    {
      "id": "2612.10533",
      "name": "ToaSt",
      "en": "ToaSt: Touch as a State for Agentic Robot Manipulation",
      "titleZh": "把触觉变成状态：面向智能体机器人的操作",
      "authors": [
        "Jaewon Youm",
        "Jimin Lee",
        "Jinwoo Shin"
      ],
      "org": "KAIST、Physics Sim Lab",
      "track": "agentic",
      "keywords": [
        "Tactile Sensing",
        "Code-as-Policies",
        "Reactive Manipulation"
      ],
      "first": "2026-12-07",
      "batch": "2026-12-08",
      "summary": "遮挡下不能等 VLM 看完下一张触觉图再停手。ToaSt 把接触、压入和滑移等转成代码可读状态，低层技能可自行响应。两项持续仿真的反应任务各 20 回合，相对原始触觉图，成功率从 60%→95% 和 0%→85%。",
      "cardSummary": "遮挡下不能等 VLM 看完下一张触觉图再停手。ToaSt 把接触、压入和滑移等转成代码可读状态，低层技能可自行响应。两项持续仿真的反应任务各 20 回合，相对原始触觉图，成功率从 60%→95% 和 0%→85%。",
      "abstractZh": "作者比较两种把触觉接进智能体的方式：让大模型直接读触觉图像，或把图像转换成可供模型和控制程序共享的物理状态。后一种不只压缩输入，也允许正在运行的技能判断何时停、何时继续，无需每次接触都再问大模型。",
      "why": "原始触觉图对视觉语言模型可读，却很难直接作为控制代码中的条件。一旦环境持续推进，抓取、触碰或滑移事件可能在下一次推理前就结束。",
      "method": "用仿真标签训练六个解释头，结合无接触参考与夹爪开度，从两侧触觉垫估计接触、压入、剪切、接触中心、手内转动、滑移及刚度、粗糙度等字段。直接动作智能体把状态加进观察；Code-as-Policies 智能体通过接口读取状态，原语每步都能检测停止条件。创新是让同一份触觉状态同时服务高层推理和低层实时分支。",
      "result": "UniVTAC 7 项与 OpenViTac 9 项仿真中，同一 CaP 框架以生成模型使用原始触觉图为对照：Astra 73.6%→85.3%，Fable 78.9%→96.7%，每回合模型调用成本分别下降 15%、31%。持续仿真的 Penetrate Box、Occluded Handover 各 20 回合，成功率 60%→95%、0%→85%。三任务字段消融中，只有完整状态能在每一项都达到至少 90%；单独手内转动字段可把特定插块从 40% 提到 100%，但不能一项通吃。",
      "caveat": "所有操控评测都是仿真，不能推定解释器适用于真机的传感器漂移或泛化材料。HDMI 插入失败案例还表明触觉状态判断正确也可能因搜索动作不收敛而失败。下一步应固定动作代码，比较图像、结构化触觉和直接力信号，并分别记录误报、停手时延与完成率。",
      "metric": "持续仿真反应：60%→95%；0%→85%",
      "picture": "https://arxiv.org/html/2612.10533v1/teaser_wide.png",
      "caption": "原文图 1：触觉图像被转成可供模型和代码直接读取的物理状态；旁列展示两套仿真基准的成功率与开销。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.08956",
      "name": "LoopVLN",
      "en": "LoopVLN: A Dual-Brain Harness Coupling Reasoning and VLA Execution Loops for Agentic Vision-and-Language Navigation",
      "titleZh": "双环智能体导航：耦合高层推理与 VLA 执行",
      "authors": [
        "Ning Yang",
        "Ziheng He",
        "Jianhua Yang",
        "Jiabing Yang",
        "Qisen Ma",
        "Bing Wang",
        "Jing Liu",
        "Nianfeng Liu",
        "Yan Huang"
      ],
      "org": "南京大学、中国科学院自动化研究所、中国科学院大学、北京航空航天大学、FiveAges",
      "track": "agentic",
      "keywords": [
        "Vision-Language Navigation",
        "Execution Monitoring",
        "Replanning"
      ],
      "first": "2026-12-05",
      "batch": "2026-12-08",
      "summary": "高层 VLM 不必为每小步导航都推理。LoopVLN 让低层 VLA 用新观察闭环执行，高层只在需要改路线或回退时介入。Unitree G1 三个场景各 10 次，30/30 成功；MIP 29/30、LightNav-0 26/30。",
      "cardSummary": "高层 VLM 不必为每小步导航都推理。LoopVLN 让低层 VLA 用新观察闭环执行，高层只在需要改路线或回退时介入。Unitree G1 三个场景各 10 次，30/30 成功；MIP 29/30、LightNav-0 26/30。",
      "abstractZh": "论文把语言目标解析、局部动作和纠错分开，还把低层执行的结束条件与报告接回上层。其核心贡献是闭环导航控制，而不是仅提高图像到动作的预测性能。",
      "why": "长程语言导航既需要知道该走哪个门，也需要低延迟地调整每一步。把所有判断交给远端 VLM 会增加调用开销；完全交给低层策略则缺少全局重规划。",
      "method": "冻结 VLM 在外环解释指令、选择子目标和工具；小型 VLA 在内环观察更新后连续执行多段动作。监控器处理子目标完成、中断或预算耗尽，带执行报告返回外环；几何回退帮助回到可能错过的开口。差异在于低层不是开环动作翻译器，外环也不只接收新画面，还能读到上次执行的结果。",
      "result": "OpenNav-100 三轮，同 GPT-6.1 Sol 主干下，成功率 77.7±0.6% 对 HarnessVLN 71.7±1.2%，高层调用 6.9 对 22.4 次/回合，三轮中位耗时的平均 66.8 对 596.2 秒。最佳一轮 78% 去监控降到 70%，去报告降到 75%。R2R-CE 未见验证集 74.3%，RxR-CE 英语 1,000 条未在 RxR 上训练为 72.1%。G1 真机三场景 30 次、无真机微调，成功 30/30，MIP 29/30，LightNav-0 26/30；对 MIP 平均有效耗时 3.8 对 11.9 分钟。",
      "caveat": "每个真机场景只重复一条指令，三个场景不能覆盖动态障碍、跨楼层或新语言指令。仿真消融支持监控和报告的作用，但硬件未逐项拆解；后续应增加新路线、新指令与人为阻塞，并报告恢复后的任务成功率。",
      "metric": "G1 三场景：30/30 vs MIP 29/30、LightNav-0 26/30",
      "picture": "https://arxiv.org/html/2612.08956v1/fig2_v6.png",
      "caption": "原文图 2：高层选子目标，低层持续看图执行；监控与执行报告负责把控制权交回高层。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.11705",
      "name": "ContactForge",
      "en": "ContactForge: Amortizing Dexterous Skill Learning via a Shared Contact-Centric World Model",
      "titleZh": "共享接触中心世界模型，降低灵巧技能的学习成本",
      "authors": [
        "Lifang Liang",
        "Leiyao Cui",
        "Lecheng Ruan",
        "Zihang Zhao"
      ],
      "org": "HEC Future Lab",
      "track": "rl",
      "keywords": [
        "Differentiable World Model",
        "Dexterous Manipulation",
        "Contact Dynamics"
      ],
      "first": "2026-12-07",
      "batch": "2026-12-08",
      "summary": "不同灵巧技能可以共用手—物体动力学，不必共用一套控制动作。ContactForge 让各技能共享显式接触的可微世界模型。在 DexHOI 52 条手内旋转的联合学习对照里，88.5% / 0.10 GPU 小时每条，对逐条训练的 SuperMimic 改编基线 84.6% / 0.43。",
      "cardSummary": "不同灵巧技能可以共用手—物体动力学，不必共用一套控制动作。ContactForge 让各技能共享显式接触的可微世界模型。在 DexHOI 52 条手内旋转的联合学习对照里，88.5% / 0.10 GPU 小时每条，对逐条训练的 SuperMimic 改编基线 84.6% / 0.43。",
      "abstractZh": "这是一篇明确把 SuperMimic 式想象梯度迁移到灵巧手的工作，不是 SuperMimic 新版本或原人形基准复现。作者分开验证共享世界模型本身的收益，以及在共享模型中显式建模接触的额外收益。",
      "why": "灵巧手示范间有可复用的碰撞和接触规律，但不同物体、抓法与目标姿态仍可能需要不同的策略。把动力学和控制器全绑在一起会反复学习相同的物理过程。",
      "method": "用逆运动学把 DexHOI 人手示范重定向到机器人手。多条示范对应的控制策略收集交互，共享模型将接触作为输入并预测接触变化。优化策略时冻结模型，经想象轨迹对动作反传，控制器仍按示范独立。新示范先冻结预训练世界模型优化 100 次迭代，再允许模型与策略一起更新。",
      "result": "联合训练 80 条拾放与 52 条手内旋转，成功要求物体平移误差低于 20 mm、转角误差低于 30°。拾放完整法和逐条 SuperMimic 改编均为 100%，平均训练终止成本 0.06 对 0.18 GPU 小时/条；旋转 88.5% / 0.10 对 84.6% / 0.43，去接触是 80.8% / 0.12。留出的 8 条旋转，完整法 100% / 0.034，去接触 87.5% / 0.064，逐条改编基线 87.5% / 0.393。留出轨迹结果包含训练，不是零样本。",
      "caveat": "GPU 小时按每条示范摊销，不是墙钟时间、环境步数或策略吞吐。逐条训练基线不等于 SuperMimic 原文的共享大规模人形设置。实验为仿真；还需真机测接触预测、跨物体迁移，以及同资源下任意共享模型是否有相同收益。",
      "metric": "DexHOI 旋转 88.5% / 0.10 GPU-h vs 84.6% / 0.43",
      "picture": "https://arxiv.org/html/2612.11705v1/framework.png",
      "caption": "原文图 2：多条示范对应的策略共享接触动力学，但仍各自通过想象轨迹优化。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.08572",
      "name": "LuBan",
      "en": "LuBan: Learned-Dynamics Unrolled Backpropagation with Adversarial Natural-Gait Priors for Quadruped Locomotion",
      "titleZh": "用学习动力学反传和对抗式步态先验优化四足运动",
      "authors": [
        "Leihong Xu",
        "Kun Zhang",
        "Zhaoyang Cai",
        "Lei Zhang"
      ],
      "org": "北京建筑大学智能科学与技术学院",
      "track": "rl",
      "keywords": [
        "Quadruped Locomotion",
        "Differentiable Dynamics",
        "Contact Gradients"
      ],
      "first": "2026-12-05",
      "batch": "2026-12-08",
      "summary": "参考步态只覆盖少量高度和速度，逐帧跟踪会限制迈步幅度。LuBan 从 PPO 初始化，经残差世界模型反传软着陆和步态目标。Isaac Gym 楼梯成功率 46.8% 对匹配 PPO 的 27.5%，微调环境步数为 1.23 亿对 4.915 亿。",
      "cardSummary": "参考步态只覆盖少量高度和速度，逐帧跟踪会限制迈步幅度。LuBan 从 PPO 初始化，经残差世界模型反传软着陆和步态目标。Isaac Gym 楼梯成功率 46.8% 对匹配 PPO 的 27.5%，微调环境步数为 1.23 亿对 4.915 亿。",
      "abstractZh": "不是照着示范复刻关节角，而是保留自然步态节奏，同时让速度、步长、身体高度能随指令变化。研究还处理接触离散切换导致的梯度不连续。",
      "why": "逐帧模仿名义高度的轨迹，很难让同一策略低伏快走或面对不同落脚地形。只有速度奖励又可能以猛烈落地换取速度。",
      "method": "先用固定 0.30 m 高度的 PPO 步态策略初始化。在仿真回放上学带接触的残差世界模型、训练按步态条件化的判别器；更新策略时在模型中展开 32 步，同时用着陆、碰撞和地形近似梯度，以及随高度调整的步态先验。潜变量对齐让自适应模式借用已经学到的指令步态。引用 SuperMimic 作相关方法，但不是复现或直接后续。",
      "result": "Isaac Gym 4,096 组并行环境，单张 RTX 2080 Ti。匹配微调 PPO 在 4.915 亿环境步、LuBan 在 1.23 亿环境步时，有效速度 MAE 0.359→0.189 m/s，高度 MAE 5.97→2.73 cm，平均楼梯通过率 27.5%→46.8%。去接触梯度速度误差反而降到 0.161 m/s，但着地速度升至 1.62 m/s，完整法为 1.06；这说明稳定落地与追速度存在权衡。",
      "caveat": "环境步数比较只针对微调，不含 PPO 初始化或想象步数，也不等于训练耗时或 GPU 小时。自研 Qua 真机用同一检查点演示五步态、低伏、抗推和室外地形，但未报告成组真机成功率。下一步适合在匹配墙钟与硬件下复测更难地形。",
      "metric": "仿真爬楼 46.8% vs 27.5%；速度 MAE 0.189 vs 0.359 m/s",
      "picture": "https://arxiv.org/html/2612.08572v1/LuBan_v2.png",
      "caption": "原文图 2：仿真回放训练残差动力学，策略从 32 步想象轨迹反传接触和步态梯度。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.09024",
      "name": "PhysBridge",
      "en": "PhysBridge: Learning Humanoid Skill Transitions to Target Motion States",
      "titleZh": "PhysBridge：学习通往目标运动状态的人形技能衔接",
      "authors": [
        "Jeong tae Lee",
        "Seokju Lee",
        "Jeonghyeok Lim",
        "Doo-Yeol Koh",
        "Kyung-Soo Kim"
      ],
      "org": "KAIST、韩国机械研究院（KIMM）",
      "track": "rl",
      "keywords": [
        "Humanoid Skill Transitions",
        "Motion Tracking",
        "Hindsight Relabeling"
      ],
      "first": "2026-12-05",
      "batch": "2026-12-08",
      "summary": "动作接得顺不等于机器人能接住：若下一技能从腾空开始，前一段必须先建立起跳速度。PhysBridge 让生成器与 PPO 跟踪器交替学习。Isaac Lab 跳跃入口成功率 87.0%，CondMDI 11.7%；真机 G1 有动作演示，没有成组成功率。",
      "cardSummary": "动作接得顺不等于机器人能接住：若下一技能从腾空开始，前一段必须先建立起跳速度。PhysBridge 让生成器与 PPO 跟踪器交替学习。Isaac Lab 跳跃入口成功率 87.0%，CondMDI 11.7%；真机 G1 有动作演示，没有成组成功率。",
      "abstractZh": "目标是在当前动作和指定下一个技能的入口之间生成物理可执行的过渡。不只让姿态接得顺，还要让速度与接触状态满足下一段动作的要求。",
      "why": "关节轨迹插值可能几何上平滑，却未给腾空或转向预留足够动量。仅训练跟踪器很难补救生成器给出的、物理上不合适的参考。",
      "method": "由运动生成器给出多个桥接候选，部分候选补入目标技能的起跳等准备动作；PPO 跟踪器在仿真执行，生成器用执行结果更新。失败候选也可用：将目标改标为实际到达的状态，形成有效训练对。交替训练让参考和跟踪能力互相适配。",
      "result": "生成器从 26 条 AMASS 片段训练；Isaac Lab G1 一般衔接、跳跃入口、未见 CMU 技能分别 97.7%、87.0%、98.1%，CondMDI 80.6%、11.7%、84.5%。MuJoCo 一般衔接 97.0% 对 78.0%。跳跃入口去补全为 40.7%、去事后重标为 54.0%；只训跟踪器/生成器为 25.3%/44.0%。交替训练约 20 小时、1 张 RTX 5070 Ti；PPO 迭代不等于环境交互步数。实机 G1 展示八类过渡。",
      "caveat": "真机结果是演示，桥接长度固定 1.44 秒，入口预先指定；生成使用前一技能参考而不读当时实际机器人状态，理想起点偏差可能导致失败。Jetson Orin 生成约 180 ms，在线应用需提前调度；不属于 SuperMimic 直接后续。",
      "metric": "跳跃入口：87.0% vs CondMDI 11.7%；未见技能 98.1%",
      "picture": "https://arxiv.org/html/2612.09024v1/figure/fig4.png",
      "caption": "原文图 4：八组 G1 实机与仿真动作衔接示例；绿色标记目标入口状态，不代表八次独立成功率统计。",
      "sourceDepth": "Reviewed paper"
    }
  ],
  "supplemental": [
    {
      "id": "2612.08595",
      "name": "Mira",
      "en": "Mixed-Initiative Hierarchical Robot Control with Procedural Memory",
      "titleZh": "具备程序性记忆的混合主动式分层机器人控制",
      "authors": [
        "Yinpei Dai",
        "Jean Mercat",
        "Isabella Huang",
        "Shanmuga Harikumar",
        "Paarth Shah",
        "Joyce Chai",
        "Kushal Arora"
      ],
      "org": "密歇根大学、Toyota Research Institute",
      "track": "agentic",
      "keywords": [
        "Procedural Memory",
        "Hierarchical Control",
        "Progress-Aware Handoff"
      ],
      "first": "2026-12-05",
      "batch": "2026-12-08",
      "abstractZh": "长程厨房操作既需要决定下一步，也需要判断当前动作是否真正完成。Mira 让高层语言模型和低层动作策略都能发起交接，并把一段成功视频总结为可复用的任务步骤，供后续规划使用。与本期的 LoopVLN 相比，它验证的是视频流程记忆怎样改变操作计划，而非导航调用效率。",
      "why": "只让高层定期检查会打断正常执行；只让低层按计划跑则容易执行过头，也难以从失败中恢复。详细任务说明有时已写好流程，不足以验证视频是否真的提供了新知识，因此作者另外测试删去中间步骤后的简短目标。",
      "method": "低层 π₀.₅ 除输出动作外还估计子目标进度，从而主动请求高层复核；高层 Qwen3-VL-4B 用一小段执行视频判断成功或失败、决定下一子目标及估计时长。高层有规划、执行和总结三种模式；总结模式可把一个视频中的操作顺序写成流程，不更新模型权重。训练用夹爪事件、末端运动和视觉语义分段自动构造里程碑、子目标和进度监督。",
      "result": "RoboCasa365 仿真：50 个任务，每项 30 回合，共 1,500 回合。完整 Mira 对发布版 π₀.₅ 的总体成功率为 45.5% 对 16.9%，去掉锚点图像降为 39.2%。所有语言纠正规则使总体升到 53.7%，但未见组合为 24.0%，反而低于仅重试上一里程碑的 26.7%。对 16 个未见组合任务，简短目标单用为 3.5%，每任务加入一个成功视频提炼的流程后 9.6%，再加纠正规则 16.7%；详细目标参考为 18.5%。",
      "caveat": "全为仿真。基础策略在同一基准进一步训练过，45.5% 对 16.9% 不是只加入高层模块的因果消融。单视频实验需要成功示范，且绝对成功率仍低。建议固定低层策略，比较无视频、检索已有流程、按视频生成流程三组，并按已见与未见组合分别报告。",
      "metric": "未见组合、简短目标：3.5%→9.6%；再加纠正规则 16.7%",
      "picture": "https://arxiv.org/html/2612.08595v1/framework.png",
      "caption": "原文图 1：高层规划、执行复核和视频总结，与低层动作和进度估计形成双向交接。",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "Mira 让低层根据执行进度请求高层复核，并可从一段示范视频提炼操作流程。RoboCasa365 仿真 50 任务、每任务 30 回合：完整系统总体 45.5%，发布版 π₀.₅ 为 16.9%；未见组合只给简短目标时，加入视频流程记忆从 3.5% 升到 9.6%。",
      "summary": "Mira 让低层根据执行进度请求高层复核，并可从一段示范视频提炼操作流程。RoboCasa365 仿真 50 任务、每任务 30 回合：完整系统总体 45.5%，发布版 π₀.₅ 为 16.9%；未见组合只给简短目标时，加入视频流程记忆从 3.5% 升到 9.6%。"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-09",
  "date": "2026-12-09",
  "batch": "2026-12-09",
  "curated": true,
  "title": "Physical Evidence, Contact Models, and Memory Under Occlusion",
  "scope": "arXiv Robotics：97 条主分类新提交、27 条交叉收录、41 条版本替换。核对五篇同批主分类 v1 全文。SuperMimic 原文仍是 11 月 19 日 v3，ContactWM 为明确的方法延伸。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：PhysGuide 先探测物性再决定动作；GraphGit 用带来源的场景变化核验执行。两者都有定量真机对照。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：ContactWM 用几何接触 token 学动力学，Forget-Me-Not 保存长期深度记忆，ViTacDex 用真实触觉把握局部接触。不是同一种接触信号。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：视触觉遮挡补全应按遮挡程度分层；固定动作专家，分别比较视觉补全、结构化触觉和两者结合。"
    ]
  ],
  "papers": [
    {
      "id": "2612.13239",
      "name": "PhysGuide",
      "en": "PhysGuide: Steering Robotic Actions through Active Physical Perception",
      "titleZh": "通过主动感知物理参数引导机器人动作",
      "authors": [
        "Xiyu Zhu",
        "Yunfan Lou",
        "Boxian Yao",
        "Weile Li",
        "Zinuo Jin",
        "Xuan Han",
        "Zhibo Pang"
      ],
      "org": "北京大学、新加坡国立大学、上海科技大学、Institute of AI for Industries",
      "track": "agentic",
      "keywords": [
        "Active Physical Perception",
        "Visuo-Tactile Sensing",
        "Physical Reasoning"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-09",
      "summary": "外观相似的物体可能在摩擦、质量和转动惯量上不同。PhysGuide 先调用规定的探测动作，估计物性，再让高层智能体选择实际控制参数。Franka 真机四任务每方法各 20 次，平均 51.25%，最强基线 π₀.₅ 为 12.50%。",
      "cardSummary": "外观相似的物体可能在摩擦、质量和转动惯量上不同。PhysGuide 先调用规定的探测动作，估计物性，再让高层智能体选择实际控制参数。Franka 真机四任务每方法各 20 次，平均 51.25%，最强基线 π₀.₅ 为 12.50%。",
      "abstractZh": "论文比较把物性留给策略从视觉触觉隐式学习，与先测量、再显式推理的两条路线。关键任务不是识别物性本身，而是根据估计结果改变释放速度、平衡位置等动作决策。",
      "why": "同一轨迹在不同物理条件下可能造成不同结果，尤其是视觉外观几乎不变时。接触前观察和执行后反馈需要在同一个控制会话中使用。",
      "method": "持久 LLM 会话调用预定义探测协议；冻结的跨任务估计器融合视觉、触觉和本体历史，用任务与物性对应的查询输出数值。高层读取数值、单位、物理公式提示、标定几何和执行反馈，再调可执行机器人原语。探测方案是手工定义的，并非开放式自主发现。",
      "result": "PhysVarBench 八任务、每任务 100 次，成功率宏平均 68.00% 对 N0-VTLA 20.38%；同样给基线估计值后 N0-VTLA 23.88%。去掉估计器 23.50%，去掉公式提示 57.38%，去标定 24.88%。Franka Research 3 配双侧 Xense、腕部与外部 RGB-D：每方法每任务 20 次，总体 51.25% 对 π₀.₅ 12.50%；最差惯量重定向 15% 对基线最高 5%。",
      "caveat": "真机每任务采集 100 条带物性标签的主动感知序列训练估计器，基线用各 100 条操作演示；不是零样本或相同训练管线。固定探测、物理提示和标定限制泛化。下一步应在同一动作专家下比较直接触觉、物性估计和补全视觉。",
      "metric": "真机 4×20 次：51.25% vs π₀.₅ 12.50%",
      "picture": "https://arxiv.org/html/2612.13239v1/teaser.png",
      "caption": "原文图 1：机器人先通过交互获得物性证据，再用估计值决定操作。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.13192",
      "name": "GraphGit",
      "en": "GraphGit: A Robotic Manipulation System with Scene-Graph Memory and Checkable World Modeling",
      "titleZh": "带场景图记忆与可核验世界模型的机器人操作",
      "authors": [
        "Xin Long",
        "Yue Cao",
        "Ziyue Zhang",
        "Guanqiu Guo",
        "Chuan Yan",
        "Haojia Gao",
        "Zhuo Zou",
        "Xueqian Wang",
        "Bokui Chen"
      ],
      "org": "清华大学、复旦大学、哈尔滨工业大学",
      "track": "agentic",
      "keywords": [
        "Scene-Graph Memory",
        "Verifiable Subgoals",
        "Robot Manipulation"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-09",
      "summary": "物体放进不透明箱后仍需计数，人与机器人放入的物体也不能混淆。GraphGit 将变化写入带来源的场景图日志，再把下一步变成可核验的差分。Piper X 装箱成功 17/20，对同演示微调的 π₀.₅ 为 8/20。",
      "cardSummary": "物体放进不透明箱后仍需计数，人与机器人放入的物体也不能混淆。GraphGit 将变化写入带来源的场景图日志，再把下一步变成可核验的差分。Piper X 装箱成功 17/20，对同演示微调的 π₀.₅ 为 8/20。",
      "abstractZh": "只看当前画面无法判断看不见的物体还有几个、是谁移动了物体。GraphGit 将版本化记忆、子目标预测和执行确认放在同一种关系表示中。",
      "why": "文本或关键帧有上下文，但不易核对当前动作是否造成了预期状态变化。显式记录状态及行动来源，可在遮挡或人类改变环境后继续推理。",
      "method": "维护带机器人或环境来源的类型化增删事实；掩码扩散模型根据任务和历史预测下一步所需差分，转为带图像定位的子目标交给 π₀.₅。执行后比较预测事实与新图，确认进展或定位停滞。预测的是任务所需改动，不是通用视频动力学。",
      "result": "RoboMME 七任务每项 150 次、三种种子，特权图更新下均值 66.5%，无记忆 π₀.₅ 23.0%、重算 MemER 51.3%；最差 StopCube 10.0%。同主干、执行器和数据，文字子目标的全历史 64.7% 对快照 33.0%。Piper X 配对真机：装箱 17/20 对 8/20；找杯 17/18 对 6/18；找回机器人自己放的方块 11/12 对 5/12。",
      "caveat": "仿真主表用特权图更新，换实际学习式 RGB-D 分割后验证结果 46.9%，不能与主表测试集直接比；实体 ID 切换仍是瓶颈。真机只三类任务，失败仍可能由低层动作造成。值得比较同一感知器的历史与快照，而不是把感知改进归因于记忆。",
      "metric": "Piper X 三类配对真机：17/20、17/18、11/12",
      "picture": "https://arxiv.org/html/2612.13192v1/GraphGit-v10.png",
      "caption": "原文图 1：记录真实场景变化、预测所需变化、执行子目标并核验进展。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.12429",
      "name": "ContactWM",
      "en": "Contact as a Unified World-Model Interface for Humanoid Whole-Body Interaction",
      "titleZh": "以接触作为人形全身交互的统一世界模型接口",
      "authors": [
        "Yifei Yang",
        "Yueyue Hou",
        "Cheng Xu",
        "Zhexin Zhang",
        "Zhixin Wu",
        "Yangyang Xu",
        "Jiannan Li",
        "Shengfeng He"
      ],
      "org": "新加坡管理大学、哈尔滨工业大学（深圳）、杭州电子科技大学",
      "track": "rl",
      "keywords": [
        "Differentiable World Model",
        "Whole-Body Control",
        "Contact Tokens"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-09",
      "summary": "地面、椅子与移动物体影响全身运动的方式可统一为局部接触。ContactWM 用成对接触 token 替代全局地形编码。在 OmniRetarget 攀台训练片段，MLP 有接触 token 为 56.0%，清距为 38.6%，无几何为 3.5%。",
      "cardSummary": "地面、椅子与移动物体影响全身运动的方式可统一为局部接触。ContactWM 用成对接触 token 替代全局地形编码。在 OmniRetarget 攀台训练片段，MLP 有接触 token 为 56.0%，清距为 38.6%，无几何为 3.5%。",
      "abstractZh": "将 SuperMimic 所代表的可微世界模型反传扩展到接触丰富的人形交互，比较对环境几何的不同表示。每个数据集单独训练一个多技能策略，不是一套策略跨全部数据集。",
      "why": "只输入机器人状态不能描述攀台或推椅碰撞；高度图也不易同时表达手、脚、家具和动态物体之间的近接。",
      "method": "从几何查询构造身体和表面之间的 token，包含局部成对接触信息；MLP 或 Transformer 结合动作及机器人、物体状态预测残差。收集真实仿真转移、拟合模型，再在想象轨迹中逐步重算接触并反传策略梯度。与 SuperMimic 的联系是方法延伸，不是版本修订或同规模复现。",
      "result": "MuJoCo Warp、模拟 G1、单张 L40S，三数据集共 5,417 训练和 908 测试片段。OmniRetarget 0.7B 步，MLP token 训练/测试 80.3%/29.0%，不含几何为 71.2%/1.9%；攀台训练片段 token 56.0%，清距 38.6%，高度图 18.4%，无几何 3.5%。GRAIL 训练片段达 90% 用 0.06B 步，对 PPO 1.03B；同墙钟 3.4 h（OmniRetarget）、2.2 h（GRAIL）仍领先；可移动场景同 6.3 h 只有 Transformer 优于 PPO（73.7% 对 58.7%）。",
      "caveat": "没有真机；DAgger 学生在仿真定位噪声下保留教师的多数成绩，不等于 sim-to-real 实证。OmniRetarget 训练与测试差距大，接触串联与摩擦尚有限制。应补真实接触观测和未见动作、几何的交叉试验。",
      "metric": "GRAIL 训练达 90%：0.06B vs PPO 1.03B 仿真步",
      "picture": "https://arxiv.org/html/2612.12429v1/overview_v21t.png",
      "caption": "原文图 2：接触查询给机器人、物体与局部接触对生成输入，世界模型预测下一状态。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.12774",
      "name": "Forget-Me-Not",
      "en": "Forget-Me-Not: Long-horizon Visual Memory for Humanoid Control with Large-Scale Reinforcement Learning",
      "titleZh": "用大规模强化学习训练人形全身控制的长时视觉记忆",
      "authors": [
        "Nico Bohlinger",
        "Jan Peters",
        "Carmelo Sferrazza"
      ],
      "org": "达姆施塔特工业大学、Amazon FAR",
      "track": "rl",
      "keywords": [
        "Long-Horizon Visual Memory",
        "Humanoid Control",
        "PPO"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-09",
      "summary": "机器人返程时看不到先前的落脚点。Forget-Me-Not 用注意力选择值得长期保留的深度记忆，而不是只保留最近几秒。G1 无箱等待 60 秒再返程 5/5，遮挡视野的高箱往返 6/6；真机未做成组基线对照。",
      "cardSummary": "机器人返程时看不到先前的落脚点。Forget-Me-Not 用注意力选择值得长期保留的深度记忆，而不是只保留最近几秒。G1 无箱等待 60 秒再返程 5/5，遮挡视野的高箱往返 6/6；真机未做成组基线对照。",
      "abstractZh": "论文问的是端到端 RL 策略能否保存有空间和时间意义的视觉信息，并在障碍离开视野后继续控制动作。它不是调用规划工具的 Agentic Robots 系统。",
      "why": "近期帧滑窗会忘记等待前的踏石；固定维度的循环状态也可能压掉很久以后才有用的细节。",
      "method": "改造 Transformer-XL，将 200 项分成最近 4 秒的 40 项和 160 项长期池；靠带遗忘因子的累积注意力筛选条目，并标注年龄和机器人相对位姿。深度更新慢于控制，快速本体残差支路维持 50 Hz 动作。PPO 滚动片段之间保留记忆，直到回合结束才清空。",
      "result": "每任务 252 亿环境步、8 张 L40S，完整训练耗时 50–65 小时；模拟同预算匹配基线含 GRU、蒸馏和 20 秒 Transformer-XL。无箱踏石训练为 2–10 块、等待至多 30 秒；模拟 20 块仍超过 85%，60 秒约 80%；去位姿标签或注意力筛选时，持箱遮挡实验到 16 块即失败。实机无箱 10、30、60 秒各 5/5，大小箱各 6/6；未见 10 分钟动作串 3/3，最终漂移 22±2 cm。",
      "caveat": "量化真机但样本小、无同条件真机基线；环境主要静态，不能把存住旧障碍等同动态跟踪。50–65 小时是墙钟，不是 GPU 小时；也不应与动作库跟踪工作跨任务比较效率。",
      "metric": "G1 等待 60 s 返程 5/5；10 min 未见动作串 3/3",
      "picture": "https://arxiv.org/html/2612.12774v1/fig_real.png",
      "caption": "原文图 6：G1 回走踏石、搬箱、长时跟踪和障碍记忆的真机示例。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.12760",
      "name": "ViTacDex",
      "en": "ViTacDex: Visuo-Tactile Policy Learning for Dexterous In-hand Object Reorientation",
      "titleZh": "面向灵巧手内物体重定向的视触觉策略学习",
      "authors": [
        "Max Yang",
        "Wenhao He",
        "Chenghua Lu",
        "Yijiong Lin",
        "David A. W. Barton",
        "Nathan F. Lepora"
      ],
      "org": "布里斯托大学、Bristol Robotics Laboratory",
      "track": "rl",
      "keywords": [
        "Visuo-Tactile Manipulation",
        "Dexterous Hand",
        "Sim-to-Real"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-09",
      "summary": "手指会遮挡相机，但触觉能提供局部接触证据。ViTacDex 用特权 RL 教师蒸馏视触觉策略；完全遮挡的仿真中，视触觉平均连续完成 3.15 个旋转目标/回合，对视觉条件 1.15、触觉条件 3.18。",
      "cardSummary": "手指会遮挡相机，但触觉能提供局部接触证据。ViTacDex 用特权 RL 教师蒸馏视触觉策略；完全遮挡的仿真中，视触觉平均连续完成 3.15 个旋转目标/回合，对视觉条件 1.15、触觉条件 3.18。",
      "abstractZh": "学习在不依赖掌心或外部支撑的情况下，以指尖抓持旋转物体。研究将相对轴角目标、部分可见几何、局部接触和抓稳分开建模。",
      "why": "视觉在复杂几何上有全局优势，但重遮挡或透明物体会让点云和位姿估计失效；触觉虽局部，能及时反映接触稳定性。",
      "method": "仿真教师用特权物体形状、状态和接触训练 RL，学生经蒸馏读取部分点云、可能缺失的位姿、接触特征和本体历史。真机 Allegro 的指尖视觉触觉估计接触位置与力，腕部 RGB-D 提供局部点云；遮挡感知跟踪及视觉随机化帮助跨域。",
      "result": "仿真回合 400 步约 20 秒。拿掉显式位姿但仍有图像时，视触觉/视觉/触觉平均连续旋转 4.42/3.73/3.18 项；完全遮挡是 3.15/1.15/3.18 项。Allegro 真机 10 个未见物体做定量对照：球视触觉 5.13 项/20.0 s，对视觉 4.69/19.3 s；容器反例 3.38 对纯视觉 3.69 项。动态遮挡、透明物体是额外演示，不与表 III 成绩混用。",
      "caveat": "测试旋转，不是任意 6D 位姿或从桌面抓起；薄长物体依然困难。完全遮挡时融合不优于触觉，不能把视觉补全必然有益当作既定结论。建议固定 ACT 或同一策略结构，按遮挡程度对照原图、触觉、补全图，并记录掉落与完成数量。",
      "metric": "完全遮挡仿真：视触觉 3.15 vs 视觉 1.15 个目标/回合",
      "picture": "https://arxiv.org/html/2612.12760v1/deploy_method.png",
      "caption": "原文图 3：RGB-D 局部几何、指尖接触信息和本体感知共同输入真机策略。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-10",
  "date": "2026-12-10",
  "batch": "2026-12-10",
  "curated": true,
  "title": "Fast Feedback, Reusable Contacts, and Real-World Adaptation",
  "scope": "arXiv Robotics：80 条主分类新提交、27 条交叉收录、42 条版本替换。五篇均为同批主分类首发，已核对 v1 全文。SuperMimic 原文仍是 11 月 19 日 v3。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：RoboLive 加快目标定位，DaP 复用并核验接触片段，APE 区分执行进度与实际失败。真机离线训练成绩不混同在线恢复。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：DEPO 复用源域示范支持目标域真机 RL；LoNG 把快平衡和慢导航分给不同评价时间尺度。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：比较闭环系统时，按成功率、反应时和目标域交互量分别计量；对触觉项目应测试触觉是否改善复位或接触确认，而不只看图像质量。"
    ]
  ],
  "papers": [
    {
      "id": "2612.15093",
      "name": "RoboLive",
      "en": "RoboLive: Real-Time Robot Manipulation with Vision Language Models through Latent Grounding",
      "titleZh": "通过潜在空间定位实现实时机器人操作",
      "authors": [
        "Bingxuan Li",
        "Yizhuo Wu",
        "Siqi Song",
        "Rui Yang",
        "Tong Zhang",
        "Huan Zhang"
      ],
      "org": "伊利诺伊大学厄巴纳—香槟分校",
      "track": "agentic",
      "keywords": [
        "Latent Grounding",
        "Reactive Manipulation",
        "Multi-Rate Control"
      ],
      "first": "2026-12-09",
      "batch": "2026-12-10",
      "summary": "边执行边更新目标，才来得及应对物体移动。RoboLive 不逐次解码坐标，直接从冻结 VLM 注意力读取目标。xArm6 五项各 5 次成功 24/25，MotorMind 25/25；优势主要是耗时更短，不是更高成功率。",
      "cardSummary": "边执行边更新目标，才来得及应对物体移动。RoboLive 不逐次解码坐标，直接从冻结 VLM 注意力读取目标。xArm6 五项各 5 次成功 24/25，MotorMind 25/25；优势主要是耗时更短，不是更高成功率。",
      "abstractZh": "常见机器人智能体要先停下再生成坐标或代码，导致对移动目标反应滞后。RoboLive 让同一冻结模型既能按事件写短计划，也能快速给出当前动作的三维目标。",
      "why": "语言推理适合选动作，但没有必要在每个控制步重新生成文本。视觉定位、动作伺服和计划修改可以以不同频率运行。",
      "method": "Latent2Target 用仿真训练一个小探针，从 VLM 对当前画面的预填充注意力直接读二维目标，再用深度抬升到三维。每秒定位约 4–5 次；20 Hz 伺服使用最新目标。抓放结果通过夹爪间距和深度检查，事件再触发上层改计划。",
      "result": "LIBERO-PRO 不暂停仿真，15 套共 300 回合、三次均值，100 s 预算成功率 82.3% 对 CaPtain 46.3%，500 s 为 84.1% 对 78.0%；成功中位耗时 11.7 vs 68.7 s。动态任务平均 32.3%，去跟踪器 15.3%。xArm6 五项各 5 次，24/25 对 MotorMind 25/25、ASPIRE 13/25；各任务成功试次墙钟均值 13.4–38.2 s，MotorMind 101–348 s。",
      "caveat": "动态仿真即使领先也只有 32.3%，真机每任务只有 5 次，且各系统主干不同。应固定 VLM 和伺服器，只换定位接口，再测延迟、成功和困难接触条件。",
      "metric": "真机 24/25（MotorMind 25/25）；成功试次更快",
      "picture": "https://arxiv.org/html/2612.15093v1/method.png",
      "caption": "原文图 2：规划、连续定位和伺服分开运行，低层核验结果，高层按事件接手。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.14378",
      "name": "DaP",
      "en": "Dataset as Policy: Generalizing Dexterity through Agentic Composition",
      "titleZh": "把数据集当作策略：用智能体组合泛化灵巧技能",
      "authors": [
        "Jingliang Li",
        "Daoyuan Zhu",
        "Jindou Jia",
        "Jiahua Dong",
        "Tuo An",
        "Yuxuan Hu",
        "Yuman Gao",
        "Jianfei Yang"
      ],
      "org": "Sharpa Robotics、南洋理工大学",
      "track": "agentic",
      "keywords": [
        "Contact Snippets",
        "Dexterous Manipulation",
        "Code-as-Policy"
      ],
      "first": "2026-12-09",
      "batch": "2026-12-10",
      "summary": "大模型会写新流程，却很难从零写出有效的指尖接触动作。DaP 检索并组合遥操作接触片段，执行时按视触觉适配。Sharpa North 五种真机条件共 50 次，成功 40 次，同模型无片段 RAX 为 9 次。",
      "cardSummary": "大模型会写新流程，却很难从零写出有效的指尖接触动作。DaP 检索并组合遥操作接触片段，执行时按视触觉适配。Sharpa North 五种真机条件共 50 次，成功 40 次，同模型无片段 RAX 为 9 次。",
      "abstractZh": "将示范数据保留为可执行素材，而不是只用于训练权重。以触觉事件切出可复用片段，用智能体把不同任务中的手指技能和新写的腕部动作接在一起。",
      "why": "接触丰富的技巧依赖多指配合，直接代码探索花费大；训练好的端到端策略又可能把接触技巧与见过的物体和场景绑定。",
      "method": "把 SharpaDex v1.0 的 28,993 条演示按接触变化切片，起止手态兼容的片段连成图。智能体为双手选路径，双目拟合物体并放置接触坐标，逐指根据触觉修正闭合；接触失败先换位置重试，仍失败则交回智能体改写并恢复。无片段覆盖的动作由程序补齐。",
      "result": "双臂 Sharpa North 五条件、每条件 10 次：40/50，对同 Claude Opus 5.5 与机器人接口、无片段的 RAX 9/50，以及用同数据微调 π₀.₅ 的 0/50。三种未见瓶子 9/10、4/10、9/10；闪光拾放 10/10；数据集未覆盖的八阶段盐任务 8/10。额外实验用 50 条自行核验的执行训练 π₀.₅，另一个新任务 9/10。",
      "caveat": "DaP 与 RAX 都在正式评测前用真机生成并修订程序，因此无新遥操作演示不等于无目标工位试错。狭口玻璃瓶只有 4/10。后续可固定同一套片段，对照无触觉确认、仅触觉阈值和更丰富接触状态。",
      "metric": "Sharpa 真机：40/50 vs RAX 9/50",
      "picture": "https://jingliangli.com/DaP/assets/fig/fig2-2800.webp",
      "caption": "官方项目页图 2（论文图 1）：从接触切片、视触觉适配到代码组合与恢复。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.13848",
      "name": "APE",
      "en": "Agentic Progress Estimation for Robotic Tasks",
      "titleZh": "面向机器人任务的智能体式进度估计",
      "authors": [
        "Minha Lee",
        "Jonghoon Lee",
        "Byungwoo Jeon",
        "Seong Hyeon Park",
        "Jinwoo Shin"
      ],
      "org": "KAIST、亚洲大学（Ajou University）、RLWRLD",
      "track": "agentic",
      "keywords": [
        "Progress Monitoring",
        "Failure Recovery",
        "Offline Robot RL"
      ],
      "first": "2026-12-08",
      "batch": "2026-12-10",
      "summary": "夹爪合拢不代表抓到了物体。APE 结合多视角证据判断进度与失败，再把诊断交给恢复技能；它是监控恢复模块。RoboCasa365 仿真拾放 24.3%→41.4%；真机 40.0% 是另一个离线策略训练实验，而不是在线恢复成绩。",
      "cardSummary": "夹爪合拢不代表抓到了物体。APE 结合多视角证据判断进度与失败，再把诊断交给恢复技能；它是监控恢复模块。RoboCasa365 仿真拾放 24.3%→41.4%；真机 40.0% 是另一个离线策略训练实验，而不是在线恢复成绩。",
      "abstractZh": "把进度、故障原因及恢复入口从同一套物理后果证据推断出来。接入技能库时可触发恢复，离线也可用进度增量重新加权自己采到的轨迹。",
      "why": "单个全局进度数字不足以判断为何卡住；手在移动、接触建立与物体状态变化可能不同步。",
      "method": "三个 VLM 视角分别跟踪夹爪运动、物体状态和腕视角的实际接触，融合连续进度和状态约束；诊断报告何时、为何、从何处恢复。恢复技能库处理局部重抓放后归还冻结策略；另用进度增量做 AWR 离线训练。",
      "result": "仿真首次报警只介入一次，GR00T N1.5 拾放 70 条为 24.3%→41.4%，CycleVLA 为 30.0%；摆茶任务 20 条×2 个种子为 0→15.0%。三任务 0–100 进度 MAE 从仅夹爪 15.1、夹爪＋物体 11.0 降到完整 9.71。离线 AWR 真机 Franka 两物体各 30 次，40.0%，基础 25.0%、BC 26.7%。",
      "caveat": "真机未证明在线恢复，在线对照为仿真首次故障和预置技能。腕视角证据是视觉核验，不是物理触觉输入。你的遮挡实验可把进度误判与闭环恢复成功分开测量。",
      "metric": "仿真拾放恢复 41.4% vs 24.3%；真机另测离线 AWR",
      "picture": "https://arxiv.org/html/2612.13848v1/method_fig.png",
      "caption": "原文图 2：夹爪、物体与腕视角证据共同验证进度和故障。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.15351",
      "name": "DEPO",
      "en": "Efficient Real-World RL Post-Training in OOD Environments",
      "titleZh": "分布外环境中的高效真机强化学习后训练",
      "authors": [
        "Fan Yang",
        "Ziqian Wang",
        "Jialan Wu",
        "Dmitry Berenson"
      ],
      "org": "密歇根大学安娜堡分校、Samsung Research America",
      "track": "rl",
      "keywords": [
        "Model-Based Robot RL",
        "Real-World Post-Training",
        "Distribution Shift"
      ],
      "first": "2026-12-09",
      "batch": "2026-12-10",
      "summary": "源工位的动作不一定能复用，但动作后果和完成标准仍有用。DEPO 用源示范训练动力学和价值，再引导分布外真机探索。FR3 盘架 29/30、插头 22/30，目标域分别训练 180、95 回合。",
      "cardSummary": "源工位的动作不一定能复用，但动作后果和完成标准仍有用。DEPO 用源示范训练动力学和价值，再引导分布外真机探索。FR3 盘架 29/30、插头 22/30，目标域分别训练 180、95 回合。",
      "abstractZh": "在不会成功的起始策略上做真机后训练，直接拟合长动作块的 Q 值困难。DEPO 从示范重用动力学和进度，把源域知识用于变化后工位的探索与反传。",
      "why": "旋转或平移后的精密接触工位需要新动作，却未必要重新采遥操作演示。已有示范仍告诉模型哪些动作会移动物体，哪些状态接近成功。",
      "method": "从源工位示范同时预训练流匹配策略、动力学、状态价值。目标域从策略采样动作块，用模型预测后果并以价值选探索动作；优化时通过模型与价值传播梯度，在线更新两者。借助模型做 RL，与 SuperMimic 同属方法大类，不是其直接后续。",
      "result": "仿真盘架与插座 320 回合达 69%、91%，基线均不超过 20%；用学习的 Q 动作梯度代替模型梯度后降到 6%、54%。真机 FR3 在旋转、位移且增加障碍的工位，源域每任务 50 演示；目标域无新增演示，盘架 180 回合达 29/30（Q-VGM 17/30），插头 95 回合达 22/30（Q-VGM 4/30）。训练墙钟 75、54 分钟，含执行、复位与更新。",
      "caveat": "成功由人工标注，场景由人复位；无需目标域演示不等于无人或零样本。两工位偏移有限，动作机制变化更大时源动力学与价值可能失效。墙钟和真机回合不应换算成 GPU 小时。",
      "metric": "FR3 分布外：盘架 29/30、插头 22/30",
      "picture": "https://arxiv.org/html/2612.15351v1/pull_figure.png",
      "caption": "原文图 1：源域示范预训练策略、动力学和价值，目标域用真机反馈更新。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.15247",
      "name": "LoNG",
      "en": "LoNG: Learning Unified Humanoid Locomotion, Navigation, and Gaze",
      "titleZh": "统一学习人形机器人的运动、导航与注视",
      "authors": [
        "Fan Yang",
        "David Hoeller",
        "Mitja Alge",
        "Dylan Vogel",
        "Julian Nubert",
        "Nikita Rudin",
        "Cesar Cadena",
        "Marco Hutter"
      ],
      "org": "ETH Zurich、Flexion Robotics AG",
      "track": "rl",
      "keywords": [
        "Humanoid Locomotion",
        "Active Gaze",
        "Multi-Horizon PPO"
      ],
      "first": "2026-12-09",
      "batch": "2026-12-10",
      "summary": "平衡靠亚秒反馈，绕路要等数秒见效。LoNG 用不同时间尺度的两个 critic 训练同一全身 PPO 策略。仿真复杂地形目标成功 80.9%，同奖励、共享时间尺度的单 critic 只有 20.2%；真机三处共到达 77/85 个目标。",
      "cardSummary": "平衡靠亚秒反馈，绕路要等数秒见效。LoNG 用不同时间尺度的两个 critic 训练同一全身 PPO 策略。仿真复杂地形目标成功 80.9%，同奖励、共享时间尺度的单 critic 只有 20.2%；真机三处共到达 77/85 个目标。",
      "abstractZh": "策略同时决定路径、落脚、速度、头部注视和关节动作，从零单阶段训练，不靠人类动作参考或教师策略。主要创新是把时间尺度分在训练目标，而不是把运行时拆成层级。",
      "why": "如果把导航和稳定都用同一折扣，长程成功难以追溯到绕路决定，或者快速平衡被长期波动淹没。",
      "method": "密集稳定奖励与稀疏导航奖励分别用短、长 horizon critic，在同一 PPO 更新中优化。用未来实际走过处给头部注视做事后监督；把深度重投影到机体坐标高度栅格，循环网络输出 25 个关节目标。",
      "result": "仿真五个留出种子，地形 1,252 个目标、迷宫 800 个：双时间尺度 80.9%/64.6%，同奖励共享尺度单 critic 20.2%/11.0%、共享尺度双 critic 12.1%/21.4%。去地形重建，地形成功下降 3.5 个百分点。参考训练 1 张 RTX 5090、26 亿仿真控制步、约 136 小时。真机 G1 三处 77/85，到达最弱场景 17/23；训练目标不超过 10 m，办公室一个 23.7 m 远目标实际走 27.1 m。",
      "caveat": "真机无同条件基线且不设仿真同样的时间预算，另有 4 次停滞、4 次紧急停止；雷达参与状态估计，不是地形输入。LoNG 不是 SuperMimic 直接后续；下一步可固定感知硬件，真机测试共享与分离时间尺度。",
      "metric": "仿真地形 80.9% vs 20.2%；真机 77/85",
      "picture": "https://arxiv.org/html/2612.15247v1/figures/img/real_scene.jpg",
      "caption": "原文图 6 的场景子图：真机楼梯导航的离线场景可视化；地形输入实际为深度。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-11",
  "date": "2026-12-11",
  "batch": "2026-12-11",
  "title": "Active Perception, Training Scaffolds & Contact Gradients",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 12 月 11 日（ET）：83 条主分类新提交、11 条交叉收录、56 条版本替换。以下 5 篇来自该批次主分类首发，均已核对 v1 全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：REVEAL 让智能体在执行中主动换视角、获取新证据；BodyHarness 则把部分任务纠偏放到执行前，由 VLM 预演和编辑动作。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：Emelia 和 CodeScaff 不直接复读成功轨迹，而把轨迹用于练习偏离后的纠错；另一篇通过修正触地时刻的梯度降低训练失败。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：视觉补全应和真实新视角、触觉接触证据分别对照。比较一阶 RL 时，环境步数和墙钟需并列，成功均值和失败种子也要分开。"
    ]
  ],
  "papers": [
    {
      "id": "2612.16866",
      "name": "REVEAL",
      "en": "REVEAL: Agentic In-Hand Manipulation for Visual Exploration",
      "titleZh": "用于主动视觉探索的智能体式手内操作",
      "authors": [
        "Jiaju Yin",
        "Ke Zhang",
        "Zhenhui Zhang",
        "Lixin Xu",
        "Heng Zhang",
        "Jie Tan",
        "Xiyue Dong",
        "Menghao Yin",
        "Renjing Xu"
      ],
      "org": "HKUST (Guangzhou)、BrainCo、Carnegie Mellon University",
      "track": "agentic",
      "keywords": [
        "Active Perception",
        "In-Hand Manipulation",
        "Vision-Language Agents",
        "Occlusion"
      ],
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "summary": "指令要求展示的表面起初往往被遮挡。REVEAL 看新画面决定翻转方向和时长，低层用 RGB-D 保持控制；Revo3 真机四个物体各 20 次、15° 内且不掉落，70/80 成功，对最强对照 53/80。",
      "cardSummary": "指令要求展示的表面起初往往被遮挡。REVEAL 看新画面决定翻转方向和时长，低层用 RGB-D 保持控制；Revo3 真机四个物体各 20 次、15° 内且不掉落，70/80 成功，对最强对照 53/80。",
      "abstractZh": "在既有抓持内，智能体不只是预测该转向哪个最终姿态，而会先转动物体以创造一个能辨认文字或点数的视角，再把识别结果绑定到具体动作目标。等待智能体回复时低层仍闭环执行。",
      "why": "初始画面看不到标记时，反复在同一帧推理不能产生新观测；手指遮挡也会干扰低层估姿。",
      "method": "高层 VLM 接 RGB 和执行历史，选择查看动作、方向与时长，看到标记后绑定技能。低层用分割 RGB 加实测深度估姿、循环学生和等待/执行控制器连续输出关节目标。对照共享估姿、技能字典和停止规则，未看见目标时按固定扫描。",
      "result": "仿真六物体（每物体、映射、方法计划 40 次）原映射平均 70.4% vs 最强基线 44.2%；改映射 65.8% vs 25.4%。同最多六次调用，方块新帧 32/40 vs 重复首帧 9/40；固定扫描与主动扫描在另一匹配组为 31/40 vs 38/40。真机 Revo3＋D405：方块、骰子、球、鸭子共 70/80 vs 最强 Fine-tuned 53/80，最差为鸭子 15/20。",
      "caveat": "未用触觉；遮住约一半后估姿和控制都开始变差，且需要可读标记，透明、反光、可变形物体未测。完整系统使用不同规模高层模型，应优先相信同一模型内的换帧对照。可用固定动作专家来检验触觉补全是否能减少重新转动物体的次数。",
      "metric": "真机：70/80 vs 53/80；新帧消融：32/40 vs 9/40",
      "picture": "https://arxiv.org/html/2612.16866v1/reveal_pipeline_restored_v24.png",
      "caption": "原文图 2：高层选择查看动作和绑定目标，低层视觉估姿、等待控制与执行控制持续运转。",
      "sourceDepth": "Reviewed paper",
      "project": "https://reveal-inhand.github.io/"
    },
    {
      "id": "2612.16041",
      "name": "BodyHarness",
      "en": "BodyHarness: An Efficient Path Toward General-Purpose Humanoid Autonomy",
      "titleZh": "面向通用人形机器人自主控制的高效框架",
      "authors": [
        "Zhen Yang",
        "Peizhong Ge",
        "Muzi Wang",
        "Yihan Fang",
        "Ruixiang Wang",
        "Hengyan Liu",
        "Yuxin Tian",
        "Hai Zhang",
        "Haochen Song",
        "Yabin Zhang",
        "Kui Jia"
      ],
      "org": "香港中文大学（深圳）、DexForce、香港大学、哈尔滨工业大学（深圳）",
      "track": "agentic",
      "keywords": [
        "Humanoid Control",
        "World Models",
        "Skill Routing",
        "Action Refinement"
      ],
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "summary": "BodyHarness 用 VLM 将指令分成子任务并调用 iGPC 全身技能，精细抓取可先用世界模型预演。SIMPLE 五项 149/150，对 GPC 公布成绩均值 21.4%；真机四项各 10 次，原文总计有冲突（正文 34/40，分项 35/40）。",
      "cardSummary": "BodyHarness 用 VLM 将指令分成子任务并调用 iGPC 全身技能，精细抓取可先用世界模型预演。SIMPLE 五项 149/150，对 GPC 公布成绩均值 21.4%；真机四项各 10 次，原文总计有冲突（正文 34/40，分项 35/40）。",
      "abstractZh": "同一个可微世界模型用于两个阶段：在仿真中训练共享全身运动骨干和技能适配器，在推理时辅助 VLM 检查精细动作。iGPC 明确借鉴 SuperMimic 的模型内滚动思路，将它接入 GPC 的离散动作 token 和高层技能接口。",
      "why": "通用 VLM 擅长识别目标与分解任务，但不能直接产生保持平衡且可执行的全身轨迹；为每个技能另训控制器又昂贵。",
      "method": "把参考动作窗口量化为离散 token，通过共享骨干和任务适配器输出关节控制；VLM 在子任务调用时使用最新观测参数。精细任务从模型预演的候选中选择并修改少量 token，不把执行前预演误作真机失败恢复。",
      "result": "SIMPLE 五任务、三档随机化各 10 次：149/150（99.3%），其中无该任务训练的弯腰拾取 29/30；GPC 使用基准公布数据，均值 21.4%。MuJoCo 200 ms 抓取回放末端目标距 15.2 vs 53.1 mm（直接执行）。真机四项各 10 次，分项 9/8/10/8；正文 34/40，表内分项和总计列 35/40，但表的百分比仍写 85%。",
      "caveat": "真机总计原文矛盾，不宜引用一个确定的总体成功率；没有同条件真机预演开关对照。约 100 A800 GPU 小时只计共享骨干及适配器，不等于整套系统墙钟或 VLM 预训练成本；不能和 SuperMimic 跨动作库直接比速度。",
      "metric": "SIMPLE 149/150；真机原文总计待澄清",
      "picture": "https://arxiv.org/html/2612.16041v1/framework.png",
      "caption": "原文图 2：VLM 调用全身专家，可选预演；同一世界模型也用于专家训练。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.16207",
      "name": "Emelia",
      "en": "Emelia: An Exploration-Mastery-Distillation Loop for Generalizable Humanoid Locomanipulation",
      "titleZh": "用于人形移动操作泛化的探索—熟练化—蒸馏闭环",
      "authors": [
        "Tongye Xu",
        "Yumeng Liu",
        "Yijun Fan",
        "Jian Deng",
        "Haojian Lu",
        "Yiyi Liao",
        "Rong Xiong",
        "Yue Wang"
      ],
      "org": "浙江大学",
      "track": "rl",
      "keywords": [
        "Humanoid Locomanipulation",
        "Motion Libraries",
        "PPO",
        "Sim-to-Real"
      ],
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "summary": "仅靠人工参考动作很难覆盖偏门搬运目标。Emelia 把探索中偶然成功的轨迹交给 PPO 学闭环跟踪，再蒸馏回探索器；五项仿真 OOD 52.85%→77.93%，G1 真机使用动捕，六项 122/128、零跌倒。",
      "cardSummary": "仅靠人工参考动作很难覆盖偏门搬运目标。Emelia 把探索中偶然成功的轨迹交给 PPO 学闭环跟踪，再蒸馏回探索器；五项仿真 OOD 52.85%→77.93%，G1 真机使用动捕，六项 122/128、零跌倒。",
      "abstractZh": "从 ULTRA 的 651 条动作启动，让控制器探索以前缺少的目标。成功轨迹不是直接复制的标签，而是需要练成能抵抗误差的参考动作。三轮后动作库达 8,211 条；覆盖只指预定的 128 格目标网格。",
      "why": "直接行为克隆只见到成功路线，机器人一旦偏离，就没有对应的纠正信号；只奖励到达还可能放大拖步。",
      "method": "目标条件探索器尝试稀疏目标；到达和过程质量同时过关才入库。PPO 控制器练习跟踪，DAgger 再用有纠偏的动作更新探索器。扩散 World–Action Model 的未来状态预测只用于训练。部署用扩展库训练的策略与冻结 SONIC 解码器。",
      "result": "五任务每项 4,096 随机 OOD 目标：52.85%→77.93%；最稀疏板条箱推行 28.88%→71.46%；第一轮相对直接 BC +13.8 个百分点。Isaac Gym 中只查到达也有 76.7%，但零样本换至 MuJoCo 仅 40.7%，完整方案 74.1%。G1 动捕、50 Hz、四方向真机六项 122/128，最弱大箱拉动 8/10；连续多目标 10/12。",
      "caveat": "真机没有种子库策略同条件对照，关键物体状态来自外部动捕。100% 是离散网格覆盖，不是任意目标成功；不能与 SuperMimic 的动作跟踪或 GPU 小时直接比较。",
      "metric": "五项 OOD 52.85%→77.93%；真机 122/128",
      "picture": "https://arxiv.org/html/2612.16207v1/figures/fig2_loop_BD.png",
      "caption": "原文图 2：稀疏目标探索、质量筛选、PPO 跟踪与 DAgger 蒸馏如何循环扩充动作库。",
      "sourceDepth": "Reviewed paper",
      "project": "https://nangongyeee.github.io/Emelia/"
    },
    {
      "id": "2612.16912",
      "name": "CodeScaff",
      "en": "CodeScaff: From Agent-Written Programs to Zero-Shot Mobile Bimanual Visuomotor Policies",
      "titleZh": "从智能体编写的程序到零样本真机移动双臂策略",
      "authors": [
        "Jinhe Tang",
        "Yuhao Wei",
        "Ruixiao Dai",
        "Yanan Zhou",
        "Weiming Zhi"
      ],
      "org": "悉尼大学",
      "track": "rl",
      "keywords": [
        "Reinforcement Learning",
        "Program Scaffolding",
        "DAgger",
        "Mobile Bimanual Manipulation"
      ],
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "summary": "智能体写出的脚本会完成理想流程，却不一定能应付打滑。CodeScaff 用成功脚本的中间状态引导 RL 教师，再把修正动作给视觉学生；随机化仿真十项教师 95.9% vs 原脚本 21.9%，真机六项中纠错学生均优于纯 BC。",
      "cardSummary": "智能体写出的脚本会完成理想流程，却不一定能应付打滑。CodeScaff 用成功脚本的中间状态引导 RL 教师，再把修正动作给视觉学生；随机化仿真十项教师 95.9% vs 原脚本 21.9%，真机六项中纠错学生均优于纯 BC。",
      "abstractZh": "用易获得但脆弱的脚本降低长任务探索难度，以训练出来的控制器替代脚本。编码智能体只在训练阶段，部署时没有智能体规划，因此归入 Robot RL。",
      "why": "从头做稀疏奖励 RL 要先通过所有前序步骤才能触达后续状态；直接模仿脚本则会继承它在物体滑动时的弱点。",
      "method": "成功程序rollout 提供中途重置和短动作段，FlashSAC 教师从后向前学习，只在 critic 判定脚本动作更好时模仿，并用可见性奖励让学生能看到关键物体。RGB＋本体学生先 BC，再用 DAgger 学自己犯错后应如何修正。",
      "result": "十项仿真随机化教师 95.9% vs GaP 原脚本 21.9%。学生的随机化均值由 BC 60.7% 增至 DAgger 84.2%；名义条件 63.9%→86.9%。挂环同等标签量的 Matched BC 57.0% vs DAgger 85.2%（随机化）。真机六任务每方法、每任务 30 次，匹配初始位姿，六项均提升（图 9）。",
      "caveat": "目标场景用真实 RGB-D 重建并标定，因此零样本是指无真机策略微调，不是从未接触该工位或任意任务。真机对照验证了纠错蒸馏效果，不直接证明所有教师组件均有真实收益。",
      "metric": "随机化仿真学生：84.2% vs BC 60.7%",
      "picture": "https://arxiv.org/html/2612.16912v1/framework_unified_proportional.png",
      "caption": "原文图 2：程序只给训练搭脚手架，教师从学生犯错的状态给纠正动作。",
      "sourceDepth": "Reviewed paper",
      "project": "https://123qwedsa123.github.io/CodeScaff/"
    },
    {
      "id": "2612.17195",
      "name": "Hybrid Transitions",
      "en": "Model-Based Reinforcement Learning Through Hybrid Transitions",
      "titleZh": "跨混杂状态切换的模型式强化学习",
      "authors": [
        "Noam Smilovich",
        "Daniel Polani",
        "Stas Tiomkin"
      ],
      "org": "Texas Tech University、University of Hertfordshire",
      "track": "rl",
      "keywords": [
        "Model-Based RL",
        "Differentiable Simulation",
        "Saltation Matrix",
        "Contact Dynamics"
      ],
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "summary": "动作变化会改变脚何时触地，固定触地时刻的反向传播漏掉这部分影响。论文只修正 MuJoCo MJX 的反向传播；等仿真步数下 G1 的 SHAC 失败从 5/20 降到 0/20，但并不总比 PPO 墙钟更短。",
      "cardSummary": "动作变化会改变脚何时触地，固定触地时刻的反向传播漏掉这部分影响。论文只修正 MuJoCo MJX 的反向传播；等仿真步数下 G1 的 SHAC 失败从 5/20 降到 0/20，但并不总比 PPO 墙钟更短。",
      "abstractZh": "把连续运动与触地时刻切换视为混杂系统。利用 saltation 矩阵补回接触时间移动对梯度的一阶贡献，不更改同一策略下的前向仿真。",
      "why": "足尖轻擦地面时，时间修正可能被极小的闭合速度放大；静止支撑时反复进出接触又会重复施加修正。",
      "method": "从 MJX 读取接触间隙和力等量，在发生接触的物理步内分段传播梯度；用有界闭合速率缓解擦碰，用滞回防止静止接触抖动触发。把已有开环事件修正推广到反馈策略。",
      "result": "Go1/G1 前跑仿真，等步数各 20 种子：平均训练末回报 7,694/5,656，标准 SHAC 6,407/4,756；G1 失败 0/20 vs 5/20。去滞回 G1 5/5 失败，有界速率单独去掉则 0/5。单 H100 前五种子，含编译：Go1 205 万步/0.34 小时，PPO 1.31 亿步/0.97 小时；G1 614 万步/2.56 小时，PPO 1.31 亿步/2.39 小时。",
      "caveat": "仅两个仿真机器人、同一个向前跑任务和一个一阶算法，无真机、无参考动作库。G1 优势主要是少数失败种子不再崩溃，而非所有种子都更高。它修补物理仿真梯度，并非 SuperMimic 学习式世界模型的直接改进。",
      "metric": "等步数 G1：5,656 vs 4,756；失败 0/20 vs 5/20",
      "picture": "https://mbrl-through-hybrid-transitions.netlify.app/assets/figures/curves.svg",
      "caption": "官方项目页图 3：等仿真步数下 20 个种子的回报学习曲线，阴影为一倍标准差。",
      "sourceDepth": "Reviewed paper",
      "project": "https://mbrl-through-hybrid-transitions.netlify.app/"
    }
  ],
  "supplemental": [
    {
      "id": "2612.17172",
      "name": "PyRUA-Coder 1.0",
      "en": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "titleZh": "迈向实时开放世界的机器人操作智能体",
      "authors": [
        "Ruiyang Si",
        "Guodong Lv",
        "Jiayu Huang",
        "Haoqing Wang",
        "Xiaoyi Zhang",
        "Kewei Zhang",
        "Feixiang Ruan",
        "Yintianrun Zhang",
        "Yufan Deng",
        "Yichen Liu",
        "Xu Huang",
        "Ye Huang",
        "Yihao Zhang",
        "Hao Chen",
        "Shukai Gong",
        "Duomin Wang",
        "Haiwen Feng",
        "Xiuyu Li",
        "Zhen Dong",
        "Daquan Zhou"
      ],
      "org": "DAGroup（北京大学）、NVIDIA、Magenta Labs（Impossible Inc.）",
      "track": "agentic",
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "keywords": [
        "Code-as-Action",
        "Residual Contextual Reasoning",
        "Failure Recovery",
        "Sim-to-Real"
      ],
      "summary": "逐个末端航点生成长推理会拖慢执行。PyRUA-Coder 用 Python 串联观测、动作与核验，保留简短语义注释；未见 RoboTwin 2.0 随机化仿真 57.1%，同协议 PEAR 12.2%；双臂 Franka 真机叠放 7/10、杂物搜寻 8/10。",
      "abstractZh": "27B 智能体不为每个末端位姿单独生成长推理，而是在持续的 Python 会话中用代码直接发出运动、调用感知并检查反馈。代码没有表达的任务意图保留为简短行级语义注释（RCR）。与同批 REVEAL 主动创造新视角不同，这篇验证的是动作接口与记忆表示能否减少遇到失败后的无效重复。",
      "why": "固定单步动作接口会把多步执行拆成昂贵的推理回合；但只去掉文字又可能丢失待核验的目标或失败原因，导致换机器人时反复执行同一段无效动作。",
      "method": "同一 Robot API 可读状态与图像、做定位分割，也可下发末端位姿与夹爪命令；机器人本体差异放在专用配置卡，代码变量跨回合保留。智能体读取到位或夹持反馈，可只核验不运动、发单步动作或合并动作。Qwen3.8-27B 冻结视觉编码器，由 GPT-6 Astra 蒸馏语义与代码，随后在 LIBERO 和 RoboDojo 仿真中做在线 RL；后训练约 1.2 万 H100 等效 GPU 小时，不是墙钟。",
      "result": "未见机器人和物理引擎的 RoboTwin 2.0 随机化仿真 245 个有效回合：基础模型 23.3%，SFT 48.6%，加 RL 后 57.1%；同协议 PEAR 12.2%；WAM Dream-1 的 15.0% 引自其他论文（每任务 50 次），不能视为同回合的直接对照。同一 2,048 条教师轨迹的 SFT 消融：RCR 令 RoboTwin / RoboLab-120 成功率增加 6.6 / 12.1 个百分点，重复代码率从 12.7% / 35.8% 降到 0.4% / 3.3%。未见双臂 Franka FR3 上，叠放 7/10、杂物搜寻 8/10；成功回合平均 99.6 / 108.8 秒。另五类仅为真机演示。",
      "caveat": "论文报告单张 48 GB RTX 4090 上 LIBERO 单模型回合 0.91 秒，不是全任务时间，也不是与 PEAR 同硬件的纯软件速度对照。真机重复实验无同协议基线，出现过错认目标和保护停机。建议固定检测器与低层 API，测新视觉或触觉证据能否降低错误终止和无效重试。",
      "metric": "RoboTwin 2.0 仿真 57.1%；真机 7/10、8/10",
      "picture": "https://arxiv.org/html/2612.17172v1/fig_method.png",
      "caption": "原文图 2：对比单航点、代码动作块，以及把任务语义放进代码的表示；同一 API 连接仿真和真机。",
      "sourceDepth": "Reviewed paper",
      "project": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "cardSummary": "逐个末端航点生成长推理会拖慢执行。PyRUA-Coder 用 Python 串联观测、动作与核验，保留简短语义注释；未见 RoboTwin 2.0 随机化仿真 57.1%，同协议 PEAR 12.2%；双臂 Franka 真机叠放 7/10、杂物搜寻 8/10。"
    },
    {
      "id": "2612.16265",
      "name": "Equations, Not Networks",
      "en": "Equations, Not Networks: LLM-Written Robot Models for Data-Efficient Control from One Video",
      "titleZh": "用方程而非网络：由大语言模型建模、从一段视频出发实现数据高效机器人控制",
      "authors": [
        "Maxim Mednikov",
        "Oren Gal"
      ],
      "track": "rl",
      "first": "2026-12-10",
      "batch": "2026-12-11",
      "keywords": [
        "Model-Based RL",
        "System Identification",
        "Physics Priors",
        "Differentiable Dynamics"
      ],
      "summary": "只靠少量目标交互时，预测误差最低的动力学模型未必最适合控制。论文让 LLM 写可微物理方程并用目标轨迹校准；MuJoCo 中两种机器人六任务的中位分 0.80–1.00（满分 1），同数据神经网络集成最高 0.02。无真机实验。",
      "abstractZh": "LLM 从单段视频、机器人规格与状态定义起草动力学方程，然后根据目标仿真器采集的短轨迹辨识参数、暴露模型和目标的偏差并修订方程。PPO 或 MPPI 在拟合模型中训练或规划，LLM 不直接指挥机器人。这不是只靠一段视频、不采集交互，也不是 SuperMimic 的复现。",
      "why": "离线神经网络能贴合已记录轨迹，优化器却可能找到模型错误导致的虚假高回报。作者测试：限制模型遵守刚体和接触结构，能否用更少目标交互得到更可靠的闭环控制。",
      "method": "Claude Opus 5.5 根据视频、规格与传感器定义编写 JAX 连续动力学，参数涵盖刚体、有限力矩执行器与弹簧阻尼接触。每次运行六轮：短轨迹辨识参数，在代理模型里训练 PPO 或运行 MPPI，回到目标 MuJoCo 采集新短轨迹，用预测偏差修改方程。固定任务参考、奖励或规划器和评测口径。六任务有四项 PPO、两项 MPPI；半转跳跃以文本指定并复用先前任务数据。",
      "result": "MuJoCo 的 Go2 与 Panda，每任务独立三次，每个得分按 10 回合平均再取跨运行中位数：0.80–1.00，同控制器直接用目标动力学为 0.86–1.00；倒立最差一次 0，固定最终模型再训练一小时为 1.00。同数据神经集成最大 0.02；0.5 s 预测外推误差相对拟合数据的中位增幅是 1.2× vs 7.3×。四个 PPO 任务：目标采集 3.0k–36.9k 步（50 Hz，不含代理内训练和评估），直接 PPO 88M–610M 步至同等分数的检查点上界；走路墙钟 3.8 h vs 1.3 h。",
      "caveat": "所有目标运行均为 MuJoCo，不是真机。作者本地用单张 8 GB RTX 3070；墙钟含 LLM 生成，云端计算未折算进 GPU 小时。神经基线每任务一次，未测同预算 DreamerV3 或 TD-MPC2；任务奖励、参考和两项 MPPI 仍有人为设计，不宣称普遍胜过学习式世界模型。建议在相同目标采样预算下对照手写方程、LLM 方程和物理先验神经模型，并同时记录预测误差、控制分数和总耗时。",
      "metric": "仿真六任务中位 0.80–1.00；同数据神经模型最高 0.02",
      "picture": "https://arxiv.org/html/2612.16265v1/figures/fig_ood_gap.png",
      "caption": "原文图 4：0.5 秒预测误差比，比较同一模型在拟合轨迹与两类未见闭环轨迹上的表现；高于 1 代表方程误差更低。",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "只靠少量目标交互时，预测误差最低的动力学模型未必最适合控制。论文让 LLM 写可微物理方程并用目标轨迹校准；MuJoCo 中两种机器人六任务的中位分 0.80–1.00（满分 1），同数据神经网络集成最高 0.02。无真机实验。"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-14",
  "date": "2026-12-14",
  "batch": "2026-12-14",
  "title": "When to Intervene: Closed-Loop Control and Policy Adaptation",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 12 月 14 日（ET）：76 条主分类新提交、14 条交叉收录、57 条版本替换。五篇均来自该批次主分类首发，已核对 v1 全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：PLAMI 在低层技能失败后重试或接管；ReCaP 只在告警时调用恢复智能体；Lento 更早打断已经过时的动作，真机节省时间但未提升成功率。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：SHADOW 重训官方 SuperMimic 作为地形对照；PACE-GRPO 让 RL 在短窗口探索连贯的末端偏移，而非对去噪过程一直加随机噪声。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：固定低层控制，分别测告警、重试、接管与恢复，并同时报告成功率、完整墙钟与人工监督，才看得出反馈到底改善了什么。"
    ]
  ],
  "papers": [
    {
      "id": "2612.19034",
      "name": "PLAMI",
      "en": "PLAMI: Efficient Robot Agents for Long-Horizon Manipulation",
      "titleZh": "面向长程操作的高效机器人智能体",
      "authors": [
        "Sara Pieri",
        "Paul Pacaud",
        "Josef Sivic",
        "Shizhe Chen",
        "Cordelia Schmid"
      ],
      "org": "Inria、ENS、CNRS、PSL、捷克布拉格理工大学 CIIRC",
      "track": "agentic",
      "first": "2026-12-11",
      "batch": "2026-12-14",
      "keywords": [
        "Skill Routing",
        "VLA",
        "Execution Feedback",
        "Failure Recovery"
      ],
      "summary": "长程任务里低层 VLA 容易把局部失误传给后续步骤。PLAMI 用执行报告和图像复核，再决定重试或接管。UR5 五项各 10 次，完整成功从冻结 π0.5 的 6/50 到 47/50；直接控制动作需人工批准。",
      "cardSummary": "长程任务里低层 VLA 容易把局部失误传给后续步骤。PLAMI 用执行报告和图像复核，再决定重试或接管。UR5 五项各 10 次，完整成功从冻结 π0.5 的 6/50 到 47/50；直接控制动作需人工批准。",
      "abstractZh": "PLAMI 用通用视觉语言智能体规划子任务，把动作委托给冻结 VLA，并根据机器人可取得的执行反馈决定继续、重试或直接控制。",
      "why": "通用智能体逐步控制费时，VLA 单独运行则缺少长程核验。关键不是替换 VLA，而是让智能体知道何时可以信任它。",
      "method": "通过统一工具接口调度冻结策略，并把子任务执行转成结构化报告及紧凑视觉摘要。智能体检查抓取、放置与任务进度，可重复调用策略，或用感知和直接控制修复；不读仿真特权成功信号。",
      "result": "RoboCasa365 50 项各 10 次，PLAMI 71.4%，冻结 Xiaomi-Robotics-1 为 53.8%；未见组合 54.4% vs 23.1%。15 项消融：完整 80.0%、仅智能体 68.0%、仅策略重试三次 53.3%。UR5 五项各十次：47/50 vs π0.5 6/50；未见袜子任务 8/10 vs 0/10；47 次成功中 32 次包含直接干预。",
      "caveat": "π0.5 以四项各 50 条遥操作示范微调后冻结。真机直接控制动作需人工批准，因此不是无人监督；20 分钟上限，报告平均 6.5 分钟不含批准。值得加入同一低层策略的批准时延和自动化安全约束对照。",
      "metric": "UR5 47/50 vs 6/50；直接动作需人工批准",
      "picture": "https://arxiv.org/html/2612.19034v1/teaser_arxiv.png",
      "caption": "原文图 1：子任务由冻结 VLA 执行，反馈交给高层决定继续、重试或直接接管。",
      "sourceDepth": "Reviewed paper",
      "project": "https://www.di.ens.fr/willow/research/plami/"
    },
    {
      "id": "2612.17848",
      "name": "ReCaP",
      "en": "ReCaP: Resumable Code as Policy with On-Demand LLM Recovery",
      "titleZh": "可恢复的代码策略与按需大模型故障修复",
      "authors": [
        "Sreevatsank Kadaveru",
        "Ushasi Ghosh",
        "Dinesh Bharadia"
      ],
      "org": "University of California San Diego",
      "track": "agentic",
      "first": "2026-12-11",
      "batch": "2026-12-14",
      "keywords": [
        "Code-as-Policy",
        "Fault Recovery",
        "Event-Triggered Control",
        "Inference Cost"
      ],
      "summary": "预编译脚本省推理，但出错后往往接不上原任务。ReCaP 把状态和可恢复阶段显式化，异常时才调用 LLM。仿真单扰动成功 62%，带预警脚本 47%、全程智能体 83%；xArm7 真机展示掉落后重抓。",
      "cardSummary": "预编译脚本省推理，但出错后往往接不上原任务。ReCaP 把状态和可恢复阶段显式化，异常时才调用 LLM。仿真单扰动成功 62%，带预警脚本 47%、全程智能体 83%；xArm7 真机展示掉落后重抓。",
      "abstractZh": "用确定性脚本完成常规控制，通过规则监控器发现异常，短暂交给恢复智能体，再恢复到一个已通过前置条件验证的阶段。",
      "why": "全程智能体遇到陌生故障更灵活，却为重复流程反复消耗推理；普通脚本快，但没有可重入的状态边界。",
      "method": "RCS 把状态、阶段前后置条件与恢复入口外显；ASPIRE 扩展为动作、监控、干预三类技能。告警后 LLM 重新定位或修复状态，再把控制权显式交还脚本，不要求在线重写程序。",
      "result": "roboSEUBench 38 种单事件扰动，跨五种仿真器；混合方法 62%，任务专调脚本 30%、带故障预警的脚本 47%、全程 Direct Agent 83%。代码契约加交还指令后，80% 的召唤回到指定中途阶段；两者缺一容易全程接管或从头重启。无故障时运行输出 token 相对 Direct Agent 少 11.5 倍（不含开发）。xArm7 重抓示范及另外 12 种扰动测试未给同协议成功率。",
      "caveat": "不是所有异常都能局部修复；持续损伤或陌生故障仍可能需要长期接管。token 指标不能当作机械动作延迟，且单扰动并非实机大样本。",
      "metric": "仿真单扰动：62% vs 带预警脚本 47%、Direct Agent 83%",
      "picture": "https://arxiv.org/html/2612.17848v1/fig2_hybridagent_v23.png",
      "caption": "原文图 2：上半部分离线发现技能，下半部运行时监测、修复并返回脚本。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.18627",
      "name": "Lento 1.0",
      "en": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "titleZh": "用精简而完备的接口实现实时通用机器人智能体",
      "authors": [
        "Yixian Zhang",
        "Yi Nie",
        "Zuojun Li",
        "Huanming Zhang",
        "Jing Wei",
        "Zhipeng Hu",
        "Wenbo Li",
        "Jiakai Zhou",
        "Ke Cheng",
        "Xu Fu",
        "Zhijun Chen",
        "Chunyang Zhu",
        "Xin Xu",
        "Jiaji Rao",
        "Xi Luo",
        "Lei Ke",
        "Wenhao Tang",
        "Qiuyi Gu",
        "Xu Chen",
        "Rui Ao",
        "Kangyu Li",
        "Minhang Huang",
        "Chao Chen",
        "Yuzhuo Miao",
        "Jialin Zhang",
        "Baodong Wu",
        "Quanlu Zhang",
        "Boxun Li",
        "Wenbo Ding",
        "Yu Wang",
        "Feng Gao",
        "Chao Yu"
      ],
      "org": "清华大学、Striding AI、Infinigence、中关村学院",
      "track": "agentic",
      "first": "2026-12-11",
      "batch": "2026-12-14",
      "keywords": [
        "Agent–Robot Interface",
        "In-Motion Monitoring",
        "Latency",
        "Closed-Loop SFT"
      ],
      "summary": "通用智能体可以重规划，但若等旧动作跑完再判断，响应仍慢。Lento 用少量结构化动作原语与并行观察器；Franka 扰动测试打开观察器前后均 8/10，不过含网络的单动作延迟中位从 2.03 s 降到 1.74 s。",
      "cardSummary": "通用智能体可以重规划，但若等旧动作跑完再判断，响应仍慢。Lento 用少量结构化动作原语与并行观察器；Franka 扰动测试打开观察器前后均 8/10，不过含网络的单动作延迟中位从 2.03 s 降到 1.74 s。",
      "abstractZh": "把语义定位、相对运动、执行回执和即时纠错限制在一组最小动作接口；相同模型的观察器在动作执行时并行检查是否应停止。",
      "why": "约束接口过窄会限制复杂操作，过宽又让小模型难以学习。实验同时检验接口表达能力、失败恢复训练和动作中途监控。",
      "method": "Qwen3.8-27B 以 6,584 条经核验的仿真闭环轨迹监督微调，不用真机数据或 RL；保留失败到恢复的代码段。RUAInfer 共享观测和模型权重；观察器可在目标或物体移位时中止轨迹，让控制策略重规划。",
      "result": "LIBERO-Dynamic 40 任务、目标持续以 0.03 m/s 漂移，加入观察器成功 44.2%→49.2%，回合 207.6→194.9 s。Franka 五类人工扰动各两次，每组均 8/10；含网络的单动作中位 2.03→1.74 s，平均回合 88.3→78.9 s。名义示范编译基线在四套件平均 14.08%，含失败恢复的 SFT 为 51.00%，此对照不等价于只移除某一种信号。",
      "caveat": "0.89 s 是论文另一项不含网络的真机延迟，不能与含网络试验混用。其他平台也有演示，但最干净的真机消融仅一任务小样本；运动原语不覆盖力控装配或快速接抛。",
      "metric": "Franka 观察器：8/10 不变，含网络 2.03→1.74 s",
      "picture": "https://arxiv.org/html/2612.18627v1/fig_ruainfer.png",
      "caption": "原文图 11：策略发动作，观察器并行读取实时画面，可在动作未完成前发出中止。",
      "sourceDepth": "Reviewed paper",
      "project": "https://lento-1.github.io/"
    },
    {
      "id": "2612.18505",
      "name": "SHADOW",
      "en": "SHADOW: Steering Generalist Humanoid Control through Terrain and Contact Gradients",
      "titleZh": "用地形和接触梯度训练通用人形全身控制",
      "authors": [
        "Haitong He",
        "Hairuo Wei",
        "Xinrong Yang",
        "Zikang Zhu",
        "Yangsheng Ye",
        "Qun Wang",
        "Kecheng Qin",
        "Zike Yan",
        "Zhongyu Li"
      ],
      "org": "Hong Kong Embodied AI Lab、武汉大学、香港中文大学、SEER Robotics",
      "track": "rl",
      "first": "2026-12-11",
      "batch": "2026-12-14",
      "keywords": [
        "Differentiable World Models",
        "Terrain Adaptation",
        "Humanoid Tracking",
        "SuperMimic Baseline"
      ],
      "summary": "只学平地参考，人形机器人在台阶边缘容易落脚失稳。SHADOW 给可微世界模型加入地形和接触梯度；MuJoCo 中已见 LaFAN 95.6%、未见 BONES-SEED 98.1%，使用不同观测的重训 SuperMimic 为 62.8%、87.7%。",
      "cardSummary": "只学平地参考，人形机器人在台阶边缘容易落脚失稳。SHADOW 给可微世界模型加入地形和接触梯度；MuJoCo 中已见 LaFAN 95.6%、未见 BONES-SEED 98.1%，使用不同观测的重训 SuperMimic 为 62.8%、87.7%。",
      "abstractZh": "用不与地形配对的平地动作训练地形感知全身策略。在模型滚动里让预测姿态、地形相对几何、触地奖励到较早动作的梯度保持连通，并通过深度学生部署。",
      "why": "平地动作不会告诉机器人在楼梯边缘该微调脚的哪一部分；若接触梯度截断，短视预测不能指导较早的落脚动作。",
      "method": "44 条平地参考（40 条 LaFAN 加四条其他运动）；地形独立采样。平面落脚梯度让脚避开边缘，接触头输出承重概率，跌倒后继续以密集代价训练起身。高度图教师经 DAgger 蒸馏为深度学生，并在世界模型内微调。",
      "result": "七地形配对仿真：已见 LaFAN 12,628 次 95.6% vs P-BFM 87.7%、重训 SuperMimic 62.8%；留出 BONES-SEED 9,016 动作、77,098 次 98.1% vs 97.3%、87.7%。已见根相对关节点平均误差 44.2/62.3/103.9 mm，90 分位 65.1/94.0/294.0 mm。固定模型切断连杆梯度，16 步回报梯度余弦相似度 0.48→0.12；删该梯度的教师跟踪 84.3%。",
      "caveat": "作者重训了官方 SuperMimic 实现（先平地后地形），不是原论文榜单；基线无深度，故端到端差异不能完全归因于梯度。G1 用机载 D435i 与 50 Hz 展示楼梯和翻滚，未给同协议真机成功率。",
      "metric": "七地形仿真：LaFAN 95.6%；留出 BONES-SEED 98.1%",
      "picture": "https://arxiv.org/html/2612.18505v1/fig1_real_world.png",
      "caption": "原文图 1：真实 G1 机载深度部署序列，仅为能力展示，定量对照见论文仿真表。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.17766",
      "name": "PACE-GRPO",
      "en": "Rethinking Exploration in Online RL with Diffusion-Based Robot Policies",
      "titleZh": "重新思考扩散机器人策略的在线强化学习探索",
      "authors": [
        "Zeeshan Khan",
        "Javier Alejandro Lopetegui Gonzalez",
        "Paul Pacaud",
        "Shizhe Chen",
        "Cordelia Schmid"
      ],
      "org": "Inria、ENS、CNRS、PSL",
      "track": "rl",
      "first": "2026-12-10",
      "batch": "2026-12-14",
      "keywords": [
        "Structured Exploration",
        "Diffusion Policies",
        "GRPO",
        "Sim-to-Real"
      ],
      "summary": "去噪内部的随机扰动未必真的推动末端换一个动作。PACE-GRPO 在输出端的短窗口加连贯偏移；三项 UR5 真机各 10 次，Cosmos Policy 完整成功 26.7%→60.0%，π0.5 为 16.7%→36.7%。",
      "cardSummary": "去噪内部的随机扰动未必真的推动末端换一个动作。PACE-GRPO 在输出端的短窗口加连贯偏移；三项 UR5 真机各 10 次，Cosmos Policy 完整成功 26.7%→60.0%，π0.5 为 16.7%→36.7%。",
      "abstractZh": "将动作探索的注入位置、时间一致性和窗口独立设计，并用 GRPO 强化关键阶段成功的候选轨迹。",
      "why": "扩散采样可能洗掉噪声；逐帧独立探索也可能只产生抖动。要比较的是真正执行的动作变化，而不是采样器中注入了多少噪声。",
      "method": "在生成动作块后给末端施加持续若干决策的同一偏移，只在短且经挑选的窗口探索；按同一初始场景的一组回合相对回报训练 LoRA。真机策略先用真实示范监督微调，再用数字孪生做 RL。",
      "result": "RoboCasa 24 项、三种子，Cosmos 66.3%→75.5%、π0.5 66.1%→78.6%。八项难任务同更新数消融，将偏移改为每次去噪注入，成绩分别跌 34.2/8.8 个百分点。UR5 三项各十次完整任务 26.7%→60.0%、16.7%→36.7%；π0.5 叠立方体完整成功仍为 1/10。",
      "caveat": "数字孪生 40 更新、32,640 条 rollout，四张 MI250X，累计 RL 迭代 22.3/7.3 h，不含全链路成本；Cosmos 真机测第 24 更新选出的检查点。三项真机样本有限，且用过真机示范，不能称为无真机数据。不是 SuperMimic 后续。",
      "metric": "UR5 完整成功：Cosmos 26.7%→60.0%；π0.5 16.7%→36.7%",
      "picture": "https://arxiv.org/html/2612.17766v1/teaser_axes_v3.png",
      "caption": "原文图 1 上半：比较在何处、何时、以多连贯的偏移做探索。",
      "sourceDepth": "Reviewed paper",
      "project": "https://zeeshank95.github.io/pacegrpo/"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-15",
  "date": "2026-12-15",
  "batch": "2026-12-15",
  "title": "When to Hand Over Control",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 官方 2026-12-15（ET）批次：共 273 条，161 条主分类新提交；精读 5 篇均为该批次主分类 v1；未用交叉收录、修订或早期批次补稿。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：AtomHarness 在动作边界核验效果，失败才调用恢复智能体；RTGR 在难以找到可行动作时请求人类示教，而不是让人接管整项任务。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：SuperSafe 让策略在潜在碰撞前容许偏离参考动作；EARN 按任务结果移交控制；Floating-Base Distillation 发现代理应保留会触发失衡的动态响应。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：不必把高成本推理、完整仿真或人工干预放在每一步。哪些步骤可以省、何时应该接管，最好通过固定低层控制与配对的真机消融验证。"
    ]
  ],
  "papers": [
    {
      "id": "2612.22959",
      "name": "AtomHarness",
      "en": "AtomHarness: Atomic-Level Harnessing for Efficient Agentic Robots",
      "titleZh": "面向高效智能体机器人的原子动作执行框架",
      "authors": [
        "Wenrui Bao",
        "Anh Dao",
        "Chetan Choudhary",
        "Huanrui Yang",
        "Di Wu",
        "Yuzhang Shang"
      ],
      "track": "agentic",
      "first": "2026-12-14",
      "keywords": [
        "Atomic Actions",
        "VLA",
        "Failure Recovery",
        "Manipulation"
      ],
      "summary": "让 LLM 逐步选择机器人动作虽然灵活，但调用代价高。AtomHarness 把操作拆成可核验的原子动作，用解析控制或冻结 VLA 执行，只在规划与异常恢复时调用 LLM。在 LIBERO-PRO 八组各 100 回合的仿真中，成功率 92.0%，同一冻结 π0.5 单独执行为 50.0%，Harness VLA 为 92.6%。",
      "abstractZh": "通用语言推理适合决定目标与修复路径，未必适合每次低层动作。作者把操作划分成有单一可观测结果的短动作，把执行器选取与动作后检查写入控制框架，既保留故障时的智能体介入，也减少常规动作反复询问大模型。",
      "why": "逐步调用 LLM 会让普通抓取、移动和放置同样承担推理开销。论文的关键问题是在不大幅损失扰动下成功率的前提下，将大部分低层动作交出。",
      "method": "先扫描场景并定位实例，由 LLM 把指令转成目标谓词，框架再生成原子动作链。自由空间动作优先交给解析原语，接触动作可交给冻结 π0.5；每个动作边界检查结果，缺少预期效果时重试、切换控制器，或调起恢复智能体。RoboTwin 上所用 VLA 不适合执行原子提示，因此把它作为整任务执行器使用。",
      "result": "LIBERO-PRO 仿真八组各 100 回合：92.0%，同表冻结 π0.5 为 50.0%，Harness VLA 为 92.6%。禁用恢复智能体后为 86.1%；另一组交接消融中，关闭原子边界检查由 94.4% 降至 88.8%，环境步数多 17%。RoboTwin 2.0 扰动设置中达 62.6%。在 LIBERO-PRO 同为 GPT-6 Astra 的单任务族重跑中，均次调用 9.2 对 29.8，输入 76k 对 2.7M tokens。",
      "caveat": "两项均为仿真，场景信号和预定义动作边界能否搬到有遮挡与标定误差的真机，尚待验证。表中约 81 倍输入 token 差来自不同 LLM 的对照，不等于严格同模型的加速比；同模型重跑约 36 倍，且限于较窄任务族。",
      "metric": "LIBERO-PRO：92.0% vs 冻结 VLA 50.0%；RoboTwin 2.0：62.6%",
      "picture": "https://arxiv.org/html/2612.22959v1/fig1_teaser.png",
      "caption": "原文图 1：解析原语和冻结 VLA 分工，边界检查确认动作效果，右侧对照成功率与推理开销。",
      "batch": "2026-12-15",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "让 LLM 逐步选择机器人动作虽然灵活，但调用代价高。AtomHarness 把操作拆成可核验的原子动作，用解析控制或冻结 VLA 执行，只在规划与异常恢复时调用 LLM。在 LIBERO-PRO 八组各 100 回合的仿真中，成功率 92.0%，同一冻结 π0.5 单独执行为 50.0%，Harness VLA 为 92.6%。"
    },
    {
      "id": "2612.20904",
      "name": "RTGR",
      "en": "RTGR: Request, Teach, Ground, and Reuse for Agentic Robot Skill Learning through Kinesthetic Teaching",
      "titleZh": "请求、示教、落地与复用：通过动觉示教学习智能体机器人技能",
      "authors": [
        "Wonjun Jo",
        "Yohan Park",
        "Nam Hyeon-Woo",
        "In So Kweon",
        "Tae-Hyun Oh"
      ],
      "org": "POSTECH、KIST、KAIST、Qualcomm",
      "track": "agentic",
      "first": "2026-12-13",
      "keywords": [
        "Kinesthetic Teaching",
        "Skill Reuse",
        "Collision Checking",
        "Manipulation"
      ],
      "summary": "遇到碰撞或姿态约束，编码智能体反复试错也未必找得到动作。RTGR 只对失败片段请求人工拖动示教，以相对抓取位姿表示该段动作，再从新观测重建落点。Franka FR3 真机三任务、四种布局/物体组合，每格五次，成功率 80%–100%。",
      "abstractZh": "RTGR 将人类干预限定在机器人无法自行找到的动作段，并将该段转成可在新场景调用的技能。学习阶段允许人拖动手臂，评估阶段冻结技能库，机器人根据新观测自行填写参数和执行。",
      "why": "训练时让智能体自由生成技能代码，不代表它能找到满足关节与空间约束的轨迹。抽屉只能从侧面靠近或末端必须改变姿态时，语言建议和单纯反复试错都可能无法提供所需的几何细节。",
      "method": "在 RGB-D 重建环境和机器人 CAD 模型中，预先用逆运动学和碰撞检查验证候选轨迹。重复拒绝后只请求失败动作的动觉示教。系统记录末端位姿，将关键中间位姿和终点转成相对抓取参考的变换；测试时重新定位抓取，再把相对变换应用到当前场景。",
      "result": "Franka Research 3、Robotiq 2F-85，三项任务为打开上/下抽屉、翻转积木。布局和物体是否更换组成四格，每格五次，冻结技能、重置对话且不再示教。上抽屉 RTGR 四格均 100%，ASPIRE 为 20/80/20/80%；下抽屉 80% 对全 0%；积木四格依次 80/100/80/100%。新布局翻积木，保留中间点 4/5，只保留抓取及终点 1/5。",
      "caveat": "有定量真机对照，但仅一个单臂平台、三任务、每格五次；单次即 20 个百分点。人工需现场拖动，不是完全自主学习。后续应报告人工介入分钟数和新任务中的失败类型。",
      "metric": "真机 80%–100%；新布局翻转任务 4/5 vs 仅端点 1/5",
      "picture": "https://arxiv.org/html/2612.20904v1/teaser_fig_v17.png",
      "caption": "原文图 1：自主尝试失败后请求局部示教，把手导动作转成相对位姿技能并在新场景复用。",
      "batch": "2026-12-15",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "遇到碰撞或姿态约束，编码智能体反复试错也未必找得到动作。RTGR 只对失败片段请求人工拖动示教，以相对抓取位姿表示该段动作，再从新观测重建落点。Franka FR3 真机三任务、四种布局/物体组合，每格五次，成功率 80%–100%。"
    },
    {
      "id": "2612.22962",
      "name": "SuperSafe",
      "en": "SuperSafe: Safe Humanoid Whole-Body Control via Constrained Reinforcement Learning",
      "titleZh": "通过约束强化学习实现安全的人形机器人全身控制",
      "authors": [
        "Sangli Teng",
        "Huixuan Cheng",
        "Andy Yat Ho Liu",
        "Qiayuan Liao",
        "Koushil Sreenath"
      ],
      "org": "University of California, Berkeley",
      "track": "rl",
      "first": "2026-12-14",
      "keywords": [
        "Differentiable World Models",
        "Constrained RL",
        "Whole-Body Control",
        "Motion Tracking"
      ],
      "summary": "人形机器人需要在跟动作和躲障碍之间临时作出取舍。SuperSafe 沿用 SuperMimic 的可微世界模型优化路线，学习由跟踪代价预算调节的策略。在 G1 的 40 段 LAFAN1 仿真比较中，避球/避扫杆率 88.8%/90.6%，ResSafe 为 37.0%/4.2%；另有零样本真机部署展示。",
      "abstractZh": "同一人形策略在正常时应贴近参考动作，遇到障碍时则该容许有控制的偏离。SuperSafe 在训练时学出预算条件策略和候选安全集，部署时根据观测动态分配可接受的跟踪代价。",
      "why": "独立残差安全层可能维持跟踪却躲不开障碍，反过来过于保守的策略会牺牲动作质量。问题在于如何在可规模化的全身跟踪训练中直接表达碰撞约束。",
      "method": "将跟踪成本与最坏安全违例写成约束优化的上图形式。内层在学习到的可微动力学上展开轨迹并反向传播，训练以预算为条件的策略；外层搜索满足预测约束的最小预算，并把用特权状态计算的预算蒸馏给只看部分观测的部署网络。相较 SuperMimic，新增障碍约束、预算选择和候选前向不变集，并非原文修订。",
      "result": "Unitree G1，mjlab 训练 4,096 个并行环境、40 段 LAFAN1；表 II 在 2,048 个环境比较。单策略 40 动作避球/扫杆：88.8%/90.6%，ResSafe 37.0%/4.2%；全局骨盆误差则较 ResSafe 大（球 2.59 对 2.09 m，杆 1.73 对 1.03 m）。五片段比较中，EFPPO 避球/扫杆 47.7%/4.9%，SuperSafe 90.8%/93.5%。从候选安全集内/外开始，仿真避球碰撞率 8.53%/59.44%，扫杆 12.04%/60.16%。",
      "caveat": "真机 G1 零样本展示使用外部障碍标记观测；表中综合避障率是仿真，不是定量真机对照。动作库是训练所用 40 段，不能解读为未见动作泛化。候选安全集内仍会碰撞，不是硬安全保证；与 EFPPO 的比较也不能单独归因于可微梯度。",
      "metric": "40 段仿真避球/扫杆 88.8%/90.6%；真机零样本展示",
      "picture": "https://arxiv.org/html/2612.22962v1/method_supersafe.png",
      "caption": "原文图 2：仿真交互拟合世界模型，内层训练条件策略，外层优化并蒸馏部署预算。",
      "project": "https://supersafe-humanoid.github.io/",
      "batch": "2026-12-15",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "人形机器人需要在跟动作和躲障碍之间临时作出取舍。SuperSafe 沿用 SuperMimic 的可微世界模型优化路线，学习由跟踪代价预算调节的策略。在 G1 的 40 段 LAFAN1 仿真比较中，避球/避扫杆率 88.8%/90.6%，ResSafe 为 37.0%/4.2%；另有零样本真机部署展示。"
    },
    {
      "id": "2612.19296",
      "name": "EARN",
      "en": "Online RL Must Earn Control of the Robot",
      "titleZh": "在线强化学习需要赢得机器人控制权",
      "authors": [
        "Shay Manor",
        "Aniket Bera"
      ],
      "org": "Purdue University",
      "track": "rl",
      "first": "2026-12-11",
      "keywords": [
        "Online RL",
        "Control Handover",
        "Quadruped Locomotion",
        "Real-World Learning"
      ],
      "summary": "真机试错容易损坏设备，固定交接节奏也可能过早把控制权交给新策略。EARN 让策略按完成/失败结果逐圈增减控制权。Spot 真机 15.68 m 椭圆轨道训练 75 圈后，评估 1.25 m/s，纯追踪控制器 0.61 m/s；路径误差反而为其 1.9 倍。",
      "abstractZh": "EARN 不先建高精仿真，也不强制学习策略永久只做小残差。名义控制器与策略混合工作：任务做得好便逐步放权，失败则回收；控制权低时训练约束策略接近控制器。",
      "why": "残差控制可让在线试错起步较稳，但可能把可达性能锁在一个保守控制器附近。固定权重日程不响应失败；基于价值分歧的不确定性又未必能反映当前机器人到底能不能完成任务。",
      "method": "在每圈执行中保持混合权重不变，把控制权作为 TD3 派生策略的输入，并用于调节训练时跟随名义控制器的程度。成功加一步、失败减两步；控制权足够大时可完全接管。与以模型置信度触发交接的办法不同，此处以已观察到的任务结果作为调度信号。",
      "result": "Spot 真机：15.68 m 椭圆、20 Hz、75 圈训练、冻结后评三圈，每法一次训练；1.25 对 0.61 m/s（论文按圈时比报告 2.03 倍），DFLF 为 1.67 倍、CHEQ 1.17 倍；EARN 路径误差为纯追踪的 1.9 倍。三种仿真机器人平均速度分别为名义控制器 1.71、1.67、2.61 倍。删除失败降权后，无人机和机械臂在消融的 15 次评估中均未完成。",
      "caveat": "圈数是交互预算，不是墙钟或环境步数；真机只有单平台、单轨道、每法一次训练，没有独立硬件种子。论文第 5 页图 3 展示各圈速度与失败标记，HTML 未提供可独立嵌入的原图。",
      "metric": "Spot 1.25 vs 0.61 m/s；跟踪误差为 1.9 倍",
      "project": "https://github.com/ShayManor/EARN",
      "batch": "2026-12-15",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "真机试错容易损坏设备，固定交接节奏也可能过早把控制权交给新策略。EARN 让策略按完成/失败结果逐圈增减控制权。Spot 真机 15.68 m 椭圆轨道训练 75 圈后，评估 1.25 m/s，纯追踪控制器 0.61 m/s；路径误差反而为其 1.9 倍。"
    },
    {
      "id": "2612.19425",
      "name": "Floating-Base Distillation",
      "en": "Floating-Base Distillation: Accelerating RL Skill Training over Humanoid Whole-Body Controllers",
      "titleZh": "浮动基座蒸馏：加速基于全身控制器的人形机器人强化学习",
      "authors": [
        "Devin Crowley",
        "Aayam Shrestha",
        "Alan Fern"
      ],
      "org": "Oregon State University",
      "track": "rl",
      "first": "2026-12-11",
      "keywords": [
        "Floating-Base Control",
        "Locomanipulation",
        "Domain Randomization",
        "Simulation Efficiency"
      ],
      "summary": "上层只控制手臂和躯干，训练却要一直模拟双腿。作者先在无腿模型上学习全身控制器的上身响应，再用它训练技能。在 Digit V3 完整模型的四项仿真评估中，两项站定操作失败率为 9.8%/9.2%，直接简化基座为 48.8%/61.0%；GPU 单步仿真约 4.2 倍提速。",
      "abstractZh": "用完整机器人训练每个技能，双腿接触和闭链仿真成本高。论文在训练时用无腿模型近似上身动力学，既提供直接执行躯干指令的轻量版本，也训练能够重现原控制器失衡响应的版本，然后把技能无微调切回完整模型。",
      "why": "全身控制器已经把腿部自由度封装在接口之后，但仿真消耗不随接口简化而消失。只有当简化模型保留会改变任务结果的偏差，仿真提速才有意义。",
      "method": "Direct FBC 把命令映为无腿躯干上的仿真力与力矩，Mimic FBC 则用 4,096 段全身控制器轨迹做对齐，结合末端外力与域随机化条件，用 PPO 学上身响应。再分别训练四项上层技能，在带同一全身控制器和域随机化的完整 Digit V3 仿真中评估。",
      "result": "两项可迈步任务所有方案失败率不超过 4.0%。站定拿箱/放箱：Mimic 失败 9.8%/9.2%，Direct 48.8%/61.0%，完整 WBC 7.8%/5.6%；取消域随机化的 Mimic 为 37.8%/64.2%。RTX 3060 上 WBC/Mimic 每环境每策略步为 73.4/17.8 μs；A40 为 37.9/9.0 μs，计入四技能摊销后 GPU 仿真约快 3.4 倍。",
      "caveat": "仅 sim-to-sim；完整模型以既有真机迁移经验作代理，不是本作的新真机实验。GPU 数字是型号分别测试的并行采样单步耗时，不是端到端墙钟、GPU 小时或交互样本减少。方法不是 SuperMimic 的直接后续。",
      "metric": "两项站姿仿真失败率 9.8%/9.2%；GPU 采样约 4.2 倍",
      "picture": "https://arxiv.org/html/2612.19425v1/figures/overview.png",
      "caption": "原文图 2：用完整模型轨迹训练无腿代理，在代理上训练技能，最后切回完整全身控制器。",
      "batch": "2026-12-15",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "上层只控制手臂和躯干，训练却要一直模拟双腿。作者先在无腿模型上学习全身控制器的上身响应，再用它训练技能。在 Digit V3 完整模型的四项仿真评估中，两项站定操作失败率为 9.8%/9.2%，直接简化基座为 48.8%/61.0%；GPU 单步仿真约 4.2 倍提速。"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-16",
  "date": "2026-12-16",
  "batch": "2026-12-16",
  "title": "Verifying Actions, Testing Rewards",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 2026-12-16（ET）：149 条记录，其中 93 条主分类首次公布、17 条交叉收录、39 条版本替换。5 篇精读均为主分类 v1，核对全文与原图。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：TSV 在执行中按验证结果丢掉过时动作；RehearseBot 在放行前排练，执行后再根据观测同步。两篇分别提供定量真机和闭环仿真证据。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：Super Visual Mimic 将 SuperMimic 扩展到视觉跑酷；Under Pressure 表明高奖励并不总是完成；EnvDex 的点云闭环改善了真机表现，但仿真与真机差距仍大。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：把动作有效性、物理完成与奖励代理分开验收，有助于定位失败来自高层决策、感知还是低层控制。单一基准的改善还不足以证明广泛迁移。"
    ]
  ],
  "papers": [
    {
      "id": "2612.24688",
      "name": "TSV",
      "en": "Think, SteerACT, and Verify: Orchestrating Intent-Driven Robot Systems in Real Time",
      "titleZh": "思考、引导执行与验证：实时协调意图驱动的机器人系统",
      "authors": [
        "Qianpu Sun",
        "Jiajun Li",
        "Ying Li",
        "Ning Chen",
        "He Zhang",
        "Shanghang Zhang",
        "Sirui Han"
      ],
      "org": "香港科技大学、香港大学、北京大学、腾讯 Robotics X、福田实验室",
      "track": "agentic",
      "keywords": [
        "Closed-Loop Execution",
        "Action Chunking",
        "Failure Recovery",
        "Temporal Memory"
      ],
      "summary": "高层规划更换目标后，队列里过时的动作不能继续执行。TSV 将按需规划、实时动作块和异步验证分开；同用 450 条训练示范的 DOBOT 真机八项泛化测试中，每种方法评估 480 次，TSV 成功率 71.7%，π₀.₅ 为 44.6%。",
      "abstractZh": "TSV 让大模型决定操作阶段与目标，小模型在控制频率上执行并监控。它不是把语言模型接到一个只会开环执行的动作头，而是让验证器按视觉证据切换阶段、中断旧动作，并在整项任务未完成时重新规划。",
      "why": "慢速推理能理解新目标，快速策略能输出高频动作，但如果二者没有明确的阶段边界，失败后重规划也可能被缓冲区的旧动作抵消。",
      "method": "Think 输出阶段指令与关注对象。SteerACT 为冻结视觉特征加软空间偏置，并用对齐当前意图的锚点缓存融合历史，预测动作块。Verify 异步输出继续、完成或恢复；切换阶段时丢弃旧动作。最后停稳并采集新视角，由 Think 决定确认、停止或重试未完成阶段。",
      "result": "DOBOT 真机 450 条共享示范，八种泛化探针各三轮、每轮 20 次；平均成功 TSV 71.7±5.6%，π₀.₅ 44.6±2.0%，HINT 26.7%，LAW 25.6%。未演示的蓝后红顺序 83.3% 对 0%。仿真 LIBERO-CF 48.07% 对 π₀.₅ 23.28%；Dynamic 则 52.28% 对 56.89%。移除空间偏置，CF 降至 31.37%；移除策略历史，Dynamic 降至 42.50%。",
      "caveat": "真机八种条件都围绕一项积木任务；移动物体成功率 35.0%，换背景 33.3%。16.6 ms 是 SteerACT 单次调用，不含全系统规划开销。跨模型结果受预训练和适配数据影响；可进一步固定低层策略，专门消融验证与重规划。",
      "metric": "真机八种探针 71.7% vs π₀.₅ 44.6%；每法 480 次",
      "caption": "原文图 1：Think 设定阶段，SteerACT 生成动作，Verify 给出继续、完成或恢复并刷新队列。",
      "first": "2026-12-15",
      "batch": "2026-12-16",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "高层规划更换目标后，队列里过时的动作不能继续执行。TSV 将按需规划、实时动作块和异步验证分开；同用 450 条训练示范的 DOBOT 真机八项泛化测试中，每种方法评估 480 次，TSV 成功率 71.7%，π₀.₅ 为 44.6%。",
      "picture": "https://arxiv.org/html/2612.24688v1/tsv_method_figma.png"
    },
    {
      "id": "2612.24939",
      "name": "RehearseBot",
      "en": "RehearseBot: Specification-Grounded Rehearsal in Physical Sandboxes for Agentic Manipulation",
      "titleZh": "用形式化任务规范和物理沙箱为智能体机械操作排练",
      "authors": [
        "Jixin Yan",
        "Simon Sinong Zhan",
        "Yiyan Peng",
        "Feishi Wang",
        "Changhe Chen",
        "Xiangyu Shi",
        "Philip Wang",
        "Ruohan Zhang",
        "Manling Li",
        "Qi Zhu"
      ],
      "org": "Northwestern University",
      "track": "agentic",
      "keywords": [
        "Physics Sandbox",
        "Formal Task Specifications",
        "Program Repair",
        "Manipulation"
      ],
      "summary": "动作代码能运行，不代表抓得住，也不代表不会破坏已完成步骤。RehearseBot 在实时更新的物理沙箱里先试后放行；RoboDojo 与 RoboLab 的八项长程仿真平均成功率 75%，最强整体基线 GPT-as-Policy 为 40%。",
      "abstractZh": "多智能体系统先将目标写成机器可检查的条件，从当前观测重建物理沙箱，让写代码的智能体排练和修改准备执行的程序，再用执行反馈更新沙箱和任务进度。它关注的是在线执行侧，而非离线造仿真数据。",
      "why": "长程操作的一次掉落、碰倒或误判完成，可能使后续步骤无法挽回。关键是把试错放入能重置的模型，同时确保模型持续跟上执行现场。",
      "method": "形式化规范同时为场景重建、子任务规划和验收提供谓词。排练器在沙箱副本中运行控制程序，检查目标进展、已完成条件是否退化并读取日志与关键帧；放行后用观测快速更新物体位姿、较慢校准物理参数，规划器再核对进度。修复程序可整理为带适用条件的技能，但本文未验证跨任务复用收益。",
      "result": "RoboDojo、RoboLab 各四项仿真，多数方法每任务五次：合计成功率 75% 对 GPT-as-Policy 40%；去沙箱 70%，以自然语言代替形式化规范 55%。沙箱把每完成一个子任务的执行次数从 3.07 降至 2.23。ManiGuard 60 回合无违规且成功 68.3%，微调 GR00T N1.6 为 11.7%，无沙箱 58.3%；Stack 子任务反而是完整 40% 对无沙箱 70%。",
      "caveat": "三套基准均为仿真；论文中的机器人执行是相对于内部沙箱而言，不是真机。排练期间机器人等待，单回合以 90 分钟为上限；遮挡、深度缺失及谓词词表仍限制可验证性，不能把沙箱结果视为安全保证。",
      "metric": "八任务仿真 75% vs 40%；ManiGuard 安全成功 68.3%",
      "caption": "原文图 1：规划、重建、排练与放行形成一轮；实际执行的反馈持续更新内部物理沙箱。",
      "first": "2026-12-15",
      "batch": "2026-12-16",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "动作代码能运行，不代表抓得住，也不代表不会破坏已完成步骤。RehearseBot 在实时更新的物理沙箱里先试后放行；RoboDojo 与 RoboLab 的八项长程仿真平均成功率 75%，最强整体基线 GPT-as-Policy 为 40%。",
      "picture": "https://arxiv.org/html/2612.24939v1/fig1.png"
    },
    {
      "id": "2612.23596",
      "name": "Super Visual Mimic",
      "en": "Super Visual Mimic: Learning Perceptive Humanoid Control in Hours",
      "titleZh": "Super Visual Mimic：数小时内学会具备视觉感知的人形全身控制",
      "authors": [
        "Yilang Liu",
        "Haoxiang You",
        "Xihang Yu",
        "Eric Yang Yu",
        "Yandong Ji",
        "Songyuan Zhang",
        "Chuchu Fan",
        "Ian Abraham"
      ],
      "org": "Yale University、MIT、UC San Diego",
      "track": "rl",
      "keywords": [
        "SuperMimic",
        "Differentiable World Models",
        "Humanoid Parkour",
        "Visual Control"
      ],
      "summary": "依赖参考动作的运动跟踪无法独立应对未知障碍。Super Visual Mimic 在可微模型中联合训练特权跟踪器和深度视觉策略；主仿真基准用单张 RTX PRO 6000 Blackwell 训练 7.6 小时，三种子平均通过 166.7/185 项测试。",
      "abstractZh": "论文直接基于 SuperMimic 的模型式策略优化，扩展为仅凭深度、本体感知和方向指令的全身控制。两种策略共享动作解码器，训练时用参考动作监督，部署不需要参考动作生成器。",
      "why": "以往通常先训练有特权状态的教师再蒸馏视觉控制器。接触密集的跑酷还要求世界模型理解附近地形，且在想象中反复生成图像会增加成本。",
      "method": "用身体碰撞几何上的探针表示周围地形的距离与法向，拟合可微动力学。特权跟踪器与视觉策略共同采集数据，在模型想象轨迹中端到端更新并对齐潜变量；渲染深度作为视觉输入，但不穿过渲染器反传。与 SuperMimic 的关系是方法扩展，而非原文修订或同基准复跑。",
      "result": "主库 1,322 段训练、296 段留出，其中 185 段越障用于主评分。单张 RTX PRO 6000 Blackwell，训练墙钟不含评估：7.6 小时即 7.6 GPU 小时，三种子均值 166.7/185；同设置两阶段 DAgger 系对照训练逾 10 GPU 小时仍低于 130。PHP 测试 1.3–1.6 GPU 小时达 40/40，匹配发布策略；同卡、较小规模公开复训 40.8 GPU 小时约 27/40。移除世界模型地形输入只得 67.0/185。",
      "caveat": "跨模拟器是对最优种子策略的额外测试，不是真机迁移；185 项在 MuJoCo Warp 为 173，在 Genesis/Isaac Sim 分别平均 157.3/138.3。GPU 小时不是交互步数；PHP 公开复训并非其原始训练规模。未测真机感知噪声、延迟和安全。",
      "metric": "单 GPU 7.6 小时，主基准平均 166.7/185；模拟器之间零样本迁移",
      "caption": "原文图 2：两条策略共用动作解码器，在地形感知世界模型的想象轨迹中联合优化。",
      "first": "2026-12-15",
      "batch": "2026-12-16",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "依赖参考动作的运动跟踪无法独立应对未知障碍。Super Visual Mimic 在可微模型中联合训练特权跟踪器和深度视觉策略；主仿真基准用单张 RTX PRO 6000 Blackwell 训练 7.6 小时，三种子平均通过 166.7/185 项测试。",
      "picture": "https://arxiv.org/html/2612.23596v1/parkour_pipeline.png"
    },
    {
      "id": "2612.24602",
      "name": "Under Pressure",
      "en": "Under Pressure: Characterizing the Reliability of Learned Rewards in Real-World Robot Reinforcement Learning",
      "titleZh": "学习奖励在压力之下：真机机器人强化学习的可靠性",
      "authors": [
        "Zhaolong Shen",
        "Chenyu Su",
        "Shijie Lian",
        "Bin Yu",
        "Xiaopeng Lin",
        "Haipeng Cao",
        "Weiwei Shang",
        "Zhirui Zhang",
        "Cong Huang",
        "Kai Chen",
        "Quan Quan"
      ],
      "org": "DeepCybo（论文致谢确认研究在该机构完成）",
      "track": "rl",
      "keywords": [
        "Learned Rewards",
        "Reward Shaping",
        "Real-World RL",
        "Proxy Reliability"
      ],
      "summary": "机器人看起来接近终点，不代表按钮已触发或插销已插到底。作者在 81 次真机在线训练中用独立完成判据检验进度奖励，按键、开抽屉、插销三项的最高可接受测试权重分别为 3、0.5、0.3。",
      "abstractZh": "用学习得到的进度分数缓解稀疏反馈，也会让策略反复寻找高分但未完成的状态。论文把奖励权重当实验变量，比较时间、成功、高分失败与人工干预，而不是把奖励分数当成功。",
      "why": "静态数据上的高 AUROC 只证明奖励能排序一批既有轨迹；策略上线后会改变访问到的状态，可能暴露训练时没见过的近失误。",
      "method": "以仅终点奖励作基线，在固定初始化、任务和预算下扫描八档进度权重；冻结从成功轨迹微调出的 8B 奖励模型。用固定数据的离线训练预筛权重，再用真机在线运行验收；匹配置换为 AprilTag 特权几何进度，以诊断是奖励估计问题还是阶段/接触条件缺失。",
      "result": "三任务、八权重、每格三种子共 72 次，再加九次配对几何奖励，共 81 次真机训练；每个扫参最终策略做 40 次无干预评估。相对终点基线，最大合格压力下到参考成功的中位时间分别少约 31%、32%、17%。按键 λ=5 时成功 87.5%、高分失败率 59.3%；替换几何奖励后成功增加 11.7 个百分点。回顾性离线预筛可排除 8/21 个正权重条件，保留全部 10 个已观察到合格条件，但仍保留 3 个不合格候选。",
      "caveat": "单机械臂、三项任务、离散权重网格；最高合格权重不是连续阈值。时间指标是达到参考表现，而不是同时满足所有可靠性标准。不能仅用离线筛查取代真机测试。",
      "metric": "81 次真机训练；三项最高合格测试权重 3／0.5／0.3",
      "caption": "原文图 1：扫描进度奖励权重，可以发现高进度却未完成的失败；离线筛查和特权几何负责诊断。",
      "first": "2026-12-15",
      "batch": "2026-12-16",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "机器人看起来接近终点，不代表按钮已触发或插销已插到底。作者在 81 次真机在线训练中用独立完成判据检验进度奖励，按键、开抽屉、插销三项的最高可接受测试权重分别为 3、0.5、0.3。",
      "picture": "https://arxiv.org/html/2612.24602v1/figures/fig01_reward_pressure_overview.png"
    },
    {
      "id": "2612.23722",
      "name": "EnvDex",
      "en": "EnvDex: Learning Dexterous Manipulation with Environmental Contacts from One Object Trajectory and Scene Geometry",
      "titleZh": "EnvDex：从单条物体轨迹与场景几何学习借助环境接触的灵巧操作",
      "authors": [
        "Yicheng Ma",
        "Xidan Zhang",
        "Hongze Ke",
        "Muyang Shi",
        "Yiyang Liu",
        "Huixu Dong"
      ],
      "org": "浙江大学、Torch Kernel、剑桥大学",
      "track": "rl",
      "keywords": [
        "Dexterous Manipulation",
        "Sim-to-Real",
        "Contact-Rich Control",
        "Policy Distillation"
      ],
      "summary": "手指不能直接伸入物体周围时，需要沿桌面滑动、借环境转动后再抓。EnvDex 从每个任务一条物体轨迹生成可行接触初态，经两阶段 RL 与点云蒸馏，在 UR5e–LEAP 真机五项各 20 次测试中成功率 35%–70%。",
      "abstractZh": "物体轨迹不告诉机器人手放哪、何时换接触。EnvDex 把部分接触约束交给力学筛选，把连续手腕和手指协调交给 RL，再将仿真教师蒸馏到闭环点云策略。",
      "why": "指定动作稀少且难以跨手型迁移。只做预抓取或纯轨迹插值，通常难以把前一阶段的接触姿态接到后一阶段。",
      "method": "每项手工编排一条物体位姿轨迹并重建场景，按滑动、绕支点转动和抓取生成可行接触，从稳定抓取反向构造上游初态。先训练局部位移，在难转换处增加采样，再训练从头到尾的策略。用成功仿真轨迹训练点云扩散策略输入手、物体和场景信息。",
      "result": "MuJoCo 的 Shadow Hand 与 UR5e–LEAP，两平台各任务 RL 约 99.6%–100%；Shadow Hand 的无学习 Pregrasp 为 21%–84%。UR5e–LEAP 真机每法每任务 20 次，五项分别 60/70/35/50/65%，开放环重放 50/60/20/40/60%，即闭环提高 5–15 个百分点。桌面拿书放置消融中，取消由抓取反推，最差帧转换成功率从 97.1% 降至 0%，任务未学成。",
      "caveat": "没有任务级真机机器人示范，但每项仍需人工制作物体轨迹。闭环点云策略的仿真成功 87.4%–97.6% 到硬件 35%–70% 仍有明显差距；受几何重建、感知与动力学误差影响，不能外推到所有接触类型。",
      "metric": "五项定量真机 35%–70%，较开环高 5–15 个百分点",
      "caption": "原文图 2：从物体轨迹生成接触初态，先学阶段内转换再学完整动作，最后蒸馏到点云策略。",
      "project": "https://envdex.github.io/",
      "first": "2026-12-15",
      "batch": "2026-12-16",
      "sourceDepth": "Reviewed paper",
      "cardSummary": "手指不能直接伸入物体周围时，需要沿桌面滑动、借环境转动后再抓。EnvDex 从每个任务一条物体轨迹生成可行接触初态，经两阶段 RL 与点云蒸馏，在 UR5e–LEAP 真机五项各 20 次测试中成功率 35%–70%。",
      "picture": "https://arxiv.org/html/2612.23722v1/figures/figure_overview_1.png"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-17",
  "date": "2026-12-17",
  "batch": "2026-12-17",
  "title": "Learning from Contact and Correcting Online",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 官方 2026-12-17（ET）批次：140 条记录，其中 82 条主分类首次公布、18 条交叉收录、40 条版本替换。精读 5 篇全部为同批次主分类 v1，全文与原图已核对。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：SkillGEM 用意图与实际效果的差异发现技能；Act2See 用执行反馈修正关节记忆并生成下一步轨迹。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：WMsysID 复用 SuperMimic 式世界模型辨识负载与动力学；TrustIntervene 先预测再筛局部纠正；FreeStrike 报告了定量真机出球，但不等于合格落点。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：能在执行中更新记忆、物理参数或纠正决策的系统，更适合按延迟、人工接管与独立物理指标一起验收，不能只看成功率。"
    ]
  ],
  "papers": [
    {
      "id": "2612.25417",
      "name": "SkillGEM",
      "en": "SkillGEM: Agentic Skill Discovery through Action-Effect Mining - A Case Study on Real-World Robot Garment Manipulation",
      "titleZh": "SkillGEM：从动作效果中发现智能体技能，以真机衣物操作为例",
      "authors": [
        "Jieao Shi",
        "Yudi Lin",
        "Chongkai Gao",
        "Yoonchang Sung",
        "Lin Shao"
      ],
      "org": "新加坡国立大学、南洋理工大学、RoboScience",
      "track": "agentic",
      "first": "2026-12-15",
      "keywords": [
        "Skill Discovery",
        "Deformable Manipulation",
        "Action-Effect Mining",
        "Closed-Loop Control"
      ],
      "summary": "面对被遮挡、反复卡住的衣物，SkillGEM 把能解除卡点的意外动作效果抽成技能。双 xArm7 真机在一件衣物上习得并冻结技能，七件未见 T 恤共 105 次测试成功 98 次（93.3%），同底层的零样本智能体为 55/105（52.4%）。",
      "abstractZh": "从交互前后图像比较意图和物理结果，筛选能解决重复失败的额外效果，写入可重用的观测条件式技能。运行时 VLM 根据新图像选择下一个真机动作，不重新训练底层模型。",
      "why": "衣物形态与自遮挡使同一个直观动作可能产生完全不同的效果。只记录成功或失败会忽略对恢复有帮助的意外变化。",
      "method": "探索时根据排序采样不同抓点和拉动目标；每步记录意图、动作和前后图像。离线编码智能体先整理反复卡住的状态，再保留可能解决它们的动作效果，写成含使用条件、操作和停止准则的技能。执行阶段冻结技能，每步根据新俯视图选技能和动作，由相同规划器完成。",
      "result": "两台 UFACTORY xArm7，单件 G0 用于发现，七件未见衣物每件 10 次自动、5 次人工重置。成功 98/105 对零样本 55/105；人工设置褶皱 30/35 对 10/35。G0 小样本消融：完整 4/5，移除动作效果挖掘 1/5，移除失败引导 2/5。",
      "caveat": "验证对象仅为 T 恤展开，且技能发现依赖源衣物的真机经验和固定抓—拉—放接口。消融每组只有 5 次。后续可测试跨服装类别、换控制器以及同硬件采集预算的对照。",
      "metric": "未见 T 恤真机 98/105 vs 55/105",
      "caption": "原文图 3：从探索记录里找出能够解除既有失败的意外效果，再写成含适用条件的技能。",
      "project": "https://whiteeurya.github.io/SkillGEM/",
      "batch": "2026-12-17",
      "cardSummary": "面对被遮挡、反复卡住的衣物，SkillGEM 把能解除卡点的意外动作效果抽成技能。双 xArm7 真机在一件衣物上习得并冻结技能，七件未见 T 恤共 105 次测试成功 98 次（93.3%），同底层的零样本智能体为 55/105（52.4%）。",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2612.25417v1/overview_cutout.png"
    },
    {
      "id": "2612.27082",
      "name": "Act2See",
      "en": "Act to See: Evolving Articulated Memory for Vision-Language Manipulation",
      "titleZh": "先行动再看清：用于视觉语言操作的可更新关节记忆",
      "authors": [
        "Yifeng Liu",
        "Yuzhen Chen",
        "Bingyang Wang",
        "Chengqi Li",
        "Jingyi Lu",
        "Han Li",
        "Yuelei Li",
        "Mazeyu Ji",
        "KC Zhou",
        "Mengyu Wang",
        "Fangneng Zhan"
      ],
      "org": "MIT、哈佛大学、香港科技大学、埃因霍温理工大学、剑桥大学、加州理工学院",
      "track": "agentic",
      "first": "2026-12-16",
      "keywords": [
        "Articulated Objects",
        "Structured Memory",
        "Active Probing",
        "Replanning"
      ],
      "summary": "柜门外观未必透露转轴方向。Act2See 让智能体先试探并更新 URDF，再按新证据规划直拉或绕轴。SAPIEN 完整系统开抽屉 9/11、开门 8/11；UF850 在两个固定真机布局目视判定为 5/5 与 4/5。",
      "abstractZh": "智能体显式保存关节几何、任务进展和交互结果，并用每次探索的实际观测更新记忆。与一次性生成机器人动作不同，主动获取运动证据本身也是可选动作。",
      "why": "在未知门柜上，靠静态图像猜测关节会生成错误轨迹；而且单次试探学到的轴向和操作边界需要传到下一步。",
      "method": "使命规划器在探测、操作和停止之间选择；RGB-D 观测与运动一致性筛选更新关节类型及轴，配准深度补全活动部件几何。随后按滑动方向或旋转圆弧执行，并维护成功、失败与经验边界。真机无柔顺力控，关节估计仅用视觉三维运动。",
      "result": "SAPIEN 每关节类型每配置 11 例，完整版按抽屉≥40 cm、门≥45°完成 9/11 和 8/11；无顺序规划分别 81.8% 和 0%，无在线重建为 72.7% 和 45.5%。这些变体用存储标志而非相同物理阈值，不能作严格因果增益。UF850 固定抽屉柜与双门柜各 5 次，目视通过 5/5、4/5；每对象两种记忆对照各仅 1 次。",
      "caveat": "目前只处理固定基座与单刚性活动部件；抓手打滑和短探测降低估计质量。建议用统一阈值、计入探测与重抓成本，并跨柜型复验。记忆中的经验限位不等于安全认证。",
      "metric": "固定真机场景 5/5、4/5；仿真 9/11、8/11",
      "caption": "原文图 1：机器人主动试探关节，把观察结果写回 URDF 并据此生成下一条轨迹。",
      "project": "https://lauyihong.github.io/act2see/",
      "batch": "2026-12-17",
      "cardSummary": "柜门外观未必透露转轴方向。Act2See 让智能体先试探并更新 URDF，再按新证据规划直拉或绕轴。SAPIEN 完整系统开抽屉 9/11、开门 8/11；UF850 在两个固定真机布局目视判定为 5/5 与 4/5。",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2612.27082v1/figures/act2see_diagram.png"
    },
    {
      "id": "2612.25700",
      "name": "WMsysID",
      "en": "World-Model-Based System Identification and Adaptive Humanoid Control",
      "titleZh": "基于世界模型的系统辨识与自适应人形控制",
      "authors": [
        "Wenxi Chen",
        "Vittorio Pastore",
        "Alessandro Roncone",
        "Mac Schwager"
      ],
      "org": "Foundation Future Industries（Foundation Robotics）；文首另注明普渡大学、科罗拉多大学博尔德分校和斯坦福大学的作者关联",
      "track": "rl",
      "first": "2026-12-16",
      "keywords": [
        "SuperMimic",
        "System Identification",
        "Differentiable World Models",
        "Sim-to-Real"
      ],
      "summary": "负载改变后，机器人原策略可能在停下时继续迈步。WMsysID 借可微世界模型反推动态参数；MK1 搬箱试验中在线估计把零速指令下的迈步时间占比从固定参数的 32.2% 降至 19.0%。",
      "abstractZh": "复用域随机化条件下训练的可微世界模型，将硬件预测误差反传给动力学参数。估计值既可校正模拟器参数分布，也可作为线上控制输入。",
      "why": "传统黑盒辨识要逐组运行模拟器，优化代价高，且预测误差小并不表示所有参数均可辨识。",
      "method": "把最近轨迹中的多步预测误差对域随机化参数求导，而非改模型权重；利用校准后的损失曲率和全协方差 Laplace 近似识别不可靠估计。MK1 策略沿用 SuperMimic 路线，另在官方 G1 配置训练的单段 LAFAN1 模型上测试辨识，不是全动作库复现。",
      "result": "MK1 27 关节，每条件 5 分钟。故意偏移重心参数后，使用 6 分钟辨识数据与全 Laplace 调整域随机化，迈步时间 24.9%→5.9%、前行 RMS 指令腿部力矩 31.3→22.4 N·m；点估计迈步 5.6% 但力矩 30.4 N·m。搬箱在线 19.0%，固定中点 32.2%，不输入参数 34.6%。每次在线更新在 Jetson AGX Thor 三个 CPU 核上平均 2.46 秒，用 10 秒数据；负载估计 1–3 分钟收敛。",
      "caveat": "硬件验证限于单平台与步行/停立，初始域随机化偏移是刻意构造；编码器偏置等仍难辨识。2.46 秒不是策略训练耗时。建议测试突变负载、独立场地与不同运动激励。",
      "metric": "MK1 搬箱：无意迈步 19.0% vs 固定参数 32.2%",
      "caption": "原文图 2：可微模型反推物理参数，分别用于校正训练分布与实时条件控制。",
      "project": "https://wenxichen2746.github.io/WMsysID/",
      "batch": "2026-12-17",
      "cardSummary": "负载改变后，机器人原策略可能在停下时继续迈步。WMsysID 借可微世界模型反推动态参数；MK1 搬箱试验中在线估计把零速指令下的迈步时间占比从固定参数的 32.2% 降至 19.0%。",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2612.25700v1/fig_overview_diagram.png"
    },
    {
      "id": "2612.26920",
      "name": "TrustIntervene",
      "en": "TrustIntervene: Certified Interventions via World Modeling for Real-Robot Agentic Reinforcement Learning",
      "titleZh": "TrustIntervene：用世界模型筛选真机强化学习的干预动作",
      "authors": [
        "Zeyi Liu",
        "Kexian Li",
        "Yicong Ye",
        "Yudong Lin",
        "Haoyuan Deng",
        "Hongye Cao",
        "Chunhua Yang",
        "Weihua Gui",
        "Keke Huang",
        "Ziwei Wang"
      ],
      "org": "中南大学、南洋理工大学、南京大学",
      "track": "rl",
      "first": "2026-12-16",
      "keywords": [
        "Human-in-the-Loop RL",
        "Intervention",
        "World Models",
        "Real-Robot Learning"
      ],
      "summary": "人工接管成本高，开环纠正动作有时反而得再叫人。TrustIntervene 用角色掩码—深度世界模型先验收局部纠正；Franka 六项真机平均成功 93.8%，人工执行训练步数占 13.6%，UniIntervene 分别为 89.6% 与 22.6%。",
      "abstractZh": "这是训练时的分层接管模块，而非独立执行整项任务的通用智能体。预测仅筛选 L1 的局部纠正，失败时退回示范路径或由人接管。",
      "why": "能触发接管不意味着纠正有效；错误的恢复会消耗交互预算，还可能把机器人带到更难解决的状态。",
      "method": "RoleWorld 在角色掩码和深度中预测候选纠正的短期后果，用仿真预热并用任务真机示范适配。若预测进展或目标关系距离任一改善，放行局部 L1；否则走 L2 示范回退，人工保留最高优先级。L2 不经同样的模型筛选。",
      "result": "Franka Research 3 六项操作各 30 条示范。成功率/人工交互步比例：93.8%/13.6%，UniIntervene 89.6%/22.6%，HIL-SERL 82.3%/39.5%。插入去掉筛选，成功率仍 100%，但人工比例 11.9%→20.8%、峰值回退 2.6→4.2 像素；去掉局部 L1，成功降至 18.8%。",
      "caveat": "人工步占比不是墙钟、人时或 GPU 用量。所谓认证是预测门控，不是形式化安全保证；结果限于示范充分的单臂任务。后续应报告等真机交互与算力预算下的成功曲线。",
      "metric": "真机成功 93.8%；人工训练步占比比 UniIntervene 低 9.0 个百分点",
      "caption": "原文图 1：预测纠正后的进展和对象关系，再决定是否放行局部接管。",
      "batch": "2026-12-17",
      "cardSummary": "人工接管成本高，开环纠正动作有时反而得再叫人。TrustIntervene 用角色掩码—深度世界模型先验收局部纠正；Franka 六项真机平均成功 93.8%，人工执行训练步数占 13.6%，UniIntervene 分别为 89.6% 与 22.6%。",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2612.26920v1/teaser1117.png"
    },
    {
      "id": "2612.26546",
      "name": "FreeStrike",
      "en": "FreeStrike: Learning Humanoid Badminton with Compatible Task Objectives",
      "titleZh": "FreeStrike：用相容任务目标学习人形机器人羽毛球控制",
      "authors": [
        "Bozhou Chen",
        "Xingyun Wang",
        "Rui Yang",
        "Xingyang Gong",
        "Yixin Zhu",
        "Wenxin Li"
      ],
      "org": "北京大学、Booster Robotics、智能并行技术全国重点实验室、软硬件协同智能北京市重点实验室",
      "track": "rl",
      "first": "2026-12-16",
      "keywords": [
        "Humanoid Control",
        "Reinforcement Learning",
        "Dynamic Contact",
        "Sim-to-Real"
      ],
      "summary": "固定击球点会约束机器人在高速来球时的全身姿态。FreeStrike 用兼容平衡、击球接触和出球的奖励训练 PPO；Booster T1 的 27 场真机记录中，84 次可识别来球有 54 次符合速度和方向门槛。",
      "abstractZh": "把挥拍时机交给观察驱动策略，下降窗口只约束何时计奖，拍面与机体状态决定出球奖励是否生效。仿真分别训练高远、吊球、挑球，真机只部署一套策略。",
      "why": "在高速接触中，追球、挥拍、维持平衡和把球打向目标可能互相冲突；不应把单个指定击球点硬塞给全身策略。",
      "method": "从动捕拟合来球阻力和场地条件，用 Isaac Lab 训练 PPO；接近奖励取下降窗口中最接近的拍球状态，出球奖励依赖指定拍面和有效机体状态。AMP 人类动作先验是可选项；真机以动捕轨迹和本体状态作为输入。",
      "result": "仿真任务奖励版高远/吊球/挑球命中指定区域分别 79.88%/82.23%/64.65%。27 场真机、84 次可辨来球中，54 次符合 3–35 m/s 且偏角≤45°，48 次符合 5–35 m/s 且≤30°；前者合格击球出速中位 12.48 m/s。AMP 高远球在 192 个配对来球中命中 185 次，任务奖励版 191 次，但训练设置并不完全相同。",
      "caveat": "真机成绩只证明出球速度和方向合格，不等同过网或界内落点；依赖外部动捕、单策略和可识别来球筛选。奖励两项的严格消融尚未完成。不是 SuperMimic 的后续。",
      "metric": "真机 54/84 次合格出球（64.3%），并非回球落点成功率",
      "caption": "原文图 1：仿真目标训练与动捕坐标系对齐后，将策略和归一化器移到 T1。",
      "project": "https://github.com/ailab-pku/BadmintonLab-Motion/tree/main",
      "batch": "2026-12-17",
      "cardSummary": "固定击球点会约束机器人在高速来球时的全身姿态。FreeStrike 用兼容平衡、击球接触和出球的奖励训练 PPO；Booster T1 的 27 场真机记录中，84 次可识别来球有 54 次符合速度和方向门槛。",
      "sourceDepth": "Reviewed paper",
      "picture": "https://arxiv.org/html/2612.26546v1/overview.png"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-18",
  "date": "2026-12-18",
  "batch": "2026-12-18",
  "title": "Learning From Execution, Adapting on Hardware",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 2026-12-18（ET）：150 条记录，其中 85 条主分类首发、22 条交叉收录、43 条版本替换。五篇均为本批主分类 v1，全文与原图均已核验。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：COHERE 把复位和经验整理接入真机长程循环；Native-RUA 和 Lessons, Not Gradients 分别用执行回执与条件化经验支撑下一步控制。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：URA 用少量真机数据校准可微世界模型；SRS 保留冻结动作并在线学习何时替换。两篇分别以人体运动跟踪与桌面操作给出真机对照。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：区分学习改了模型权重、经验库还是动作候选，再按独立真机指标与完整预算验收。少量适配数据不代表预训练便宜，真机演示也不是成功率。"
    ]
  ],
  "papers": [
    {
      "id": "2612.27471",
      "name": "COHERE",
      "en": "Scaling Unattended Evolution of Robot-Use Agents in the Real World",
      "titleZh": "让机器人使用智能体在真机上持续进化，无需人工重置",
      "authors": [
        "Ting Mao",
        "Bin Qiu",
        "Kai Cheng",
        "Hao Shi",
        "Yiming Meng",
        "Yanming Shao",
        "Yao Mu",
        "Ping Luo"
      ],
      "org": "浙江大学、Kinetix AI、东南大学、香港大学、上海交通大学",
      "track": "agentic",
      "first": "2026-12-16",
      "keywords": [
        "Robot-Use Agents",
        "Autonomous Reset",
        "Skill Evolution",
        "Cross-Embodiment"
      ],
      "summary": "机器人练习完常要人工还原场景。COHERE 把执行、复位和后台经验审阅分开，五个双臂工位累计 200.6 机器人小时、311 回合无人工介入；同一组十项任务，使用初始库的新智能体完成 2 项，冻结演化库后完成 10 项。",
      "abstractZh": "执行和复位由不同规划器负责，却共用同一低层控制智能体。后台写作者与审阅者读完整轨迹，把反复出现的故障或低效动作变成可跨机器人复用的技能与工具，无需更新基础模型权重。",
      "why": "人手重置、长程规划与动作执行耦合，以及反思阻塞真机，都会使智能体难以持续从物理交互中学习。",
      "method": "高层执行器和复位器将子目标交给同一个低层编码智能体。运动提交后继续推理，通过完成报告或异常反馈修改后续动作；后台异步分析、筛选和审阅技能。末端接口和逆运动学适配让相同高层工具复用于不同双臂。",
      "result": "三次部署，五个双臂工位累计 200.6 机器人小时、311 回合，无人工接管或硬件损坏；推理覆盖 93.9% 的机械臂运动时间。库从四个运动原语和两项技能扩至 37 工具、53 技能。冻结快照对照：同十项日常任务，初始库 2 项完成、演化库 10 项。51 个新增技能中 44 个曾被其他本体读取，33 个新增工具中 29 个被调用。",
      "caveat": "机器人小时是工位累计而非实验连续墙钟；十项是完成任务数，不是大量重复试次的成功率。跨本体使用不等于因果增益，受限于平行夹爪和准静态任务。可复验独立新任务上的多轮成功率及触觉接入。",
      "metric": "五工位 200.6 机器人小时；同十任务早期库 2 项 vs 演化库 10 项",
      "picture": "https://arxiv.org/html/2612.27471v1/figures/print/teaser_v1.png",
      "caption": "原文图 1：多个真机工位持续采集执行与复位经验，共享同一演化技能库。",
      "project": "https://hydrofoooil.github.io/COHERE/",
      "batch": "2026-12-18",
      "cardSummary": "机器人练习完常要人工还原场景。COHERE 把执行、复位和后台经验审阅分开，五个双臂工位累计 200.6 机器人小时、311 回合无人工介入；同一组十项任务，使用初始库的新智能体完成 2 项，冻结演化库后完成 10 项。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.28879",
      "name": "Native-RUA",
      "en": "Native-RUA: Learning to Use Robots Beyond Action Policies",
      "titleZh": "Native-RUA：超越短时动作策略，学习如何使用机器人",
      "authors": [
        "Zidong Wang",
        "Bolun Wang",
        "Zile Wang",
        "Runjia Qian",
        "Guanjie Chen",
        "Fan Xie",
        "Xiaoyang Tang",
        "Yaokun Li",
        "Yuhan Zhou",
        "Xingyu Lai",
        "Zeyu Lu",
        "Xiangyuan Xue",
        "Fan Wu",
        "Yunyi Li",
        "Zexiang Liu",
        "Fei Kang",
        "Mengyin An",
        "Yaohui Wang",
        "Wanli Ouyang",
        "Yang Liu",
        "Yangguang Li"
      ],
      "track": "agentic",
      "first": "2026-12-17",
      "keywords": [
        "Robot-Use Agents",
        "3D Grounding",
        "Execution Receipts",
        "Online RL"
      ],
      "summary": "3D 目标变动时，旧动作程序需要重定位。Native-RUA 从标定 RGB 输出三维锚定子目标，用执行回执决策。9B 版在 RoboDojo 官方 6,300 回合协议达 51.3%；RoboTwin 干净场景训练后随机场景 55.6%。真机只有演示。",
      "abstractZh": "模型将视觉定位、三维几何和多轮代码控制接成闭环，执行按接触事件划分。每次操作后用新图与回执更新已知锚点，而非把全部图像一直塞入上下文。",
      "why": "短时动作模型缺少显式重规划；通用工具型智能体往往依赖外部分割与特定技能。作者考察能否用一个后训练 VLM 做定位、决策与在线修正。",
      "method": "模型从多视角 RGB 定位像素，使用标定相机几何构造三维锚点，从沙箱发机器人物体相对子目标。动作完成或异常即返还观测和结构化回执；按状态版本保留可复用锚点并刷新过时观测。训练由持续预训练、监督微调、仿真多轮在线 RL 和成功轨迹再微调构成。",
      "result": "RoboDojo 42 双臂任务×3 种子×每任务 50 回合，9B 平均成功 51.3%，Era0 38.6%、Logic-S0.5 42.4%。RoboTwin 2.0 从干净场景训练，在随机场景成功 55.6%。LIBERO-Long 中，夹爪闭合后不再重观察由 93.0% 降到 66.0%，清空沙箱变量为 32.0%。",
      "caveat": "仿真在线 RL 依赖自动复位和评分器；真机 Marvin M6 只有定性演示，不能外推真机成功率。三维刚性锚点和自回归推理也不适合高速或强形变任务。",
      "metric": "RoboDojo 51.3% vs Era0 38.6%；冻结重观察削弱长程执行",
      "picture": "https://arxiv.org/html/2612.28879v1/fig_framework.png",
      "caption": "原文图 2：标定 RGB 形成三维锚点，受限执行返回新观察与回执，驱动下一轮动作。",
      "batch": "2026-12-18",
      "cardSummary": "3D 目标变动时，旧动作程序需要重定位。Native-RUA 从标定 RGB 输出三维锚定子目标，用执行回执决策。9B 版在 RoboDojo 官方 6,300 回合协议达 51.3%；RoboTwin 干净场景训练后随机场景 55.6%。真机只有演示。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.27860",
      "name": "Lessons, Not Gradients",
      "en": "Lessons, Not Gradients: Experience-Driven Learning for Robotic Agents",
      "titleZh": "积累经验而非更新梯度：面向机器人的经验驱动学习",
      "authors": [
        "Yuen Fui Lau",
        "Nga Teng Chan",
        "Yichen Luo",
        "Mohamed Sobhy Morsi",
        "Zile Kang",
        "Qifeng Chen"
      ],
      "org": "香港科技大学（原文列出）",
      "track": "agentic",
      "first": "2026-12-17",
      "keywords": [
        "Experience Memory",
        "Video Demonstrations",
        "Recovery",
        "In-Context Adaptation"
      ],
      "summary": "不改模型权重，能否让机器人从失败和示范学到下一步？论文将交互反馈与视频变成有适用条件的经验，现场逐步核验，RoboDojo 五维等权成功 57.82%，PyRUA-Lean 为 50.35%；全为仿真。",
      "abstractZh": "机器人将动作结果记入回合日志，再由审阅器将有依据的经验整理为检查、纠正或避开某动作的规则；新回合检索经验并按新的观察和任务条件执行。",
      "why": "把整段视频拿给机器人模仿，不一定适用于新布局；单纯试错也需要多轮昂贵交互。关键是可转移的子目标和验收条件。",
      "method": "VLM 保持冻结。视频提供子目标顺序与保持关系；执行器用动作反馈判断继续、修正或补观测。回合内审阅更新记忆，回合后审阅还可修改策略库；评估时冻结经验快照，不从测试回合继续学习。",
      "result": "RoboDojo 五能力等权成功 57.82% vs PyRUA-Lean 50.35%，但开放任务 54.30% vs 58.25%。RoboTwin 堆叠与排序对 RPent 80.0% vs 56.67%，使用同 VLM 与基础原语。54 项 RoboDojo 的五轮视频对照，第五轮任务进度分 65.40/100 vs 仅交互 55.25/100，非成功率。",
      "caveat": "全仿真，测试种子变化不等于任务身份完全不相交，且与 RPent 的动作组合接口不同。后续宜用完全未见任务和真机接触反馈验证经验迁移。",
      "metric": "RoboDojo 五维成功 57.82% vs 50.35%；视频对照进度分多 10.15",
      "picture": "https://arxiv.org/html/2612.27860v1/video_in_context_learning.png",
      "caption": "原文图 1：视频产生挂杯子目标与检查表，智能体在挂钩变动后按新观测纠正。",
      "batch": "2026-12-18",
      "cardSummary": "不改模型权重，能否让机器人从失败和示范学到下一步？论文将交互反馈与视频变成有适用条件的经验，现场逐步核验，RoboDojo 五维等权成功 57.82%，PyRUA-Lean 为 50.35%；全为仿真。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.29055",
      "name": "URA",
      "en": "URA: Universal Real-World Adaptation for Humanoid Motion Tracking in Minutes",
      "titleZh": "URA：用数分钟真机数据适配人形运动跟踪",
      "authors": [
        "Haozhe Jia",
        "Yufan Zhou",
        "Chunlin Peng",
        "Youcheng Fan",
        "Yuan Zhang",
        "Boyu Yue",
        "Haofei Lu",
        "Chenghuai Lin",
        "Yuxuan Ma",
        "Xudong Xu",
        "Jilong Wang",
        "Li Yi",
        "He Wang"
      ],
      "org": "Galbot、山东大学、香港大学、中关村学院、上海交通大学、北京大学、清华大学、北京市具身智能基础模型重点实验室",
      "track": "rl",
      "first": "2026-12-17",
      "keywords": [
        "Humanoid Motion Tracking",
        "World Models",
        "Sim-to-Real",
        "Hardware Adaptation"
      ],
      "summary": "磨损和装配偏差会拖累仿真训练的跟踪器。URA 先在 61 种人形本体预训练，再从健康及老化 G1 的 5–10 分钟真机数据校准；两种跟踪器的 12 组未见动作评估中，全局关节位置误差相对下降 5%–21%。",
      "abstractZh": "用共享的 World–Action–Value Transformer 从本体历史和名义物理描述推断动态。真实轨迹先修正世界模型，再沿可微想象轨迹优化原控制器或外部跟踪器。与 SuperMimic 同用可微模型学习，但不是其修订或直接复现。",
      "why": "现有跟踪器在真实机器人磨损和载荷变化下性能下降；重新调模拟器，或者为每个本体单独学模型，都不利于快速维修与部署。",
      "method": "把不同本体的关节映射到通用 31 槽，输入名义参数与 50 步本体历史，不把真值摩擦、载荷或磨损喂给部署模型。61 种本体联合预训练，少量真机数据校准世界—价值模块，再经可微想象优化 URA、ScaleBFM 或 SONIC。",
      "result": "两台 G1×两种策略×三种校准来源共 12 条件，全局 MPJPE 相对降低 5%–21%；老化 G1 单步行校准后的 SONIC 94.8→74.8 cm。老化 G1 单舞蹈专用版用约 4 分钟数据使 149→46.9 cm，不是未见动作。64 张 RTX 4090 预训练 30k 更新；ScaleBFM 单张 RTX 5090 每轮适配 2–13 分钟，5–10 分钟是采集。",
      "caveat": "未见组全局误差均降，但局部误差不总降：老化 G1 单步行 ScaleBFM 的局部 MPJPE 3.82→4.14 cm。真机空翻仅示例；定量主要是两台 G1。预训练 30k 是更新数，不是环境交互步数，不能把采集时长当训练成本。",
      "metric": "两台 G1 的未见动作全局误差相对降 5%–21%；舞蹈同动作降 69%",
      "picture": "https://arxiv.org/html/2612.29055v1/teaser.png",
      "caption": "原文图 1：跨本体预训练后，以目标机器人实测数据校准，迁移到本机和外部跟踪器。",
      "project": "https://ura-humanoid.github.io/",
      "batch": "2026-12-18",
      "cardSummary": "磨损和装配偏差会拖累仿真训练的跟踪器。URA 先在 61 种人形本体预训练，再从健康及老化 G1 的 5–10 分钟真机数据校准；两种跟踪器的 12 组未见动作评估中，全局关节位置误差相对下降 5%–21%。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.28005",
      "name": "SRS",
      "en": "Steer, Refine, and Select: Adapting Generative Policies for Robot Manipulation via Online RL",
      "titleZh": "引导、细化与选择：用在线强化学习适配生成式机器人操作策略",
      "authors": [
        "Yongjae Shin",
        "Seongmin Kim",
        "Jongseong Chae",
        "Jongeui Park",
        "Jeongwoo Park",
        "Youngchul Sung"
      ],
      "org": "KAIST",
      "track": "rl",
      "first": "2026-12-17",
      "keywords": [
        "Online RL",
        "Generative Policies",
        "Action Selection",
        "Real-Robot Manipulation"
      ],
      "summary": "只调生成策略的潜变量，动作仍受原分布限制。SRS 保留基础动作并学习细化版本，再按对齐价值挑选。相同预算下，SO-101 真机叠杯 78.7%，冻结基线 30.7%、DSRL 44.0%、残差 RL 49.3%。",
      "abstractZh": "在同一观测下保持两个候选：冻结生成器输出的动作与可跳出原动作分布的细化动作。在线 RL 学习何时值得替换；不直接重训大基础策略。",
      "why": "潜变量引导稳定但依赖基础策略表达能力；无条件修改动作则会在训练初期破坏已有能力。",
      "method": "Steer 优化潜变量引导冻结生成器；Refine 直接学习第二个动作；Select 比较价值。训练时让潜空间价值回归动作空间价值，避免不同分数量纲导致错误选择。",
      "result": "LIBERO 筛选 37 项 80.6% vs DSRL 67.2%；SimplerEnv 13 项 71.3% vs 59.8%。仿真各 50k 环境步、四种子。SO-101 每法 50 回合训练、三种子、每策略 25 回合评估：立方体放置 85.3% vs DSRL 56.0%，叠杯 78.7% vs DSRL 44.0%。LIBERO 去选择 73.8%，去价值对齐 68.2%。",
      "caveat": "只测两项真机任务且为统一人工判定；LIBERO 排除了基础策略总失败或接近饱和任务，不能当 90 项平均。交互预算不等于训练墙钟，值得进一步测试完全失败任务和其他基础模型。",
      "metric": "同预算 SO-101 叠杯 78.7% vs 冻结 30.7%、DSRL 44.0%",
      "picture": "https://arxiv.org/html/2612.28005v1/srs_overview.png",
      "caption": "原文图 2：潜变量引导与动作空间细化生成两个候选，通过对齐价值挑选。",
      "batch": "2026-12-18",
      "cardSummary": "只调生成策略的潜变量，动作仍受原分布限制。SRS 保留基础动作并学习细化版本，再按对齐价值挑选。相同预算下，SO-101 真机叠杯 78.7%，冻结基线 30.7%、DSRL 44.0%、残差 RL 49.3%。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-21",
  "date": "2026-12-21",
  "batch": "2026-12-21",
  "title": "Robot Recovery and Contact-Grounded Learning",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 2026-12-21（ET）：129 条，80 主分类首次列出、13 交叉收录、36 版本替换。入选五篇均为同批主分类 v1；全文与原图均已核对。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：AuroRUA 用执行回执更换工具，并从仿真失败点回放训练；PFO 在执行前筛查与修复对象绑定，不能把门控覆盖率当总体成功率。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：TacMimic 和 STANCE 分别用接触力监督和物理路由约束世界模型，ShadowMimic 则用短本体日志适配硬件。三个工作与 SuperMimic 分别是框架扩展、同训练器替换和同协议对照。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：动作梯度是否可信、闭环是否能恢复，应与预测误差、训练吞吐和真机演示分别验收。对触觉研究尤其应分开训练期监督与执行期反馈。"
    ]
  ],
  "papers": [
    {
      "id": "2612.31345",
      "name": "AuroRUA",
      "en": "AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning",
      "titleZh": "用反思式微调训练开源机器人操作智能体",
      "authors": [
        "Rui Li",
        "Zexin He",
        "Chengkai Jin",
        "Zhi Hou",
        "Xingang Pan"
      ],
      "org": "S-Lab, Nanyang Technological University; ACE Robotics",
      "track": "agentic",
      "first": "2026-12-18",
      "keywords": [
        "Agentic Robots",
        "Tool Use",
        "Reflective Fine-Tuning",
        "Failure Recovery",
        "Sim-to-Real"
      ],
      "summary": "机器人遇到逆运动学失败或深度缺失时，如何选择别的工具继续？AuroRUA 从仿真的失败回合中定点重采样，让 VLM 学习带反馈的工具调用。未见 AgileX Piper 单臂上，五项任务共 25 次，成功 17 次，PEAR 为 6 次。",
      "abstractZh": "AuroRUA 将视觉语言模型训练成调用感知与运动工具的机器人智能体，而不是直接预测关节动作。论文的互补工具集让机器人在工具失败后有可执行替代方案；训练时则利用模拟器快照从真正出错的一轮重新探索。",
      "why": "从任务起点重复采样，常把训练预算花在模型已经会做的前段。作者问：能否先判断失败起点，再只重采样需要纠正的决策？",
      "method": "用 LIBERO 资产的 610 项仿真任务和约 2,800 条教师轨迹监督微调 Qwen3.8-27B。审计器交叉查看模拟器特权状态、图像和工具轨迹，定位失败回合并给高层提示；从快照重放三次，过滤泄漏未来信息的提示并保留约 2,300 条成功恢复轨迹。部署不需要审计器；在 AgileX 平台调用脚本运动和感知工具，按回执换工具或重试。",
      "result": "LIBERO-PRO 四套合计 80.9% vs SenseNova-RoboRSI 61.5%；无再训练的 ManiSkill3 53.8% vs 47.7%。消融：基础 SFT 74.0%、加互补工具 77.1%、从失败点重放 78.3%、再加反思 80.9%；相同 SFT 起点的 GRPO 为 78.1%。单 Piper 五任务各 5 次、人工按限时评判：17/25（68%）vs PEAR 6/25、同工具基础 VLM 0/25。双臂两项各 7/10，无同场基线。",
      "caveat": "定位失败所用特权状态和快照限制了原样真机训练。单臂是定量真机对照，但每任务仅 5 次；双臂只能说明初步跨平台可行。应在新任务上单独统计工具失效、重试和恢复率。",
      "metric": "单 Piper 17/25 vs PEAR 6/25；LIBERO-PRO 80.9%",
      "picture": "https://arxiv.org/html/2612.31345v1/real_feedback.png",
      "caption": "原文图 4：真机工具回执触发换运动工具、换深度查询位置与双臂避让。",
      "project": "https://auro-rua.github.io/",
      "batch": "2026-12-21",
      "cardSummary": "机器人遇到逆运动学失败或深度缺失时，如何选择别的工具继续？AuroRUA 从仿真的失败回合中定点重采样，让 VLM 学习带反馈的工具调用。未见 AgileX Piper 单臂上，五项任务共 25 次，成功 17 次，PEAR 为 6 次。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.29549",
      "name": "Phase-Frame-Object",
      "en": "Phase-Frame-Object: Pre-Execution Screening for One-Shot Imitation Learning in Robotic Manipulation",
      "titleZh": "面向机器人单次模仿的相位—坐标系—对象执行前筛查",
      "authors": [
        "Xiaoshuai Chen",
        "Wei Chen",
        "Dongmyoung Lee",
        "Rui Zong",
        "Jingqi Jiang",
        "Nicolas Rojas",
        "Petar Kormushev"
      ],
      "org": "Imperial College London; Robotics and AI Institute",
      "track": "agentic",
      "first": "2026-12-17",
      "keywords": [
        "Agentic Robots",
        "Execution Monitoring",
        "One-Shot Imitation",
        "Selective Execution",
        "Pre-Execution Recovery"
      ],
      "summary": "单次示范迁移前先核验接触相位、坐标系与对象配准，而不是试做后才判断失败。451 次 Franka 主评测中，无筛查失败率 29.2%；门控放行 72.2%，放行后失败率 4.5%；重绑定将放行率提升到 82.3%。",
      "abstractZh": "PFO 是执行前的监控与局部恢复模块，不是完整智能体。它把示范时间分段、坐标系对齐和对象位姿绑定的估计误差统一成三个有符号裕量，再用软最小值决定执行或拒绝。一旦拒绝，相关裕量决定重试优先级。",
      "why": "机械臂接触后，滑移、抓取、坐标系与误识别的后果会耦合。若轨迹尚未执行时就能找出哪个估计最可疑，可优先修复该估计，而不必盲目重试。",
      "method": "P-Parser 检查接触阶段，F-Linker 检查跨场景坐标变换，O-Binder 检查目标对象位姿和几何绑定。把模块证据化为无量纲裕量，以软最小值排序并进行阈值判定；对候选重绑定重新打分。",
      "result": "腕载 D435 的 Franka Panda，七个多阶段任务。451 次目标存在主评测中，AUROC 0.969；单项最高 0.810。不筛查条件风险 29.2%；PFO 放行 72.2%、放行后风险 4.5%；加入重绑定后 82.3%/4.0%，风险变化区间跨零。60 个 O-Binder 优先的拒绝样本中 47 个找到可放行绑定，真机均成功。扩展 555 次对照中，误拒成功样本 2.5%，校准的两种 AND 门分别 12.0% 和 13.0%。",
      "caveat": "初始门控是先记录判断、再实际运行以核对其对错；4.5% 是被放行子集的失败率，不是全任务成功率。只验证一个真机平台和对象重绑定，对执行中滑移、语义选错或新任务分布并无保证。应同时记录覆盖率、失败率、误拒率。",
      "metric": "Franka 主池（451）：放行 72.2%→82.3%，对应条件风险 4.5%→4.0%",
      "picture": "https://arxiv.org/html/2612.29549v1/Fig2_pipeline.png",
      "caption": "原文图 1：模块证据输出三个裕量；拒绝后，裕量不仅解释拒绝，还指示重试哪个估计。",
      "batch": "2026-12-21",
      "cardSummary": "单次示范迁移前先核验接触相位、坐标系与对象配准，而不是试做后才判断失败。451 次 Franka 主评测中，无筛查失败率 29.2%；门控放行 72.2%，放行后失败率 4.5%；重绑定将放行率提升到 82.3%。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.30622",
      "name": "TacMimic",
      "en": "TacMimic: Tactile-Aware World Model Is All You Need for Dexterous Hand-Object Tracking Control",
      "titleZh": "用于灵巧手—物体跟踪控制的触觉感知世界模型",
      "authors": [
        "Zhaoyang Liu",
        "Shutong Ding",
        "Panxin Tao",
        "Yimiao Zhou",
        "Jingya Wang",
        "Ye Shi"
      ],
      "org": "ShanghaiTech University; InstAdapt",
      "track": "rl",
      "first": "2026-12-18",
      "keywords": [
        "Robot RL",
        "Tactile Sensing",
        "Differentiable World Models",
        "Dexterous Manipulation",
        "Sim-to-Real"
      ],
      "summary": "在训练用的可微模型中加入 21 区域的接触力向量，以更准确预测手指动作对笔的影响。MuJoCo 同一转笔参考、17 个起始摆位，笔中心误差 4.27 mm，匹配的 SuperMimic 基线 8.99 mm；无触觉输入的真机单次转了 23 圈。",
      "abstractZh": "手指动作微调可能突然切换接触；只拟合下一帧的位置，不一定能学到正确的动作梯度。TacMimic 同时预测笔、手与分区接触力，并递归展开预测接触以训练策略。部署仅使用关节反馈、视觉定位的笔位姿和参考，不接触觉。",
      "why": "研究目标是学到物体运动对控制的局部敏感性，而不是生成触觉图像或证明在线触觉没有作用。",
      "method": "使用 Wuji Hand 2 的 21 个手指/掌面区域，编码接触状态、法向载荷及局部力向量；共享手指编码器供世界模型与价值网络训练。匹配的 SuperMimic 移植基线保持 actor 输入、奖励和手指碰撞辅助损失不变，不使用区域接触。这是对可微框架的手—物扩展，不是原人形基准复现。",
      "result": "MuJoCo 单一循环参考、17 个起始摆位、各 2,000 圈封顶：TacMimic 4.27 mm/3.05° vs 匹配 SuperMimic 8.99 mm/5.08°（降 52.5%/39.9%），二者均全达上限。仅法向标量 0/17 达 1 圈；无编码器的向量版 5.20 mm/3.24°。末期一步动作雅可比余弦 0.648 vs 0.314。真机 Wuji Hand 2 每法一次：TacMimic 23 圈后停转，基线 0 圈，不是成功率。",
      "caveat": "只测一种笔和同一参考；真实部署依赖视觉标记测笔位姿。接触特征同时加入模型与价值网络，尚未完全分离两者。若研究遮挡补全，应把训练期触觉监督和推理期触觉输入分开做对照。",
      "metric": "17 个起点：中心 4.27 vs 8.99 mm；轴向 3.05° vs 5.08°",
      "picture": "https://arxiv.org/html/2612.30622v1/method.png",
      "caption": "原文图 2：训练预测分区接触并沿展开反传；部署只运行策略和残差控制器。",
      "batch": "2026-12-21",
      "cardSummary": "在训练用的可微模型中加入 21 区域的接触力向量，以更准确预测手指动作对笔的影响。MuJoCo 同一转笔参考、17 个起始摆位，笔中心误差 4.27 mm，匹配的 SuperMimic 基线 8.99 mm；无触觉输入的真机单次转了 23 圈。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.30257",
      "name": "STANCE",
      "en": "STANCE: Contact-Routed World Models for Differentiable Humanoid Control",
      "titleZh": "面向可微人形控制的接触路由世界模型",
      "authors": [
        "Xiaolei Chu",
        "Guanren Zhou",
        "Ziqi Wang",
        "Khalid Mosalam"
      ],
      "org": "UC Berkeley",
      "track": "rl",
      "first": "2026-12-18",
      "keywords": [
        "Robot RL",
        "Contact Dynamics",
        "Differentiable World Models",
        "Humanoid Control",
        "Sample Efficiency"
      ],
      "summary": "防止人形策略利用世界模型虚构的骨盆外力。把外力约束在实际接触点并通过雅可比传回关节；40 段 LAFAN1、Dyna 120 万仿真步时，8 段留出动作受扰 5 秒存活率 48.1%，宽 MLP 为 37.5%。",
      "abstractZh": "STANCE 研究为何预测器的虚假梯度会让策略在想象中得高分、到物理仿真却摔倒。它把外力通过接触点分配到浮动基座和支撑腿，并限制腾空力、单向法向与摩擦。",
      "why": "浮动骨盆没有直接驱动器；直接学习一个全局骨盆力矩可让优化器利用不符合物理的捷径。硬接触又容易给不稳定的梯度。作者尝试用平滑接触模型同时约束前向和反向计算。",
      "method": "结合刚体积分与平滑神经接触头；内部残差限制到可驱动关节，外力仅经候选接触点雅可比作用。直接在 SuperMimic 的训练器里做世界模型替换，也在自己的 Dyna、MuJoCo 与 Drake 做对照；是训练器内的直接扩展，不是原作修订或整套大动作库复现。",
      "result": "40 段 LAFAN1，32 训练/8 留出、三次运行，每次 1,000 个起点。Dyna 在 120 万仿真步下，留出受扰 5 秒存活 48.1±1.7% vs 宽 MLP 37.5±1.8%；SuperMimic 训练器 1.64 亿步时 52.6±0.6% vs 51.9±1.0%。低数据站立消融：路由但无约束 60.7% vs 骨盆集总力 9.0%。图 3 固定更新数单 GPU：MLP 3.7 小时，STANCE 两配置 6.7/9.8 小时；达到特定里程碑约减半样本，不意味着固定步数更快。",
      "caveat": "真机证据仅是 Unitree G1 公共日志的离线预测，不是新策略真机闭环。低摩擦外推测试已知摩擦参数；大数据同域差距缩小。不应把同仿真设置的样本节省外推到所有地形。",
      "metric": "120 万步 Dyna 留出受扰存活 48.1% vs 37.5%；高预算趋同",
      "picture": "https://arxiv.org/html/2612.30257v1/01_overview.png",
      "caption": "原文图 1：逐接触点的力经雅可比耦合骨盆与支撑腿，平滑约束避免非物理捷径。",
      "batch": "2026-12-21",
      "cardSummary": "防止人形策略利用世界模型虚构的骨盆外力。把外力约束在实际接触点并通过雅可比传回关节；40 段 LAFAN1、Dyna 120 万仿真步时，8 段留出动作受扰 5 秒存活率 48.1%，宽 MLP 为 37.5%。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.29589",
      "name": "ShadowMimic",
      "en": "ShadowMimic: Frozen Proprioceptive Dynamics for Humanoid Motion Tracking and Structured Hardware Adaptation",
      "titleZh": "以冻结本体动力学实现人形运动跟踪和结构化硬件适配",
      "authors": [
        "Fangcheng Jin",
        "Yuqi Wang",
        "Xiaoze Yuan",
        "Guodong Yang",
        "Zhengtao Zhang",
        "En Li",
        "Xinran Yu",
        "Hongzheng Sun",
        "Xiaolong Hui",
        "Tianbo Yang",
        "Boqian Liu"
      ],
      "org": "Institute of Automation, Chinese Academy of Sciences; Beijing Zhongke Huiling Robot Technology; University of Chinese Academy of Sciences; Beijing Institute of Technology",
      "track": "rl",
      "first": "2026-12-17",
      "keywords": [
        "Robot RL",
        "Humanoid Control",
        "Proprioception",
        "Actuator Identification",
        "Sim-to-Real"
      ],
      "summary": "同一个冻结的本体预测器既在机载补偿执行延迟，也用短日志辨识硬件偏差。Unitree G1 右腿受控降增益，四个交替配对中适配版完成 4/4，未适配版 2/4；实机结果限于少量踢腿试次。",
      "abstractZh": "只在仿真里可见的根状态不适合机载诊断。ShadowMimic 在训练时统一到本体感知接口，冻结预测器供实时补偿和离线硬件辨识。对 SuperMimic 的贡献关系是同协议重实现对照和相邻方法，不是原作修订。",
      "why": "动作跟踪失效可能来自延迟、执行器变化、惯量或地面摩擦；预测误差最低的模型不一定最利于恢复闭环。",
      "method": "先用接触混合世界模型与 R-SHAC 学策略；再用同一冻结预测器做 50 Hz 延迟补偿；用与测试动作不同的本体日志拟合结构化执行器替代模型，在仿真离线适配策略，混合标称设置以保留原能力。",
      "result": "按受试者隔离的 AMASS 600/300/300 切分，test300 三种子：6k 版完成率 95.4%、关键点 3.38 cm；同协议 SuperMimic 93.6%/6.25 cm，BlinkMimic 完成率 95.8%。模拟注入 40 ms 延迟时加补偿 92.7% vs 不加 88.9%。真机 G1 胸载 4.5 kg，适配版 4/4 vs 初始版 3/4；相同适配权重卸载 5/5。右腿降至 0.60 Kp 的四个交替配对 4/4 vs 2/4，共同时间窗关节 RMSE 平均 0.240 vs 0.301 rad。低摩擦仿真 85.7% vs 86.0%，无改善证据。",
      "caveat": "负载步行触发停止，真机量化主要限于原地踢腿。适配约 20 分钟离线，不能与机载在线补偿混为一谈。实机样本较小；公开更多分布外动作和滑移对照会提高证据强度。",
      "metric": "G1 受控右腿降增益，四配对完成 4/4 vs 2/4；共同窗口 0.240 vs 0.301 rad",
      "picture": "https://arxiv.org/html/2612.29589v1/fig1_overview.png",
      "caption": "原文图 1：跟踪器训练、机载延迟补偿、离线系统辨识三个阶段共享本体感知坐标。",
      "batch": "2026-12-21",
      "cardSummary": "同一个冻结的本体预测器既在机载补偿执行延迟，也用短日志辨识硬件偏差。Unitree G1 右腿受控降增益，四个交替配对中适配版完成 4/4，未适配版 2/4；实机结果限于少量踢腿试次。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-24",
  "date": "2026-12-24",
  "batch": "2026-12-24",
  "title": "World-Model Curricula, Tactile Beliefs & Closed-Loop Robot Agents",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 官方 2026-12-24 美东公布批次：79 篇新投稿、17 篇交叉收录、59 条替换；核对同批 5 篇首次发布论文全文。",
  "insights": [
    [
      "agentic",
      "Agentic Robots",
      "直接观察：WorldRUA 用动作预演和主动补看来约束执行，JevBot 把反馈接到单步关键帧，SKIM 只管理闭环所需的证据。它们的延迟指标不是同一口径。"
    ],
    [
      "rl",
      "Robot RL",
      "直接观察：MimicNow 在仿真中筛长尾失败，Belief in Hand 在真机上用稀疏测量维持多个位姿假设；前者是直接延续 SuperMimic 框架的新作，不是原论文修订。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：按失败风险或下一次接触选择计算和观测，比无差别扩大动作、感知或历史预算更值得验证。这是单批证据，不代表长期热点排名。"
    ]
  ],
  "papers": [
    {
      "id": "2612.39768",
      "name": "MimicNow",
      "en": "MimicNow: Full-Coverage, Large-Scale Motion Tracking in Minutes via World-Model Curricula",
      "titleZh": "MimicNow：用世界模型课程学习，在分钟级训练中覆盖大规模动作库",
      "authors": [
        "Yen-Jen Wang",
        "Shuying Deng",
        "Haozhe Jiang",
        "S. Shankar Sastry",
        "Haozhi Qi",
        "Pieter Abbeel"
      ],
      "org": "UC Berkeley; University of Chicago",
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Humanoid Motion Tracking",
        "Differentiable World Models",
        "Curriculum Learning",
        "Sim-to-Real"
      ],
      "first": "2026-12-23",
      "batch": "2026-12-24",
      "summary": "把仿真训练预算集中给已经会做的动作之外的少量失败片段。开启自碰撞的 BONES-SEED 全库仿真中，单张 RTX 5090 训练 15 分钟，10 次独立运行均无失败片段；同卡同时间的 SuperMimic 平均失败 495.8 段。",
      "cardSummary": "把仿真训练预算集中给已经会做的动作之外的少量失败片段。开启自碰撞的 BONES-SEED 全库仿真中，单张 RTX 5090 训练 15 分钟，10 次独立运行均无失败片段；同卡同时间的 SuperMimic 平均失败 495.8 段。",
      "abstractZh": "全动作库覆盖的难点并非提高平均分，而是找到少量随策略演化出现的尾部失败。MimicNow 用可微世界模型快速扫库，用物理仿真核实并反复练习高风险片段；同时以平滑自碰撞屏障限制策略对失真梯度的利用。这是直接延续并实测 SuperMimic 框架的新论文，不是原作版本更新。",
      "why": "平均回报接近时，极少数片段仍可发生失跟踪。训练历史难以预测当前策略的新失败；而靠物理仿真频繁重跑全库又太贵。",
      "method": "定期在世界模型中重放全库，筛出可能失败的动作；首轮找回约 97% 的真实失败，但筛出后命中率仅约 0.4%，所以用采样调度与物理验证过滤误报。保存失败前的实际状态并用来重置，避免从理想参考状态重启掩盖累积漂移；结合镜像一致性与接触前的平滑屏障，用更可信的模型梯度更新策略。",
      "result": "129,514 段重定向 BONES-SEED（训练动作库），MuJoCo Warp / Newton 仿真评估有自碰撞。单张 RTX 5090 的 15 分钟端到端预算中，MimicNow 10/10 次零失败，平均归一化回报 0.954；SuperMimic 495.8±86.2 段失败，BlinkMimic 2 为 18.0±3.9（两者各 5 次）。去掉扫库或屏障，分别失败 18.8±4.5 或 17.2±6.3 段。MimicNow 0.25 GPU·h，对照原论文的两张 H100 ×9.8 小时＝19.6 GPU·h；同预算去掉扫库反而将仿真步从约 5,460 万增至 7,070 万，却仍有失败。",
      "caveat": "非留出动作泛化测试。对 305 段初始腿部间距不足的片段，MimicNow 修正初姿，基线保持各自初始化；15 分钟不含一次性的碰撞距离网络预训练。78.4 倍仅指跨硬件 GPU 小时比，不能代替环境样本效率。Unitree G1 仅为真机演示，不是定量成功率。",
      "metric": "全库 129,514 段，15 分钟 10/10 次零失败；同 RTX 5090 的 SuperMimic 平均失败 495.8 段。",
      "picture": "https://arxiv.org/html/2612.39768v1/overview.png",
      "caption": "原文图 2：世界模型先从动作库筛候选，物理仿真核实，再把训练预算转向失败片段。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.39744",
      "name": "Belief in Hand",
      "en": "Belief in Hand: Purely Tactile Object Reorientation from Unknown Initial Poses",
      "titleZh": "Belief in Hand：未知初始位姿下的纯触觉物体转向",
      "authors": [
        "Lennart Röstel",
        "Johannes Pitz",
        "Leon Sievers",
        "Berthold Bäuml"
      ],
      "org": "Technical University of Munich; German Aerospace Center (DLR)",
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Tactile Sensing",
        "Dexterous Manipulation",
        "Belief State",
        "Sim-to-Real"
      ],
      "first": "2026-12-23",
      "batch": "2026-12-24",
      "summary": "不看物体，也不预知初始位姿，只靠手指关节角和力矩推断手中物体朝向。策略同时保留多个可能位姿并主动消歧；训练 24 小时后仿真成功率为 92.2±2.1%，DLR Hand II 四种物体的定量试验约为 76%–95%。",
      "cardSummary": "不看物体，也不预知初始位姿，只靠手指关节角和力矩推断手中物体朝向。策略同时保留多个可能位姿并主动消歧；训练 24 小时后仿真成功率为 92.2±2.1%，DLR Hand II 四种物体的定量试验约为 76%–95%。",
      "abstractZh": "同一关节读数可能对应不同物体姿态。与先猜一个姿态、再交给控制器不同，作者在线维持样本形式的位姿分布，将不确定性直接交给策略。控制目标只奖励完成物体转向，策略从交互中学出能补足观察的探查动作。",
      "why": "手指会把物体遮挡住，且稀疏测量不足以从单帧反解位姿。单点回归或把估计和控制完全分开，容易把错误假设一路传到动作执行。",
      "method": "流匹配粒子滤波器结合带动作的状态传播与新测量，保留彼此不同的候选手—物状态；执行策略消费这些粒子，训练时另有可见真值的特权策略共享离策略经验（DTQ），不需要人类示范。找到可行接触与消歧是策略学出的行为，不是固定探查脚本。",
      "result": "仿真为 8,192 个并行环境、单张 RTX PRO 6000、24 小时（24 GPU·h）；四种子 92.2±2.1%，无 DTQ 19.5%，循环式学生 3.0%，端到端循环策略 2.4%；多数对照是单运行。1 粒子 2.1%，5 粒子 92.5%（单运行）。DLR Hand II 上四种物体共 112 次，旅行转换插头约 76%，R 形和松鼠形各 95%。",
      "caveat": "已知物体几何，且按物体分别训练，验证的是未知初始姿态而不是新物体；真机无硬超时，配套仿真评估设 10 秒，不能直接混合。对触觉研究最值得复用的是“保留多个假设”和“主动消歧”这两个可分别验证的机制。",
      "metric": "四种子仿真 92.2±2.1%；真机四个物体 112 次，各物体约 76%–95%。",
      "picture": "https://arxiv.org/html/2612.39744v1/figures/filmstrips_combined.jpg",
      "caption": "原文图 12：DLR Hand II 的多段真实转向序列，展示不同已知几何物体从未知初姿如何被转到目标。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.38306",
      "name": "WorldRUA",
      "en": "WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model",
      "titleZh": "WorldRUA：内建世界模型的零样本机器人操作智能体",
      "authors": [
        "Guangyang Wu",
        "Zhibin Qin",
        "Wenting Luan",
        "Xiufeng Song",
        "Wenzhen Li",
        "Xinchao Wang",
        "Yongbin Zheng",
        "Xiaohong Liu"
      ],
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Active Perception",
        "Program Rehearsal",
        "Scene Memory",
        "Closed-Loop Manipulation"
      ],
      "first": "2026-12-23",
      "batch": "2026-12-24",
      "summary": "机械臂先在自己构建的几何场景中预演动作，只有即将接触的位置精度不够时才移动腕相机补看。RoboTwin 2.0 固定为同一 Opus 5.5，成功率 90.6% 对 ORA 的 85.0%，每回合平均 8.0 对 12.7 分钟。",
      "cardSummary": "机械臂先在自己构建的几何场景中预演动作，只有即将接触的位置精度不够时才移动腕相机补看。RoboTwin 2.0 固定为同一 Opus 5.5，成功率 90.6% 对 ORA 的 85.0%，每回合平均 8.0 对 12.7 分钟。",
      "abstractZh": "WorldRUA 把语言智能体输出的程序接到可执行的抓取与运动约束上：优先建模下一次接触所需的表面，对别处保留粗表示。程序经几何预演才执行；不足时主动获取新观测，并在接触后更新场景，必要时修改计划。几何和工位信息还能跨任务复用。",
      "why": "一次性规划难以应对遮挡或目标被移动，反复扫描整个场景又慢。尤其是插入、堆叠等任务，需要知道哪些位置必须被看得更准，而非仅提高总体感知精度。",
      "method": "高层智能体生成操作程序，几何世界模型为下一步给出抓取、放置和可行轨迹；根据表面不确定性与所需间隙拒绝或接受。失败时从腕相机补看或改写程序；执行反馈更新持久场景。这不是学习动力学的 Robot RL，也不是形式化安全保证。",
      "result": "RoboTwin 2.0 清洁与随机扰动设置合计每方法 500 回合，同 Opus 5.5：90.6% 对 85.0%，平均 8.0 对 12.7 分钟。双臂 ARX X5 三项各 4 次：移液/摆蛋/叠块为 75%/50%/75%，ORA 为 50%/25%/50%。单工位顺序 20 个任务的记忆对照，第 11 个起从无记忆 8.3 分钟缩为只记关节限位 6.5、再保留场景 4.8 分钟。",
      "caveat": "真机只有 12 个整任务试次，使用不同底座，不能把差异单独归功于预演；子任务失败后重置再测，不要把分步成功率当作整任务成功率。持久记忆还应在工具位置和场景经常变化时验证。",
      "metric": "同底座 RoboTwin 2.0 90.6% vs 85.0%；真机三项整任务合计 8/12 vs 5/12（不同底座）。",
      "picture": "https://arxiv.org/html/2612.38306v1/real_robot_cases.png",
      "caption": "原文图 4：移液和放蛋的真实运行中，腕相机补看、场景更新与后续执行如何配合。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.38446",
      "name": "JevBot",
      "en": "JevBot: Embodied Decision Models as Efficient Robot-Use Agents",
      "titleZh": "JevBot：用具身决策模型构建高效机器人操作智能体",
      "authors": [
        "Tianshan Zhang",
        "Arsh Chawla",
        "Akira Zhao",
        "Yue Yang",
        "Hao Tang",
        "Zeyu Zhang"
      ],
      "org": "Peking University; Maincode Research",
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Keyframe Decisions",
        "Action Interface",
        "Robot RL",
        "Sim-to-Real"
      ],
      "first": "2026-12-23",
      "batch": "2026-12-24",
      "summary": "不逐字生成推理文本，而是从新观测一次输出下一抓取关键帧，再交运动规划器验证和执行。RLBench-18 为 59.1±1.6%，仅监督训练 53.6%；经目标机械臂数字孪生适配后，RM75 真机抓取并保持成功 100/120。",
      "cardSummary": "不逐字生成推理文本，而是从新观测一次输出下一抓取关键帧，再交运动规划器验证和执行。RLBench-18 为 59.1±1.6%，仅监督训练 53.6%；经目标机械臂数字孪生适配后，RM75 真机抓取并保持成功 100/120。",
      "abstractZh": "将机器人智能体的动作接口从长串程序或文字改成一组协同的离散决策，一次产生一整组位姿和夹爪指令，避免拆开选动作参数导致规划回合激增。执行后拍摄新观测继续决策；找不到路径时保持原位，重新观察。",
      "why": "语言推理智能体可输出高层指令，但每个运动都生成很长文本会抬升延迟。反过来，一次只选一个动作量既慢又丢失位置和方向的耦合。",
      "method": "以 Matilda Decision v1 对约 9.7 万示范关键帧做监督训练，然后用二元任务奖励对仿真回合做 RURL 后训练。监督阶段约 8.5 小时 ×4 张 B200（34 GPU·h）；RL 约 9.2 小时 ×4（36.8 GPU·h）、9,600 仿真回合，不能等同于环境步数。",
      "result": "RLBench-18 的四次评估、每任务每次 25 回合，59.1±1.6%，仅监督 53.6%，每轮只选一个量的版本至多 12.9%，强 3D VLA 为 88.2%–91.8%。A800 的单轮模型前向中位数 0.331 秒，不含运动规划和仿真。RM75 经 6,240 条数字孪生示范适配，四个物体各 30 次抓持，分别 24、26、22、28 次成功。",
      "caveat": "有限的逐轮反馈决策并不等于长程推理；RLBench 个别复杂任务约 2% 或更低，真机只有抓持且无同条件基线。没有实机示范不意味着没针对新硬件适配；前向延迟也不能代替整任务耗时。",
      "metric": "RLBench-18 59.1±1.6% vs 仅监督 53.6%；RM75 100/120。",
      "picture": "https://arxiv.org/html/2612.38446v1/figures/rm75_wrist_5.png",
      "caption": "原文图 5 中的腕视原图：成功抓取序列的一帧，完整时序与定量结果见论文图 5。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.39037",
      "name": "SKIM",
      "en": "Selection, Not Compression: Adaptive Context Management for Embodied Agents in Long-Horizon Manipulation",
      "titleZh": "选择而非压缩：长时程操作中具身智能体的自适应上下文管理",
      "authors": [
        "Jiaji Rao",
        "Shengbang Liu",
        "Yixian Zhang",
        "Xinyu Shi",
        "Chang Ge",
        "Yuyang Yan",
        "Yufan Chen",
        "Zhilong Wan",
        "Wenbo Li",
        "Wenhao Tang",
        "Yang Zhao",
        "Gongyue Teng",
        "Feng Gao",
        "Ziyu Xiong",
        "Guanghui Ren",
        "Maoqing Yao",
        "Yu Wang",
        "Wenbo Ding",
        "Chao Yu"
      ],
      "org": "Tsinghua University; AGIBOT; Zhejiang University; Sun Yat-sen University; Peking University; Shanghai Jiao Tong University; Striding AI",
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Context Management",
        "Long-Horizon Manipulation",
        "Robot Memory",
        "Closed-Loop Control"
      ],
      "first": "2026-12-23",
      "batch": "2026-12-24",
      "summary": "给已有机器人智能体筛选历史，而不是重训策略或把历史改写成摘要。保留当前画面、失败反馈和关键状态变化；三种真机平台六项设置对照完整历史，任务平均成功率 58.3%→71.7%，端到端耗时平均降 55%。",
      "cardSummary": "给已有机器人智能体筛选历史，而不是重训策略或把历史改写成摘要。保留当前画面、失败反馈和关键状态变化；三种真机平台六项设置对照完整历史，任务平均成功率 58.3%→71.7%，端到端耗时平均降 55%。",
      "abstractZh": "机器人长任务的历史包含大量相似图像和重复成功日志，但少量失败、状态变化与计划转折决定下一步。SKIM 作为既有智能体的闭环输入模块，对不同模态采用不同保留策略，不替代高层计划器或底层控制。",
      "why": "固定滑窗可能删掉关键证据；自动摘要可能误写空间关系并让推理变慢。选择原始证据有机会保留可核对状态，又不把所有历史一股脑交给模型。",
      "method": "分别给图像、计划、动作反馈和记忆打分，完整保留当前观测，将必要历史放在稳定的提示词前缀之后，以便复用 KV 缓存。SKIM-Zero 用启发式阈值，SKIM-Adapt 用小型 SAC 策略调阈值；操作和执行均由原智能体负责。",
      "result": "LIBERO-10 长任务对完整历史，平均成功率高 8.3 个百分点、输入 token 少 53.0%、端到端耗时少 24.4%。Dual-Franka、YAM、AGIBOT G2 六项真机设置（五项各方法 10 次，YAM 各方法 3 次），任务平均 58.3%→71.7%、token 降 73%、耗时降 55%。自适应版单任务训练后迁移九项未见任务，62.96% 低于固定高阈值的 66.67%，但耗时 241.91 秒对 250.25 秒。",
      "caveat": "真机对照为有限布置与试次，且由人工判定成败；跨任务证据不能支持自适应版本总能提高成功率。下一步可直接测试哪些被丢掉的失败记录会使机器人重复犯错。",
      "metric": "真机六项设置任务均值 58.3%→71.7%；token −73%，端到端耗时 −55%。",
      "picture": "https://arxiv.org/html/2612.39037v1/fig3.png",
      "caption": "原文图 3：选择原始记录、稳定拼接上下文，以及固定或自适应更新筛选阈值。",
      "project": "https://rpent-skim.github.io/",
      "sourceDepth": "Reviewed paper"
    }
  ]
});

issues.push({
  "key": "arxiv-2026-12-25",
  "date": "2026-12-25",
  "batch": "2026-12-25",
  "title": "Hard-Contact Gradients, Sparse Whole-Body Control & Physical Feedback",
  "curated": true,
  "scope": "arXiv Robotics (cs.RO) 2026-12-25 美东官方公布批次：72 篇主分类新稿、17 篇交叉收录、45 条版本替换；5 篇均为本批首次公布、已核对 v1 全文。",
  "insights": [
    [
      "rl",
      "Robot RL",
      "直接观察：DiffTau 在解析接触模型中显式纳入事件时刻的梯度；SteerWBC 用强化学习把稀疏任务指令接到全身控制；RUA-R1 用跨仿真的可核验反馈训练感知和动作选择。SuperMimic 未见新版本。"
    ],
    [
      "agentic",
      "Agentic Robots",
      "直接观察：GroundedRUA 以物体是否真的移动来决定恢复，ProDigi 让智能体先建立可用工具再逐段执行。一个强调长程进度，一个验证多指硬件的动作接口。"
    ],
    [
      "shared",
      "Research Outlook",
      "趋势推断：更有信息量的反馈，可能比盲目增加推理或训练预算更有效。当前证据跨不同任务和统计口径，不能直接排名。"
    ]
  ],
  "papers": [
    {
      "id": "2612.40433",
      "name": "DiffTau",
      "en": "DiffTau: Gradients Through Hard-Contact Events via Saltation Matrices for Both Actor and Critic",
      "titleZh": "DiffTau：用跃迁矩阵为策略和价值网络传播硬接触梯度",
      "authors": [
        "Xiaoyong Zhang",
        "Xiyan Liu",
        "Guoyong Mao"
      ],
      "org": "Zhejiang University",
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Differentiable Simulation",
        "Hybrid Dynamics",
        "Hard Contact",
        "Sample Efficiency"
      ],
      "first": "2026-12-24",
      "batch": "2026-12-25",
      "summary": "硬接触的时刻也会随动作改变，固定接触时刻会得到错误梯度。DiffTau 同时修正策略和价值网络的梯度；HalfCheetah 约 8.2 万控制步达到 PPO 在 100 万步时的回报，四 CPU 核计时 13.5 对 38.5 分钟。",
      "cardSummary": "硬接触的时刻也会随动作改变，固定接触时刻会得到错误梯度。DiffTau 同时修正策略和价值网络的梯度；HalfCheetah 约 8.2 万控制步达到 PPO 在 100 万步时的回报，四 CPU 核计时 13.5 对 38.5 分钟。",
      "abstractZh": "DiffTau 处理落足、离地和黏滑切换导致的速度或接触力跳变。将事件时间对状态和动作的变化纳入反向传播，策略模型和价值网络可以共用一次反传结果。论文检验的是已知解析物理模型的梯度，不是学习出的世界模型。",
      "why": "价值数值预测准确不意味着它的局部斜率正确。与此同时，冻结落足等事件的发生时刻会忽略动作引起的碰撞提前或延后。两种误差都会误导一阶策略优化。",
      "method": "事件驱动的模拟器定位接触切换，用跃迁矩阵把事件两侧的灵敏度传递给策略与价值网络。将价值目标和状态梯度目标一起拟合；在同一模拟器上做固定事件时刻、只传播落足时刻和全事件三种对照，也控制策略不变验证价值梯度监督的增益。",
      "result": "HalfCheetah 平面仿真，16 种子，每种子 20 个固定初态，报告四分位均值。100 万控制步回报 8,114（95% CI 8,093–8,118），SAC 7,478、PPO 6,283、SHAC 5,504；只拟合价值时达到 PPO 最终回报需 34.2 万步，加梯度监督后为 8.2 万。四个 EPYC 9455 CPU 核、三次计时：同样跑满 100 万步，DiffTau 93.3 分钟，PPO 38.5 分钟；达到 PPO 回报才是 13.5 对 38.5 分钟。",
      "caveat": "有限差分在该模型中的梯度中位相对误差低于 10⁻⁷，但不是物理真值保证。未测三维足面接触、人形机器人或真机；只能对实际发生的事件求导。该文引用 SuperMimic，是接触梯度的相邻工作，不是复现或直接后续。",
      "metric": "达到 PPO 最终回报：8.2 万 vs 100 万控制步；13.5 vs 38.5 分钟。",
      "picture": "https://arxiv.org/html/2612.40433v1/overview.png",
      "caption": "原文图 1：前向定位多个接触事件，反向传播时校正事件时刻改变导致的梯度。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.40660",
      "name": "SteerWBC",
      "en": "SteerWBC: Precise and Steerable Whole-Body Control for Humanoids",
      "titleZh": "SteerWBC：面向人形机器人的精确可指令全身控制",
      "authors": [
        "Jingze Zhang",
        "Ziyu Meng",
        "Dianyi Yang",
        "Min Yang",
        "Haoyu Shao",
        "Xianhao Wang",
        "Zimeng Yuan",
        "Song-Chun Zhu",
        "Baoxiong Jia",
        "Siyuan Huang"
      ],
      "org": "Peking University; BIGAI; Shandong University; Beijing Institute of Technology; USTC; Beihang University; Tsinghua University",
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Whole-Body Control",
        "Sparse Keypoints",
        "Humanoid Control",
        "Sim-to-Real"
      ],
      "first": "2026-12-24",
      "batch": "2026-12-25",
      "summary": "用一个控制器跟踪腕、骨盆等稀疏目标，不强迫未指定肢体模仿参考。1,383 段未见动作仿真中，双腕同指令的位置误差 7.22 mm，ScaleBFM-XL 为 49.89 mm；G1 上随机摆放的三项闭环任务完成 41/60。",
      "cardSummary": "用一个控制器跟踪腕、骨盆等稀疏目标，不强迫未指定肢体模仿参考。1,383 段未见动作仿真中，双腕同指令的位置误差 7.22 mm，ScaleBFM-XL 为 49.89 mm；G1 上随机摆放的三项闭环任务完成 41/60。",
      "abstractZh": "该工作把人形全身控制用作高层视觉运动策略的执行接口。与整身运动复刻不同，它只对选定关键点要求精度，由支撑肢体协调维持自然姿态和稳定。它讨论稀疏任务空间跟踪，不是 SuperMimic 的动作库复现。",
      "why": "只给机器人一条腕部轨迹时，分离式逆运动学难以让腿和躯干配合；先有动作跟踪器若缺少全局空间误差反馈，又可能出现厘米级漂移。",
      "method": "按精确目标、粗引导和自由肢体分配损失；骨盆、头、腕、踝共六个点组成八种指令模式。用掩码 Transformer 和非对称 PPO，通过当前朝向坐标系中的误差反馈压制漂移。训练动作包括经物理筛查的 MotionDecode、BONES-SEED 和仿真步态，测试按动作族切开。",
      "result": "MuJoCo 留出 1,383 段（9.8 小时参考时长）。双腕同指令：SteerWBC 7.22 mm / 0.91°，ScaleBFM-XL 49.89 mm / 4.76°。八模式平均，去掉朝向系误差输入后位置误差 7.06→11.36 mm。不更换 GR00T N1.7 上层，Isaac Sim 三项任务各 50 次，平均 86.7% vs Anchor 1 的 56.0%。实机 G1 开环重放 53/60，随机摆放的闭环 41/60，最难插笔 12/20。",
      "caveat": "实机依赖动捕定位，且没有同条件真机控制器基线；开环与闭环初始条件不同，不是头对头比较。训练偏日常速度，不覆盖特技或快速跑动。参考动作小时不是训练耗时。之后宜测去动捕后的跟踪与任务退化。",
      "metric": "同双腕指令 7.22 vs 49.89 mm；G1 随机摆放闭环 41/60。",
      "picture": "https://arxiv.org/html/2612.40660v1/method.png",
      "caption": "原文图 2：激活关键点、当前误差和关节状态进入掩码网络，输出 29 自由度控制。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.41437",
      "name": "RUA-R1",
      "en": "RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents",
      "titleZh": "RUA-R1：跨异构仿真器扩展机器人操作智能体的强化学习",
      "authors": [
        "Zhexuan Xu",
        "Yuchen Yan",
        "Zuojun Li",
        "Ke Cheng",
        "Changwei Peng",
        "Hao Lin",
        "Chunyang Zhu",
        "Zhen Guo",
        "Zhanpeng Huang",
        "Ranwen Jia",
        "Caizimu Shen",
        "Jialin Zhang",
        "Xu Fu",
        "Lei Ke",
        "Zhijun Chen",
        "Yanghao Li",
        "Wenhao Tang",
        "Wenbo Li",
        "Yinuo Chen",
        "Qi Yao",
        "Ke Yang",
        "Weiyang Wang",
        "Shengbang Liu",
        "Yufan Chen",
        "Haoyang Yu",
        "Tianlin Li",
        "Quanlu Zhang",
        "Boxun Li",
        "Feng Gao",
        "Chao Yu",
        "Yu Wang"
      ],
      "track": "rl",
      "keywords": [
        "Robot RL",
        "Agentic Robots",
        "Multi-Simulator Training",
        "Active Perception",
        "Sim-to-Real"
      ],
      "first": "2026-12-24",
      "batch": "2026-12-25",
      "summary": "统一 3D 感知与动作接口后，从七套仿真器的在线交互训练机器人智能体，不用示范轨迹。四个仿真基准平均 80.0%，同接口未微调模型为 19.9%；真机套杯 10/10 vs 2/10。",
      "cardSummary": "统一 3D 感知与动作接口后，从七套仿真器的在线交互训练机器人智能体，不用示范轨迹。四个仿真基准平均 80.0%，同接口未微调模型为 19.9%；真机套杯 10/10 vs 2/10。",
      "abstractZh": "RUA-R1 从现成视觉语言底座出发，用奖励共同训练何时查询感知、何时执行动作，而不只训练低层控制。通过统一接口、异步训练和难度课程，在相机、动力学和构型不同的环境里学习如何把新反馈变成下一步计划。",
      "why": "同一仿真器里即使任务多，也可能共享相机和接触动力学的捷径。不同环境吞吐差距很大，天真收集样本会让最快的环境主导学习。",
      "method": "以 Qwen3.8-27B 和 RGB-D 坐标统一接口为基础；动作块失败时读取结构化回执并重规划。DAGPO 给感知与执行回合分配任务收益，用异步校正和跨环境配额供样；第二阶段同时扩展环境和长程任务，以难度采样避开完全不会或已掌握的任务。",
      "result": "13,890 场景、7 个仿真器／5 种引擎／10 种构型。四套基准均值 80.0% vs 同接口底座 19.9%，LIBERO 89.0%、零样本 LIBERO-PRO 88.3%。固定评估口径，达到 LIBERO 85% 的有效目标域回合由 5.73 万降至 2.49 万，并非总环境步下降同一倍数。200 次更新合计 11,000 H100 GPU·h（含仿真节点）。真机开抽屉 8/10 vs 底座 3/10，套杯 10/10 vs 2/10。",
      "caveat": "未见 RoboUniverse 成功率只有 34.0%；第二阶段同时改变仿真池、任务与课程，不能拆出单因素贡献。真机多物体任务计时每模型仅 3 次：本作 67.5 s、云端 GPT-6 Astra 207.3 s，不能泛化到所有任务。原文方法图见 HTML 图 3、真机评估见图 11；未取得可嵌入的独立原图。",
      "metric": "四仿真基准 80.0% vs 19.9%；真机套杯 10/10 vs 2/10。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.41331",
      "name": "GroundedRUA",
      "en": "GroundedRUA: Local Physical Grounding for Long-Horizon Robot-Use Agents",
      "titleZh": "GroundedRUA：用局部物理反馈支撑长时程机器人操作智能体",
      "authors": [
        "Yuanshuai Li",
        "Yuping Yan",
        "Yunqi Zhao",
        "Jiaqi Cheng",
        "Bingxun Guo",
        "Yaochu Jin"
      ],
      "org": "Westlake University",
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Physical Grounding",
        "Closed-Loop Recovery",
        "Mobile Manipulation",
        "Execution Feedback"
      ],
      "first": "2026-12-24",
      "batch": "2026-12-25",
      "summary": "让智能体判断动作是否真的改变了物体，不把控制器到位当成成功。BEHAVIOR-1K 全量仿真 212/300，匹配底座和推理档位的公开实例 63/100 对 MobileRUA 的 42/100。真机两平台为定性验证。",
      "cardSummary": "让智能体判断动作是否真的改变了物体，不把控制器到位当成成功。BEHAVIOR-1K 全量仿真 212/300，匹配底座和推理档位的公开实例 63/100 对 MobileRUA 的 42/100。真机两平台为定性验证。",
      "abstractZh": "GroundedRUA 不训练新策略，也不维持全局三维地图。冻结的视觉语言模型做任务规划并决定恢复动作；局部控制层提供决策前的可达性检查、执行时的进度保护、执行后的失败诊断。",
      "why": "手臂到了目标位姿，物体可能仍没抬起来；手臂未到位，也可能已实现预期物理效果。长任务还需要修一个局部失败的同时，不破坏此前做完的步骤。",
      "method": "从机载观测与机器人运动学给出局部三维几何和耦合可达性；用回执、当前姿态及夹爪等信号诊断卡滞或疑似抓空；执行时保持抓持、监测底盘，下一步仍由智能体选择，不依赖预写恢复流程。",
      "result": "BEHAVIOR-1K 100 任务×3 实例：Max 档单次 212/300（70.7%），进度 0.809；给失败回合独立重试一次为 234/300（78.0%），不是在线恢复率。同一实例 301、同模型 Medium，63/100 vs MobileRUA 42/100。20 任务消融在匹配推理成本下，去掉动作前后物理诊断和进度保护，完成率 75%→30%。",
      "caveat": "两种真机只展示执行案例，没有成套成功率对照；系统依赖标定 RGB-D、本体信息和逐轮推理，有一次多目标真机案例用时 64 分钟。下一步应在真机对照相同基础模型下的到位信号、物体效果检测和触觉反馈。",
      "metric": "仿真 212/300；同档位同实例 63% vs 42%；真机定性验证。",
      "picture": "https://arxiv.org/html/2612.41331v1/GroundedRUA_Pipeline.png",
      "caption": "原文图 2：查询可达性、执行并保护已有进度、用失败证据决定下一步。",
      "sourceDepth": "Reviewed paper"
    },
    {
      "id": "2612.41434",
      "name": "ProDigi",
      "en": "ProDigi: Towards Generalized Dexterous Manipulation with Agentic Policies",
      "titleZh": "ProDigi：用智能体策略实现通用双臂灵巧操作",
      "authors": [
        "Sooyoung Kim",
        "Nicolas Dickenmann",
        "Sai Haneesh Allu",
        "Daniel Wu",
        "Jack Xu",
        "Ankit Goyal"
      ],
      "org": "Proception AI",
      "track": "agentic",
      "keywords": [
        "Agentic Robots",
        "Bimanual Dexterity",
        "Tool Synthesis",
        "Action Verification",
        "Closed-Loop Manipulation"
      ],
      "first": "2026-12-24",
      "batch": "2026-12-25",
      "summary": "智能体先为机器人生成并测试感知、规划与抓取工具，再从新观测分段控制 57 个关节。RoboLab-Dex 原评分通过 110/120；Proception 1 真机五项共 12/15。",
      "cardSummary": "智能体先为机器人生成并测试感知、规划与抓取工具，再从新观测分段控制 57 个关节。RoboLab-Dex 原评分通过 110/120；Proception 1 真机五项共 12/15。",
      "abstractZh": "ProDigi 把设备准备和具体任务执行分开：同一智能体在看任务前先沉淀可复用代码，运行时根据视觉和关节反馈选择手型、腰臂姿态和下一段动作。它直接决定执行动作，不只是离线写标注或搭建仿真。",
      "why": "双臂五指手引入大量自由度。只给语言模型基本动作，容易把几何和抓持难题留到每一轮临时求解；但将所有操作固定为程序又遇到新任务难以调整。",
      "method": "准备阶段利用机器人模型、相机标定和基础检查工具编写并验证感知与抓取代码；执行阶段向控制器提交经检查的目标序列，默认每 15 个控制步重新读观测。论文另测较长动作块及允许控制器中途介入的变体。",
      "result": "RoboLab-Dex 单套 120 个仿真任务，原评分 110/120，人工复核三个判分错误后 113/120。同协议无准备 91/120，固定腰 69/120，表明工具预备及腰部自由度是主要瓶颈。真机 5 项各 3 次，共 12/15；碗堆叠、香蕉入碗各 3/3，其余各 2/3。",
      "caveat": "原 RoboLab-120 的 89.2% 使用单臂两指夹爪，不是相同构型的头对头。真机无同硬件比较、试次少。仿真可暂停等待推理（每回合中位 4 分 30 秒），真机不能暂停接触过程；视觉也难以快速发现滑移。原文 PDF 第 4 页图 2 展示方法；未取得独立图文件。",
      "metric": "RoboLab-Dex 原评分 110/120；真机 12/15。",
      "sourceDepth": "Reviewed paper"
    }
  ]
});
