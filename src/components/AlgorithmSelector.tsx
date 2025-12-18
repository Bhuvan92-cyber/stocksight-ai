import { ALGORITHMS, AlgorithmType } from '@/types/stock';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

interface AlgorithmSelectorProps {
  selectedAlgorithms: AlgorithmType[];
  onToggleAlgorithm: (algorithm: AlgorithmType) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

export function AlgorithmSelector({
  selectedAlgorithms,
  onToggleAlgorithm,
  onSelectAll,
  onClearAll,
}: AlgorithmSelectorProps) {
  const categories = ['Deep Learning', 'Traditional ML', 'Statistical'] as const;
  
  return (
    <div className="glass-card p-4 slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">ML Algorithms</h3>
        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className="text-xs text-primary hover:text-primary/80 transition-colors"
          >
            Select All
          </button>
          <span className="text-muted-foreground">|</span>
          <button
            onClick={onClearAll}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
      
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category}>
            <Badge
              variant="outline"
              className={cn(
                "mb-2 text-xs",
                category === 'Deep Learning' && "border-primary/50 text-primary",
                category === 'Traditional ML' && "border-accent/50 text-accent",
                category === 'Statistical' && "border-warning/50 text-warning"
              )}
            >
              {category}
            </Badge>
            <div className="grid grid-cols-2 gap-2">
              {ALGORITHMS.filter((a) => a.category === category).map((algo) => (
                <label
                  key={algo.id}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 border",
                    selectedAlgorithms.includes(algo.id)
                      ? "border-primary/50 bg-primary/10"
                      : "border-border/30 bg-secondary/20 hover:bg-secondary/40"
                  )}
                >
                  <Checkbox
                    checked={selectedAlgorithms.includes(algo.id)}
                    onCheckedChange={() => onToggleAlgorithm(algo.id)}
                    className="border-primary/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <span className="text-lg">{algo.icon}</span>
                  <span className="text-sm font-medium">{algo.name}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-border/30">
        <p className="text-xs text-muted-foreground">
          <span className="text-primary font-medium">{selectedAlgorithms.length}</span> algorithms selected
        </p>
      </div>
    </div>
  );
}
