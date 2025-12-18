import { useState } from 'react';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { StockData } from '@/types/stock';
import { popularStocks } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface StockSearchProps {
  selectedStock: StockData | null;
  onSelectStock: (stock: StockData) => void;
}

export function StockSearch({ selectedStock, onSelectStock }: StockSearchProps) {
  const [search, setSearch] = useState('');
  
  const filteredStocks = popularStocks.filter(
    stock =>
      stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
      stock.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="glass-card p-4 slide-up">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search stocks (e.g., AAPL, GOOGL)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-secondary/50 border-border/50 focus:border-primary/50 focus:ring-primary/20"
        />
      </div>
      
      <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin">
        {filteredStocks.map((stock) => (
          <button
            key={stock.symbol}
            onClick={() => onSelectStock(stock)}
            className={cn(
              "w-full p-3 rounded-lg border transition-all duration-200 text-left",
              selectedStock?.symbol === stock.symbol
                ? "border-primary/50 bg-primary/10"
                : "border-border/30 bg-secondary/30 hover:border-primary/30 hover:bg-secondary/50"
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{stock.symbol}</span>
                  {stock.change >= 0 ? (
                    <TrendingUp className="w-3 h-3 text-success" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-destructive" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                  {stock.name}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono font-semibold">${stock.price.toFixed(2)}</p>
                <p
                  className={cn(
                    "text-xs font-mono",
                    stock.change >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
