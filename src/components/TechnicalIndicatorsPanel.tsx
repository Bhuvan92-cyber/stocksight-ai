import { TechnicalIndicators } from '@/types/stock';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface TechnicalIndicatorsPanelProps {
  indicators: TechnicalIndicators;
}

export function TechnicalIndicatorsPanel({ indicators }: TechnicalIndicatorsPanelProps) {
  const getRSIStatus = (rsi: number) => {
    if (rsi > 70) return { label: 'Overbought', color: 'text-destructive' };
    if (rsi < 30) return { label: 'Oversold', color: 'text-success' };
    return { label: 'Neutral', color: 'text-muted-foreground' };
  };

  const getMACDStatus = (macd: number, signal: number) => {
    if (macd > signal) return { label: 'Bullish', color: 'text-success' };
    return { label: 'Bearish', color: 'text-destructive' };
  };

  const rsiStatus = getRSIStatus(indicators.rsi);
  const macdStatus = getMACDStatus(indicators.macd, indicators.macdSignal);

  return (
    <div className="glass-card p-4 slide-up" style={{ animationDelay: '0.3s' }}>
      <h3 className="font-semibold mb-4">Technical Indicators</h3>
      
      <div className="space-y-4">
        {/* RSI */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">RSI (14)</span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold">{indicators.rsi.toFixed(1)}</span>
              <span className={cn("text-xs", rsiStatus.color)}>{rsiStatus.label}</span>
            </div>
          </div>
          <div className="relative">
            <Progress value={indicators.rsi} className="h-2 bg-secondary" />
            <div className="absolute top-0 left-[30%] h-2 w-px bg-success/50" />
            <div className="absolute top-0 left-[70%] h-2 w-px bg-destructive/50" />
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>0</span>
            <span>30</span>
            <span>70</span>
            <span>100</span>
          </div>
        </div>

        {/* MACD */}
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">MACD</span>
            <span className={cn("text-xs font-medium", macdStatus.color)}>{macdStatus.label}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <p className="text-muted-foreground">MACD</p>
              <p className={cn("font-mono font-semibold", indicators.macd >= 0 ? "text-success" : "text-destructive")}>
                {indicators.macd.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Signal</p>
              <p className="font-mono font-semibold">{indicators.macdSignal.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Histogram</p>
              <p className={cn("font-mono font-semibold", indicators.macdHistogram >= 0 ? "text-success" : "text-destructive")}>
                {indicators.macdHistogram.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Moving Averages */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded-lg bg-secondary/20 border border-border/20">
            <p className="text-xs text-muted-foreground">SMA 20</p>
            <p className="font-mono font-semibold text-sm">${indicators.sma20.toFixed(2)}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/20 border border-border/20">
            <p className="text-xs text-muted-foreground">SMA 50</p>
            <p className="font-mono font-semibold text-sm">${indicators.sma50.toFixed(2)}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/20 border border-border/20">
            <p className="text-xs text-muted-foreground">EMA 12</p>
            <p className="font-mono font-semibold text-sm">${indicators.ema12.toFixed(2)}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/20 border border-border/20">
            <p className="text-xs text-muted-foreground">EMA 26</p>
            <p className="font-mono font-semibold text-sm">${indicators.ema26.toFixed(2)}</p>
          </div>
        </div>

        {/* Bollinger Bands */}
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <p className="text-sm text-muted-foreground mb-2">Bollinger Bands</p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Upper</span>
              <span className="font-mono">${indicators.bollingerUpper.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Middle</span>
              <span className="font-mono">${indicators.bollingerMiddle.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Lower</span>
              <span className="font-mono">${indicators.bollingerLower.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* ATR */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/20 border border-border/20">
          <span className="text-sm text-muted-foreground">ATR (14)</span>
          <span className="font-mono font-semibold">${indicators.atr.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
