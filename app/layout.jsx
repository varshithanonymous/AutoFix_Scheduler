import "./globals.css";

export const metadata = { 
  title: "AutoFix Scheduler | Local Auto Repair Shop",
  description: "AutoFix Scheduler is your trusted local auto repair shop offering oil changes, brake repair, engine diagnostics, vehicle inspections, and more. Book online today!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}