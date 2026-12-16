<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 📈 PassPredict | متنبئ النجاح

An interactive **data-science** demo. It trains a **logistic regression** model with **batch gradient descent**, implemented from scratch in JavaScript, and visualises the learning live.

**▶ Open it:** https://dalyasg.github.io/passpredict/

## What you see
- **Scatter plot** (attendance × quiz score) of 240 trainees, coloured passed / not passed
- The **decision boundary** moving as the model learns, over a probability heat-field
- A **log-loss curve** that drops epoch by epoch, with an adjustable **learning rate**
- **Learned weights** (feature importance), plus **accuracy** and **ROC-AUC**
- **What-if sliders**: set attendance, quiz average and LMS activity to get a pass probability

## Data-science steps
1. Synthetic but realistic data (seeded and reproducible): features are correlated, and labels come from a hidden logistic rule plus noise
2. **Standardisation** (z-scores)
3. **Model**: σ(w·x + b), with binary cross-entropy loss
4. **Optimisation**: full-batch gradient descent
5. **Evaluation**: accuracy and AUC computed in the browser

> Educational demo: the data is generated, not real trainee records. A natural next step is to retrain the same model on anonymised LMS exports.

## 🐍 Python version (scikit-learn)
`python/train.py` trains a **StandardScaler + LogisticRegression** pipeline on `trainees.csv` (240 synthetic trainees). Test results: accuracy 0.93, AUC 0.98. It also exports an early-warning list (`at_risk.csv`).
```bash
cd python
pip install -r requirements.txt
python train.py
```

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
python/         scikit-learn version (train.py, dataset, requirements)
```

---
Built by **Dalia Alotibi** · Data & AI Trainer
