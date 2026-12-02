import React, { useState } from 'react';
import {
  Train,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Filter,
} from 'lucide-react';
import {
  Station,
  HubInfo,
  HousingMode,
  ApartmentSize,
  APARTMENT_SIZE_MAP,
  FilterState,
  FrequencyFilter,
  LastTrainFilter,
  SortOption,
  PragueTargetMode,
  TrainConnection,
} from '../types';
import { ResolvedPragueConnection } from '../utils/pragueRouting';
import {
  calculateStationMetrics,
  formatCzechNumber,
  formatPriceDiffBadge,
} from '../utils/calculations';
import { StationDetail } from './StationDetail';
import { STATIONS } from '../data/stations';
import { CustomSelect, CustomSelectOption } from './CustomSelect';

const PRAGUE_TARGET_OPTIONS: CustomSelectOption<PragueTargetMode>[] = [
  { value: 'first', label: '⚡ První stanice v Praze (nejrychlejší vstup)', dividerAfter: true },
  { value: 'hln', label: 'Praha hl.n. (výchozí · Metro C)' },
  { value: 'masarykovo', label: 'Praha Masarykovo n. (Metro B)' },
  { value: 'smichov', label: 'Praha-Smíchov (Metro B · Anděl)' },
  { value: 'podbaba', label: 'Praha-Podbaba (Tram · Dejvice / P6)' },
  { value: 'holesovice', label: 'Praha-Holešovice (Metro C · P7)' },
  { value: 'liben', label: 'Praha-Libeň (Tram · Vysočany / Karlín)' },
  { value: 'vysocany', label: 'Praha-Vysočany (Metro B · P9)' },
  { value: 'vrsovice', label: 'Praha-Vršovice (Tram · P10 / Vinohrady)' },
  { value: 'veleslavin', label: 'Praha-Veleslavín (Metro A · Letiště)' },
];

const SORT_OPTIONS: CustomSelectOption<SortOption>[] = [
  { value: 'value', label: 'Nejlepší poměr cena/čas' },
  { value: 'price', label: 'Nejlevnější m²' },
  { value: 'time', label: 'Nejrychlejší dojezd' },
  { value: 'savings', label: 'Největší úspora' },
];

interface SidebarProps {
  stations: Station[];
  allEligibleCount: number;
  activeHub: HubInfo;
  mode: HousingMode;
  apartmentSize: ApartmentSize;
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  isFiltered: boolean;
  selectedStationId: string | null;
  onSelectStation: (stationId: string | null) => void;
  hoveredStationId: string | null;
  onHoverStation: (stationId: string | null) => void;
  onOpenCaseStudy?: () => void;
  pragueTargetMode?: PragueTargetMode;
  onPragueTargetModeChange?: (targetMode: PragueTargetMode) => void;
  pragueDetailMode?: boolean;
  onPragueDetailModeChange?: (enabled: boolean) => void;
  resolvedConnectionsMap?: Map<string, TrainConnection | ResolvedPragueConnection>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  stations,
  allEligibleCount,
  activeHub,
  mode,
  apartmentSize,
  filters,
  onFilterChange,
  onResetFilters,
  isFiltered,
  selectedStationId,
  onSelectStation,
  hoveredStationId,
  onHoverStation,
  onOpenCaseStudy,
  pragueTargetMode = 'hln',
  onPragueTargetModeChange,
  pragueDetailMode = false,
  onPragueDetailModeChange,
  resolvedConnectionsMap,
}) => {
  // Default collapsed on mobile so station results are immediately visible above the fold
  const [filtersCollapsed, setFiltersCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // If a station is selected, render StationDetail (check filtered stations first, then all stations)
  const selectedStation = selectedStationId
    ? stations.find((s) => s.id === selectedStationId) ||
      STATIONS.find((s) => s.id === selectedStationId) ||
      null
    : null;

  if (selectedStation) {
    return (
      <aside className="w-full md:w-[400px] lg:w-[440px] h-full flex flex-col bg-white border-r border-hairline overflow-hidden z-20 shadow-md">
        <StationDetail
          station={selectedStation}
          hub={activeHub}
          mode={mode}
          apartmentSize={apartmentSize}
          onBack={() => onSelectStation(null)}
          onOpenCaseStudy={onOpenCaseStudy}
          resolvedConnection={resolvedConnectionsMap?.get(selectedStation.id)}
        />
      </aside>
    );
  }

  const currentPriceMax = mode === 'buy' ? filters.maxBuyPrice : filters.maxRentPrice;
  const priceSliderMin = mode === 'buy' ? 35000 : 150;
  const priceSliderMax = mode === 'buy' ? 170000 : 520;
  const priceSliderStep = mode === 'buy' ? 5000 : 10;

  return (
    <aside className="w-full md:w-[400px] lg:w-[440px] h-full flex flex-col bg-paper border-r border-hairline overflow-y-auto md:overflow-hidden z-20">
      {/* Filters Header Accordion */}
      <div className="bg-white border-b border-hairline p-3 sm:p-4 space-y-2.5 sm:space-y-3 shadow-sm flex-shrink-0">
        {/* Prague-Exclusive Settings Bar */}
        {activeHub.id === 'praha' && (
          <div className="bg-navy/5 border border-navy/15 rounded-xl p-2.5 sm:p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-navy flex-shrink-0" />
                <span>Nastavení Prahy</span>
              </span>
              <span className="text-[10px] font-mono font-semibold text-navy/80 bg-white px-1.5 py-0.5 rounded border border-navy/10 whitespace-nowrap">
                9 pražských nádraží
              </span>
            </div>

            {/* Target Station Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-ink block">
                Cílová stanice v Praze:
              </label>
              <CustomSelect
                value={pragueTargetMode}
                options={PRAGUE_TARGET_OPTIONS}
                onChange={(val) => onPragueTargetModeChange?.(val)}
                ariaLabel="Cílová stanice v Praze"
                buttonClassName="px-2.5 py-1.5 text-xs"
              />

              {pragueTargetMode === 'first' && (
                <p className="text-[10.5px] text-navy/90 font-medium leading-tight pt-0.5">
                  ℹ️ Zobrazuje čas a název první pražské stanice na trase (např. Lovosice → Praha-Podbaba).
                </p>
              )}
            </div>

            {/* Detailed Map Toggle */}
            <div className="pt-2 border-t border-navy/10 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-bold text-ink block">Detailní mapa (+32 mezilehlých stanic)</span>
                <span className="text-[10.5px] text-ink-muted block leading-tight">
                  Zobrazí i menší koridorové stanice (Bohušovice, Pečky, Čerčany…)
                </span>
              </div>

              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={pragueDetailMode}
                  onChange={(e) => onPragueDetailModeChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-hairline peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-hairline after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-navy"></div>
              </label>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setFiltersCollapsed(!filtersCollapsed)}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-navy-dark transition-colors min-w-0"
          >
            <Filter className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Filtry dojezdu &amp; rozpočtu</span>
            {filtersCollapsed ? (
              <ChevronDown className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
            )}
          </button>

          {isFiltered ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="flex items-center gap-1 text-[11px] font-semibold text-rose-700 hover:text-rose-900 transition-colors flex-shrink-0 whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Resetovat filtry</span>
            </button>
          ) : (
            filtersCollapsed && (
              <span className="text-[10.5px] font-mono text-ink-muted flex-shrink-0 whitespace-nowrap">
                ≤ {filters.maxDurationMin} min
              </span>
            )
          )}
        </div>

        {!filtersCollapsed && (
          <div className="space-y-3 pt-1 text-xs">
            {/* Travel Time Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-ink">
                  Max. dojezd vlakem {activeHub.toLabel}:
                </span>
                <span className="font-mono font-bold text-navy tabular-nums bg-paper px-1.5 py-0.5 rounded border border-hairline whitespace-nowrap flex-shrink-0">
                  {filters.maxDurationMin} min
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={210}
                step={5}
                value={filters.maxDurationMin}
                onChange={(e) => onFilterChange({ maxDurationMin: Number(e.target.value) })}
                className="w-full h-1.5 bg-hairline rounded-lg appearance-none cursor-pointer accent-navy"
              />
              <div className="flex justify-between text-[10px] text-ink-muted font-mono">
                <span>15 min</span>
                <span>60 min</span>
                <span>120 min</span>
                <span>210 min</span>
              </div>
            </div>

            {/* Price Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-ink">
                  Max. cena za m² ({APARTMENT_SIZE_MAP[apartmentSize].shortLabel}):
                </span>
                <span className="font-mono font-bold text-navy tabular-nums bg-paper px-1.5 py-0.5 rounded border border-hairline whitespace-nowrap flex-shrink-0">
                  {formatCzechNumber(currentPriceMax)} Kč/m²
                </span>
              </div>
              <input
                type="range"
                min={priceSliderMin}
                max={priceSliderMax}
                step={priceSliderStep}
                value={currentPriceMax}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (mode === 'buy') {
                    onFilterChange({ maxBuyPrice: val });
                  } else {
                    onFilterChange({ maxRentPrice: val });
                  }
                }}
                className="w-full h-1.5 bg-hairline rounded-lg appearance-none cursor-pointer accent-navy"
              />
              <div className="flex justify-between text-[10px] text-ink-muted font-mono">
                <span>{formatCzechNumber(priceSliderMin)}</span>
                <span>{formatCzechNumber(priceSliderMax)} Kč/m²</span>
              </div>
            </div>

            {/* Peak Frequency Segmented Control */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-ink block">
                Min. četnost ve špičce:
              </span>
              <div className="grid grid-cols-4 gap-1 bg-paper p-0.5 rounded-lg border border-hairline text-center">
                {(
                  [
                    { key: 'all', label: 'Vše' },
                    { key: '1h', label: '1× / hod' },
                    { key: '2h', label: '2× / hod' },
                    { key: '4h', label: '4× / hod' },
                  ] as { key: FrequencyFilter; label: string }[]
                ).map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onFilterChange({ minFrequency: key })}
                    className={`py-1 text-[11px] font-semibold rounded transition-all ${
                      filters.minFrequency === key
                        ? 'bg-white text-navy font-bold shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Last Return Train Segmented Control */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-ink block">
                Poslední vlak {activeHub.fromLabel} domů:
              </span>
              <div className="grid grid-cols-4 gap-1 bg-paper p-0.5 rounded-lg border border-hairline text-center">
                {(
                  [
                    { key: 'any', label: 'Kdykoliv' },
                    { key: 'after21', label: 'po 21:00' },
                    { key: 'after22', label: 'po 22:00' },
                    { key: 'after23', label: 'po 23:00' },
                  ] as { key: LastTrainFilter; label: string }[]
                ).map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onFilterChange({ lastTrain: key })}
                    className={`py-1 text-[11px] font-semibold rounded transition-all ${
                      filters.lastTrain === key
                        ? 'bg-white text-navy font-bold shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Only Toggle */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-[11px] font-semibold text-ink select-none">
                <input
                  type="checkbox"
                  checked={filters.directOnly}
                  onChange={(e) => onFilterChange({ directOnly: e.target.checked })}
                  className="w-4 h-4 rounded border-hairline text-navy focus:ring-0 cursor-pointer accent-navy"
                />
                <span>Pouze přímé spoje bez přestupu</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Summary Strip & Sorting */}
      <div className="bg-paper px-3 sm:px-4 py-2 sm:py-2.5 border-b border-hairline flex items-center justify-between gap-2 text-xs flex-shrink-0">
        <span className="font-semibold text-ink whitespace-nowrap">
          Nalezeno <strong className="font-mono text-navy font-bold">{stations.length}</strong> z {allEligibleCount} stanic
        </span>

        <div className="flex items-center gap-1.5 text-[11px] min-w-0">
          <span className="text-ink-muted hidden sm:inline">Řazení:</span>
          <CustomSelect
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(val) => onFilterChange({ sort: val })}
            ariaLabel="Řazení stanic"
            buttonClassName="px-2 py-1 text-[11px] rounded-md"
            menuAlign="right"
            menuClassName="w-[210px]"
          />
        </div>
      </div>

      {/* Station Cards List */}
      <div className="md:flex-1 md:overflow-y-auto p-3 space-y-2">
        {stations.length === 0 ? (
          <div className="bg-white rounded-xl border border-hairline p-6 sm:p-8 text-center space-y-3 my-4 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-paper mx-auto flex items-center justify-center text-ink-muted">
              <Filter className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-ink">Žádná stanice neodpovídá filtrům</h4>
            <p className="text-xs text-ink-muted">
              Zkuste zvětšit maximální dojezdovou dobu, posunout cenový limit nebo povolit přestupní spoje.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 bg-navy text-white text-xs font-semibold rounded-lg hover:bg-navy-dark transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Resetovat filtry</span>
            </button>
          </div>
        ) : (
          stations.map((station) => {
            const connection = resolvedConnectionsMap?.get(station.id) ?? station.connections[activeHub.id]!;
            const resolved = resolvedConnectionsMap?.get(station.id) as ResolvedPragueConnection | undefined;
            const metrics = calculateStationMetrics(
              station,
              connection,
              activeHub,
              mode,
              apartmentSize
            );
            const diffBadge = formatPriceDiffBadge(metrics.priceDifference, mode);
            const isHovered = hoveredStationId === station.id;

            return (
              <div
                key={station.id}
                onClick={() => onSelectStation(station.id)}
                onMouseEnter={() => onHoverStation(station.id)}
                onMouseLeave={() => onHoverStation(null)}
                className={`group bg-white rounded-lg border p-3 cursor-pointer transition-all ${
                  isHovered
                    ? 'border-navy shadow-md ring-1 ring-navy/20 bg-paper/20'
                    : 'border-hairline hover:border-ink-muted/50 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-ink tracking-tight group-hover:text-navy transition-colors flex items-center gap-1.5">
                      <span>{station.name}</span>
                    </h3>
                    <span className="text-[10px] text-ink-muted block">{station.region}</span>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="font-mono font-bold text-xs sm:text-sm text-navy tabular-nums whitespace-nowrap">
                      {formatCzechNumber(metrics.totalApartmentPrice)}&nbsp;Kč
                      {mode === 'rent' && <span className="text-[10px] font-normal text-ink-muted">/měs.</span>}
                    </div>

                    <div className="flex items-center justify-end gap-1 text-[10px] text-ink-muted mt-0.5 whitespace-nowrap">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: metrics.colorHex }}
                      />
                      <span className="font-mono tabular-nums">{formatCzechNumber(metrics.pricePerSqm)} Kč/m²</span>
                      <span className="font-medium text-ink/70">· {APARTMENT_SIZE_MAP[apartmentSize].shortLabel}</span>
                    </div>

                    <div className="mt-1">
                      <span
                        className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded border inline-block whitespace-nowrap ${
                          diffBadge.isPositive
                            ? 'bg-emerald-50 text-price-tier1 border-price-tier1/20'
                            : 'bg-rose-50 text-price-tier5 border-price-tier5/20'
                        }`}
                      >
                        {diffBadge.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Train details & timetable monospace strip */}
                <div className="flex flex-wrap items-center justify-between text-[11px] pt-2 border-t border-hairline/80 gap-x-2 gap-y-1">
                  <div className="flex items-center gap-1.5 font-mono font-bold text-navy flex-wrap">
                    <Train className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="whitespace-nowrap">{connection.durationMin} min</span>
                    {activeHub.id === 'praha' && (
                      <span className="text-[10px] font-sans font-medium text-navy/80 bg-navy/5 px-1.5 py-0.5 rounded border border-navy/15 whitespace-nowrap">
                        → {resolved?.targetStationShortName || connection.terminus}
                      </span>
                    )}
                    {resolved?.requiresPragueTransfer && (
                      <span className="text-[9.5px] font-sans font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 whitespace-nowrap">
                        Přestup v Praze
                      </span>
                    )}
                  </div>

                  <div className="font-mono text-[10px] text-ink-muted flex-shrink-0 text-right whitespace-nowrap ml-auto">
                    <span>{connection.peakTrainsPerHour}×/hod</span>
                    <span className="mx-1">·</span>
                    <span title={`Poslední noční vlak ${activeHub.fromLabel}`}>posl. {connection.lastTrainFromHub}</span>
                    <span className="mx-1">·</span>
                    <span>{connection.isDirect ? 'Přímý' : 'Přestup'}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
