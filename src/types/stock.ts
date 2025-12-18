export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high52Week: number;
  low52Week: number;
}

export interface PriceDataPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  predicted?: number;
  upperBand?: number;
  lowerBand?: number;
}

export interface TechnicalIndicators {
  rsi: number;
  macd: number;
  macdSignal: number;
  macdHistogram: number;
  sma20: number;
  sma50: number;
  ema12: number;
  ema26: number;
  bollingerUpper: number;
  bollingerMiddle: number;
  bollingerLower: number;
  atr: number;
  obv: number;
}

export type SignalType = 'BUY' | 'SELL' | 'HOLD';

export interface PredictionResult {
  algorithm: string;
  predictedPrice: number;
  confidence: number;
  signal: SignalType;
  priceChange: number;
  priceChangePercent: number;
  rmse: number;
  mae: number;
  r2Score: number;
  sharpeRatio: number;
  maxDrawdown: number;
}

export type AlgorithmType = 
  | 'LSTM'
  | 'GRU'
  | 'BiLSTM'
  | 'CNN-LSTM'
  | 'Transformer'
  | 'ARIMA'
  | 'RandomForest'
  | 'XGBoost'
  | 'GradientBoosting'
  | 'SVR';

export interface Algorithm {
  id: AlgorithmType;
  name: string;
  description: string;
  category: 'Deep Learning' | 'Traditional ML' | 'Statistical';
  icon: string;
}

export const ALGORITHMS: Algorithm[] = [
  {
    id: 'LSTM',
    name: 'LSTM',
    description: 'Long Short-Term Memory networks for capturing long-term dependencies',
    category: 'Deep Learning',
    icon: '🧠',
  },
  {
    id: 'GRU',
    name: 'GRU',
    description: 'Gated Recurrent Units - efficient variant of LSTM',
    category: 'Deep Learning',
    icon: '⚡',
  },
  {
    id: 'BiLSTM',
    name: 'Bi-LSTM',
    description: 'Bidirectional LSTM for capturing patterns in both directions',
    category: 'Deep Learning',
    icon: '↔️',
  },
  {
    id: 'CNN-LSTM',
    name: 'CNN-LSTM',
    description: 'Hybrid model combining CNN feature extraction with LSTM',
    category: 'Deep Learning',
    icon: '🔄',
  },
  {
    id: 'Transformer',
    name: 'Transformer',
    description: 'Attention-based model for parallel sequence processing',
    category: 'Deep Learning',
    icon: '🎯',
  },
  {
    id: 'ARIMA',
    name: 'ARIMA',
    description: 'Autoregressive Integrated Moving Average for time series',
    category: 'Statistical',
    icon: '📈',
  },
  {
    id: 'RandomForest',
    name: 'Random Forest',
    description: 'Ensemble of decision trees for robust predictions',
    category: 'Traditional ML',
    icon: '🌲',
  },
  {
    id: 'XGBoost',
    name: 'XGBoost',
    description: 'Gradient boosting with regularization for high performance',
    category: 'Traditional ML',
    icon: '🚀',
  },
  {
    id: 'GradientBoosting',
    name: 'Gradient Boosting',
    description: 'Sequential ensemble method for accurate predictions',
    category: 'Traditional ML',
    icon: '📊',
  },
  {
    id: 'SVR',
    name: 'SVR',
    description: 'Support Vector Regression for non-linear patterns',
    category: 'Traditional ML',
    icon: '🎲',
  },
];
