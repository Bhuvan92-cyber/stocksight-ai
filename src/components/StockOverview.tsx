import { StockData } from '@/types/stock';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, BarChart2, DollarSign, Activity } from 'lucide-react';

interface StockOverviewProps {
  stock: StockData;
}

export function StockOverview({ stock }: StockOverviewProps) {
  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    return `$${(value / 1e6).toFixed(2)}M`;
  };

  const formatVolume = (value: number) => {
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
    return value.toLocaleString();
  };

  return (
    <div className="glass-card p-4 slide-up">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">{stock.symbol}</h2>
            {stock.change >= 0 ? (
              <TrendingUp className="w-5 h-5 text-success" />
            ) : (
              <TrendingDown className="w-5 h-5 text-destructive" />
            )}
          </div>
          <p className="text-sm text-muted-foreground">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold font-mono">${stock.price.toFixed(2)}</p>
          <div className="flex items-center justify-end gap-2">
            <span
              className={cn(
                "text-sm font-mono font-semibold",
                stock.change >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {stock.change >= 0 ? '+' : ''}${Math.abs(stock.change).toFixed(2)}
            </span>
            <span
              className={cn(
                "px-2 py-0.5 rounded text-xs font-semibold",
                stock.change >= 0
                  ? "bg-success/20 text-success"
                  : "bg-destructive/20 text-destructive"
              )}
            >
              {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <DollarSign className="w-3 h-3" />
            Market Cap
          </div>
          <p className="font-mono font-semibold">{formatMarketCap(stock.marketCap)}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <BarChart2 className="w-3 h-3" />
            Volume
          </div>
          <p className="font-mono font-semibold">{formatVolume(stock.volume)}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <Activity className="w-3 h-3" />
            52W High
          </div>
          <p className="font-mono font-semibold text-success">${stock.high52Week.toFixed(2)}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <Activity className="w-3 h-3" />
            52W Low
          </div>
          <p className="font-mono font-semibold text-destructive">${stock.low52Week.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
