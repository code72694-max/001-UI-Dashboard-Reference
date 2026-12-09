import React from 'react';
import {
  Home,
  Building2,
  Database,
  Briefcase,
  ShieldPlus,
  MapPin,
  Settings,
} from 'lucide-react';

export type SidebarSection =
  | 'overview'
  | 'properties'
  | 'data'
  | 'portfolio'
  | 'risk'
  | 'locations';

interface SidebarProps {
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: { id: SidebarSection; label: string; Icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', Icon: Home },
  { id: 'properties', label: 'Properties', Icon: Building2 },
  { id: 'data', label: 'Data Ledger', Icon: Database },
  { id: 'portfolio', label: 'Portfolio', Icon: Briefcase },
  { id: 'risk', label: 'Compliance & Risk', Icon: ShieldPlus },
  { id: 'locations', label: 'Locations', Icon: MapPin },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  onOpenSettings,
}) => {
  return (
    <aside
      aria-label="Primary Sidebar"
      className="w-[68px] sm:w-[76px] h-full shrink-0 flex flex-col items-center justify-between py-6 select-none"
    >
      {/* Top Brand Mark (Coral-Orange Geometric Ribbon) */}
      <button
        type="button"
        onClick={() => onSelectSection('overview')}
        title="Property Performance Home"
        className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#119956]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 17.5L10.5 11.5L15.8 17.2L22.5 9.8"
            stroke="#F26B2E"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="9.8" r="2.1" fill="#F26B2E" />
        </svg>
      </button>

      {/* Center Vertical Navigation Stack */}
      <nav className="flex flex-col items-center gap-3 my-auto py-6">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectSection(id)}
              title={label}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#119956] ${
                isActive
                  ? 'bg-black/[0.07] text-[#1B1D1F]'
                  : 'text-[#4E5255] hover:text-[#1B1D1F] hover:bg-black/5'
              }`}
            >
              <Icon
                className="w-[17px] h-[17px]"
                strokeWidth={isActive ? 2.1 : 1.75}
                fill={isActive && id === 'overview' ? '#1B1D1F' : 'none'}
              />
            </button>
          );
        })}
      </nav>

      {/* Bottom Settings & User Avatar */}
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={onOpenSettings}
          title="Dashboard Preferences"
          aria-label="Dashboard Preferences"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4E5255] hover:text-[#1B1D1F] hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#119956]"
        >
          <Settings className="w-[17px] h-[17px]" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('portfolio')}
          title="Portfolio Manager Profile"
          className="w-8 h-8 rounded-[6px] overflow-hidden border border-white/65 shadow-sm hover:scale-[1.03] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#119956]"
        >
          <img
            src="/assets/extracted/user_avatar.jpg"
            alt="Portfolio Director"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </aside>
  );
};
