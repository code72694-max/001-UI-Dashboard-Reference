import React, { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  InvestorRecord,
  PropertyMetrics,
  SimilarProperty,
} from '../data/properties';

interface ExploreDataViewProps {
  properties: PropertyMetrics[];
  similarProperties: SimilarProperty[];
  onSelectProperty: (prop: PropertyMetrics) => void;
}

export const ExploreDataView: React.FC<ExploreDataViewProps> = ({
  properties,
  similarProperties,
  onSelectProperty,
}) => {
  const [filterText, setFilterText] = useState('');

  const combinedRows = [
    ...properties.map((p) => ({
      id: p.id,
      name: p.name,
      category: 'Managed Asset',
      sqft: p.sqft,
      occupancy: `${p.occupancyPct}%`,
      leased: `${p.leasedPct}%`,
      rentalIndex: String(p.rentalIndex.index),
      revenue: p.revenue.totalLabel,
      mom: p.rentalIndex.momChange,
      isManaged: true,
      source: p,
    })),
    ...similarProperties.map((s) => ({
      id: s.id,
      name: s.name,
      category: 'Benchmark Asset',
      sqft: s.sqft,
      occupancy: `${s.oocPct}%`,
      leased: `${s.leasedPct}%`,
      rentalIndex: String(Math.round(115 + (s.leasedPct - 80) * 1.4)),
      revenue: `${(s.commercialSpaces.count * 0.022).toFixed(1)}m`,
      mom: s.residentialUnits.momChange,
      isManaged: false,
      source: null,
    })),
  ].filter((row) => row.name.toLowerCase().includes(filterText.trim().toLowerCase()));

  return (
    <div className="flex flex-col gap-4">
      <div className="glass-card-light rounded-[12px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-normal text-[#1E2124]">Portfolio & Market Explorer</h2>
          <p className="text-[12px] text-[#787C80] mt-0.5">
            Compare managed properties against regional commercial and residential benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/55 border border-white/70 min-w-[230px]">
          <Search className="w-3.5 h-3.5 text-[#787C80]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter assets..."
            className="bg-transparent text-xs text-[#1E2124] placeholder:text-[#787C80] focus:outline-none w-full"
          />
        </div>
      </div>

      <div className="glass-card-bottom rounded-[12px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-black/10 text-[#6B6F73]">
                <th className="py-3.5 px-5 font-medium">Property</th>
                <th className="py-3.5 px-4 font-medium">Classification</th>
                <th className="py-3.5 px-4 font-medium text-right">Size</th>
                <th className="py-3.5 px-4 font-medium text-right">Occupancy</th>
                <th className="py-3.5 px-4 font-medium text-right">Leased</th>
                <th className="py-3.5 px-4 font-medium text-right">Rental Index</th>
                <th className="py-3.5 px-4 font-medium text-right">Revenue</th>
                <th className="py-3.5 px-5 font-medium text-right">MoM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 tabular-nums text-[#1E2124]">
              {combinedRows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => row.source && onSelectProperty(row.source)}
                  className={`transition-colors ${
                    row.source ? 'hover:bg-white/45 cursor-pointer' : 'hover:bg-white/25'
                  }`}
                >
                  <td className="py-3 px-5 font-medium flex items-center gap-1.5">
                    <span>{row.name}</span>
                    {row.source && <ArrowUpRight className="w-3 h-3 text-[#119956]" />}
                  </td>
                  <td className="py-3 px-4 text-[#6B6F73]">{row.category}</td>
                  <td className="py-3 px-4 text-right">{row.sqft}</td>
                  <td className="py-3 px-4 text-right">{row.occupancy}</td>
                  <td className="py-3 px-4 text-right">{row.leased}</td>
                  <td className="py-3 px-4 text-right">{row.rentalIndex}</td>
                  <td className="py-3 px-4 text-right font-medium">{row.revenue}</td>
                  <td className="py-3 px-5 text-right">
                    <span
                      className={`inline-flex items-center px-2 py-[1px] rounded-full text-[10px] font-medium text-white ${
                        row.mom >= 0 ? 'bg-[#119956]' : 'bg-[#EA6B35]'
                      }`}
                    >
                      {row.mom >= 0 ? '+' : ''}
                      {row.mom}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface InsightsViewProps {
  selectedProperty: PropertyMetrics;
}

export const InsightsView: React.FC<InsightsViewProps> = ({ selectedProperty }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
      <div className="lg:col-span-5 glass-card-blue rounded-[12px] p-6 text-white flex flex-col justify-between min-h-[260px]">
        <div>
          <p className="text-xs text-white/75">Asset Yield Summary · {selectedProperty.name}</p>
          <h2 className="text-2xl font-light mt-2 leading-snug">
            Commercial demand outpaces regional baseline by +1.7%
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/25 tabular-nums">
          <div>
            <div className="text-[11px] text-white/70">Index</div>
            <div className="text-2xl font-light mt-0.5">{selectedProperty.rentalIndex.index}</div>
          </div>
          <div>
            <div className="text-[11px] text-white/70">Occupied</div>
            <div className="text-2xl font-light mt-0.5">{selectedProperty.occupancyPct}%</div>
          </div>
          <div>
            <div className="text-[11px] text-white/70">Revenue</div>
            <div className="text-2xl font-light mt-0.5">{selectedProperty.revenue.totalLabel}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 glass-card-gold rounded-[12px] p-6 flex flex-col justify-between min-h-[260px]">
        <div>
          <h3 className="text-[17px] font-normal text-[#1E2124]">Quarter-over-Quarter Drivers</h3>
          <p className="text-[11px] text-[#646762] mt-0.5">
            Key leasing velocity and renewal drivers across {selectedProperty.name}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 tabular-nums">
          <div className="p-4 rounded-lg bg-white/45 border border-white/60">
            <div className="text-[11px] text-[#646762]">Commercial Renewal</div>
            <div className="text-2xl font-light text-[#1E2124] mt-1">88.4%</div>
            <div className="text-[11px] text-[#119956] mt-1">+2.1% vs Q3</div>
          </div>
          <div className="p-4 rounded-lg bg-white/45 border border-white/60">
            <div className="text-[11px] text-[#646762]">Avg. Lease Term</div>
            <div className="text-2xl font-light text-[#1E2124] mt-1">4.6 yrs</div>
            <div className="text-[11px] text-[#119956] mt-1">+0.4 yrs</div>
          </div>
          <div className="p-4 rounded-lg bg-white/45 border border-white/60">
            <div className="text-[11px] text-[#646762]">Vacancy Turnaround</div>
            <div className="text-2xl font-light text-[#1E2124] mt-1">19 days</div>
            <div className="text-[11px] text-[#EA6B35] mt-1">-3 days faster</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-12 glass-card-bottom rounded-[12px] p-6">
        <div className="border-b border-black/10 pb-2.5 flex items-center justify-between">
          <span className="text-xs font-medium text-[#1E2124]">Leasing Recommendations</span>
          <span className="text-[11px] text-[#787C80]">{selectedProperty.location}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs text-[#4A4E52] leading-relaxed">
          <div>
            <div className="font-medium text-[#1E2124] mb-1">01. Adjust Residential Renewal Tier</div>
            Modest -1.3% residential dip concentrates in studio leases; bundle 12-month parking
            incentives to stabilize Q1 retention.
          </div>
          <div>
            <div className="font-medium text-[#1E2124] mb-1">02. Expand Commercial Flex Suites</div>
            84/100 commercial occupancy with +1.7% lift indicates strong mid-floor demand for
            turnkey 2,500 SF tenant suites.
          </div>
          <div>
            <div className="font-medium text-[#1E2124] mb-1">03. Benchmark Against Forest Lake</div>
            Maintain pricing discipline above Forest Lake Centre&apos;s 91% leased threshold while
            protecting net effective yield.
          </div>
        </div>
      </div>
    </div>
  );
};

interface InvestorsViewProps {
  investors: InvestorRecord[];
}

export const InvestorsView: React.FC<InvestorsViewProps> = ({ investors }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 tabular-nums">
        <div className="glass-card-light rounded-[12px] p-5">
          <div className="text-[11px] text-[#787C80]">Total Committed Capital</div>
          <div className="text-[32px] font-light text-[#1E2124] mt-1">$65.1M</div>
        </div>
        <div className="glass-card-gold rounded-[12px] p-5">
          <div className="text-[11px] text-[#646762]">Weighted Portfolio IRR</div>
          <div className="text-[32px] font-light text-[#1E2124] mt-1">14.2%</div>
        </div>
        <div className="glass-card-light rounded-[12px] p-5">
          <div className="text-[11px] text-[#787C80]">Active Institutional Partners</div>
          <div className="text-[32px] font-light text-[#1E2124] mt-1">{investors.length}</div>
        </div>
      </div>

      <div className="glass-card-bottom rounded-[12px] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-black/10 flex items-center justify-between">
          <span className="text-xs font-medium text-[#1E2124]">Capital Partners & Allocations</span>
          <span className="text-[11px] text-[#787C80]">Q4 2026 Distribution Cycle</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-black/10 text-[#6B6F73]">
                <th className="py-3 px-5 font-medium">Partner</th>
                <th className="py-3 px-4 font-medium">Institution</th>
                <th className="py-3 px-4 font-medium text-right">Stake</th>
                <th className="py-3 px-4 font-medium text-right">Committed</th>
                <th className="py-3 px-4 font-medium text-right">Net IRR</th>
                <th className="py-3 px-5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 tabular-nums text-[#1E2124]">
              {investors.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/35 transition-colors">
                  <td className="py-3 px-5 font-medium">{inv.name}</td>
                  <td className="py-3 px-4 text-[#6B6F73]">{inv.firm}</td>
                  <td className="py-3 px-4 text-right">{inv.stakePct.toFixed(1)}%</td>
                  <td className="py-3 px-4 text-right">{inv.committedCapital}</td>
                  <td className="py-3 px-4 text-right font-medium">{inv.irr}</td>
                  <td className="py-3 px-5 text-right">
                    <span
                      className={`inline-flex items-center px-2.5 py-[2px] rounded-full text-[10px] font-medium text-white ${
                        inv.distributionStatus === 'Distributed'
                          ? 'bg-[#119956]'
                          : inv.distributionStatus === 'Scheduled'
                          ? 'bg-[#5387B0]'
                          : 'bg-[#EA6B35]'
                      }`}
                    >
                      {inv.distributionStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface AddPropertyModalProps {
  open: boolean;
  onClose: () => void;
  onAddProperty: (newProp: PropertyMetrics) => void;
}

export const AddPropertyModal: React.FC<AddPropertyModalProps> = ({
  open,
  onClose,
  onAddProperty,
}) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [sqft, setSqft] = useState('420K SF');
  const [revenueM, setRevenueM] = useState('3.8');
  const [commercialPct, setCommercialPct] = useState('60');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const comm = Math.min(90, Math.max(10, Number(commercialPct) || 60));
    const res = 100 - comm;
    const revNum = Math.max(0.5, Number(revenueM) || 3.8);

    onAddProperty({
      id: `prop-${Date.now()}`,
      name: name.trim(),
      location: location.trim() || 'Metro Commercial District',
      image: '/assets/extracted/clayton_plaza.jpg',
      rentalIndex: {
        index: 128,
        momChange: 0.6,
        yoyChange: 3.1,
        gaugeRatio: 0.56,
      },
      revenue: {
        totalLabel: `${revNum.toFixed(1)}m`,
        totalNumeric: revNum,
        changePct: 6.4,
        arcProgress: 0.38,
      },
      spaces: {
        tenants: 185,
        commercialOccupied: Math.round(comm * 1.1),
        commercialTotal: 110,
        residentialOccupied: Math.round(res * 0.7),
        residentialTotal: 40,
        commercialPct: comm,
        commercialDelta: 1.4,
        residentialPct: res,
        residentialDelta: 0.5,
      },
      sqft: sqft.trim() || '420K SF',
      occupancyPct: 91,
      leasedPct: 93,
    });
    setName('');
    setLocation('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add new property"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-sm p-4"
    >
      <div className="glass-card-light w-full max-w-md rounded-[14px] p-6 bg-white/85 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-black/10">
          <h2 className="text-[17px] font-medium text-[#1E2124]">Add New Property</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-md hover:bg-black/5 text-[#5B5F63] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5 text-xs">
          <label className="flex flex-col gap-1">
            <span className="text-[#5B5F63] font-medium">Property Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Riverfront Exchange"
              className="px-3 py-2 rounded-lg bg-white/75 border border-black/12 text-[#1E2124] focus:outline-none focus:border-[#119956]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[#5B5F63] font-medium">District / Location</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Midtown Financial Core"
              className="px-3 py-2 rounded-lg bg-white/75 border border-black/12 text-[#1E2124] focus:outline-none focus:border-[#119956]"
            />
          </label>

          <div className="grid grid-cols-3 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-[#5B5F63] font-medium">Area</span>
              <input
                type="text"
                value={sqft}
                onChange={(e) => setSqft(e.target.value)}
                className="px-3 py-2 rounded-lg bg-white/75 border border-black/12 text-[#1E2124] focus:outline-none focus:border-[#119956]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[#5B5F63] font-medium">Revenue ($M)</span>
              <input
                type="number"
                step="0.1"
                value={revenueM}
                onChange={(e) => setRevenueM(e.target.value)}
                className="px-3 py-2 rounded-lg bg-white/75 border border-black/12 text-[#1E2124] focus:outline-none focus:border-[#119956]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[#5B5F63] font-medium">Commercial %</span>
              <input
                type="number"
                min="10"
                max="90"
                value={commercialPct}
                onChange={(e) => setCommercialPct(e.target.value)}
                className="px-3 py-2 rounded-lg bg-white/75 border border-black/12 text-[#1E2124] focus:outline-none focus:border-[#119956]"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-black/10 mt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md text-xs font-medium text-[#5B5F63] hover:bg-black/5 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md text-xs font-medium bg-[#119956] hover:bg-[#0E8349] text-white cursor-pointer"
            >
              Create Property
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
