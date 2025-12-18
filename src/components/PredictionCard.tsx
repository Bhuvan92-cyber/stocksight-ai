import { PredictionResult, ALGORITHMS } from '@/types/stock';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus, Target, BarChart3, Shield } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface PredictionCardProps {
  prediction: PredictionResult;
  index: number;
}

export function PredictionCard({ prediction, index }: PredictionCardProps) {
  const algorithm = ALGORITHMS.find((a) => a.id === prediction.algorithm);
  
  const getSignalConfig = (signal: string) => {
    switch (signal) {
      case 'BUY':
        return {
          icon: TrendingUp,
          className: 'signal-buy',
          bgClass: 'bg-success/10',
        };
      case 'SELL':
        return {
          icon: TrendingDown,
          className: 'signal-sell',
          bgClass: 'bg-destructive/10',
        };
      default:
        return {
          icon: Minus,
          className: 'signal-hold',
          bgClass: 'bg-warning/10',
        };
    }
  };

  const signalConfig = getSignalConfig(prediction.signal);
  const SignalIcon = signalConfig.icon;

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-success';
    if (confidence >= 0.65) return 'text-primary';
    return 'text-warning';
  };

  return (
    <div
      className="glass-card-hover p-4 fade-in"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{algorithm?.icon}</span>
          <div>
            <h4 className="font-semibold">{algorithm?.name}</h4>
            <p className="text-xs text-muted-foreground">{algorithm?.category}</p>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-semibold",
            signalConfig.className
          )}
        >
          <SignalIcon className="w-3 h-3" />
          {prediction.signal}
        </div>
      </div>

      {/* Predicted Price */}
      <div className={cn("p-3 rounded-lg mb-3", signalConfig.bgClass)}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Predicted Price</p>
            <p className="text-2xl font-bold font-mono">${prediction.predictedPrice.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Change</p>
            <p
              className={cn(
                "text-lg font-semibold font-mono",
                prediction.priceChange >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {prediction.priceChange >= 0 ? '+' : ''}
              {prediction.priceChangePercent.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>

      {/* Confidence */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-1">
          <div className="flex items-center gap-1">
            <Target className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">Confidence</span>
          </div>
          <span className={cn("font-mono font-bold", getConfidenceColor(prediction.confidence))}>
            {(prediction.confidence * 100).toFixed(1)}%
          </span>
        </div>
        <Progress
          value={prediction.confidence * 100}
          className="h-2 bg-secondary"
        />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1 p-2 rounded bg-secondary/30">
          <BarChart3 className="w-3 h-3 text-muted-foreground" />
          <span className="text-muted-foreground">RMSE:</span>
          <span className="font-mono ml-auto">{prediction.rmse.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-1 p-2 rounded bg-secondary/30">
          <span className="text-muted-foreground">MAE:</span>
          <span className="font-mono ml-auto">{prediction.mae.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-1 p-2 rounded bg-secondary/30">
          <span className="text-muted-foreground">R²:</span>
          <span className={cn("font-mono ml-auto", prediction.r2Score >= 0.8 ? "text-success" : "")}>
            {prediction.r2Score.toFixed(3)}
          </span>
        </div>
        <div className="flex items-center gap-1 p-2 rounded bg-secondary/30">
          <Shield className="w-3 h-3 text-muted-foreground" />
          <span className="text-muted-foreground">Sharpe:</span>
          <span className={cn("font-mono ml-auto", prediction.sharpeRatio >= 1 ? "text-success" : "")}>
            {prediction.sharpeRatio.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Max Drawdown */}
      <div className="mt-2 pt-2 border-t border-border/30 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Max Drawdown</span>
        <span className="font-mono text-destructive">{prediction.maxDrawdown.toFixed(1)}%</span>
      </div>
    </div>
  );
}
