"use client";
import { useState, useEffect } from 'react';
import { Brain, TrendingUp, TrendingDown, Activity, Clock, Zap, MessageSquare, Loader2, AlertCircle } from 'lucide-react';

export default function NeuroTwinDashboard({ userId }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    if (userId) {
      fetchNeuroTwin();
    }
  }, [userId]);

  const fetchNeuroTwin = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!userId) {
        setProfile(null);
        setError(null);
        setLoading(false);
        return;
      }
      
      const response = await fetch(`${API_BASE}/neurotwin/${userId}`);
      const data = await response.json();
      
      if (response.status === 404) {
        // Profile doesn't exist yet - this is normal for new users
        setProfile(null);
        setError(null); // Don't treat this as an error
      } else if (response.ok && data.success) {
        setProfile(data);
      } else {
        setError(data.error || 'Failed to load NeuroTwin profile');
      }
    } catch (err) {
      // Network errors or other issues
      console.error('Error fetching NeuroTwin:', err);
      setError(err.message || 'Failed to fetch NeuroTwin profile');
    } finally {
      setLoading(false);
    }
  };

  const formatMetricValue = (value) => {
    if (value === null || value === undefined) return 'N/A';
    return `${(value * 100).toFixed(0)}%`;
  };

  const getMetricColor = (metric) => {
    const colors = {
      attention: 'from-blue-500 to-blue-600',
      memory: 'from-purple-500 to-purple-600',
      speed: 'from-green-500 to-green-600',
      verbal_fluency: 'from-orange-500 to-orange-600'
    };
    return colors[metric] || 'from-gray-500 to-gray-600';
  };

  const getMetricIcon = (metric) => {
    const icons = {
      attention: <Activity className="w-5 h-5" />,
      memory: <Brain className="w-5 h-5" />,
      speed: <Zap className="w-5 h-5" />,
      verbal_fluency: <MessageSquare className="w-5 h-5" />
    };
    return icons[metric] || <Activity className="w-5 h-5" />;
  };

  const getMetricLabel = (metric) => {
    const labels = {
      attention: 'Attention',
      memory: 'Memory',
      speed: 'Processing Speed',
      verbal_fluency: 'Verbal Fluency'
    };
    return labels[metric] || metric;
  };

  const renderChart = (metric) => {
    if (!profile || !profile.predictions) return null;

    const history = profile.history || [];
    const predictions = profile.predictions || {};
    
    // Get historical values
    const historicalData = history.map((entry, idx) => ({
      day: idx + 1,
      value: entry.metrics[metric] || 0
    }));

    // Get predicted values
    const predictedData = Object.keys(predictions).map(day => ({
      day: historicalData.length + parseInt(day),
      value: predictions[day][metric] || 0,
      isPrediction: true
    }));

    const allData = [...historicalData, ...predictedData];
    if (allData.length === 0) return null;

    const maxValue = Math.max(...allData.map(d => d.value), 0.1);
    const minValue = Math.min(...allData.map(d => d.value), 0);
    const range = maxValue - minValue || 1;

    const width = 600;
    const height = 200;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const points = allData.map((point, idx) => {
      const x = padding + (point.day - 1) * (chartWidth / Math.max(allData.length - 1, 1));
      const y = padding + chartHeight - ((point.value - minValue) / range) * chartHeight;
      return { x, y, ...point };
    });

    // Build path for historical data
    let historicalPath = '';
    if (historicalData.length > 0) {
      historicalPath = points
        .slice(0, historicalData.length)
        .map((point, idx) => `${idx === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
        .join(' ');
    }

    // Build path for predicted data (starting from last historical point)
    let predictedPath = '';
    if (predictedData.length > 0) {
      const predictedPoints = points.slice(historicalData.length);
      if (historicalData.length > 0) {
        const lastHistorical = points[historicalData.length - 1];
        predictedPath = `M ${lastHistorical.x} ${lastHistorical.y} ` + 
          predictedPoints.map((point) => `L ${point.x} ${point.y}`).join(' ');
      } else {
        // If no historical data, just draw predicted path
        predictedPath = predictedPoints
          .map((point, idx) => `${idx === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
          .join(' ');
      }
    }

    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-gradient-to-br ${getMetricColor(metric)} rounded-lg flex items-center justify-center text-white`}>
              {getMetricIcon(metric)}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{getMetricLabel(metric)}</h3>
          </div>
          {profile.current_metrics && (
            <div className="text-right">
              <div className="text-sm text-gray-600">Current</div>
              <div className="text-2xl font-bold text-gray-900">
                {formatMetricValue(profile.current_metrics[metric])}
              </div>
            </div>
          )}
        </div>
        
        <div className="relative">
          <svg width={width} height={height} className="w-full h-auto">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1.0].map((val, idx) => {
              const y = padding + chartHeight - (val * chartHeight);
              return (
                <g key={idx}>
                  <line
                    x1={padding}
                    y1={y}
                    x2={width - padding}
                    y2={y}
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                  <text
                    x={padding - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="text-xs fill-gray-500"
                  >
                    {Math.round(val * 100)}%
                  </text>
                </g>
              );
            })}

            {/* Historical line */}
            {historicalPath && (
              <path
                d={historicalPath}
                fill="none"
                stroke="url(#gradient-historical)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Predicted line (dashed) */}
            {predictedPath && (
              <path
                d={predictedPath}
                fill="none"
                stroke="url(#gradient-predicted)"
                strokeWidth="3"
                strokeDasharray="8,4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Data points */}
            {points.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x}
                cy={point.y}
                r={point.isPrediction ? 4 : 5}
                fill={point.isPrediction ? "#f59e0b" : "#3b82f6"}
                stroke="white"
                strokeWidth="2"
              />
            ))}

            {/* Gradient definitions */}
            <defs>
              <linearGradient id="gradient-historical" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <linearGradient id="gradient-predicted" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* Day labels */}
            {allData.map((point, idx) => {
              if (idx % Math.ceil(allData.length / 7) !== 0 && idx !== allData.length - 1) return null;
              return (
                <text
                  key={idx}
                  x={points[idx].x}
                  y={height - 10}
                  textAnchor="middle"
                  className="text-xs fill-gray-600"
                >
                  Day {point.day}
                </text>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-blue-500"></div>
              <span className="text-xs text-gray-600">Historical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-amber-500 border-dashed border-t-2"></div>
              <span className="text-xs text-gray-600">Predicted (7 days)</span>
            </div>
          </div>
        </div>

        {/* Prediction summary */}
        {predictions && Object.keys(predictions).length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Day 7 Prediction:</span>
              <span className="font-bold text-gray-900">
                {formatMetricValue(predictions[7]?.[metric])}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
        <span className="ml-3 text-gray-600">Loading your Cognitive Twin...</span>
      </div>
    );
  }

  if (error && error !== 'NeuroTwin profile not found') {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <div>
            <p className="font-semibold text-red-900">Error Loading NeuroTwin</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
        <button
          onClick={fetchNeuroTwin}
          className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!profile || !profile.current_metrics) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-10 h-10" />
            <h2 className="text-3xl font-bold">Your Cognitive Twin</h2>
          </div>
          <p className="text-teal-100 text-lg">
            AI-powered predictions of your cognitive health over the next 7 days
          </p>
        </div>

        {/* Empty State */}
        <div className="bg-white border-2 border-teal-200 rounded-xl p-12 text-center shadow-lg">
          <div className="bg-gradient-to-br from-teal-100 to-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Brain className="w-12 h-12 text-teal-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Your Cognitive Twin</h3>
          <p className="text-gray-600 mb-2 max-w-md mx-auto">
            Your NeuroTwin profile will be created automatically when you complete your first cognitive test.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Complete at least one test to start tracking your cognitive metrics and get 7-day predictions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = '/game'}
              className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-xl transition-all font-semibold text-lg flex items-center justify-center gap-2"
            >
              <Activity className="w-5 h-5" />
              Start Cognitive Test
            </button>
            <button
              onClick={() => window.location.href = '/speech'}
              className="px-8 py-4 bg-white border-2 border-teal-500 text-teal-600 rounded-xl hover:bg-teal-50 transition-all font-semibold text-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Start Speech Test
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">What you'll get:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-2xl mx-auto">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Attention</div>
                  <div className="text-xs text-gray-600">Track focus levels</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Memory</div>
                  <div className="text-xs text-gray-600">Monitor recall ability</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Speed</div>
                  <div className="text-xs text-gray-600">Processing velocity</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Verbal Fluency</div>
                  <div className="text-xs text-gray-600">Speech patterns</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const metrics = ['attention', 'memory', 'speed', 'verbal_fluency'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Brain className="w-10 h-10" />
              <h2 className="text-3xl font-bold">Your Cognitive Twin</h2>
            </div>
            <p className="text-teal-100 text-lg">
              AI-powered predictions of your cognitive health over the next 7 days
            </p>
          </div>
          {profile.history_count > 0 && (
            <div className="text-right">
              <div className="text-sm text-teal-100 mb-1">Data Points</div>
              <div className="text-4xl font-bold">{profile.history_count}</div>
            </div>
          )}
        </div>
      </div>

      {/* Current Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric}
            className={`bg-gradient-to-br ${getMetricColor(metric)} rounded-xl p-6 text-white shadow-lg`}
          >
            <div className="flex items-center justify-between mb-2">
              {getMetricIcon(metric)}
              <span className="text-sm opacity-90">{getMetricLabel(metric)}</span>
            </div>
            <div className="text-3xl font-bold">
              {formatMetricValue(profile.current_metrics[metric])}
            </div>
          </div>
        ))}
      </div>

      {/* Prediction Charts */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-teal-600" />
          <h3 className="text-2xl font-bold text-gray-900">7-Day Predictions</h3>
        </div>
        {metrics.map((metric) => (
          <div key={metric}>{renderChart(metric)}</div>
        ))}
      </div>

      {/* Refresh Button */}
      <div className="flex justify-end">
        <button
          onClick={fetchNeuroTwin}
          className="px-6 py-3 bg-white border-2 border-teal-500 text-teal-600 rounded-xl hover:bg-teal-50 transition-all font-semibold flex items-center gap-2"
        >
          <Clock className="w-5 h-5" />
          Refresh Data
        </button>
      </div>
    </div>
  );
}

