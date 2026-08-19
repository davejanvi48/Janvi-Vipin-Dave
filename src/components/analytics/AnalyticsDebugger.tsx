import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Terminal,
  X,
  Trash2,
  Copy,
  Check,
  Activity,
  Layers,
  Settings,
  Minimize2,
  Maximize2,
} from 'lucide-react';
import { GA4EventPayload } from '../../types/ecommerce';
import {
  subscribeToAnalytics,
  getSessionAnalyticsLogs,
  getAnalyticsConfig,
} from '../../services/analytics';

export const AnalyticsDebugger: React.FC = () => {
  const { isAnalyticsOpen, setIsAnalyticsOpen, setIsGtmConfigOpen, showToast } = useStore();
  const [logs, setLogs] = useState<GA4EventPayload[]>(() => getSessionAnalyticsLogs());
  const [selectedLog, setSelectedLog] = useState<GA4EventPayload | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterEvent, setFilterEvent] = useState<string>('all');
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToAnalytics((payload) => {
      setLogs((prev) => [payload, ...prev.slice(0, 49)]);
    });
    return unsubscribe;
  }, []);

  const config = getAnalyticsConfig();

  const handleClearLogs = () => {
    sessionStorage.removeItem('gms_analytics_events_log');
    setLogs([]);
    setSelectedLog(null);
    showToast('Analytics event log cleared', 'info');
  };

  const handleCopyPayload = (log: GA4EventPayload) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(log, null, 2));
      setCopiedId(log.timestamp);
      showToast('Event payload JSON copied', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const filteredLogs = logs.filter((log) => {
    if (filterEvent === 'all') return true;
    return log.event === filterEvent;
  });

  const eventTypes = ['all', ...Array.from(new Set(logs.map((l) => l.event)))];

  // Floating trigger button when closed
  if (!isAnalyticsOpen) {
    return (
      <button
        id="gms-floating-analytics-trigger"
        onClick={() => setIsAnalyticsOpen(true)}
        className="fixed bottom-20 md:bottom-6 left-4 md:left-6 z-40 bg-[#202124] hover:bg-black text-white text-xs font-bold px-3.5 py-2.5 rounded-full shadow-xl border border-white/20 flex items-center space-x-2 transition-all hover:scale-105 active:scale-95 group"
        title="View live GA4/GTM dataLayer events"
      >
        <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
        <Terminal className="w-4 h-4 text-[#4285F4]" />
        <span className="hidden sm:inline">GA4 dataLayer ({logs.length})</span>
      </button>
    );
  }

  return (
    <div
      id="gms-analytics-console-drawer"
      className="fixed bottom-0 left-0 right-0 md:left-auto md:right-6 md:bottom-6 md:w-[540px] z-50 bg-[#202124] text-white rounded-t-3xl md:rounded-3xl shadow-2xl border border-white/10 flex flex-col max-h-[85vh] md:max-h-[580px] overflow-hidden animate-in slide-in-from-bottom duration-200"
    >
      {/* Console Header */}
      <div className="px-4 py-3 bg-[#303134] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#34A853] animate-pulse" />
          <Terminal className="w-4 h-4 text-[#4285F4]" />
          <span className="font-bold text-xs">GA4 & GTM Event Console</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-[#BDC1C6]">
            Live dataLayer
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setIsGtmConfigOpen(true)}
            className="p-1.5 text-[#BDC1C6] hover:text-white hover:bg-white/10 rounded-md transition-colors"
            title="Configure GA4 / GTM IDs"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleClearLogs}
            className="p-1.5 text-[#BDC1C6] hover:text-[#EA4335] hover:bg-white/10 rounded-md transition-colors"
            title="Clear logs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsAnalyticsOpen(false)}
            className="p-1.5 text-[#BDC1C6] hover:text-white hover:bg-white/10 rounded-md transition-colors"
            aria-label="Close analytics console"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-3 py-2 bg-[#202124] border-b border-white/10 flex items-center space-x-1.5 overflow-x-auto no-scrollbar text-xs">
        {eventTypes.map((ev) => (
          <button
            key={ev}
            onClick={() => setFilterEvent(ev)}
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors ${
              filterEvent === ev
                ? 'bg-[#4285F4] text-white'
                : 'bg-white/5 text-[#BDC1C6] hover:bg-white/10 hover:text-white'
            }`}
          >
            {ev}
          </button>
        ))}
      </div>

      {/* Body: Stream List + Selected JSON Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 flex-1 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10 text-xs">
        {/* Left: Stream List */}
        <div className="overflow-y-auto max-h-56 md:max-h-none p-2 space-y-1">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8 text-[#9AA0A6] text-xs">
              No events recorded yet. Interact with the store!
            </div>
          ) : (
            filteredLogs.map((log) => {
              const isSelected = selectedLog?.timestamp === log.timestamp;
              return (
                <div
                  key={log.timestamp + log.event}
                  onClick={() => setSelectedLog(log)}
                  className={`p-2 rounded-xl cursor-pointer transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#4285F4]/20 border border-[#4285F4]/50'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-white truncate font-mono text-[11px]">
                        {log.event}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#9AA0A6] truncate">
                      {log.ecommerce?.items?.[0]?.item_name || log.cta_label || log.category_name || 'Event dispatched'}
                    </p>
                  </div>
                  <span className="text-[9px] text-[#9AA0A6] font-mono flex-shrink-0 ml-1">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Selected Event JSON Inspector */}
        <div className="overflow-y-auto max-h-56 md:max-h-none p-3 bg-[#171717] font-mono text-[10px] text-[#81C995] flex flex-col justify-between">
          {selectedLog ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center pb-1 border-b border-white/10">
                <span className="text-white font-bold font-sans text-xs">
                  dataLayer.push: {selectedLog.event}
                </span>
                <button
                  onClick={() => handleCopyPayload(selectedLog)}
                  className="p-1 text-[#BDC1C6] hover:text-white hover:bg-white/10 rounded flex items-center space-x-1"
                  title="Copy JSON"
                >
                  {copiedId === selectedLog.timestamp ? (
                    <Check className="w-3 h-3 text-[#34A853]" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap overflow-x-auto text-[#CEEAD6]">
                {JSON.stringify(selectedLog, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="text-[#9AA0A6] text-center py-8">
              Click an event on the left to inspect its complete GA4 Enhanced Ecommerce payload schema.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
