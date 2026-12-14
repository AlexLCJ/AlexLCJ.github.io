---
layout: academic
title: "李昌峻 / Changjun Li | 学术主页"
description: "李昌峻（Changjun Li），重庆邮电大学本科生，研究方向包括机器学习、金融时间序列预测、大语言模型与金融智能体。这里收录了我的 GBT-BiLSTM 论文、研究项目与实习经历。"
permalink: /zh/
lang: zh-CN
---
<section id="about" class="intro">
  <p class="eyebrow">你好，我是</p>
  <h2>李昌峻<span class="intro-dot">.</span></h2>
  <p>我目前就读于重庆邮电大学，攻读智能科学与技术、数学与应用数学双学位。2027 年 8 月，我将赴香港中文大学攻读数学理学硕士。</p>
  <p>我的研究兴趣包括机器学习、金融时间序列预测、大语言模型和金融智能体。我也关注企业数字化转型，尤其是如何利用 AI 智能体促进知识共享、改善跨部门协作，为团队决策提供支持。我同时担任 <em>Expert Systems with Applications</em> 期刊审稿人。</p>
  <div class="interest-list"><span>时间序列预测</span><span>大语言模型与智能体</span><span>AI4Finance</span><span>企业数字化</span><span>组织智能</span></div>
</section>

<section id="education" class="section">
  <div class="section-heading"><h2>教育经历</h2></div>
  <div class="entry institution-entry">
    <img class="institution-logo" src="/assets/images/schools/cuhk.png" alt="香港中文大学校徽">
    <div class="institution-details">
      <div class="entry-head"><h3>香港中文大学</h3><span class="date">2027 年 8 月 – 2028 年 6 月</span></div>
      <p class="entry-sub">数学理学硕士 <span class="sub-note">· 即将入读</span></p>
      <p>中国香港</p>
    </div>
  </div>
  <div class="entry institution-entry">
    <img class="institution-logo" src="/assets/images/schools/cqupt.png" alt="重庆邮电大学校徽">
    <div class="institution-details">
      <div class="entry-head"><h3>重庆邮电大学</h3><span class="date">2023 年 9 月 – 2027 年 6 月</span></div>
      <p class="entry-sub">智能科学与技术工学学士、数学与应用数学理学学士</p>
      <p>中国重庆</p>
    </div>
  </div>
</section>

<section id="publications" class="section">
  <div class="section-heading"><h2>论文发表</h2></div>
  <article class="publication visual-entry">
    <a class="research-image" href="/assets/images/research/gbt-bilstm.png" aria-label="查看 GBT-BiLSTM 论文架构图"><img src="/assets/images/research/thumbnails/gbt-bilstm.webp" alt="GBT-BiLSTM 模型架构与研究结果" width="170" height="128" loading="lazy"></a>
    <div class="visual-details">
      <p class="publication-label"><span class="publication-journal">Expert Systems with Applications · 2026</span><span class="publication-keywords">粒球计算 · 金融预测</span></p>
      <h3><a href="https://doi.org/10.1016/j.eswa.2026.133114">GBT-BiLSTM: A novel fusion network with granular-ball computing for financial time series forecasting</a></h3>
      <p><strong>Changjun Li</strong>, Yonghong Li, Shuang Hu, Sidong Xian, and Linyan Zhou</p>
      <a class="text-link" href="https://doi.org/10.1016/j.eswa.2026.133114">阅读论文 <span aria-hidden="true">↗</span></a>
      <details class="publication-abstract">
        <summary>论文摘要（原文）</summary>
        <p>Financial time series forecasting remains challenging due to high-frequency fluctuations, strong nonlinearity, and complex temporal dependence. Although deep learning models have been widely adopted in AI4Finance, many existing approaches rely on point-wise sequence modeling and are sensitive to noisy short-term price movements. To address these limitations, this paper proposes a Granular-Ball Transformer-BiLSTM (GBT-BiLSTM) model for financial time series forecasting. The proposed method constructs granular-balls from historical target series in the training set, aggregating locally coherent observations into coarse-grained structural representations. A BiLSTM branch captures fine-grained short-term price dynamics, while a Transformer-based granular-ball branch models global relations among ordered granular-balls. An adaptive gated fusion mechanism is further designed to integrate local temporal features and global structural information. Experiments on nine real financial datasets show that GBT-BiLSTM achieves the best performance across MAE, RMSE, MAPE, and R<sup>2</sup>, compared with representative deep-learning forecasting models. Statistical tests and volatility-regime analysis further confirm its overall competitiveness and robustness under different market conditions. The results demonstrate that granular-ball structural modeling can improve the robustness of financial time series forecasting by reducing local noise while preserving useful temporal patterns. Code is available at <a href="https://github.com/xdzxdz27/GBT-BiLSTM">https://github.com/xdzxdz27/GBT-BiLSTM</a>.</p>
      </details>
    </div>
  </article>
</section>

<section id="projects" class="section">
  <div class="section-heading"><h2>研究与项目</h2></div>
  <div class="entry visual-entry">
    <a class="research-image" href="/assets/images/research/kaggle-silver.png" aria-label="查看 Kaggle 银牌证书"><img src="/assets/images/research/thumbnails/kaggle-silver.webp" alt="科学图像伪造检测竞赛 Kaggle 银牌证书" width="170" height="128" loading="lazy"></a>
    <div class="visual-details">
      <div class="entry-head"><h3>科学图像伪造检测</h3><span class="date">2025 – 2026</span></div>
      <p class="entry-sub">计算机视觉 · Kaggle 银牌</p>
      <p>构建 DINOv2–CNN 模型，完成图像级伪造检测和像素级篡改定位；设计包含测试时增强、梯度掩码、形态学处理与验证集阈值调优的推理流程。在 Recod.ai/LUC 竞赛中获得第 64 名（共 1,564 支队伍）。</p>
    </div>
  </div>
  <div class="entry visual-entry">
    <a class="research-image" href="/assets/documents/zhiping-classroom.pdf" data-preview="pdf" aria-label="查看智评学堂项目介绍"><img src="/assets/images/research/thumbnails/zhiping-cover.webp" alt="智评学堂项目介绍封面" width="170" height="128" loading="lazy"></a>
    <div class="visual-details">
      <div class="entry-head"><h3>智评学堂：智能作业批改系统</h3><span class="date">2025 年 11 月 – 2026 年 7 月</span></div>
      <p class="entry-sub">智能评测 · 产品经理</p>
      <p>参与设计支持教师复核、分层题库和师生 AI 助手的智能作业批改系统。该产品校内试点覆盖 41 位教师、72 个班级约 5,627 人，累计批改超过 40 万道题目。</p>
    </div>
  </div>
  <div class="entry visual-entry">
    <a class="research-image" href="/assets/images/research/erlang-tianyan.png" aria-label="查看二郎天眼设备示意图"><img src="/assets/images/research/thumbnails/erlang-tianyan.webp" alt="头戴式三维重建设备及传感器" width="170" height="128" loading="lazy"></a>
    <div class="visual-details">
      <div class="entry-head"><h3>二郎天眼：头戴式三维重建</h3><span class="date">2024 年 7 月 – 2025 年 10 月</span></div>
      <p class="entry-sub">激光雷达惯性重建 · 定位</p>
      <p>基于运动补偿、几何约束与卡尔曼滤波，开发激光雷达惯性重建和状态估计流程；参与无 GNSS 环境下的自注意力里程计模型，并在 NVIDIA Jetson Nano 上集成激光雷达、深度相机与 IMU，实现实时重建。项目入选第十八届全国大学生创新年会。</p>
    </div>
  </div>
</section>

<section id="experience" class="section">
  <div class="section-heading"><h2>实习经历</h2></div>
  <div class="entry experience-entry">
    <img class="company-logo company-logo--deloitte" src="/assets/images/companies/deloitte.svg" alt="德勤 Logo">
    <div class="institution-details"><div class="entry-head"><h3>德勤中国</h3><span class="date">2026 年 8 月 – 2026 年 10 月</span></div>
      <p class="entry-sub">技术咨询实习生 · T&amp;T EDA</p>
      <p>参与德勤为梅赛德斯-奔驰提供的总额 280 万元技术咨询项目，负责关务单证智能处理的产品设计，将业务需求转化为产品方案，并设计融合视觉语言模型、OCR 和数据处理的智能体工作流。</p></div>
  </div>
  <div class="entry experience-entry">
    <img class="company-logo company-logo--mashang" src="/assets/images/companies/mashang.png" alt="马上消费 Logo">
    <div class="institution-details"><div class="entry-head"><h3>马上消费金融</h3><span class="date">2025 年 7 月 – 2025 年 11 月</span></div>
      <p class="entry-sub">AI 产品经理实习生 · 企业数字化部</p>
      <p>参与企业智能办公助手“马小 i”的产品设计，负责意图识别、知识质量评估、Text-to-SQL 及基于智能体的业务流程设计。</p></div>
  </div>
  <div class="entry experience-entry">
    <img class="company-logo company-logo--southwest" src="/assets/images/companies/southwest.png" alt="西南证券 Logo">
    <div class="institution-details"><div class="entry-head"><h3>西南证券</h3><span class="date">2025 年 1 月 – 2025 年 3 月</span></div>
      <p class="entry-sub">算法工程师实习生 · 金融科技部</p>
      <p>参与融资融券业务场景中的客户分析、客群细分和风险预测。</p></div>
  </div>
</section>

<section id="service" class="section">
  <div class="section-heading"><h2>组织经历</h2></div>
  <div class="entry">
    <h3>创始人 · S110 工作室</h3>
    <p>带领数学学院学生团队，开发 AI 辅助作业批改平台和 JVM 字节码混淆工具。</p>
  </div>
  <div class="entry">
    <h3>合伙人 · BiDeng 教育</h3>
    <p>设计面向中小学生的人工智能启蒙课程，讲授 AI 基础知识。</p>
  </div>
</section>

<section id="honors" class="section">
  <div class="section-heading"><h2>荣誉与奖励</h2></div>
  <ul class="honors">
    <li><span>2026</span> Kaggle 科学图像伪造检测竞赛银牌 · 前 4%</li>
    <li><span>2026</span> 重庆邮电大学科技创新优秀学生</li>
    <li><span>2026</span> 重庆邮电大学优秀学生干部</li>
    <li><span>2025</span> 重庆邮电大学科技创新优秀学生</li>
    <li><span>2025</span> 全国大学生创新年会 · 项目入选</li>
    <li><span>2025</span> 重庆邮电大学数学建模竞赛一等奖</li>
    <li><span>2024</span> 高教社杯全国大学生数学建模竞赛重庆赛区一等奖</li>
    <li><span>2024</span> 华数杯全国大学生数学建模竞赛国家三等奖</li>
    <li><span>2024</span> 第十四届 MathorCup 数学建模竞赛三等奖</li>
  </ul>
</section>
