import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  X,
  Users,
  Building2,
  Home,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PropertyMetrics, SimilarProperty } from '../data/properties';
import { CardActionToolbar } from './CardActionToolbar';

interface OverviewGridProps {
  properties: PropertyMetrics[];
  selectedProperty: PropertyMetrics;
  onSelectProperty: (property: PropertyMetrics) => void;
  similarProperties: SimilarProperty[];
  onExportCard: (sectionName: string) => void;
  onInspectMetric: (sectionName: string) => void;
}

export const OverviewGrid: React.FC<OverviewGridProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  similarProperties,
  onExportCard,
  onInspectMetric,
}) => {
  const [searchQuery, setSearchQuery] = useState(selectedProperty.name);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [similarIndex, setSimilarIndex] = useState(0);
  const [rentalTimeframe, setRentalTimeframe] = useState('Q4 2026');
  const [revenueTimeframe, setRevenueTimeframe] = useState('Q4 2026');
  const [spacesTimeframe, setSpacesTimeframe] = useState('Q4 2026');
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchQuery(selectedProperty.name);
  }, [selectedProperty]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setSearchQuery(selectedProperty.name);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [selectedProperty.name]);

  const filteredProperties = properties.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const currentSimilar = similarProperties[similarIndex] ?? similarProperties[0];

  const handlePrevSimilar = () => {
    setSimilarIndex((prev) => (prev - 1 + similarProperties.length) % similarProperties.length);
  };

  const handleNextSimilar = () => {
    setSimilarIndex((prev) => (prev + 1) % similarProperties.length);
  };

  // Timeframe multiplier for live interactive feedback
  const tfMultiplier =
    rentalTimeframe === 'Q3 2026'
      ? 0.96
      : rentalTimeframe === 'YTD 2026'
      ? 1.03
      : rentalTimeframe === '12 Months'
      ? 1.06
      : 1;

  const revMultiplier =
    revenueTimeframe === 'Q3 2026'
      ? 0.92
      : revenueTimeframe === 'YTD 2026'
      ? 1.15
      : revenueTimeframe === '12 Months'
      ? 1.24
      : 1;

  const displayedIndex = Math.round(selectedProperty.rentalIndex.index * tfMultiplier);
  const displayedRevenue = (selectedProperty.revenue.totalNumeric * revMultiplier).toFixed(1);

  return (
    <main className="flex-1 overflow-y-auto minimal-scrollbar pb-16">
      <div className="flex flex-col gap-3.5 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch relative z-10 lg:min-h-[436px]">
            {/* Left Tall Blue Card: Property Performance */}
            <section
              aria-label="Property Performance"
              className="lg:col-span-4 glass-card-blue rounded-[12px] overflow-hidden relative flex flex-col justify-between min-h-[400px] lg:min-h-full"
            >
          <div className="px-7 pt-6 z-20 relative">
            <h1 className="text-[28px] xl:text-[31px] leading-[1.15] font-light tracking-[-0.015em] text-white">
              Property
              <br />
              Performance
            </h1>

            {/* Search / Property Selector */}
            <div ref={searchWrapperRef} className="relative mt-7">
              <div className="flex items-center gap-2.5 pb-2.5 border-b border-white/30">
                <Search className="w-[15px] h-[15px] text-white/60 shrink-0" strokeWidth={1.8} />
                <input
                  type="text"
                  value={searchQuery}
                  aria-label="Select property"
                  placeholder="Search property..."
                  onFocus={() => setDropdownOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setDropdownOpen(true);
                  }}
                  className="w-full bg-transparent text-[13px] font-normal text-white placeholder:text-white/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDropdownOpen(true);
                  }}
                  title="Clear or switch property"
                  aria-label="Clear property search"
                  className="text-white/75 hover:text-white transition-colors cursor-pointer shrink-0 p-0.5"
                >
                  <X className="w-[14px] h-[14px]" strokeWidth={2} />
                </button>
              </div>

              {dropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 rounded-lg bg-white/92 backdrop-blur-xl border border-white/80 shadow-xl py-1 z-30">
                  {filteredProperties.length > 0 ? (
                    filteredProperties.map((prop) => (
                      <button
                        key={prop.id}
                        type="button"
                        onClick={() => {
                          onSelectProperty(prop);
                          setSearchQuery(prop.name);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-black/5 cursor-pointer ${
                          prop.id === selectedProperty.id
                            ? 'font-semibold text-[#119956]'
                            : 'text-[#1E2124]'
                        }`}
                      >
                        <span>{prop.name}</span>
                        <span className="text-[10px] text-[#787C80]">{prop.sqft}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-3.5 py-2 text-xs text-[#787C80]">No matching properties</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Seamless Building Photo */}
          <div className="relative flex-1 flex items-end justify-center overflow-hidden -mt-2">
            <img
              src={selectedProperty.image}
              alt={selectedProperty.name}
              referrerPolicy="no-referrer"
              className="w-full h-full max-h-[272px] object-cover object-bottom building-sky-mask select-none pointer-events-none"
            />
          </div>
        </section>

        {/* Right 2-Row Metrics Column */}
        <div className="lg:col-span-8 flex flex-col gap-3.5">
          {/* Top Metric Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Rental Index Card */}
            <section
              aria-label="Rental Index"
              className="glass-card-light rounded-[12px] p-5 flex flex-col justify-between min-h-[202px]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[17px] font-normal text-[#1E2124] leading-tight">
                    Rental Index
                  </h2>
                  <p className="text-[11px] text-[#787C80] mt-0.5">Tracks rental rate changes</p>
                </div>
                <CardActionToolbar
                  cardTitle="Rental Index"
                  timeframe={rentalTimeframe}
                  onChangeTimeframe={setRentalTimeframe}
                  onExport={() => onExportCard('Rental Index')}
                  onInspectDetail={() => onInspectMetric('Rental Index')}
                />
              </div>

              <div className="flex flex-col items-center justify-center my-2">
                <span className="text-[11px] text-[#787C80]">Index</span>
                <span className="text-[38px] font-light text-[#1E2124] leading-none tracking-[-0.02em] tabular-nums mt-1">
                  {displayedIndex}
                </span>
              </div>

              {/* Horizontal Gauge */}
              <div className="mt-1">
                <div className="flex items-center justify-between px-1.5 mb-1.5">
                  <span className="inline-flex items-center justify-center bg-[#EA6B35] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                    {selectedProperty.rentalIndex.momChange > 0 ? '+' : ''}
                    {selectedProperty.rentalIndex.momChange}%
                  </span>
                  <span className="inline-flex items-center justify-center bg-[#119956] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                    +{selectedProperty.rentalIndex.yoyChange}%
                  </span>
                </div>

                {/* Track & Ticks */}
                <div className="relative h-3 flex items-center">
                  <div className="w-full h-[1px] bg-black/15" />
                  {/* Left Mom Tick */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[9%] w-[2.5px] h-2 bg-[#EA6B35] rounded-full"
                  />
                  {/* Center Index Needle */}
                  <span
                    aria-hidden="true"
                    style={{ left: `${selectedProperty.rentalIndex.gaugeRatio * 100}%` }}
                    className="absolute -translate-x-1/2 w-[3.5px] h-4 bg-[#119956] rounded-full shadow-xs"
                  />
                  {/* Right YoY Tick */}
                  <span
                    aria-hidden="true"
                    className="absolute right-[9%] w-[2.5px] h-2 bg-[#119956] rounded-full"
                  />
                </div>

                <div className="flex items-center justify-between px-0.5 mt-1 text-[10px] text-[#787C80]">
                  <span>MoM Change</span>
                  <span>YoY Change</span>
                </div>
              </div>
            </section>

            {/* Revenue Card (Warm Gold Glass Gradient) */}
            <section
              aria-label="Revenue"
              className="glass-card-gold rounded-[12px] p-5 flex flex-col justify-between min-h-[202px] relative overflow-hidden"
            >
              <div className="flex items-start justify-between gap-2 relative z-10">
                <div>
                  <h2 className="text-[17px] font-normal text-[#1E2124] leading-tight">Revenue</h2>
                  <p className="text-[11px] text-[#646762] mt-0.5">Tracks property profit</p>
                </div>
                <CardActionToolbar
                  cardTitle="Revenue"
                  timeframe={revenueTimeframe}
                  onChangeTimeframe={setRevenueTimeframe}
                  onExport={() => onExportCard('Revenue')}
                  onInspectDetail={() => onInspectMetric('Revenue')}
                />
              </div>

              {/* Semicircular Arc Gauge */}
              <div className="relative flex flex-col items-center justify-end flex-1 pt-2 pb-0.5">
                <svg
                  viewBox="0 0 240 132"
                  className="w-[230px] h-[124px] overflow-visible pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Base Arc (from ~192° to ~-12° passing over top) */}
                  <path
                    d="M 24 128 A 96 96 0 1 1 216 128"
                    fill="none"
                    stroke="rgba(54, 56, 46, 0.24)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Subtle Dark Top Crown Accent */}
                  <path
                    d="M 102 33.5 A 96 96 0 0 1 142 34.5"
                    fill="none"
                    stroke="rgba(54, 56, 46, 0.56)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  {/* Emerald Green Right Progress Arc */}
                  <path
                    d="M 183 56 A 96 96 0 0 1 216 128"
                    fill="none"
                    stroke="#119956"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="absolute inset-x-0 bottom-1 flex flex-col items-center text-center">
                  <span className="inline-flex items-center justify-center bg-[#119956] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                    +{selectedProperty.revenue.changePct}%
                  </span>
                  <span className="text-[11px] text-[#646762] mt-2">Total</span>
                  <span className="text-[38px] font-light text-[#1E2124] leading-none tracking-[-0.02em] tabular-nums mt-0.5">
                    {displayedRevenue}m
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Middle Wide Card: Spaces */}
          <section
            aria-label="Spaces Occupancy"
            className="glass-card-light rounded-[12px] p-5 flex flex-col justify-between flex-1 min-h-[216px]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-normal text-[#1E2124] leading-tight">Spaces</h2>
                <p className="text-[11px] text-[#787C80] mt-0.5">Shows occupancy rates</p>
              </div>

              <div className="flex items-center gap-5 pt-0.5 text-[11px] text-[#787C80]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#119956]" />
                  Commercial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#EA6B35]" />
                  Residential
                </span>
              </div>

              <CardActionToolbar
                cardTitle="Spaces"
                timeframe={spacesTimeframe}
                onChangeTimeframe={setSpacesTimeframe}
                onExport={() => onExportCard('Spaces')}
                onInspectDetail={() => onInspectMetric('Spaces')}
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              {/* Left Quiet Inventory Stats */}
              <div className="flex sm:flex-col gap-4 sm:gap-2.5 pb-1.5 text-[11px] text-[#5B5F63] tabular-nums shrink-0">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#6D7175]" strokeWidth={1.75} />
                  <span>{selectedProperty.spaces.tenants} tenants</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#6D7175]" strokeWidth={1.75} />
                  <span>
                    {selectedProperty.spaces.commercialOccupied} /{' '}
                    {selectedProperty.spaces.commercialTotal}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Home className="w-3.5 h-3.5 text-[#6D7175]" strokeWidth={1.75} />
                  <span>
                    {selectedProperty.spaces.residentialOccupied} /{' '}
                    {selectedProperty.spaces.residentialTotal}
                  </span>
                </div>
              </div>

              {/* Center-Right Occupancy Comparison Columns with Flanking Tick Rulers */}
              <div className="flex items-end justify-center sm:justify-end gap-3 flex-1">
                {/* Left Ruler Ticks */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col justify-between h-[88px] py-1 mr-1"
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={idx} className="w-3 h-[1px] bg-black/14 block" />
                  ))}
                </div>

                {/* Commercial Column */}
                <div className="flex-1 max-w-[175px] flex flex-col items-center">
                  <div className="flex items-baseline gap-0.5 text-[#1E2124] tabular-nums">
                    <span className="text-[35px] font-light leading-none tracking-[-0.02em]">
                      {selectedProperty.spaces.commercialPct}
                    </span>
                    <span className="text-[18px] font-light">%</span>
                  </div>
                  <div className="w-full h-[2px] bg-[#119956] mt-2" />
                  <div className="w-full h-[84px] bg-gradient-to-b from-[#119956]/25 via-[#119956]/10 to-transparent flex items-end justify-center pb-2.5">
                    <span className="inline-flex items-center justify-center bg-[#119956] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                      +{selectedProperty.spaces.commercialDelta}%
                    </span>
                  </div>
                </div>

                {/* Residential Column */}
                <div className="flex-1 max-w-[175px] flex flex-col items-center">
                  <div className="flex items-baseline gap-0.5 text-[#1E2124] tabular-nums">
                    <span className="text-[35px] font-light leading-none tracking-[-0.02em]">
                      {selectedProperty.spaces.residentialPct}
                    </span>
                    <span className="text-[18px] font-light">%</span>
                  </div>
                  <div className="w-full h-[2px] bg-[#EA6B35] mt-2" />
                  <div className="w-full h-[46px] bg-gradient-to-b from-[#EA6B35]/24 via-[#EA6B35]/9 to-transparent flex items-end justify-center pb-1.5">
                    <span className="inline-flex items-center justify-center bg-[#EA6B35] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                      {selectedProperty.spaces.residentialDelta > 0 ? '+' : ''}
                      {selectedProperty.spaces.residentialDelta}%
                    </span>
                  </div>
                </div>

                {/* Right Ruler Ticks */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col justify-between h-[88px] py-1 ml-1"
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={idx} className="w-3 h-[1px] bg-black/14 block" />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

          {/* Bottom Full-Width Card Inside Content Flow: Similar Properties */}
          <div className="relative z-20">
            <section
              aria-label="Similar Properties"
              className="glass-card-bottom-fixed rounded-[12px] px-6 pt-3.5 pb-5 relative overflow-hidden"
            >
          {/* Card Header with Green Active Underline & Pagination */}
          <div className="flex items-center justify-between border-b border-black/10 relative z-10">
            <div className="relative pb-2.5">
              <span className="text-[11px] font-medium text-[#35383B]">Similar Properties</span>
              <span
                aria-hidden="true"
                className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#119956]"
              />
            </div>

            <div className="flex items-center gap-1 pb-2 text-[11px] text-[#787C80] tabular-nums">
              <button
                type="button"
                onClick={handlePrevSimilar}
                title="Previous similar property"
                aria-label="Previous similar property"
                className="p-0.5 rounded hover:bg-black/5 hover:text-[#1E2124] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3 h-3" />
              </button>
              <span className="px-0.5">
                {similarIndex + 1}/{similarProperties.length}
              </span>
              <button
                type="button"
                onClick={handleNextSimilar}
                title="Next similar property"
                aria-label="Next similar property"
                className="p-0.5 rounded hover:bg-black/5 hover:text-[#1E2124] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card Content Row */}
          <div className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-end relative z-10">
            {/* Property Identity */}
            <div className="md:col-span-4 pb-0.5">
              <h3 className="text-[19px] font-normal text-[#1E2124] leading-snug">
                {currentSimilar.name}
              </h3>
              <p className="text-[11px] text-[#787C80] mt-1 tabular-nums">
                {currentSimilar.sqft} | {currentSimilar.oocPct}% OOC | {currentSimilar.leasedPct}%
                Leased
              </p>
            </div>

            {/* Commercial Spaces */}
            <div className="md:col-span-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5 text-[11px]">
                  <span className="font-medium text-[#1E2124]">Commercial Spaces</span>
                  <span className="text-[#787C80]">MoM change</span>
                </div>
                <span
                  className={`inline-flex items-center justify-center text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums ${
                    currentSimilar.commercialSpaces.momChange < 0
                      ? 'bg-[#EA6B35]'
                      : 'bg-[#119956]'
                  }`}
                >
                  {currentSimilar.commercialSpaces.momChange > 0 ? '+' : ''}
                  {currentSimilar.commercialSpaces.momChange}%
                </span>
              </div>

              <div className="flex items-end gap-4">
                <div className="flex items-start shrink-0">
                  <span className="text-[32px] font-light leading-none text-[#1E2124] tabular-nums tracking-[-0.02em]">
                    {currentSimilar.commercialSpaces.count}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[#1E2124] ml-0.5 mt-0.5 leading-none"
                  >
                    {currentSimilar.commercialSpaces.trend === 'down' ? '▾' : '▴'}
                  </span>
                </div>

                {/* Segmented Ruler Progress Bar */}
                <div className="flex-1 h-[24px] border border-black/10 rounded-[2px] relative overflow-hidden flex items-end bg-white/25">
                  <div
                    style={{ width: `${currentSimilar.commercialSpaces.fillRatio * 100}%` }}
                    className="h-[9px] bg-[#F07436] transition-all duration-300 relative z-10"
                  />
                  <div className="segmented-ticks-bg absolute inset-0 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Residential Units */}
            <div className="md:col-span-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5 text-[11px]">
                  <span className="font-medium text-[#1E2124]">Residential Units</span>
                  <span className="text-[#787C80]">MoM change</span>
                </div>
                <span className="inline-flex items-center justify-center bg-[#119956] text-white text-[10px] font-medium px-2.5 py-[2px] rounded-full tabular-nums">
                  +{currentSimilar.residentialUnits.momChange}%
                </span>
              </div>

              <div className="flex items-end gap-4">
                <div className="flex items-start shrink-0">
                  <span className="text-[32px] font-light leading-none text-[#1E2124] tabular-nums tracking-[-0.02em]">
                    {currentSimilar.residentialUnits.count}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[#1E2124] ml-0.5 mt-0.5 leading-none"
                  >
                    {currentSimilar.residentialUnits.trend === 'up' ? '▴' : '▾'}
                  </span>
                </div>

                {/* 15-Bar Vertical Mini Bar Chart */}
                <div className="flex-1 h-[28px] flex items-end justify-between gap-[3px] border-b border-black/12 pb-[1px]">
                  {currentSimilar.residentialUnits.bars.map((bar, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${bar.height}%` }}
                      className={`w-[3.5px] rounded-t-[1px] transition-all duration-300 ${
                        bar.highlight ? 'bg-[#119956]' : 'bg-[#2B3B33]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
          </div>
        </div>
      </main>
  );
};
