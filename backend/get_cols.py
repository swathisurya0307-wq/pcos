import pandas as pd
import json

file_path = r"C:\Users\shahi\Downloads\archive\PCOS_data_without_infertility.xlsx"
df = pd.read_excel(file_path, sheet_name='Full_new')

cols = df.columns.tolist()
with open(r'backend\cols.json', 'w', encoding='utf-8') as f:
    json.dump(cols, f, indent=4)
