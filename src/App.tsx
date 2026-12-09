import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Sidebar, SidebarSection } from './components/Sidebar';
import { OverviewGrid } from './components/OverviewGrid';
import {
  AddPropertyModal,
  ExploreDataView,
  InsightsView,
  InvestorsView,
} from './components/SecondaryViews';
import {
  INVESTOR_RECORDS,
  PORTFOLIO_PROPERTIES,
  PropertyMetrics,
  SIMILAR_PROPERTIES,
} from './data/properties';

type TopTab = 'Overview' | 'Explore Data' | 'Insights' | 'Investors';

const TOP_TABS: TopTab[] = ['Overview', 'Explore Data', 'Insights', 'Investors'];

export default function App() {
  const [activeTab, setActiveTab] = useState<TopTab>('Overview');
  const [sidebarSection, setSidebarSection] = useState<SidebarSection>('overview');
  const [properties, setProperties] = useState<PropertyMetrics[]>(PORTFOLIO_PROPERTIES);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    PORTFOLIO_PROPERTIES[0].id
  );
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProperty =
    properties.find((p) => p.id === selectedPropertyId) ?? properties[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleSelectSidebar = (section: SidebarSection) => {
    setSidebarSection(section);
    if (section === 'overview' || section === 'properties' || section === 'locations') {
      setActiveTab('Overview');
    } else if (section === 'data') {
      setActiveTab('Explore Data');
    } else if (section === 'risk') {
      setActiveTab('Insights');
    } else if (section === 'portfolio') {
      setActiveTab('Investors');
    }
  };

  const handleSelectTab = (tab: TopTab) => {
    setActiveTab(tab);
    if (tab === 'Overview') setSidebarSection('overview');
    else if (tab === 'Explore Data') setSidebarSection('data');
    else if (tab === 'Insights') setSidebarSection('risk');
    else if (tab === 'Investors') setSidebarSection('portfolio');
  };

  const handleExportCard = (sectionName: string) => {
    const csvRows = [
      ['Property', 'Metric Group', 'Rental Index', 'Revenue', 'Commercial %', 'Residential %'],
      [
        selectedProperty.name,
        sectionName,
        String(selectedProperty.rentalIndex.index),
        selectedProperty.revenue.totalLabel,
        `${selectedProperty.spaces.commercialPct}%`,
        `${selectedProperty.spaces.residentialPct}%`,
      ],
    ];
    const blob = new Blob([csvRows.map((r) => r.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedProperty.id}-${sectionName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${sectionName} report for ${selectedProperty.name}`);
  };

  const handleAddProperty = (newProp: PropertyMetrics) => {
    setProperties((prev) => [newProp, ...prev]);
    setSelectedPropertyId(newProp.id);
    setActiveTab('Overview');
    showToast(`Added ${newProp.name} to portfolio`);
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-[#DCDCDC] text-[#1E2124] flex flex-col">
      {/* Main Full-Bleed Dashboard Shell with Fixed Sidebar & Scrollable Content */}
      <div className="flex-1 h-full w-full max-w-[1440px] mx-auto flex relative overflow-hidden">
        {/* Subtle Ambient Background Reflections Positioned Below Header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-[18%] w-[420px] h-[320px] rounded-full bg-[#8EB8D8]/16 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-[6%] w-[360px] h-[280px] rounded-full bg-[#F5DA54]/18 blur-3xl"
        />

        {/* Fixed Left Icon Rail */}
        <Sidebar
          activeSection={sidebarSection}
          onSelectSection={handleSelectSidebar}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {/* Fixed Header + Scrollable Content Column */}
        <div className="flex-1 min-w-0 h-full flex flex-col relative z-10">
          {/* Fixed Top Navigation Bar */}
          <header className="flex items-center justify-between gap-4 shrink-0 pr-5 sm:pr-8 pl-2 sm:pl-3 pt-5 sm:pt-6 pb-4">
            {/* Left Balance Spacer */}
            <div className="hidden md:block w-[104px] shrink-0" aria-hidden="true" />

            {/* Centered Segmented Nav Tabs */}
            <nav
              aria-label="Dashboard sections"
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto"
            >
              {TOP_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleSelectTab(tab)}
                    className={`px-4 py-2 rounded-lg text-[12px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#119956] ${
                      active
                        ? 'bg-black/[0.07] text-[#1B1D1F] font-medium'
                        : 'text-[#5A5E62] hover:text-[#1B1D1F] hover:bg-black/5 font-normal'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>

            {/* Primary CTA Button */}
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#2C2F33] hover:bg-[#222528] text-white text-[12px] font-medium whitespace-nowrap shrink-0 shadow-[0_2px_8px_rgba(30,33,36,0.16)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2F33]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Property</span>
            </button>
          </header>

          {/* Natural Invisible Rounded Clip Container Below Fixed Header */}
          <div className="flex-1 min-h-0 mr-5 sm:mr-8 ml-2 sm:ml-3 mb-4 rounded-[12px] overflow-hidden relative flex flex-col">
            {activeTab === 'Overview' ? (
              <OverviewGrid
                properties={properties}
                selectedProperty={selectedProperty}
                onSelectProperty={(prop) => setSelectedPropertyId(prop.id)}
                similarProperties={SIMILAR_PROPERTIES}
                onExportCard={handleExportCard}
                onInspectMetric={() => setActiveTab('Insights')}
              />
            ) : (
              <main className="flex-1 overflow-y-auto minimal-scrollbar pb-16">
                {activeTab === 'Explore Data' && (
                  <ExploreDataView
                    properties={properties}
                    similarProperties={SIMILAR_PROPERTIES}
                    onSelectProperty={(prop) => {
                      setSelectedPropertyId(prop.id);
                      setActiveTab('Overview');
                    }}
                  />
                )}

                {activeTab === 'Insights' && (
                  <InsightsView selectedProperty={selectedProperty} />
                )}

                {activeTab === 'Investors' && <InvestorsView investors={INVESTOR_RECORDS} />}
              </main>
            )}

            {/* Raised Fixed Bottom-Edge Page Fade Gradient */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(to top, #DCDCDC 0%, rgba(220, 220, 220, 0.88) 34%, rgba(220, 220, 220, 0.42) 68%, rgba(220, 220, 220, 0) 100%)',
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-30"
            />
          </div>
        </div>
      </div>

      {/* Add Property Modal */}
      <AddPropertyModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddProperty={handleAddProperty}
      />

      {/* Preferences Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard preferences"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-sm p-4"
        >
          <div className="glass-card-light w-full max-w-sm rounded-[14px] p-6 bg-white/88 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <h2 className="text-[16px] font-medium text-[#1E2124]">Workspace Preferences</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close preferences"
                className="p-1 rounded-md hover:bg-black/5 text-[#5B5F63] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-[#4A4E52]">
              <div className="flex items-center justify-between py-1">
                <span>Active Property</span>
                <span className="font-medium text-[#1E2124]">{selectedProperty.name}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>Reporting Currency</span>
                <span className="font-medium text-[#1E2124]">USD ($M)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>Benchmark Cohort</span>
                <span className="font-medium text-[#1E2124]">12 Similar Properties</span>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="px-4 py-2 rounded-md text-xs font-medium bg-[#109856] text-white hover:bg-[#0D854A] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Action Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#1E2124]/90 backdrop-blur-md text-white text-xs shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
