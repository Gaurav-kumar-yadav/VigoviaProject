// src/App.js
import React, { useState, useRef } from 'react';
import html2pdf from 'html2pdf.js';
import ItineraryForm from './components/ItineraryForm';
import PDFPreview from './components/PDFPreview'; // This will be the component used for PDF generation

function App() {
  const [itineraryData, setItineraryData] = useState(null); // State to hold all form data
  const pdfContentRef = useRef(); // Ref for the PDFPreview component

  // This function will be called from ItineraryForm with all the collected data
  const handleGenerateItinerary = (data) => {
    setItineraryData(data); // Set the data to display in PDFPreview
  };

  const generatePdf = async () => {
    if (!itineraryData) {
      alert("Please fill out the form and generate the itinerary first!");
      return;
    }

    const element = pdfContentRef.current; // The component to convert
    if (!element) {
      console.error("PDF content element not found.");
      return;
    }

    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right
      filename: 'vigovia-itinerary.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 }, // Higher scale for better resolution
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
      console.log("PDF generated successfully!");
      // Optionally reset form or show a success message
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Check console for details.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      <main className="container mx-auto p-4 md:p-8">
        {/* Render the form for user input */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Vigovia Itinerary Builder
        </h1>
        <ItineraryForm onGenerate={handleGenerateItinerary} />

        {/* If itineraryData is available, show the "Generate PDF" button */}
        {itineraryData && (
          <div className="mt-8 text-center">
            <button
              onClick={generatePdf}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 ease-in-out"
            >
              Download Itinerary as PDF
            </button>
          </div>
        )}

        {/* This div will hold the content for PDF generation, hidden from view */}
        {itineraryData && (
          <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
            <PDFPreview ref={pdfContentRef} data={itineraryData} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;