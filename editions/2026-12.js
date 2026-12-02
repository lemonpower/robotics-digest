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
