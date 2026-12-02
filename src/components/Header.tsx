import React from 'react';
import { Train, Info, Map, Home, KeyRound, Building } from 'lucide-react';
import { HubId, HousingMode, ApartmentSize, APARTMENT_SIZES } from '../types';
import { HUBS, HUB_IDS } from '../data/hubs';

interface HeaderProps {
  currentView: 'map' | 'case-study';
  onViewChange: (view: 'map' | 'case-study') => void;
  activeHub: HubId;
  onHubChange: (hub: HubId) => void;
  mode: HousingMode;
  onModeChange: (mode: HousingMode) => void;
  apartmentSize: ApartmentSize;
  onApartmentSizeChange: (size: ApartmentSize) => void;
  onOpenAbout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  activeHub,
  onHubChange,
  mode,
  onModeChange,
  apartmentSize,
  onApartmentSizeChange,
  onOpenAbout,
}) => {
  const currentHub = HUBS[activeHub];

  return (
    <header className="w-full flex-shrink-0 bg-white border-b border-hairline z-30 shadow-sm">
      {/* Row 1: Fixed-position Top Navigation Bar (identical height & switcher coordinates across both views and all viewports) */}
      <div className="h-12 sm:h-14 px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand & Context Subtitle */}
        <div className="min-w-0 flex-1 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onViewChange('map')}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-navy flex items-center justify-center text-white shadow-sm flex-shrink-0 cursor-pointer hover:bg-navy-dark transition-colors"
            title="Přejít na mapu"
            aria-label="Vlakem za bydlením – Mapa"
          >
            <Train className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {currentView === 'map' ? (
                <h1 className="m-0 min-w-0">
                  <button
                    type="button"
                    onClick={() => onViewChange('map')}
                    className="text-[15px] sm:text-lg xl:text-xl font-extrabold tracking-tight text-ink font-sans hover:text-navy transition-colors text-left whitespace-nowrap truncate block max-w-full"
                  >
                    Vlakem za bydlením
                  </button>
                </h1>
              ) : (
                <button
                  type="button"
                  onClick={() => onViewChange('map')}
                  className="text-[15px] sm:text-lg xl:text-xl font-extrabold tracking-tight text-ink font-sans hover:text-navy transition-colors text-left whitespace-nowrap truncate block max-w-full"
                >
                  Vlakem za bydlením
                </button>
              )}
              <span className="hidden sm:inline-block flex-shrink-0 text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-navy/10 text-navy border border-navy/20">
                ČR 2026
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-ink-muted truncate leading-tight">
              {currentView === 'map' ? (
                <>
                  <span className="sm:hidden">
                    Bydlení &amp; dojezd <span className="font-semibold text-ink">{currentHub.toLabel}</span>
                  </span>
                  <span className="hidden sm:inline">
                    Dostupnost bydlení a dojezdová doba vlakem{' '}
                    <span className="font-semibold text-ink">{currentHub.toLabel}</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="sm:hidden">
                    Studie bytu: <span className="font-semibold text-ink">Lovosice</span>
                  </span>
                  <span className="hidden sm:inline">
                    Případová studie reálného bytu:{' '}
                    <span className="font-semibold text-ink">Lovosice (3 min od vlaku)</span>
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Anchored Primary View Switcher & About (identical position and height in both views) */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <div
            className="flex items-center bg-paper p-0.5 rounded-lg border border-hairline h-8 text-[11px] sm:text-xs"
            role="tablist"
            aria-label="Přepínání pohledu"
          >
            <button
              type="button"
              role="tab"
              aria-selected={currentView === 'map'}
              onClick={() => onViewChange('map')}
              className={`h-full px-2 sm:px-2.5 xl:px-3 inline-flex items-center gap-1.5 font-semibold rounded-md whitespace-nowrap ${
                currentView === 'map'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Map className="w-3.5 h-3.5 hidden sm:inline-block flex-shrink-0" />
              <span className="sm:hidden">Mapa</span>
              <span className="hidden sm:inline">Mapa ČR</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={currentView === 'case-study'}
              onClick={() => onViewChange('case-study')}
              className={`h-full px-2 sm:px-2.5 xl:px-3 inline-flex items-center gap-1.5 font-semibold rounded-md whitespace-nowrap ${
                currentView === 'case-study'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Building className="w-3.5 h-3.5 hidden sm:inline-block flex-shrink-0" />
              <span className="sm:hidden">Příklad</span>
              <span className="hidden sm:inline lg:hidden">Modelový příklad</span>
              <span className="hidden lg:inline">Modelový příklad: Lovosice</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="h-8 w-8 lg:w-auto lg:px-3 inline-flex items-center justify-center gap-1.5 text-ink-muted hover:text-navy hover:bg-paper rounded-lg border border-hairline transition-colors text-xs font-medium flex-shrink-0"
            title="O datech a metodice"
            aria-label="O datech a metodice"
          >
            <Info className="w-4 h-4 lg:w-3.5 lg:h-3.5 flex-shrink-0" />
            <span className="hidden lg:inline whitespace-nowrap">O datech</span>
          </button>
        </div>

      </div>

      {/* Row 2: Map Filter Controls Bar (rendered only in map view below the fixed nav bar) */}
      {currentView === 'map' && (
        <div className="w-full border-t border-hairline/80 bg-paper/50 px-3 py-1.5 sm:px-5 sm:py-2 lg:px-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
            {/* Target Hub Switcher */}
            <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 bg-paper p-0.5 sm:p-1 rounded-lg border border-hairline">
              <span className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider pl-1.5 hidden lg:inline">
                Cíl:
              </span>
              {HUB_IDS.map((hubId) => {
                const hub = HUBS[hubId];
                const isActive = activeHub === hubId;
                return (
                  <button
                    key={hubId}
                    type="button"
                    onClick={() => onHubChange(hubId)}
                    className={`px-2 xl:px-2.5 py-1 font-semibold rounded-md transition-all text-center whitespace-nowrap ${
                      isActive
                        ? 'bg-navy text-white shadow-sm'
                        : 'text-ink-muted hover:text-ink hover:bg-white/60'
                    }`}
                  >
                    {hub.label}
                  </button>
                );
              })}
            </div>

            {/* Mode & Apartment Size group (fits together on one row on mobile) */}
            <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2">
              {/* Mode Switcher: Buy vs Rent */}
              <div className="flex items-center bg-paper p-0.5 sm:p-1 rounded-lg border border-hairline">
                <button
                  type="button"
                  onClick={() => onModeChange('buy')}
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 font-semibold rounded-md transition-all whitespace-nowrap ${
                    mode === 'buy'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Koupě</span>
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('rent')}
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 font-semibold rounded-md transition-all whitespace-nowrap ${
                    mode === 'rent'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Nájem</span>
                </button>
              </div>

              {/* Apartment Size Pills */}
              <div className="flex items-center bg-paper p-0.5 sm:p-1 rounded-lg border border-hairline">
                <span className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider pl-1.5 pr-1 hidden lg:inline">
                  Byt:
                </span>
                {APARTMENT_SIZES.map((opt) => {
                  const isActive = apartmentSize === opt.size;
                  return (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => onApartmentSizeChange(opt.size)}
                      className={`px-2 py-1 font-semibold rounded-md transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-navy shadow-sm'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                      title={opt.label}
                    >
                      <span className="hidden lg:inline">{opt.label}</span>
                      <span className="lg:hidden">{opt.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
    </header>
  );
};
