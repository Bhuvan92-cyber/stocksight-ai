import { Activity, TrendingUp, Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="glass-card border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full pulse-glow" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">StockPredict AI</h1>
              <p className="text-xs text-muted-foreground">Real-Time ML Analysis</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="w-4 h-4 text-success animate-pulse" />
              <span>Market Open</span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border/50">
              <Zap className="w-4 h-4 text-warning" />
              <span className="text-sm font-medium">Live</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
