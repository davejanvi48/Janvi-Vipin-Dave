import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Ruler } from 'lucide-react';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  if (!isSizeGuideOpen) return null;

  const sizingDataInches = [
    { size: 'XS', chest: '34-36"', length: '27"', sleeve: '32.5"' },
    { size: 'S', chest: '36-38"', length: '28"', sleeve: '33.5"' },
    { size: 'M', chest: '39-41"', length: '29"', sleeve: '34.5"' },
    { size: 'L', chest: '42-44"', length: '30"', sleeve: '35.5"' },
    { size: 'XL', chest: '45-48"', length: '31"', sleeve: '36.5"' },
    { size: '2XL', chest: '49-52"', length: '32"', sleeve: '37.5"' },
  ];

  const sizingDataCm = [
    { size: 'XS', chest: '86-91 cm', length: '68 cm', sleeve: '82 cm' },
    { size: 'S', chest: '91-96 cm', length: '71 cm', sleeve: '85 cm' },
    { size: 'M', chest: '99-104 cm', length: '73 cm', sleeve: '87 cm' },
    { size: 'L', chest: '106-112 cm', length: '76 cm', sleeve: '90 cm' },
    { size: 'XL', chest: '114-122 cm', length: '79 cm', sleeve: '93 cm' },
    { size: '2XL', chest: '124-132 cm', length: '81 cm', sleeve: '95 cm' },
  ];

  const currentData = unit === 'in' ? sizingDataInches : sizingDataCm;

  return (
    <div
      id="gms-size-guide-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm p-4 flex items-center justify-center"
    >
      <div className="relative bg-white rounded-3xl shadow-2xl border border-[#E8EAED] max-w-lg w-full p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8EAED]">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-[#1A73E8]" />
            <h3 className="text-lg font-bold text-[#202124]">Apparel Size Guide</h3>
          </div>
          <button
            onClick={() => setIsSizeGuideOpen(false)}
            className="p-1.5 text-[#5F6368] hover:text-[#202124] rounded-full hover:bg-[#F1F3F4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#5F6368]">Unisex Standard Fit Chart</span>
          <div className="flex bg-[#F1F3F4] p-1 rounded-xl">
            <button
              onClick={() => setUnit('in')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                unit === 'in' ? 'bg-white text-[#1A73E8] shadow-xs' : 'text-[#5F6368]'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                unit === 'cm' ? 'bg-white text-[#1A73E8] shadow-xs' : 'text-[#5F6368]'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#DADCE0] text-[#5F6368]">
                <th className="py-2.5 px-3 font-bold">Size</th>
                <th className="py-2.5 px-3 font-bold">Chest</th>
                <th className="py-2.5 px-3 font-bold">Length</th>
                <th className="py-2.5 px-3 font-bold">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F3F4]">
              {currentData.map((row) => (
                <tr key={row.size} className="hover:bg-[#F8F9FA] transition-colors">
                  <td className="py-2.5 px-3 font-bold text-[#202124]">{row.size}</td>
                  <td className="py-2.5 px-3 text-[#3C4043]">{row.chest}</td>
                  <td className="py-2.5 px-3 text-[#3C4043]">{row.length}</td>
                  <td className="py-2.5 px-3 text-[#3C4043]">{row.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-[#F8F9FA] p-3 rounded-2xl border border-[#E8EAED] text-xs text-[#5F6368] space-y-1">
          <p>
            <strong className="text-[#202124]">How to measure:</strong> For chest, measure around the fullest part of your chest, keeping the tape horizontal.
          </p>
          <p>If you prefer a relaxed or oversized fit, consider ordering one size up.</p>
        </div>

        <button
          onClick={() => setIsSizeGuideOpen(false)}
          className="w-full py-2.5 rounded-full bg-[#1A73E8] text-white text-xs font-bold hover:bg-[#1557B0] transition-colors"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
