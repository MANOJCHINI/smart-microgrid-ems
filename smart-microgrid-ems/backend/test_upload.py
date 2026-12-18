import requests
import io
import pandas as pd

url = "http://127.0.0.1:8000/api/predictions/upload"

# Test CSV upload
csv_buffer = io.BytesIO()
df = pd.DataFrame({
    "hour": [0, 6, 12, 18],
    "temperature": [22.0, 25.0, 34.0, 28.0],
    "cloud_cover": [10, 15, 5, 20],
    "solar_irradiance": [0, 150, 950, 50],
    "load_kw": [2.5, 4.0, 5.2, 7.8],
    "solar_generation_kw": [0.0, 1.2, 8.5, 0.4],
    "battery_soc": [55, 60, 90, 45],
    "grid_price": [4.5, 7.5, 7.5, 11.5]
})

df.to_csv(csv_buffer, index=False)
csv_buffer.seek(0)

files = {"file": ("test_custom_microgrid.csv", csv_buffer.getvalue(), "text/csv")}
resp = requests.post(url, files=files)
print("CSV Upload status code:", resp.status_code)
res_json = resp.json()
print("Uploaded filename:", res_json.get("filename"))
print("Rows processed:", res_json.get("row_count"))
print("MAE Combined:", res_json.get("metrics", {}).get("combined", {}).get("mae"))
print("AI Recommendation:", res_json.get("ai_recommendation"))

# Test Excel upload
excel_buffer = io.BytesIO()
df.to_excel(excel_buffer, index=False)
excel_buffer.seek(0)

files_excel = {"file": ("test_custom_microgrid.xlsx", excel_buffer.getvalue(), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")}
resp_excel = requests.post(url, files=files_excel)
print("\nExcel Upload status code:", resp_excel.status_code)
print("Excel Uploaded filename:", resp_excel.json().get("filename"))
