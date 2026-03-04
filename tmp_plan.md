# Implementation Plan: Phase 8 - PDF Report Generation

## Goal Description
The objective is to allow the user to instantly download their PCOS Health Insights Dashboard as a highly-formatted, professional PDF report. This allows users to save their results or easily share them with medical professionals.

## Proposed Architecture

To achieve clean, styled PDF generation directly from the browser (without breaking the Next.js Tailwind styles), we will utilize a reliable print-to-PDF approach rather than a heavy backend generator.

We will install and use the `react-to-print` library.

### 1. New Dependency
- Install `react-to-print` via npm. 

### 2. PDF Report Component (`src/components/dashboard/pdf-report.tsx`)
We need a component that explicitly structures the data for a standard A4 printable page, hiding unnecessary web UI elements (like buttons or dark mode toggles) and utilizing strict black-on-white high-contrast typography for printers.

#### [NEW] [pdf-report.tsx](file:///c:/Users/shahi/OneDrive/Desktop/swa/src/components/dashboard/pdf-report.tsx)
- Create a `ReportDocument` class/component that accepts the `riskScore`, `bmi`, and user inputs as props.
- Style it using Tailwind with the `@print` modifier to ensure it strictly renders on standard paper bounds without overflowing.

### 3. Dashboard Integration (`src/app/dashboard/page.tsx`)
#### [MODIFY] [Dashboard](file:///c:/Users/shahi/OneDrive/Desktop/swa/src/app/dashboard/page.tsx)
- Wrap the main dashboard content in a `div` referenced by React `useRef`.
- Map the existing "Export Report" button to trigger the `useReactToPrint` hook targeting that specific ref.
- When clicked, this will pop open the native browser Print dialog, allowing the user to "Save as PDF", capturing all the beautiful Recharts and Risk Meters perfectly.

## Verification Plan
### Manual Verification
1. Run `npm run dev`.
2. Navigate to the Dashboard containing a generated risk score.
3. Click "Export Report".
4. Ensure the browser print dialog opens.
5. Verify the preview correctly renders the colors, charts, and hides any interactive buttons.
