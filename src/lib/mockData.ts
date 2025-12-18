import { StockData, PriceDataPoint, TechnicalIndicators, PredictionResult, AlgorithmType } from '@/types/stock';

export const popularStocks: StockData[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.72, change: 2.34, changePercent: 1.33, volume: 52431234, marketCap: 2.78e12, high52Week: 199.62, low52Week: 124.17 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: -1.23, changePercent: -0.86, volume: 23456789, marketCap: 1.78e12, high52Week: 153.78, low52Week: 83.34 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 4.56, changePercent: 1.22, volume: 18234567, marketCap: 2.81e12, high52Week: 384.30, low52Week: 213.43 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: 3.21, changePercent: 1.83, volume: 34567890, marketCap: 1.86e12, high52Week: 189.77, low52Week: 81.43 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 495.22, change: 12.45, changePercent: 2.58, volume: 45678901, marketCap: 1.22e12, high52Week: 505.48, low52Week: 138.84 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 238.45, change: -5.67, changePercent: -2.32, volume: 67890123, marketCap: 756.8e9, high52Week: 299.29, low52Week: 101.81 },
  { symbol: 'META', name: 'Meta Platforms', price: 505.95, change: 8.90, changePercent: 1.79, volume: 12345678, marketCap: 1.30e12, high52Week: 542.81, low52Week: 88.09 },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 195.62, change: 1.23, changePercent: 0.63, volume: 8765432, marketCap: 565.2e9, high52Week: 200.94, low52Week: 123.11 },
];

export function generatePriceHistory(basePrice: number, days: number = 90): PriceDataPoint[] {
  const data: PriceDataPoint[] = [];
  let price = basePrice * 0.85;
  const volatility = 0.02;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price + change, price * 0.9);
    
    const dayHigh = price * (1 + Math.random() * 0.02);
    const dayLow = price * (1 - Math.random() * 0.02);
    const open = dayLow + Math.random() * (dayHigh - dayLow);
    const close = dayLow + Math.random() * (dayHigh - dayLow);
    
    // Calculate Bollinger Bands
    const sma = price;
    const stdDev = price * 0.03;
    
    data.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(dayHigh * 100) / 100,
      low: Math.round(dayLow * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume: Math.floor(Math.random() * 50000000) + 10000000,
      upperBand: Math.round((sma + 2 * stdDev) * 100) / 100,
      lowerBand: Math.round((sma - 2 * stdDev) * 100) / 100,
    });
  }
  
  return data;
}

export function generateTechnicalIndicators(priceData: PriceDataPoint[]): TechnicalIndicators {
  const lastPrice = priceData[priceData.length - 1].close;
  const avgPrice = priceData.slice(-20).reduce((a, b) => a + b.close, 0) / 20;
  
  return {
    rsi: Math.round((40 + Math.random() * 30) * 100) / 100,
    macd: Math.round((Math.random() * 4 - 2) * 100) / 100,
    macdSignal: Math.round((Math.random() * 3 - 1.5) * 100) / 100,
    macdHistogram: Math.round((Math.random() * 2 - 1) * 100) / 100,
    sma20: Math.round(avgPrice * 100) / 100,
    sma50: Math.round(avgPrice * 0.98 * 100) / 100,
    ema12: Math.round(lastPrice * 1.01 * 100) / 100,
    ema26: Math.round(lastPrice * 0.99 * 100) / 100,
    bollingerUpper: Math.round(lastPrice * 1.06 * 100) / 100,
    bollingerMiddle: Math.round(lastPrice * 100) / 100,
    bollingerLower: Math.round(lastPrice * 0.94 * 100) / 100,
    atr: Math.round(lastPrice * 0.025 * 100) / 100,
    obv: Math.floor(Math.random() * 100000000),
  };
}

export function generatePrediction(
  algorithm: AlgorithmType,
  currentPrice: number,
  priceHistory: PriceDataPoint[]
): PredictionResult {
  // Simulate different algorithm characteristics
  const algorithmConfidence: Record<AlgorithmType, { base: number; variance: number }> = {
    'LSTM': { base: 0.78, variance: 0.12 },
    'GRU': { base: 0.76, variance: 0.14 },
    'BiLSTM': { base: 0.80, variance: 0.10 },
    'CNN-LSTM': { base: 0.82, variance: 0.08 },
    'Transformer': { base: 0.85, variance: 0.06 },
    'ARIMA': { base: 0.68, variance: 0.18 },
    'RandomForest': { base: 0.72, variance: 0.15 },
    'XGBoost': { base: 0.75, variance: 0.13 },
    'GradientBoosting': { base: 0.74, variance: 0.14 },
    'SVR': { base: 0.70, variance: 0.16 },
  };
  
  const { base, variance } = algorithmConfidence[algorithm];
  const confidence = Math.min(0.95, Math.max(0.55, base + (Math.random() - 0.5) * variance));
  
  // Calculate price prediction based on trend analysis
  const recentPrices = priceHistory.slice(-10).map(p => p.close);
  const trend = (recentPrices[recentPrices.length - 1] - recentPrices[0]) / recentPrices[0];
  const momentum = trend * (0.5 + Math.random() * 0.5);
  
  const priceChangePercent = momentum * 100 + (Math.random() - 0.5) * 3;
  const predictedPrice = currentPrice * (1 + priceChangePercent / 100);
  const priceChange = predictedPrice - currentPrice;
  
  // Determine signal
  let signal: 'BUY' | 'SELL' | 'HOLD';
  if (priceChangePercent > 1.5 && confidence > 0.7) {
    signal = 'BUY';
  } else if (priceChangePercent < -1.5 && confidence > 0.7) {
    signal = 'SELL';
  } else {
    signal = 'HOLD';
  }
  
  // Performance metrics
  const rmse = currentPrice * (0.01 + Math.random() * 0.03);
  const mae = rmse * 0.8;
  const r2Score = 0.7 + Math.random() * 0.25;
  const sharpeRatio = 0.8 + Math.random() * 1.5;
  const maxDrawdown = -(5 + Math.random() * 15);
  
  return {
    algorithm,
    predictedPrice: Math.round(predictedPrice * 100) / 100,
    confidence: Math.round(confidence * 100) / 100,
    signal,
    priceChange: Math.round(priceChange * 100) / 100,
    priceChangePercent: Math.round(priceChangePercent * 100) / 100,
    rmse: Math.round(rmse * 100) / 100,
    mae: Math.round(mae * 100) / 100,
    r2Score: Math.round(r2Score * 100) / 100,
    sharpeRatio: Math.round(sharpeRatio * 100) / 100,
    maxDrawdown: Math.round(maxDrawdown * 100) / 100,
  };
}

export function addPredictionsToHistory(
  priceHistory: PriceDataPoint[],
  predictions: PredictionResult[]
): PriceDataPoint[] {
  const avgPredictedChange = predictions.reduce((a, b) => a + b.priceChangePercent, 0) / predictions.length;
  const lastPrice = priceHistory[priceHistory.length - 1].close;
  
  // Add future predicted data points
  const futureData: PriceDataPoint[] = [];
  let predictedPrice = lastPrice;
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    const dailyChange = avgPredictedChange / 7;
    predictedPrice = predictedPrice * (1 + dailyChange / 100);
    
    futureData.push({
      date: date.toISOString().split('T')[0],
      open: 0,
      high: 0,
      low: 0,
      close: 0,
      volume: 0,
      predicted: Math.round(predictedPrice * 100) / 100,
    });
  }
  
  return [...priceHistory, ...futureData];
}
