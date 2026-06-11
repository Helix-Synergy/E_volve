import React, { useState, useEffect, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure pdfjs worker to load via unpkg CDN (bypasses static host MIME type errors for .mjs files)
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Page wrapper for HTMLFlipBook
const PageWrapper = React.forwardRef(({ pageNumber, width }, ref) => {
  return (
    <div ref={ref} className="bg-white border shadow-md flex justify-center items-center overflow-hidden">
      <Page 
        pageNumber={pageNumber} 
        width={width}
        renderAnnotationLayer={false}
        renderTextLayer={false}
        devicePixelRatio={1}
      />
    </div>
  );
});

PageWrapper.displayName = 'PageWrapper';

// Define options outside the component to prevent re-renders from destroying the PDF worker
const pdfOptions = {
  cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/cmaps/`,
  cMapPacked: true,
  standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/standard_fonts/`,
  wasmUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/wasm/`
};

const FlipbookViewer = ({ pdfUrl }) => {
  const [numPages, setNumPages] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // Responsive book sizing
  const bookWidth = windowWidth < 768 ? 300 : 450;
  const bookHeight = windowWidth < 768 ? 425 : 636;

  if (!pdfUrl) {
    return <div className="text-center p-10 text-gray-500">No Magazine Selected</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[600px] bg-slate-900 p-4 rounded-xl shadow-2xl relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <Document
        file={pdfUrl}
        options={pdfOptions}
        onLoadSuccess={onDocumentLoadSuccess}
        loading={<div className="text-white animate-pulse">Loading Magazine...</div>}
        error={<div className="text-red-400">Failed to load PDF file.</div>}
        className="z-10 relative"
      >
        {numPages && (
          <HTMLFlipBook
            width={bookWidth}
            height={bookHeight}
            size="fixed"
            minWidth={300}
            maxWidth={500}
            minHeight={400}
            maxHeight={700}
            showCover={true}
            mobileScrollSupport={true}
            className="shadow-2xl mx-auto"
            style={{ margin: '0 auto' }}
          >
            {Array.from(new Array(numPages), (el, index) => (
              <PageWrapper key={`page_${index + 1}`} pageNumber={index + 1} width={bookWidth} />
            ))}
          </HTMLFlipBook>
        )}
      </Document>
      
      {numPages && (
        <div className="mt-8 text-slate-400 text-sm z-10 flex gap-4">
          <span className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-slate-800 rounded">←</kbd> Prev
          </span>
          <span className="flex items-center gap-2">
            Next <kbd className="px-2 py-1 bg-slate-800 rounded">→</kbd>
          </span>
          <span className="ml-4">Swipe to turn pages</span>
        </div>
      )}
    </div>
  );
};

export default FlipbookViewer;
