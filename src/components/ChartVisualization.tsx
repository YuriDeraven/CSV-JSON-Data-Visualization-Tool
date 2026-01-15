'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon, Settings, Download } from 'lucide-react';

interface ChartVisualizationProps {
  data: any[];
  fileName: string;
}

type ChartType = 'bar' | 'line' | 'pie';

interface ChartConfig {
  type: ChartType;
  xAxis: string;
  yAxis: string[];
  groupBy?: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C'];

export default function ChartVisualization({ data, fileName }: ChartVisualizationProps) {
  const [chartConfig, setChartConfig] = useState<ChartConfig>({
    type: 'bar',
    xAxis: '',
    yAxis: [],
    groupBy: undefined
  });

  // Get column names and their types
  const columns = useMemo(() => {
    if (data.length === 0) return { names: [], types: {} };
    
    const names = Object.keys(data[0]);
    const types: Record<string, string> = {};
    
    names.forEach(col => {
      const sampleValues = data.slice(0, 10).map(row => row[col]);
      const hasNumbers = sampleValues.some(val => typeof val === 'number');
      const hasDates = sampleValues.some(val => {
        if (typeof val !== 'string') return false;
        const date = new Date(val);
        return !isNaN(date.getTime()) && val.match(/\d{4}-\d{2}-\d{2}|\d{2}\/\d{2}\/\d{4}/);
      });
      
      if (hasNumbers) {
        types[col] = 'number';
      } else if (hasDates) {
        types[col] = 'date';
      } else {
        types[col] = 'text';
      }
    });
    
    return { names, types };
  }, [data]);

  // Get suitable columns for different chart roles
  const categoricalColumns = useMemo(() => {
    return columns.names.filter(col => columns.types[col] === 'text');
  }, [columns]);

  const numericColumns = useMemo(() => {
    return columns.names.filter(col => columns.types[col] === 'number');
  }, [columns]);

  // Process data for charts
  const chartData = useMemo(() => {
    if (!chartConfig.xAxis || chartConfig.yAxis.length === 0) return [];

    if (chartConfig.type === 'pie') {
      // For pie charts, aggregate data by the categorical column
      const aggregated: Record<string, number> = {};
      const yAxis = chartConfig.yAxis[0]; // Pie charts use only one Y axis
      
      data.forEach(row => {
        const key = String(row[chartConfig.xAxis] || 'Unknown');
        const value = Number(row[yAxis]) || 0;
        aggregated[key] = (aggregated[key] || 0) + value;
      });

      return Object.entries(aggregated).map(([name, value]) => ({
        name,
        value
      }));
    } else {
      // For bar and line charts, use data as-is
      return data.map(row => {
        const processedRow: any = {};
        processedRow[chartConfig.xAxis] = row[chartConfig.xAxis];
        
        chartConfig.yAxis.forEach(yAxis => {
          processedRow[yAxis] = Number(row[yAxis]) || 0;
        });
        
        return processedRow;
      });
    }
  }, [data, chartConfig]);

  const handleChartTypeChange = (type: ChartType) => {
    setChartConfig(prev => ({ ...prev, type }));
  };

  const handleXAxisChange = (xAxis: string) => {
    setChartConfig(prev => ({ ...prev, xAxis }));
  };

  const handleYAxisChange = (yAxis: string) => {
    setChartConfig(prev => ({
      ...prev,
      yAxis: prev.yAxis.includes(yAxis) 
        ? prev.yAxis.filter(col => col !== yAxis)
        : [...prev.yAxis, yAxis]
    }));
  };

  const canRenderChart = chartConfig.xAxis && chartConfig.yAxis.length > 0;

  const renderChart = () => {
    if (!canRenderChart) return null;

    const commonProps = {
      data: chartData,
      margin: { top: 5, right: 30, left: 20, bottom: 5 }
    };

    switch (chartConfig.type) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chartConfig.xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              {chartConfig.yAxis.map((yAxis, index) => (
                <Bar 
                  key={yAxis} 
                  dataKey={yAxis} 
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chartConfig.xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              {chartConfig.yAxis.map((yAxis, index) => (
                <Line 
                  key={yAxis} 
                  type="monotone" 
                  dataKey={yAxis} 
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  if (data.length === 0) {
    return null;
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Chart Visualization: {fileName}
          </CardTitle>
          {canRenderChart && (
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Chart
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Chart Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <h3 className="text-lg font-medium">Chart Configuration</h3>
            </div>

            {/* Chart Type Selection */}
            <div className="grid grid-cols-3 gap-4">
              <Button
                variant={chartConfig.type === 'bar' ? 'default' : 'outline'}
                onClick={() => handleChartTypeChange('bar')}
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Bar Chart
              </Button>
              <Button
                variant={chartConfig.type === 'line' ? 'default' : 'outline'}
                onClick={() => handleChartTypeChange('line')}
                className="flex items-center gap-2"
              >
                <LineChartIcon className="h-4 w-4" />
                Line Chart
              </Button>
              <Button
                variant={chartConfig.type === 'pie' ? 'default' : 'outline'}
                onClick={() => handleChartTypeChange('pie')}
                className="flex items-center gap-2"
              >
                <PieChartIcon className="h-4 w-4" />
                Pie Chart
              </Button>
            </div>

            <Separator />

            {/* Axis Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* X-Axis Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {chartConfig.type === 'pie' ? 'Category' : 'X-Axis'}
                </label>
                <Select 
                  value={chartConfig.xAxis || undefined} 
                  onValueChange={handleXAxisChange}
                  disabled={columns.names.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {((chartConfig.type === 'pie' ? categoricalColumns : columns.names).length > 0 ? 
                      (chartConfig.type === 'pie' ? categoricalColumns : columns.names) : 
                      columns.names
                    ).map(col => (
                      <SelectItem key={col} value={col}>
                        {col} ({columns.types[col]})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Y-Axis Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {chartConfig.type === 'pie' ? 'Value' : 'Y-Axis'}
                </label>
                <div className="space-y-2">
                  {((chartConfig.type === 'pie' ? numericColumns : columns.names).length > 0 ? 
                    (chartConfig.type === 'pie' ? numericColumns : columns.names) : 
                    columns.names
                  ).map(col => (
                    <div key={col} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`yaxis-${col}`}
                        checked={chartConfig.yAxis.includes(col)}
                        onChange={() => handleYAxisChange(col)}
                        className="rounded"
                      />
                      <label 
                        htmlFor={`yaxis-${col}`}
                        className="text-sm cursor-pointer flex items-center gap-2"
                      >
                        {col}
                        <Badge variant="outline" className="text-xs">
                          {columns.types[col]}
                        </Badge>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Validation Messages */}
            {!canRenderChart && (
              <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-md">
                Please select a {chartConfig.type === 'pie' ? 'category and value' : 'X-axis and Y-axis'} to generate the chart.
              </div>
            )}
          </div>

          <Separator />

          {/* Chart Display */}
          {canRenderChart && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Chart Preview</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {chartConfig.type.charAt(0).toUpperCase() + chartConfig.type.slice(1)} Chart
                  </Badge>
                  <Badge variant="outline">
                    {chartData.length} data points
                  </Badge>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border">
                {renderChart()}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}