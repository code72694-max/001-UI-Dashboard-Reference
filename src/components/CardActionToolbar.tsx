import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Download, MoreHorizontal } from 'lucide-react';

interface CardActionToolbarProps {
  cardTitle: string;
  timeframe: string;
  onChangeTimeframe: (next: string) => void;
  onExport: () => void;
  onInspectDetail: () => void;
  mutedClass?: string;
}

const TIMEFRAMES = ['Q4 2026', 'Q3 2026', 'YTD 2026', '12 Months'];

export const CardActionToolbar: React.FC<CardActionToolbarProps> = ({
  cardTitle,
  timeframe,
  onChangeTimeframe,
  onExport,
  onInspectDetail,
  mutedClass = 'text-[#4A4D50]',
}) => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setCalendarOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative flex items-center gap-3 shrink-0">
      <button
        type="button"
        onClick={() => {
          setCalendarOpen((prev) => !prev);
          setMenuOpen(false);
        }}
        title={`${cardTitle} period (${timeframe})`}
        aria-label={`${cardTitle} timeframe`}
        className={`p-1 rounded-md hover:bg-black/5 transition-colors cursor-pointer ${mutedClass}`}
      >
        <Calendar className="w-[14px] h-[14px]" strokeWidth={1.8} />
      </button>

      <button
        type="button"
        onClick={onExport}
        title={`Export ${cardTitle} CSV`}
        aria-label={`Export ${cardTitle} CSV`}
        className={`p-1 rounded-md hover:bg-black/5 transition-colors cursor-pointer ${mutedClass}`}
      >
        <Download className="w-[14px] h-[14px]" strokeWidth={1.8} />
      </button>

      <button
        type="button"
        onClick={() => {
          setMenuOpen((prev) => !prev);
          setCalendarOpen(false);
        }}
        title={`${cardTitle} options`}
        aria-label={`${cardTitle} options`}
        className={`p-1 rounded-md hover:bg-black/5 transition-colors cursor-pointer ${mutedClass}`}
      >
        <MoreHorizontal className="w-[15px] h-[15px]" strokeWidth={1.8} />
      </button>

      {calendarOpen && (
        <div className="absolute right-0 top-7 z-30 w-32 rounded-lg bg-white/90 backdrop-blur-xl border border-white/80 shadow-lg py-1 text-xs text-[#1E2124]">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => {
                onChangeTimeframe(tf);
                setCalendarOpen(false);
              }}
              className={`w-full text-left px-3 py-1.5 hover:bg-black/5 cursor-pointer flex items-center justify-between ${
                timeframe === tf ? 'font-semibold text-[#119956]' : ''
              }`}
            >
              <span>{tf}</span>
              {timeframe === tf && <span aria-hidden="true">•</span>}
            </button>
          ))}
        </div>
      )}

      {menuOpen && (
        <div className="absolute right-0 top-7 z-30 w-40 rounded-lg bg-white/90 backdrop-blur-xl border border-white/80 shadow-lg py-1 text-xs text-[#1E2124]">
          <button
            type="button"
            onClick={() => {
              onInspectDetail();
              setMenuOpen(false);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-black/5 cursor-pointer"
          >
            View full breakdown
          </button>
          <button
            type="button"
            onClick={() => {
              onExport();
              setMenuOpen(false);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-black/5 cursor-pointer"
          >
            Download CSV report
          </button>
        </div>
      )}
    </div>
  );
};
