import React, { useEffect } from 'react';
import { X, Train, Database, ArrowRight } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-ink/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] supports-[height:100dvh]:max-h-[90dvh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-hairline p-5 sm:p-6 md:p-8 text-ink"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 text-ink-muted hover:text-ink hover:bg-paper rounded-lg transition-colors"
          aria-label="Zavřít"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-navy text-xs font-bold uppercase tracking-wider mb-2 pr-10">
          <Train className="w-4 h-4 flex-shrink-0" />
          <span>Metodika &amp; datové zdroje · ČR 2026</span>
        </div>

        <h2
          id="about-modal-title"
          className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-ink mb-4 pr-8"
        >
          Krize bydlení je v Česku především krizí dopravy
        </h2>

        <div className="space-y-4 text-sm leading-relaxed text-ink/90">
          <p className="font-medium text-sm sm:text-base text-ink">
            Zatímco v Praze a Brně překračují ceny bytů 120 až 145 tisíc Kč za m², v obcích vzdálených 35 až 60 minut moderním vlakem klesá cena na třetinu až polovinu. U bytu 45–70 m² to znamená rozdíl <strong className="text-navy">3 až 5 milionů Kč</strong> a úsporu na splátce hypotéky přes <strong className="text-navy">15 000 až 25 000 Kč měsíčně</strong>.
          </p>

          <h3 className="font-bold text-base text-ink pt-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-navy flex-shrink-0" />
            <span>Datové zdroje a metodika</span>
          </h3>

          <ul className="space-y-2 text-xs text-ink-muted list-disc list-inside">
            <li>
              <strong className="text-ink">Železniční data (JŘ 2026):</strong> Cestovní časy, intervaly ve špičce, první a poslední spoje vychází z platných jízdních řádů Správy železnic a dopravců (České dráhy, RegioJet, Leo Express, Arriva, PID, IDS JMK).
            </li>
            <li>
              <strong className="text-ink">Ceny nemovitostí:</strong> Mediánové nabídkové ceny bytů (koupě a nájem) k roku 2026 ve třech hladinách za m² podle velikosti bytu (1+kk 30 m², 2+kk 45 m², 3+kk 70 m²), protože menší byty mají vyšší jednotkovou cenu za m².
            </li>
            <li>
              <strong className="text-ink">Hypoteční kalkulace:</strong> Modelováno na standardních parametrech: 80 % LTV, úroková sazba 4,99 % p.a., splatnost 30 let (360 měsíčních anuitních splátek).
            </li>
            <li>
              <strong className="text-ink">Pokrytí sítě:</strong> Kurátorovaný přehled <strong>110 železničních lokalit v ČR</strong> (78 hlavních uzlových a regionálních stanic + 32 mezilehlých stanic v detailní mapě Prahy a Středočeského kraje) s výběrem z 9 pražských cílových nádraží.
            </li>
          </ul>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto justify-center px-5 py-2.5 bg-navy text-white text-sm font-semibold rounded-lg hover:bg-navy-dark transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <span>Prozkoumat mapu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
