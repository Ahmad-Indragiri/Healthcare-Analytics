# 🧬 Healthcare Analytics & Cancer Survival Prediction

> Data-driven approach to predict cancer patient survival and optimize treatment strategies using Machine Learning.

---

## 📌 Overview

Cancer remains one of the leading causes of mortality worldwide. Healthcare providers often struggle to design optimal treatment strategies due to the complex interaction of demographic, genetic, and clinical factors.

This project aims to **bridge that gap** by leveraging data analytics and machine learning to:
- Identify key survival drivers
- Predict patient survival probability
- Support personalized and data-driven treatment decisions

---

## 🎯 Objectives

- Analyze **10,000 patient records** to uncover key survival factors  
- Build a predictive model for **SurvivalStatus (Alive / Deceased)**  
- Enable **clinical decision support** through data insights  

---

## 📊 Success Metrics

| Metric Type       | Target |
|------------------|--------|
| ROC-AUC Score    | ≥ 0.80 |
| F1-Score (Deceased) | Optimized (focus on Recall) |
| Analytical Insight | Top 3 mortality risk factors identified |

---

## 🧠 Business Problem

Healthcare providers face challenges in optimizing cancer treatment plans due to:
- Complex patient characteristics (age, genetics, comorbidities)
- Variability in tumor progression
- Lack of data-driven decision frameworks

⚠️ **Impact:**
- Lower survival rates  
- Inefficient resource allocation  
- Suboptimal treatment decisions  

---

## 🗂️ Dataset Description

- **Total Records:** 10,000 patients  
- **Domain:** Synthetic clinical dataset (China healthcare landscape)

### Features:

**Demographics**
- Age, Gender, Province, Ethnicity  

**Clinical Features**
- Tumor Type  
- Cancer Stage (I–IV)  
- Tumor Size  
- Metastasis  

**Treatment**
- Treatment Type  
- Chemotherapy Sessions  
- Radiation Sessions  

**Target Variable**
- `SurvivalStatus` → Alive / Deceased  

---

## ⚙️ Data Preprocessing

- 📅 **Date Normalization**  
  Converted diagnosis & surgery dates into datetime format  

- 🧩 **Missing Value Handling**  
  - Filled categorical nulls with `"None"`  
  - Missing surgery = no surgery performed  

- 🔢 **Encoding**  
  Label Encoding for categorical features  

- ✂️ **Train-Test Split**  
  80% training / 20% testing  

---

## 🔍 Exploratory Data Analysis (EDA)

### Key Insights:

📉 **Cancer Stage vs Survival**
- Survival rate decreases significantly from Stage I → IV  
- Stage IV shows highest mortality  

📈 **Tumor Size Impact**
- Larger tumors strongly correlate with higher mortality  
- Indicates critical threshold for treatment effectiveness  

---

## 🤖 Model Development

### Algorithm:
- 🌲 Random Forest Classifier

### Performance:

| Metric        | Score |
|--------------|------|
| ROC-AUC      | **0.849** |
| Accuracy     | 77% |
| F1 (Alive)   | 0.85 |
| F1 (Deceased)| ⚠️ 0.46 |

---

## ⚠️ Critical Insight: Class Imbalance Problem

The model performs well overall but struggles with **minority class (Deceased)**:

- High accuracy in predicting **Alive**
- Lower recall for **high-risk patients**

🚨 **Why this matters:**
- False Negative (missed high-risk patient) = **critical clinical risk**
- More dangerous than False Positive

---

## 🧪 Recommendations

### 🏥 Clinical Strategy
- Prioritize early detection (Stage I–II)
- Aggressive monitoring for:
  - Large tumor size
  - Stage III–IV patients  

### 💰 Resource Allocation
- Increase funding in regions with:
  - High late-stage diagnosis rates  

### 🤖 Model Improvement
- Apply **SMOTE** (handle imbalance)
- Adjust classification threshold → improve Recall
- Experiment with:
  - XGBoost / LightGBM
  - Cost-sensitive learning  

---

## 🚀 Future Work

- Deploy as **clinical decision support system (CDSS)**
- Integrate real-time hospital data
- Build dashboard visualization (Streamlit / Next.js)
- Add explainability (SHAP / LIME)

---

## 🛠️ Tech Stack

- Python (Pandas, NumPy)
- Scikit-learn
- Matplotlib / Seaborn
- Jupyter Notebook / VS Code

---

## 📈 Key Takeaways

✔ Cancer stage and tumor size are dominant survival predictors  
✔ Model achieves strong ROC-AUC (0.85)  
✔ Class imbalance significantly impacts clinical usability  
✔ Recall optimization is critical in healthcare ML  

---