import React, { useRef, useState } from "react";
import toast from "react-hot-toast";

/**
 * DownloadReport Component
 * 
 * Wraps children in a container that can be captured as a PDF report.
 * jsPDF and html2canvas are dynamically imported only when the user
 * clicks "Download" to keep the initial bundle small.
 * 
 * @param {Object} props
 * @param {string} props.title - Report title
 * @param {React.ReactNode} props.children - Content to render in the report
 * @param {string} props.subtitle - Optional subtitle
 * @param {string} props.buttonText - Custom button text
 * @param {string} props.fileName - Custom filename
 * @param {boolean} props.hideButton - Hide the download button
 * @param {string} props.className - Additional CSS classes
 */
const DownloadReport = ({
  title = "Report",
  subtitle,
  children,
  buttonText = "Download PDF",
  fileName,
  hideButton = false,
  className = "",
}) => {
  const contentRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current) {
      toast.error("Report content not found");
      return;
    }

    setDownloading(true);
    try {
      // Dynamically import heavy PDF libraries only when user clicks download
      const [jspdfModule, html2canvasModule] = await Promise.all([
        import("jspdf"),
        import("html2canvas"),
      ]);

      const { jsPDF } = jspdfModule;
      const html2canvas = html2canvasModule.default;

      const element = contentRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const usableWidth = pdfWidth - margin * 2;
      const imgHeight = (canvas.height * usableWidth) / canvas.width;
      const pageHeight = pdfHeight - margin * 2;

      let remainingHeight = imgHeight;
      let position = margin;

      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 0);
      pdf.text(title, pdfWidth / 2, position, { align: "center" });
      position += 7;

      if (subtitle) {
        pdf.setFontSize(9);
        pdf.setTextColor(100, 100, 100);
        pdf.text(subtitle, pdfWidth / 2, position, { align: "center" });
        position += 5;
      }

      pdf.addImage(imgData, "PNG", margin, position, usableWidth, remainingHeight);
      remainingHeight -= pageHeight;

      while (remainingHeight > 0) {
        pdf.addPage();
        const offset = imgHeight - remainingHeight;
        pdf.addImage(imgData, "PNG", margin, margin - offset, usableWidth, imgHeight);
        remainingHeight -= pageHeight;
      }

      const safeFileName = (fileName || title)
        .replace(/[^a-zA-Z0-9]/g, "_")
        .toLowerCase()
        .substring(0, 50);

      pdf.save(`${safeFileName}_${new Date().toISOString().split("T")[0]}.pdf`);
      toast.success("Report downloaded successfully!");
    } catch (err) {
      console.error("PDF generation error:", err);
      toast.error("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {!hideButton && (
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="no-print inline-flex items-center gap-2 px-4 py-2 mb-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
        >
          {downloading ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating PDF...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {buttonText}
            </>
          )}
        </button>
      )}

      <div ref={contentRef} className="bg-white rounded-lg p-6 print:block">
        <div className="text-center mb-6 border-b-2 border-gray-200 pb-4">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
};

export default DownloadReport;
