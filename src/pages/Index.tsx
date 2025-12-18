import { useState, useCallback, useMemo } from 'react';
import { Header } from '@/components/Header';
import { StockSearch } from '@/components/StockSearch';
import { AlgorithmSelector } from '@/components/AlgorithmSelector';
import { StockOverview } from '@/components/StockOverview';
import { StockChart } from '@/components/StockChart';
import { TechnicalIndicatorsPanel } from '@/components/TechnicalIndicatorsPanel';
import { PredictionResults } from '@/components/PredictionResults';
import { RunPredictionButton } from '@/components/RunPredictionButton';
import {
  StockData,
  PriceDataPoint,
  TechnicalIndicators,
  PredictionResult,
  AlgorithmType,
  ALGORITHMS,
} from '@/types/stock';
import {
  generatePriceHistory,
  generateTechnicalIndicators,
  generatePrediction,
  addPredictionsToHistory,
} from '@/lib/mockData';
import { toast } from 'sonner';

const Index = () => {
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<AlgorithmType[]>(['LSTM', 'GRU', 'Transformer']);
  const [priceHistory, setPriceHistory] = useState<PriceDataPoint[]>([]);
  const [technicalIndicators, setTechnicalIndicators] = useState<TechnicalIndicators | null>(null);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chartData, setChartData] = useState<PriceDataPoint[]>([]);

  const handleSelectStock = useCallback((stock: StockData) => {
    setSelectedStock(stock);
    const history = generatePriceHistory(stock.price);
    setPriceHistory(history);
    setChartData(history);
    setTechnicalIndicators(generateTechnicalIndicators(history));
    setPredictions([]);
    toast.success(`Selected ${stock.symbol}`, {
      description: `${stock.name} loaded successfully`,
    });
  }, []);

  const handleToggleAlgorithm = useCallback((algorithm: AlgorithmType) => {
    setSelectedAlgorithms((prev) =>
      prev.includes(algorithm)
        ? prev.filter((a) => a !== algorithm)
        : [...prev, algorithm]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedAlgorithms(ALGORITHMS.map((a) => a.id));
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedAlgorithms([]);
  }, []);

  const handleRunPrediction = useCallback(async () => {
    if (!selectedStock || selectedAlgorithms.length === 0) return;

    setIsLoading(true);
    setPredictions([]);

    // Simulate async processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newPredictions = selectedAlgorithms.map((algorithm) =>
      generatePrediction(algorithm, selectedStock.price, priceHistory)
    );

    setPredictions(newPredictions);
    setChartData(addPredictionsToHistory(priceHistory, newPredictions));
    setIsLoading(false);

    const avgConfidence = newPredictions.reduce((a, b) => a + b.confidence, 0) / newPredictions.length;
    toast.success('Predictions Generated!', {
      description: `${newPredictions.length} models analyzed with ${(avgConfidence * 100).toFixed(1)}% avg confidence`,
    });
  }, [selectedStock, selectedAlgorithms, priceHistory]);

  const canRunPrediction = selectedStock && selectedAlgorithms.length > 0;

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <StockSearch
              selectedStock={selectedStock}
              onSelectStock={handleSelectStock}
            />
            <AlgorithmSelector
              selectedAlgorithms={selectedAlgorithms}
              onToggleAlgorithm={handleToggleAlgorithm}
              onSelectAll={handleSelectAll}
              onClearAll={handleClearAll}
            />
            <RunPredictionButton
              onClick={handleRunPrediction}
              disabled={!canRunPrediction}
              isLoading={isLoading}
              selectedCount={selectedAlgorithms.length}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-4">
            {selectedStock ? (
              <>
                <StockOverview stock={selectedStock} />
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                  <div className="xl:col-span-2">
                    <StockChart data={chartData} currentPrice={selectedStock.price} />
                  </div>
                  <div className="xl:col-span-1">
                    {technicalIndicators && (
                      <TechnicalIndicatorsPanel indicators={technicalIndicators} />
                    )}
                  </div>
                </div>
                <PredictionResults predictions={predictions} isLoading={isLoading} />
              </>
            ) : (
              <div className="glass-card p-12 flex flex-col items-center justify-center min-h-[500px] text-center">
                <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center mb-6 opacity-50">
                  <svg className="w-12 h-12 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2">Welcome to StockPredict AI</h2>
                <p className="text-muted-foreground max-w-md mb-6">
                  Select a stock from the left panel to begin real-time price prediction using advanced machine learning algorithms.
                </p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-secondary/30 border border-border/30">
                    <p className="text-2xl font-bold text-primary">10+</p>
                    <p className="text-xs text-muted-foreground">ML Algorithms</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/30 border border-border/30">
                    <p className="text-2xl font-bold text-success">Real-Time</p>
                    <p className="text-xs text-muted-foreground">Analysis</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/30 border border-border/30">
                    <p className="text-2xl font-bold text-accent">95%+</p>
                    <p className="text-xs text-muted-foreground">Confidence</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
