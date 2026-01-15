'use client';

import React, { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, BarChart3, FileText, Trash2 } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import DataPreview from '@/components/DataPreview';
import ChartVisualization from '@/components/ChartVisualization';

export default function DataVisualizationTool() {
  const [data, setData] = useState<any[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleDataLoaded = (loadedData: any[], loadedFileName: string) => {
    setData(loadedData);
    setFileName(loadedFileName);
    setError('');
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const clearData = () => {
    setData([]);
    setFileName('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center gap-2">
            <BarChart3 className="h-8 w-8 text-primary" />
            CSV/JSON Data Visualization Tool
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform your raw data into beautiful, interactive charts. Upload CSV or JSON files and 
            instantly generate professional visualizations for your reports and presentations.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Main Content */}
        {!data.length ? (
          // Initial upload state
          <div className="space-y-6">
            <FileUpload onDataLoaded={handleDataLoaded} onError={handleError} />
            
            {/* Features Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-medium">Multiple Formats</h3>
                    <p className="text-sm text-muted-foreground">
                      Support for CSV and JSON files with automatic data type detection
                    </p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <BarChart3 className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-medium">Interactive Charts</h3>
                    <p className="text-sm text-muted-foreground">
                      Create bar, line, and pie charts with customizable configurations
                    </p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Trash2 className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-medium">Privacy First</h3>
                    <p className="text-sm text-muted-foreground">
                      All data processing happens locally in your browser - no server uploads
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          // Data loaded state
          <Tabs defaultValue="preview" className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <TabsList>
                <TabsTrigger value="preview">Data Preview</TabsTrigger>
                <TabsTrigger value="charts">Create Charts</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  {fileName}
                </Badge>
                <Badge variant="secondary">
                  {data.length} rows
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearData}
                  className="flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear Data
                </Button>
              </div>
            </div>

            <TabsContent value="preview" className="space-y-4">
              <DataPreview data={data} fileName={fileName} />
            </TabsContent>

            <TabsContent value="charts" className="space-y-4">
              <ChartVisualization data={data} fileName={fileName} />
            </TabsContent>
          </Tabs>
        )}

        {/* Footer */}
        <div className="text-center py-8 border-t">
          <p className="text-sm text-muted-foreground">
            A zero-cost data visualization tool built with Next.js, TypeScript, and Recharts.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Your data never leaves your browser - all processing happens locally.
          </p>
        </div>
      </div>
    </div>
  );
}