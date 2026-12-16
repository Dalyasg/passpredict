"""PassPredict · Dalia Alotibi
Python version of the in-browser model: logistic regression that predicts whether a trainee
will pass, from attendance, quiz average and LMS activity (synthetic, anonymised data).

Run:
    pip install -r requirements.txt
    python train.py
"""
from pathlib import Path

import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv(Path(__file__).parent / "trainees.csv")
X, y = df[["attendance", "quiz_avg", "lms_activity"]], df["passed"]
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_tr, y_tr)
proba = model.predict_proba(X_te)[:, 1]
print(f"Accuracy: {accuracy_score(y_te, proba > 0.5):.2f}   AUC: {roc_auc_score(y_te, proba):.2f}")

coef = model.named_steps["logisticregression"].coef_[0]
for name, c in sorted(zip(X.columns, coef), key=lambda t: -abs(t[1])):
    print(f"  {name:<13} weight {c:+.2f}")

# Early-warning list: trainees most at risk (lowest pass probability)
df["pass_probability"] = model.predict_proba(X)[:, 1].round(2)
risk = df.sort_values("pass_probability").head(10)
risk.to_csv(Path(__file__).parent / "at_risk.csv", index_label="trainee_id")
print("\nTop 10 at-risk trainees saved to at_risk.csv")
