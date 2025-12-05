import React, { useRef, useState } from 'react';
import { TicketData } from '../types';
import { CheckCircle, Download, Share2, Bus, FileText, Image as ImageIcon, ChevronDown, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface TicketProps {
  data: TicketData;
  onHome: () => void;
}

export const Ticket: React.FC<TicketProps> = ({ data, onHome }) => {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate QR data string
  const qrData = JSON.stringify({
    id: data.bookingId,
    p: data.passenger.name,
    s: data.seats,
    bus: data.bus.name
  });
  
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}&color=0f172a`;

  const handleDownloadImage = async () => {
    if (!ticketRef.current) return;
    setIsGenerating(true);
    setShowDownloadOptions(false);

    try {
      const canvas = await html2canvas(ticketRef.current, {
        useCORS: true,
        scale: 2, // Higher quality
        backgroundColor: null // Transparent background if possible, or matches theme
      });
      
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `Ticket-${data.bookingId}.png`;
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate ticket image.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    setIsGenerating(true);
    setShowDownloadOptions(false);

    try {
      const canvas = await html2canvas(ticketRef.current, {
        useCORS: true,
        scale: 2
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      // Add title
      pdf.setFontSize(18);
      pdf.text("Voyage Bus Ticket", 10, 15);
      
      pdf.addImage(imgData, 'PNG', 0, 25, pdfWidth, pdfHeight);
      pdf.save(`Ticket-${data.bookingId}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate ticket PDF.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 pb-20">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-4 animate-bounce">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Booking Confirmed!</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Your ticket has been sent to {data.passenger.email}</p>
      </div>

      {/* Ticket Container to Capture */}
      <div ref={ticketRef} className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden relative transition-colors duration-300">
        {/* Decorative Circles for Ticket Cut effect */}
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-slate-50 dark:bg-slate-950 rounded-full transition-colors duration-300 z-20"></div>
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-slate-50 dark:bg-slate-950 rounded-full transition-colors duration-300 z-20"></div>

        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 dark:from-indigo-700 dark:to-violet-800 p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-indigo-200 text-sm font-medium mb-1">Bus Operator</p>
              <h3 className="text-2xl font-bold">{data.bus.name}</h3>
              <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-xs backdrop-blur-sm">
                {data.bus.type}
              </span>
            </div>
            <div className="text-right">
              <p className="text-indigo-200 text-sm font-medium mb-1">Booking ID</p>
              <h3 className="text-xl font-mono">{data.bookingId}</h3>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 bg-white dark:bg-slate-800 transition-colors duration-300">
            {/* Dashed Line */}
            <div className="absolute top-0 left-8 right-8 border-t-2 border-dashed border-slate-200 dark:border-slate-600"></div>

            <div className="md:col-span-2 space-y-6 pt-6">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">From</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{data.bus.source}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{data.bus.departureTime}</p>
                    </div>
                    <div className="flex-1 px-4 flex flex-col items-center">
                         <div className="w-full border-t border-slate-300 dark:border-slate-600 relative top-3"></div>
                         <Bus className="h-6 w-6 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 px-1 relative z-10 transition-colors" />
                         <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">{data.bus.duration}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">To</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{data.bus.destination}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{data.bus.arrivalTime}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl transition-colors">
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase">Passenger</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-200">{data.passenger.name}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase">Seat No(s)</p>
                        <p className="font-semibold text-indigo-600 dark:text-indigo-400">{data.seats.join(', ')}</p>
                    </div>
                     <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase">Date</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-200">{data.date}</p>
                    </div>
                     <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase">Amount Paid</p>
                        <p className="font-semibold text-green-600 dark:text-green-400">₹{data.totalAmount}</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-700 pt-6 md:pt-0 pl-0 md:pl-8">
                <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 mb-4 transition-colors shadow-sm">
                  <img 
                    src={qrUrl}
                    alt={`QR Code for Booking ${data.bookingId}`}
                    crossOrigin="anonymous" 
                    className="w-32 h-32 object-contain"
                  />
                </div>
                <p className="text-xs text-slate-400 dark:text-slate-500 text-center">Scan to verify ticket</p>
                <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-1">{data.bookingId}</p>
            </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
        <div className="relative">
          <button 
              onClick={() => setShowDownloadOptions(!showDownloadOptions)} 
              disabled={isGenerating}
              className="flex items-center px-6 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium min-w-[160px] justify-center"
          >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Download
              <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
          </button>

          {showDownloadOptions && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-30 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <button 
                onClick={handleDownloadPDF}
                className="w-full text-left px-4 py-3 flex items-center text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <FileText className="w-4 h-4 mr-3 text-red-500" />
                Save as PDF
              </button>
              <div className="h-px bg-slate-100 dark:bg-slate-700"></div>
              <button 
                onClick={handleDownloadImage}
                className="w-full text-left px-4 py-3 flex items-center text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <ImageIcon className="w-4 h-4 mr-3 text-indigo-500" />
                Save as Image
              </button>
            </div>
          )}
        </div>

        <button 
            onClick={onHome}
            className="flex items-center px-6 py-3 bg-slate-900 dark:bg-indigo-600 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors font-medium shadow-lg min-w-[160px] justify-center"
        >
            Book Another
        </button>
      </div>
      
      {/* Backdrop for download menu */}
      {showDownloadOptions && (
        <div className="fixed inset-0 z-20" onClick={() => setShowDownloadOptions(false)}></div>
      )}
    </div>
  );
};