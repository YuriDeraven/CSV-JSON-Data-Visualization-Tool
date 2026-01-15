'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Database, Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react';

interface DataPreviewProps {
  data: any[];
  fileName: string;
}

export default function DataPreview({ data, fileName }: DataPreviewProps) {
  const [showAllRows, setShowAllRows] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Get column names from the first row
  const columns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  // Calculate data types for each column
  const columnTypes = useMemo(() => {
    if (data.length === 0) return {};
    
    const types: Record<string, string> = {};
    columns.forEach(col => {
      const sampleValues = data.slice(0, 5).map(row => row[col]);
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
    
    return types;
  }, [data, columns]);

  // Paginate data
  const paginatedData = useMemo(() => {
    if (showAllRows) return data;
    
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, showAllRows, currentPage]);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const formatCellValue = (value: any, column: string) => {
    if (value === null || value === undefined) return '-';
    
    if (columnTypes[column] === 'number') {
      return typeof value === 'number' ? value.toLocaleString() : value;
    }
    
    if (columnTypes[column] === 'date') {
      try {
        const date = new Date(value);
        if (!isNaN(date.getTime())) {
          return date.toLocaleDateString();
        }
      } catch (e) {
        // Fall back to original value
      }
    }
    
    return String(value);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'number': return 'bg-blue-100 text-blue-800';
      case 'date': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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
            <Database className="h-5 w-5" />
            Data Preview: {fileName}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {data.length} rows
            </Badge>
            <Badge variant="outline">
              {columns.length} columns
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Column Information */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700">Columns & Types</h4>
            <div className="flex flex-wrap gap-2">
              {columns.map(column => (
                <Badge 
                  key={column} 
                  variant="secondary" 
                  className={getTypeColor(columnTypes[column])}
                >
                  {column} ({columnTypes[column]})
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Data Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-700">Data Table</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllRows(!showAllRows)}
                className="flex items-center gap-2"
              >
                {showAllRows ? (
                  <>
                    <EyeOff className="h-4 w-4" />
                    Show {rowsPerPage} per page
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Show all rows
                  </>
                )}
              </Button>
            </div>

            <ScrollArea className="h-96 rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    {columns.map(column => (
                      <TableHead key={column} className="min-w-[120px]">
                        {column}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {showAllRows ? index + 1 : (currentPage - 1) * rowsPerPage + index + 1}
                      </TableCell>
                      {columns.map(column => (
                        <TableCell key={column} className="max-w-[200px] truncate">
                          {formatCellValue(row[column], column)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>

            {/* Pagination */}
            {!showAllRows && totalPages > 1 && (
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, data.length)} of {data.length} rows
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Data Summary */}
          <Separator />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{data.length}</div>
              <div className="text-sm text-gray-600">Total Rows</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{columns.length}</div>
              <div className="text-sm text-gray-600">Total Columns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Object.values(columnTypes).filter(type => type === 'number').length}
              </div>
              <div className="text-sm text-gray-600">Numeric Columns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Object.values(columnTypes).filter(type => type === 'date').length}
              </div>
              <div className="text-sm text-gray-600">Date Columns</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}