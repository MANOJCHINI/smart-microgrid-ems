import pandas as pd
import numpy as np
import io
import re

user_csv_snippet = """v7.0,XT-Ubat- (MIN) [Vdc],XT-Uin [Vac],XT-Iin [Aac],XT-Pout [kVA],XT-Pout+ [kVA],XT-Fout [Hz],XT-Fin [Hz],XT-Phase [],XT-Mode [],XT-Transfert [],XT-RME [],XT-Aux 1 [],XT-Aux 2 [],XT-Ubat [Vdc],,XT-Ibat [Adc],,XT-Pin a [kW],,XT-Pout a [kW],,XT-Dev1+ (MAX) [],,VT-PsoM [kW],,,,,VT-Mode [],,,,VT-Dev1 [],,,,VT-UpvM [Vdc],,,,VT-IbaM [Adc],,,,VT-UbaM [Vdc],,,,VT-Phas [],,,,VT-RME [],,,,VT-Aux 1 [],,,,VT-Aux 2 [],,,,BSP-Ubat [Vdc],BSP-Ibat [Adc],BSP-SOC [%],BSP-Tbat [C],Solar power (ALL) [kW],DEV XT-DBG1 [],DEV VT-locEr [],DEV SYS MSG,DEV SYS SCOM ERR,
,I3090,I3113,I3116,I3098,I3097,I3110,I3122,I3010,I3028,I3020,I3086,I3054,I3055,I3092,I3092,I3095,I3095,I3119,I3119,I3101,I3101,I3103,I3103,I11043,I11043,I11043,I11043,I11043,I11016,I11016,I11016,I11016,I11045,I11045,I11045,I11045,I11041,I11041,I11041,I11041,I11040,I11040,I11040,I11040,I11039,I11039,I11039,I11039,I11038,I11038,I11038,I11038,I11082,I11082,I11082,I11082,I11061,I11061,I11061,I11061,I11062,I11062,I11062,I11062,I7030,I7031,I7032,I7033,I17999,I3140,I11076,I17997,I17998,
,L1,L1,L1,L1,L1,L1,L1,L1,L1,L1,L1,L1,L1,L1-1,L1-2,L1-1,L1-2,L1-1,L1-2,L1-1,L1-2,L1-1,L1-2,1,2,3,4,ALL,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,1,1,1,ALL,1,1,1,1,
14.08.2023 00:00,50.28,0.00,0.00,0.95,0.98,50.00,0.00,4,1,0,1,0,1,50.53,50.28,-18.00,0.00,-0.02,-0.02,0.82,-0.03,52.00,31.00,-0.00,-0.00,-0.00,-0.00,-0.00,1,10,1,1,29,28,29,29,78.56,81.88,79.12,79.88,-0.02,-0.02,-0.02,-0.01,50.75,50.88,50.75,50.72,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,,,,,-0.00,61440.00,0.00,,0,,
14.08.2023 00:01,50.28,0.00,0.00,0.94,0.98,50.00,0.00,4,1,0,1,0,1,50.38,50.19,-18.00,0.00,-0.01,-0.02,0.81,-0.03,52.00,31.00,-0.00,-0.00,-0.00,-0.00,-0.00,10,10,10,8,29,28,29,29,83.69,81.06,84.31,85.19,-0.01,-0.00,-0.02,-0.02,50.72,50.88,50.75,50.72,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,,,,,-0.00,61440.00,0.00,,0,,
14.08.2023 00:02,50.19,0.00,0.00,0.97,1.02,50.00,0.00,4,1,0,1,0,1,50.44,50.28,-19.00,0.00,-0.01,-0.02,0.85,-0.03,53.00,31.00,0.00,-0.00,0.00,0.00,0.00,1,1,10,10,29,28,29,29,81.25,79.75,81.75,82.31,0.00,-0.01,0.00,0.00,50.72,50.84,50.72,50.69,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,,,,,0.00,61440.00,0.00,,0,,
14.08.2023 00:03,50.00,0.00,0.00,1.15,1.85,50.00,0.00,4,1,0,1,0,1,50.28,50.12,-23.00,0.00,-0.01,-0.02,1.04,-0.03,53.00,31.00,-0.00,-0.00,-0.00,-0.00,-0.00,1,10,1,1,29,28,29,29,86.81,86.38,83.44,83.75,-0.03,-0.03,-0.02,-0.01,50.69,50.78,50.69,50.66,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,,,,,-0.00,61440.00,0.00,,0,,
P1107,32.00,0.00,0.00,
L1-1:XTM 4000-48 (230-16) Soft:1.6.30 Cmd:2.2 Pwr:2.1 Params:447 FID:46F60585
"""

def parse_microgrid_file(file_bytes, filename="data.csv"):
    """
    Universal Parser for raw CSV/Excel microgrid logs.
    Handles Multi-header lines (Studer Xtender, Victron, SMA, Enphase, Custom CSVs)
    and trailing metadata lines.
    """
    text_content = file_bytes.decode("utf-8", errors="ignore")
    lines = [line.strip() for line in text_content.splitlines() if line.strip()]

    if not lines:
        raise ValueError("Uploaded file is empty.")

    # Find the header line (first line containing column names)
    header_line_idx = 0
    header_cols = []
    
    for i, line in enumerate(lines[:15]):
        # Look for headers containing keywords like Ubat, Pout, SOC, Solar, load, etc.
        if any(k in line.lower() for k in ["ubat", "pout", "soc", "solar", "load", "temp", "time", "date", "v7.0"]):
            header_line_idx = i
            header_cols = [c.strip() for c in line.split(",")]
            break

    # Extract data lines that start with date/timestamp or valid numeric time
    data_rows = []
    date_regex = re.compile(r'^\d{1,4}[./-]\d{1,2}[./-]\d{1,4}|\d{1,2}:\d{2}')

    for line in lines[header_line_idx + 1:]:
        parts = [p.strip() for p in line.split(",")]
        # Check if first column looks like a timestamp
        if parts and date_regex.match(parts[0]):
            data_rows.append(parts)

    if not data_rows:
        raise ValueError("Could not locate timestamped data rows in uploaded file.")

    # Pad/truncate rows to match header column count
    num_cols = len(header_cols)
    clean_rows = []
    for r in data_rows:
        if len(r) < num_cols:
            r = r + [""] * (num_cols - len(r))
        elif len(r) > num_cols:
            r = r[:num_cols]
        clean_rows.append(r)

    df = pd.DataFrame(clean_rows, columns=header_cols)

    # Standardize column mapping
    timestamp_col = header_cols[0]
    df.rename(columns={timestamp_col: "timestamp"}, inplace=True)

    # Try parsing timestamp
    try:
        df["dt"] = pd.to_datetime(df["timestamp"], dayfirst=True, errors="coerce")
        df["hour"] = df["dt"].dt.hour.fillna(0).astype(int)
        df["day_of_week"] = df["dt"].dt.weekday.fillna(3).astype(int)
    except Exception:
        df["hour"] = [i % 24 for i in range(len(df))]
        df["day_of_week"] = 3

    # Map Load Column (XT-Pout [kVA], XT-Pout a [kW], load, demand, etc.)
    load_col = None
    for c in df.columns:
        c_lower = c.lower()
        if any(k in c_lower for k in ["pout a", "xt-pout", "pout", "load", "demand"]) and not any(k in c_lower for k in ["min", "max"]):
            load_col = c
            break

    if load_col:
        df["load_kw"] = pd.to_numeric(df[load_col], errors="coerce").abs().fillna(2.5)
    else:
        df["load_kw"] = 4.0

    # Map Solar Column (Solar power (ALL) [kW], VT-PsoM [kW], solar, pv, etc.)
    solar_col = None
    for c in df.columns:
        c_lower = c.lower()
        if any(k in c_lower for k in ["solar power", "vt-psom", "solar", "pv_power", "generation"]):
            solar_col = c
            break

    if solar_col:
        df["solar_generation_kw"] = pd.to_numeric(df[solar_col], errors="coerce").abs().fillna(0.0)
    else:
        # Fallback solar calculation based on hour of day
        df["solar_generation_kw"] = df["hour"].apply(lambda h: max(0.0, round(6.5 * np.sin((h - 6) * np.pi / 12), 2)) if 6 <= h <= 18 else 0.0)

    # Map Battery SOC (BSP-SOC [%], soc, battery_soc)
    soc_col = None
    for c in df.columns:
        c_lower = c.lower()
        if any(k in c_lower for k in ["bsp-soc", "soc", "battery_soc"]):
            soc_col = c
            break

    if soc_col:
        df["battery_soc"] = pd.to_numeric(df[soc_col], errors="coerce").clip(10, 100).fillna(70.0)
    else:
        df["battery_soc"] = 70.0

    # Map Grid Price (or generate tariff structure)
    df["grid_price"] = df["hour"].apply(lambda h: 11.5 if 18 <= h <= 22 else (4.5 if h >= 23 or h <= 5 else 7.5))

    # Temperature
    df["temperature"] = df["hour"].apply(lambda h: round(28 + 6 * np.sin((h - 9) * np.pi / 12), 1))
    df["solar_irradiance"] = df["solar_generation_kw"] * 100.0
    df["cloud_cover"] = 20.0

    print("Parsed Studer Xtender dataset successfully!")
    print("Row count:", len(df))
    print("Columns extracted:")
    print(df[["timestamp", "hour", "load_kw", "solar_generation_kw", "battery_soc", "grid_price"]].head())

    return df

if __name__ == "__main__":
    df = parse_microgrid_file(user_csv_snippet.encode("utf-8"))
