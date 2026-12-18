import React, { useState } from 'react';
import {
  TrendingUp,
  Sun,
  IndianRupee,
  Cpu,
  Info,
  Upload,
  FileSpreadsheet,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';

import ChartCard from '../components/ChartCard';
import PredictionCard from '../components/PredictionCard';
import { uploadDatasetApi, resetUploadedDatasetApi, getSampleCsvUrl } from '../services/api';

const Predictions = ({ data, loadForecast = [], solarForecast = [], onDatasetUpdated }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const metrics = data?.metrics || {
    load_model: { mae: 0.31, rmse: 0.44, r2: 0.91, mape: 5.21 },
    solar_model: { mae: 0.28, rmse: 0.39, r2: 0.94, mape: 4.85 },
    combined: { mae: 0.30, rmse: 0.41, r2: 0.92, mape: 5.03 }
  };

  const nextHour = data?.next_hour || {
    predicted_load_kw: 6.24,
    predicted_solar_kw: 4.35,
    predicted_grid_price: 8.10
  };

  const activeFilename = data?.filename || "System Default Dataset";
  const rowCount = data?.row_count;
  const isCustomUpload = data?.is_custom_upload;

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadMessage(null);
    setErrorMessage(null);

    try {
      const result = await uploadDatasetApi(file);
      setUploadMessage(`Successfully processed "${file.name}" (${result.row_count} rows). Predictions & metrics updated!`);
      if (onDatasetUpdated) {
        onDatasetUpdated(result);
      }
    } catch (err) {
      console.error('File upload failed:', err);
      const detail = err.response?.data?.detail || 'Failed to process file. Ensure columns contain load, solar, price, or temp values.';
      setErrorMessage(detail);
    } finally {
      setUploading(false);
    }
  };

  const handleReset = async () => {
    setUploading(true);
    try {
      await resetUploadedDatasetApi();
      setUploadMessage('Reset dataset to default synthetic microgrid model.');
      setErrorMessage(null);
      if (onDatasetUpdated) {
        onDatasetUpdated(null);
      }
    } catch (err) {
      console.error('Reset failed:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* CSV / Excel File Upload Card */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center space-x-2">
              <FileSpreadsheet className="w-5 h-5 text-blue-600" />
              <span>Upload Custom Dataset (CSV / Excel)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Upload your own microgrid energy readings to generate instant AI load & solar predictions.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href={getSampleCsvUrl()}
              download="sample_microgrid_data.csv"
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors border border-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Sample CSV Template</span>
            </a>

            {isCustomUpload && (
              <button
                onClick={handleReset}
                className="flex items-center space-x-1.5 px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg text-xs font-semibold transition-colors border border-amber-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Default</span>
              </button>
            )}
          </div>
        </div>

        {/* Upload Dropzone */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50/80 rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-400 transition-colors">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {uploading ? 'Processing & Running ML Predictions...' : 'Choose a .csv or .xlsx file'}
              </p>
              <p className="text-xs text-slate-500">
                Active Dataset: <span className="font-semibold text-slate-700">{activeFilename}</span> {rowCount ? `(${rowCount} rows)` : ''}
              </p>
            </div>
          </div>

          <label className="cursor-pointer px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center space-x-2 shrink-0">
            <Upload className="w-4 h-4" />
            <span>Select CSV / Excel File</span>
            <input
              type="file"
              accept=".csv, .xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {/* Success / Error Banners */}
        {uploadMessage && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-xs text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{uploadMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center space-x-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Next Hour Predictions Row */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-blue-600" />
          <span>Next Hour AI Predictions ({activeFilename})</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PredictionCard
            label="Predicted Load"
            value={nextHour.predicted_load_kw.toFixed(2)}
            unit="kW"
            icon={TrendingUp}
            subtext="Forecasted electrical demand"
            badge="Random Forest"
          />
          <PredictionCard
            label="Predicted Solar"
            value={nextHour.predicted_solar_kw.toFixed(2)}
            unit="kW"
            icon={Sun}
            subtext="Forecasted PV solar generation"
            badge="Random Forest"
          />
          <PredictionCard
            label="Predicted Grid Price"
            value={`₹${nextHour.predicted_grid_price.toFixed(2)}`}
            unit="/kWh"
            icon={IndianRupee}
            subtext="Forecasted tariff schedule"
            badge="Tariff Schedule"
          />
        </div>
      </div>

      {/* Two Large Forecast Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CHART 1: Load Forecast */}
        <ChartCard
          title="Load Forecast — Next 24 Hours"
          subtitle={`Supervised learning load demand prediction vs actual values from ${activeFilename}`}
        >
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={loadForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit=" kW" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="actual_load"
                  name="Dataset Actual (kW)"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="predicted_load"
                  name="Predicted Load (kW)"
                  stroke="#10B981"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* CHART 2: Solar Generation Forecast */}
        <ChartCard
          title="Solar Generation Forecast — Next 24 Hours"
          subtitle={`Short-term solar PV generation output model based on ${activeFilename}`}
        >
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={solarForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit=" kW" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="actual_solar"
                  name="Dataset Solar (kW)"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="predicted_solar"
                  name="Predicted Solar (kW)"
                  stroke="#10B981"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Model Performance Cards */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Random Forest Model Performance Metrics ({activeFilename})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dynamically evaluated on current dataset features and target outputs
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
            scikit-learn Pipeline
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 text-center">
            <p className="text-xs font-semibold text-slate-500 uppercase">MAE (Mean Abs Error)</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{metrics.combined.mae} <span className="text-xs font-normal text-slate-500">kW</span></p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Error margin</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 text-center">
            <p className="text-xs font-semibold text-slate-500 uppercase">RMSE (Root Mean Sq)</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{metrics.combined.rmse} <span className="text-xs font-normal text-slate-500">kW</span></p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Accuracy measure</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 text-center">
            <p className="text-xs font-semibold text-slate-500 uppercase">R² Score (Goodness)</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{metrics.combined.r2}</p>
            <p className="text-[11px] text-slate-500 font-medium mt-1">Correlation fit</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 text-center">
            <p className="text-xs font-semibold text-slate-500 uppercase">MAPE (% Error)</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{metrics.combined.mape}<span className="text-xs font-normal text-slate-500">%</span></p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Percentage error</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
