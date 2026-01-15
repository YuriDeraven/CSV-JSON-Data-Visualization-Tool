# CSV/JSON Data Visualization Tool by Raven Tech

A modern, zero-cost data visualization tool built with Next.js 15, TypeScript, and Recharts. Transform your raw CSV and JSON data into beautiful, interactive charts instantly.

## 🚀 Features

- **File Upload Support**: Drag-and-drop or browse to upload CSV and JSON files
- **Data Preview**: View your data in a sortable, paginated table format
- **Interactive Charts**: Create bar, line, and pie charts with customizable configurations
- **Smart Data Detection**: Automatically detects data types (numeric, text, date)
- **Privacy First**: All processing happens locally in your browser - no server uploads required
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Visualization**: Instant chart generation as you configure your settings

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Data Processing**: Papa Parse (CSV), Native JSON parsing
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── FileUpload.tsx        # File upload component
│   ├── DataPreview.tsx       # Data table preview
│   └── ChartVisualization.tsx # Chart configuration and display
└── lib/
    └── utils.ts              # Utility functions
```

## 🎯 How to Use

1. **Upload Your Data**: 
   - Click "Choose a file" or drag and drop your CSV/JSON file
   - Supported formats: `.csv`, `.json`

2. **Preview Your Data**:
   - View uploaded data in a table format
   - See column types and data summary
   - Paginate through large datasets

3. **Create Charts**:
   - Select chart type (Bar, Line, or Pie)
   - Choose X-axis and Y-axis columns
   - Configure multiple Y-axis values for comparison
   - Instantly see your chart update

## 📊 Supported Chart Types

### Bar Chart
- Compare values across categories
- Support for multiple data series
- Color-coded legend

### Line Chart
- Show trends over time
- Multiple data series support
- Smooth line rendering

### Pie Chart
- Show proportional data
- Percentage labels
- Automatic color assignment

## 🔧 Data Format Requirements

### CSV Files
- First row must contain column headers
- Data rows should follow header structure
- Automatic type detection for numbers and dates

### JSON Files
- Array of objects with consistent keys
- Each object represents a data row
- Keys become column headers

## 🌟 Key Features

### Smart Data Processing
- Automatic data type detection
- Handles missing values gracefully
- Trims whitespace from CSV data
- Validates JSON structure

### User Experience
- Drag-and-drop file upload
- Real-time chart updates
- Responsive design for all devices
- Error handling with helpful messages

### Privacy & Security
- Client-side processing only
- No data uploaded to servers
- Files processed in browser memory
- Zero data retention

## 📱 Sample Data

The project includes sample data files for testing:

- `public/sample-sales-data.csv` - Monthly sales data
- `public/sample-product-data.json` - Product inventory data

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to `http://localhost:3000`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding New Chart Types
Extend the `ChartVisualization.tsx` component to support additional chart types from Recharts.

### Styling
Modify Tailwind CSS classes in components to customize the appearance.

### Data Processing
Enhance parsing logic in `FileUpload.tsx` for additional data formats or validation rules.

## 🤝 Contributing

This is a demonstration project showcasing modern web development practices. Feel free to extend it with new features or improvements.

## 📄 License

This project is open source and available under the MIT License.

Built with ❤️ for the developer community. Raven Technology🚀
