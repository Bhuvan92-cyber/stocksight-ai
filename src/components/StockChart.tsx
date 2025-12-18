import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { PriceDataPoint } from '@/types/stock';

interface StockChartProps {
  data: PriceDataPoint[];
  currentPrice: number;
}

export function StockChart({ data, currentPrice }: StockChartProps) {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      date: point.date,
      price: point.close || point.predicted,
      predicted: point.predicted,
      upperBand: point.upperBand,
      lowerBand: point.lowerBand,
      isPredicted: !!point.predicted && !point.close,
    }));
  }, [data]);

  const minPrice = Math.min(...chartData.map((d) => d.lowerBand || d.price || Infinity));
  const maxPrice = Math.max(...chartData.map((d) => d.upperBand || d.price || 0));
  const padding = (maxPrice - minPrice) * 0.1;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card p-3 border border-border/50">
          <p className="text-xs text-muted-foreground mb-1">{label}</p>
          {data.isPredicted ? (
            <p className="font-mono text-accent font-semibold">
              Predicted: ${data.predicted?.toFixed(2)}
            </p>
          ) : (
            <>
              <p className="font-mono text-primary font-semibold">
                ${data.price?.toFixed(2)}
              </p>
              {data.upperBand && (
                <div className="text-xs text-muted-foreground mt-1">
                  <p>Upper Band: ${data.upperBand.toFixed(2)}</p>
                  <p>Lower Band: ${data.lowerBand?.toFixed(2)}</p>
                </div>
              )}
            </>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-4 slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Price History & Prediction</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Historical</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Predicted</span>
          </div>
        </div>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(265, 80%, 60%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(265, 80%, 60%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="bandGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(215, 20%, 55%)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="hsl(215, 20%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 40%, 18%)" />
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
              tickLine={{ stroke: 'hsl(222, 40%, 18%)' }}
              axisLine={{ stroke: 'hsl(222, 40%, 18%)' }}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
            />
            <YAxis
              domain={[minPrice - padding, maxPrice + padding]}
              tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
              tickLine={{ stroke: 'hsl(222, 40%, 18%)' }}
              axisLine={{ stroke: 'hsl(222, 40%, 18%)' }}
              tickFormatter={(value) => `$${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={currentPrice}
              stroke="hsl(38, 92%, 50%)"
              strokeDasharray="5 5"
              strokeWidth={1}
            />
            <Area
              type="monotone"
              dataKey="upperBand"
              stroke="transparent"
              fill="url(#bandGradient)"
            />
            <Area
              type="monotone"
              dataKey="lowerBand"
              stroke="transparent"
              fill="transparent"
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(173, 80%, 50%)"
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="hsl(265, 80%, 60%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#predictedGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
