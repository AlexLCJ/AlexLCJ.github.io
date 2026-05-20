---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<span class='anchor' id='about'></span>

# About

<div class="profile-lede" markdown="1">

I am an undergraduate student at **Chongqing University of Posts and Telecommunications (CQUPT)**, pursuing a dual bachelor's degree in **Intelligence Science and Technology** and **Mathematics and Applied Mathematics**. My work focuses on applied machine learning, computer vision, financial time-series forecasting, and LLM-enabled AI systems.

I am interested in building reliable AI systems that connect model design, evaluation, and deployment. Recent work includes scientific image tamper detection, granular-ball-enhanced time-series forecasting, intelligent homework assessment with LLM workflows, and evaluation pipelines for enterprise question-answering assistants.

</div>

<span class='anchor' id='education'></span>

# Education

<div class="entry-card" markdown="1">
<div class="entry-meta">Chongqing University of Posts and Telecommunications | 2023.09 - 2027.06 expected</div>

**B.S. in Intelligence Science and Technology + B.S. in Mathematics and Applied Mathematics**

Core coursework: Machine Learning Algorithms (94), Neural Networks and Deep Learning (94), Statistics (90), Probability Theory and Stochastic Processes (88), and Data Analysis (96).
</div>

<span class='anchor' id='news'></span>

# News 🔥

- *2026.05*: 'ZhiPing Classroom' was selected for the 2026 CQUPT's Innovation and Entrepreneurship Incubation Base.
- *2026.03*: Received a Kaggle Silver Medal in the Recod.ai/LUC Scientific Image Tamper Detection Challenge, ranking 64/1564 (Top 4%).
- *2025.10*: Started research on financial time-series forecasting with deep learning and granular-ball computing.
- *2025.11*: The National Undergraduate Innovation Project "Erlang Tianyan" was selected for the National College Student Innovation Annual Conference.

<span class='anchor' id='manuscripts'></span>

# Publications

<div class="entry-card" markdown="1">
<span class="entry-tag">Under Review</span>

**GBT-BiLSTM: A Novel Fusion Network with Granular-Ball Computing for Financial Time Series Forecasting**

**Changjun Li**, et al.<br>
Manuscript under review at *Expert Systems with Applications*.

This work studies financial time-series forecasting under noisy market conditions by combining granular-ball computing with bidirectional LSTM modeling.
</div>

<div class="entry-card" markdown="1">
<span class="entry-tag">Under Review</span>

**At-BiMaLSTM-QR: A Bidirectional Memory-Augmented LSTM Network Based on Attention Mechanism and Quantile Loss**

Collaborative work.<br>
Manuscript under review at *Computational Economics*.

This work explores memory-augmented recurrent modeling, attention mechanisms, and quantile loss for robust financial forecasting.
</div>

<span class='anchor' id='projects'></span>

# Selected Research Projects

<div class="entry-card entry-card--media" markdown="1">
<div class="entry-card-image">
  <img src="Reference/Kaggle.png" alt="Kaggle Silver Medal certificate">
  <span>Kaggle Silver Medal</span>
</div>
<div class="entry-card-body" markdown="1">
<div class="entry-meta">Recod.ai/LUC Scientific Image Tamper Detection Challenge | Independent Research | 2025.11 - 2026.03</div>

**Scientific Image Manipulation Detection**

Designed a CNN-DINOv2 hybrid model for pixel-level tamper segmentation and image authenticity classification. The system freezes DINOv2 for global context extraction and uses a lightweight four-layer CNN decoder to upsample 768-dimensional features into full-resolution probability maps. I also introduced test-time augmentation and a Sobel-gradient-based adaptive mask post-processing strategy to reduce false positives.

**Result:** Kaggle Silver Medal, Rank 64/1564, Top 4%.
</div>
</div>

<div class="entry-card entry-card--media" markdown="1">
<div class="entry-card-image">
  <img src="Reference/国创会.jpg" alt="National College Student Innovation Annual Conference certificate">
  <span>National Innovation Annual Conference</span>
</div>
<div class="entry-card-body" markdown="1">
<div class="entry-meta">National Undergraduate Innovation Project | Algorithm Engineer | 2024.07 - 2025.10</div>

**Erlang Tianyan: Head-Mounted 3D Reconstruction and Target Perception**

Built a 9-class military target recognition dataset from 3412 labeled images and trained a CLAHE + CBAM-YOLOv10 model for complex battlefield environments. The model was deployed on Jetson Nano with TensorRT for real-time end-to-end detection and tracking.

**Result:** 12 FPS inference, P@0.981, R@0.970, mAP50-95@0.815; the project completed as an excellent national innovation project and was selected for the 2025 National College Student Innovation Annual Conference.
</div>
</div>

<div class="entry-card entry-card--media" markdown="1">
<div class="entry-card-image">
  <img src="Reference/智评学堂.png" alt="ZhiPing Classroom project interface">
  <span>ZhiPing Classroom</span>
</div>
<div class="entry-card-body" markdown="1">
<div class="entry-meta">ZhiPing Classroom | Product Manager / AI System Design | 2026.01 - Present</div>

**Intelligent Homework Assessment System**

Participated in the design and delivery of an intelligent homework grading system for teachers and students. I designed role-based access control for students, teachers, and administrators, built custom question-bank workflows, and integrated LLM-based answer extraction and grading for text, images, and code submissions.

**Result:** Served 1000+ students across 17 courses and entered CQUPT's Innovation and Entrepreneurship Incubation Base.
</div>
</div>

<!-- <div class="entry-card" markdown="1">
<div class="entry-meta">Financial Time-Series Modeling | Research Assistant | 2025.10 - Present</div>

**Deep Learning and Granular Computing for Financial Forecasting**

Studied noisy financial time-series prediction with a focus on neural sequence modeling, granular-ball computing, attention mechanisms, and uncertainty-aware objectives. This line of work supports the manuscripts currently under review.
</div> -->

<span class='anchor' id='internships'></span>

# Internship Experience

<div class="entry-card" markdown="1">
<div class="entry-meta">MaShang Consumer Finance | Enterprise Digitalization Department, HR Product Team | 2025.06 - 2025.09</div>

**AI Product Manager Intern**

Worked on MaXiaoI, an intelligent question-answering assistant for 6000+ employees and 560k+ question scenarios. I designed a quality evaluation pipeline by sampling 1000+ bad cases and high-priority user queries, constructing user-intent categories, iterating six versions of evaluation prompts, and building an "AI labeling -> consistency evaluation -> dashboard" workflow.

I also supported knowledge-base expansion and feature iteration, including web search and Feishu knowledge-base integration. The assistant's answer accuracy improved from 83% to 90%, while quality-inspection consistency reached 89%, 11.3% above the benchmark. For executive data-query needs, I explored an NL2SQL MVP based on OpenSearch-SQL and later designed a 40+ field wide table for employee information retrieval, improving query reliability to near 100% in the covered scenarios.
</div>

<div class="entry-card" markdown="1">
<div class="entry-meta">Southwest Securities | Financial Technology Department | 2025.01 - 2025.03</div>

**Algorithm Engineer Intern**

Worked on customer analysis, customer segmentation, and risk prediction for margin-trading business scenarios. I analyzed 40k+ customer records with pandas, NumPy, and scikit-learn, completed data completeness and distribution analysis, engineered 220+ features, and trained models with BERT, LightGBM, and decision trees under k-fold cross-validation.

The customer classification model reached Acc@99.6%, while a RandomForest + LightGBM ensemble for risk prediction reached Acc@99.1%. I also applied KMeans++ clustering to secondary customer groups to support intelligent profiling and real-time risk warning.
</div>

<span class='anchor' id='honors'></span>

# Honors and Awards

- *2026.04*: Kaggle Silver Medal, Recod.ai/LUC Scientific Image Tamper Detection Challenge, Rank 64/1564 (Top 4%).
- *2025.11*: Selected for the National College Student Innovation Annual Conference.
- *2025.05*: First Prize, CQUPT's Mathematical Modeling Competition.
- *2024.09*: First Prize, Chongqing Division, "Higher Education Press Cup" Mathematical Modeling Competition.
- *2024.08*: National Third Prize, 5th Huashu Cup Mathematical Modeling Competition.
- *2025.05*: Second Prize, CQUPT's Mathematical Modeling Competition.
- *2024.04*: Third Prize, 14th MathorCup Mathematical Modeling Competition.

<span class='anchor' id='skills'></span>

<!-- # Technical Skills

<div class="skill-grid" markdown="1">

<div markdown="1">
**Machine Learning & Data**

Python, SQL, pandas, NumPy, scikit-learn, BERT, LightGBM, Random Forest, Decision Trees, KMeans++.
</div>

<div markdown="1">
**Computer Vision & Deployment**

DINOv2, CNN decoders, YOLOv10, CLAHE, CBAM, TensorRT, Jetson Nano, LabelImg.
</div>

<div markdown="1">
**LLM Systems**

Prompt engineering, LLM evaluation, workflow and agent construction, NL2SQL exploration, Dify-like platforms, MCP-based tool integration.
</div>

<div markdown="1">
**Product & Research Tools**

Axure, Modao, XMind, PRD writing, Word, Excel, PowerPoint.
</div>

</div>

**Certificates:** CET-6, Huawei Kunpeng HPC Solution Certification, Tencent Future PM Creation Camp Advanced Trainee, MaShang Junior AI Engineer. -->

<span class='anchor' id='global-attention'></span>

# 🌏 Global attention

<div class="global-attention global-attention--live">
  <div class="global-attention__widget global-attention__widget--map">
    <script type="text/javascript" id="mapmyvisitors" src="https://mapmyvisitors.com/map.js?d=UJyfntu5Fzz2jxF6MpE4gfS8JMH5B0qdK33lUv2lTnc&cl=ffffff&w=a"></script>
  </div>
  <div class="global-attention__widget global-attention__widget--globe">
    <script type="text/javascript" id="mmvst_globe" src="https://mapmyvisitors.com/globe.js?d=t09TrBWddYgFhJJjUbuX9HbwW5mHo0-vAsFwF2_Sqz8"></script>
  </div>
</div>
