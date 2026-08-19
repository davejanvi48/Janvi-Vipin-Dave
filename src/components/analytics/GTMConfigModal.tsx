import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Check, Shield, Info, ExternalLink } from 'lucide-react';
import { getAnalyticsConfig, saveAnalyticsConfig } from '../../services/analytics';

export const GTMConfigModal: React.FC = () => {
  const { isGtmConfigOpen, setIsGtmConfigOpen, showToast } = useStore();
  const currentConfig = getAnalyticsConfig();

  const [ga4Id, setGa4Id] = useState(currentConfig.ga4MeasurementId);
  const [gtmId, setGtmId] = useState(currentConfig.gtmContainerId);

  if (!isGtmConfigOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAnalyticsConfig({
      ga4MeasurementId: ga4Id.trim(),
      gtmContainerId: gtmId.trim(),
    });
    showToast('Analytics configuration saved successfully!', 'success');
    setIsGtmConfigOpen(false);
  };

  return (
    <div
      id="gms-gtm-config-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm p-4 flex items-center justify-center"
    >
      <div className="relative bg-white rounded-3xl shadow-2xl border border-[#E8EAED] max-w-lg w-full p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8EAED]">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-[#1A73E8]" />
            <h3 className="text-lg font-bold text-[#202124]">
              GA4 & Tag Manager Configuration
            </h3>
          </div>
          <button
            onClick={() => setIsGtmConfigOpen(false)}
            className="p-1.5 text-[#5F6368] hover:text-[#202124] rounded-full hover:bg-[#F1F3F4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#5F6368] leading-relaxed">
          This store is architected with complete Google Analytics 4 (GA4) Enhanced Ecommerce and Google Tag Manager (GTM) dataLayer compliance. Enter your production credentials below to route real stream data:
        </p>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#202124] mb-1">
              Google Analytics 4 Measurement ID
            </label>
            <input
              type="text"
              value={ga4Id}
              onChange={(e) => setGa4Id(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DADCE0] text-xs text-[#202124] font-mono focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
            />
            <span className="text-[11px] text-[#5F6368] mt-1 block">
              Found in Google Analytics &rarr; Admin &rarr; Data Streams &rarr; Measurement ID.
            </span>
          </div>

          <div>
            <label className="block font-bold text-[#202124] mb-1">
              Google Tag Manager Container ID (Optional)
            </label>
            <input
              type="text"
              value={gtmId}
              onChange={(e) => setGtmId(e.target.value)}
              placeholder="GTM-XXXXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DADCE0] text-xs text-[#202124] font-mono focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
            />
            <span className="text-[11px] text-[#5F6368] mt-1 block">
              Found in Google Tag Manager workspace top navigation.
            </span>
          </div>

          <div className="bg-[#E8F0FE] p-3 rounded-xl border border-[#D2E3FC] flex items-start space-x-2 text-[11px] text-[#1A73E8]">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              All store interactions automatically push standard GA4 items array, currency, value, and step events to <code>window.dataLayer</code> in real-time.
            </span>
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsGtmConfigOpen(false)}
              className="flex-1 py-2.5 rounded-full border border-[#DADCE0] text-xs font-bold text-[#5F6368] hover:bg-[#F8F9FA]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-bold transition-all shadow-sm"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
