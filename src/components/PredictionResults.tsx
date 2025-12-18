import { PredictionResult } from '@/types/stock';
import { PredictionCard } from './PredictionCard';
import { Brain, TrendingUp, TrendingDown, Minus, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictionResultsProps {
  predictions: PredictionResult[];
  isLoading: boolean;
}

export function PredictionResults({ predictions, isLoading }: PredictionResultsProps) {
  if (isLoading) {
    return (
      <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[300px]">
        <div className="relative">
          <Brain className="w-16 h-16 text-primary animate-pulse" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
        <p className="mt-4 text-lg font-semibold gradient-text">Running ML Algorithms...</p>
        <p className="text-sm text-muted-foreground">Analyzing patterns and generating predictions</p>
      </div>
    );
  }

  if (predictions.length === 0) {
    return (
      <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
        <Brain className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Predictions Yet</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Select a stock and choose ML algorithms to generate price predictions with confidence scores.
        </p>
      </div>
    );
  }

  // Calculate consensus
  const avgConfidence = predictions.reduce((a, b) => a + b.confidence, 0) / predictions.length;
  const avgPriceChange = predictions.reduce((a, b) => a + b.priceChangePercent, 0) / predictions.length;
  const buySignals = predictions.filter((p) => p.signal === 'BUY').length;
  const sellSignals = predictions.filter((p) => p.signal === 'SELL').length;
  const holdSignals = predictions.filter((p) => p.signal === 'HOLD').length;
  
  const consensusSignal = buySignals > sellSignals && buySignals > holdSignals
    ? 'BUY'
    : sellSignals > buySignals && sellSignals > holdSignals
    ? 'SELL'
    : 'HOLD';

  const bestModel = predictions.reduce((best, current) =>
    current.confidence > best.confidence ? current : best
  );

  return (
    <div className="space-y-4">
      {/* Consensus Summary */}
      <div className="glass-card p-4 slide-up">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Prediction Consensus</h3>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Consensus Signal</p>
            <div className="flex items-center gap-2">
              {consensusSignal === 'BUY' && <TrendingUp className="w-5 h-5 text-success" />}
              {consensusSignal === 'SELL' && <TrendingDown className="w-5 h-5 text-destructive" />}
              {consensusSignal === 'HOLD' && <Minus className="w-5 h-5 text-warning" />}
              <span
                className={cn(
                  "text-xl font-bold",
                  consensusSignal === 'BUY' && "text-success",
                  consensusSignal === 'SELL' && "text-destructive",
                  consensusSignal === 'HOLD' && "text-warning"
                )}
              >
                {consensusSignal}
              </span>
            </div>
          </div>
          
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Avg. Confidence</p>
            <p className="text-xl font-bold font-mono text-primary">
              {(avgConfidence * 100).toFixed(1)}%
            </p>
          </div>
          
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Avg. Price Change</p>
            <p
              className={cn(
                "text-xl font-bold font-mono",
                avgPriceChange >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {avgPriceChange >= 0 ? '+' : ''}{avgPriceChange.toFixed(2)}%
            </p>
          </div>
          
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Best Model</p>
            <p className="text-xl font-bold text-accent truncate">{bestModel.algorithm}</p>
          </div>
        </div>

        {/* Signal Distribution */}
        <div className="mt-4 pt-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground mb-2">Signal Distribution</p>
          <div className="flex gap-2">
            <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden flex">
              <div
                className="h-full bg-success transition-all duration-500"
                style={{ width: `${(buySignals / predictions.length) * 100}%` }}
              />
              <div
                className="h-full bg-warning transition-all duration-500"
                style={{ width: `${(holdSignals / predictions.length) * 100}%` }}
              />
              <div
                className="h-full bg-destructive transition-all duration-500"
                style={{ width: `${(sellSignals / predictions.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
            <span className="text-success">Buy: {buySignals}</span>
            <span className="text-warning">Hold: {holdSignals}</span>
            <span className="text-destructive">Sell: {sellSignals}</span>
          </div>
        </div>
      </div>

      {/* Individual Predictions */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {predictions.map((prediction, index) => (
          <PredictionCard key={prediction.algorithm} prediction={prediction} index={index} />
        ))}
      </div>
    </div>
  );
}
