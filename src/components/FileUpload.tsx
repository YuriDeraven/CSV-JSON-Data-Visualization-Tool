'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';

interface FileUploadProps {
  onDataLoaded: (data: any[], fileName: string) => void;
  onError: (error: string) => void;
}

export default function FileUpload({ onDataLoaded, onError }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const processFile = async (file: File) => {
    setIsProcessing(true);
    setUploadStatus('idle');

    try {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      
      if (!['csv', 'json'].includes(fileExtension || '')) {
        throw new Error('Please upload a CSV or JSON file');
      }

      const text = await file.text();
      let parsedData: any[] = [];

      if (fileExtension === 'csv') {
        // Dynamic import for papaparse
        const Papa = (await import('papaparse')).default;
        
        const result = Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          dynamicTyping: true,
          transformHeader: (header: string) => header.trim(),
          transform: (value: string) => {
            // Trim whitespace from values
            return typeof value === 'string' ? value.trim() : value;
          }
        });

        if (result.errors.length > 0) {
          throw new Error(`CSV parsing error: ${result.errors[0].message}`);
        }

        parsedData = result.data;
      } else if (fileExtension === 'json') {
        try {
          const jsonData = JSON.parse(text);
          
          if (Array.isArray(jsonData)) {
            parsedData = jsonData;
          } else if (typeof jsonData === 'object' && jsonData !== null) {
            // If it's a single object, wrap it in an array
            parsedData = [jsonData];
          } else {
            throw new Error('JSON must contain an array or object');
          }
        } catch (jsonError) {
          throw new Error('Invalid JSON format');
        }
      }

      if (parsedData.length === 0) {
        throw new Error('No data found in the file');
      }

      // Validate data structure
      const firstRow = parsedData[0];
      if (typeof firstRow !== 'object' || firstRow === null) {
        throw new Error('Data must be in object format with key-value pairs');
      }

      setUploadStatus('success');
      onDataLoaded(parsedData, file.name);
      
      // Reset status after 3 seconds
      setTimeout(() => setUploadStatus('idle'), 3000);
      
    } catch (error) {
      setUploadStatus('error');
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      onError(errorMessage);
      
      // Reset status after 5 seconds
      setTimeout(() => setUploadStatus('idle'), 5000);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Data File
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* File Input */}
          <div className="space-y-2">
            <Label htmlFor="file-input">Choose a file</Label>
            <Input
              id="file-input"
              type="file"
              accept=".csv,.json"
              onChange={handleFileSelect}
              disabled={isProcessing}
              className="cursor-pointer"
            />
          </div>

          {/* Drag and Drop Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragging
                ? 'border-primary bg-primary/5'
                : 'border-gray-300 hover:border-gray-400'
            } ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">
              Drag and drop your file here
            </p>
            <p className="text-sm text-gray-500">
              or click the button above to browse
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Supports CSV and JSON files
            </p>
          </div>

          {/* Status Messages */}
          {uploadStatus === 'success' && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                File uploaded and processed successfully!
              </AlertDescription>
            </Alert>
          )}

          {uploadStatus === 'error' && (
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                Error processing file. Please check the file format and try again.
              </AlertDescription>
            </Alert>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="flex items-center justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span className="ml-2 text-sm text-gray-600">Processing file...</span>
            </div>
          )}

          {/* File Format Info */}
          <div className="text-xs text-gray-500 space-y-1">
            <p><strong>CSV:</strong> Comma-separated values with headers in the first row</p>
            <p><strong>JSON:</strong> Array of objects or single object with consistent keys</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}