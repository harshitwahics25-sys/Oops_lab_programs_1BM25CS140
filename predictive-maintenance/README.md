# Predictive Maintenance & Equipment Failure Intelligence System

This repository contains a working local dashboard and a Jupyter notebook for the complete predictive-maintenance ML workflow.

## Project files

- `index.html`, `server.js`, `start-local.bat` — interactive local dashboard.
- `Predictive_Maintenance_Full_Workflow.ipynb` — data loading, cleaning, exploration, feature analysis, training, and evaluation.
- `output/Predictive_Maintenance_Second_Review_Updated.pptx` — updated project review presentation.
- `requirements.txt` — core notebook dependencies.

## Open and run the notebook in VS Code

1. Open this folder in VS Code and open `Predictive_Maintenance_Full_Workflow.ipynb`.
2. Select a Python kernel. Install dependencies in the VS Code terminal if needed:

   ```bash
   python -m pip install -r requirements.txt
   ```

3. Run the cells from top to bottom. The notebook downloads the UCI AI4I 2020 CSV from the official archive. If internet access is unavailable, place the downloaded CSV at `data/ai4i2020.csv`.
4. The RUL sequence section is optional. It expects `data/rul_sensor_sequences.csv` with `unit_id`, `cycle`, and numeric sensor columns. Install TensorFlow to train its LSTM model:

   ```bash
   python -m pip install tensorflow
   ```

The notebook also works in Google Colab after uploading it; the AI4I download cell needs internet access. For RUL, upload the separate sequence CSV to the Colab session at the expected `data/` path.

## What the notebook does

1. Loads UCI AI4I 2020 and checks its shape, missing values, duplicates and target balance.
2. Removes identifiers and failure-mode flags that would leak the `Machine failure` target.
3. Plots target balance and signed feature correlations.
4. Splits records with stratification and fits preprocessing only on the training split.
5. Compares Logistic Regression (interpretable baseline) with Random Forest (nonlinear tree ensemble); optionally compares XGBoost.
6. Reports failure-class recall, precision, F1, PR-AUC, ROC-AUC and confusion matrix; plots Random Forest feature importance.
7. Provides an optional sequence-window LSTM regression workflow for RUL, with a unit-level split and MAE/RMSE metrics.

### Algorithm choice

For tabular failure classification, start with Logistic Regression as a fast interpretable baseline and Random Forest for nonlinear relationships and feature interactions. Compare them on held-out failure recall, F1 and PR-AUC because failures are rare. XGBoost is an optional boosted-tree comparison. For RUL regression, sequence models such as LSTM are appropriate only when run-to-failure sensor histories and labels are available; AI4I does not contain these trajectories.

## Dashboard scope

The dashboard uses generated example sensor streams. Its RUL view extrapolates a linear trend to a threshold; its failure-risk score is a transparent rules baseline. These are illustrative and are not trained model outputs. The notebook is the part that performs actual training on AI4I.

## Data and references

- [UCI AI4I 2020 Predictive Maintenance Dataset](https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset) — public tabular data for machine-failure classification.
- [NASA C-MAPSS Jet Engine Simulated Data](https://data.nasa.gov/dataset/cmapss-jet-engine-simulated-data) — a possible run-to-failure source for a later RUL sequence experiment.
- The review deck cites Cherukuri et al. (2024); metrics reported by that paper are not this project's results.

