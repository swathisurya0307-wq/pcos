import pandas as pd
import sys

# Load dataset
file_path = r"C:\Users\shahi\Downloads\archive\PCOS_data_without_infertility.xlsx"
try:
    df = pd.read_excel(file_path, sheet_name='Full_new')
except Exception as e:
    print("Error loading 'Full_new' sheet, trying default...", e)
    df = pd.read_excel(file_path)

print("--- Data Shape ---")
print(df.shape)

print("\n--- Columns ---")
for col in df.columns:
    print(col)

print("\n--- Missing Values Strategy ---")
missing_cols = df.loc[:, df.isnull().any()].isnull().sum()
if len(missing_cols) > 0:
    print(missing_cols)
else:
    print("No missing values.")

print("\n--- Top 3 rows ---")
print(df.head(3).to_string())
