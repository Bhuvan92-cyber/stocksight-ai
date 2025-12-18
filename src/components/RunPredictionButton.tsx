import { Button } from '@/components/ui/button';
import { Sparkles, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RunPredictionButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
  selectedCount: number;
}

export function RunPredictionButton({
  onClick,
  disabled,
  isLoading,
  selectedCount,
}: RunPredictionButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        "w-full h-14 text-lg font-semibold transition-all duration-300",
        "gradient-primary hover:opacity-90",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        !disabled && !isLoading && "pulse-glow"
      )}
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
          Processing...
        </>
      ) : (
        <>
          <Sparkles className="w-5 h-5 mr-2" />
          Run {selectedCount} Algorithm{selectedCount !== 1 ? 's' : ''}
          <Play className="w-4 h-4 ml-2" />
        </>
      )}
    </Button>
  );
}
