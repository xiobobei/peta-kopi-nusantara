import React, { useState, useMemo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';

const GEO_URL = '/indonesia-topo.json';

const PROVINCE_TO_COFFEE = {
  Aceh: 'gayo',
  'Sulawesi Selatan': 'toraja',
  Bali: 'kintamani',
  'Jawa Barat': 'ciwidey',
  'Nusa Tenggara Timur': 'bajawa',
};

function matchProvinceToData(provinceName, coffeeList) {
  if (!provinceName) return null;
  const coffeeId = PROVINCE_TO_COFFEE[provinceName];
  if (!coffeeId) return null;
  return coffeeList.find((c) => c.id === coffeeId) || null;
}

export default function IndonesiaMap({
  coffeeData,
  filteredCoffee,
  selectedCoffee,
  selectedTaste,
  onSelectCoffee,
  darkMode,
}) {
  const [hoveredProvince, setHoveredProvince] = useState(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, name: '', coffee: null });

  const visibleIds = useMemo(
    () => new Set(filteredCoffee.map((c) => c.id)),
    [filteredCoffee]
  );

  const getFillColor = (coffeeInProvince, isSelected, isHovered) => {
    if (!coffeeInProvince) return isHovered ? '#c9b798' : '#d8c6a8';
    if (!visibleIds.has(coffeeInProvince.id)) return selectedTaste ? '#b9aa91' : '#d8c6a8';
    if (isSelected) return '#c47a2c';
    if (isHovered) return '#4f8a68';
    return '#2f6b4f';
  };

  const strokeColor = '#f8efe0';

  return (
    <div className="map-stage relative w-full overflow-hidden rounded-[1.25rem] border border-[#c7b08e] bg-[#e8f0ec] dark:border-[#514535] dark:bg-[#e8f0ec]" style={{ aspectRatio: '16/9', minHeight: '240px' }}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_48%_44%,rgba(255,250,242,0.45),transparent_34%),linear-gradient(180deg,rgba(232,240,236,0.72),rgba(218,228,222,0.5))]" />

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [118, -2.5],
          scale: 1100,
        }}
        width={900}
        height={500}
        style={{ width: '100%', height: '100%', position: 'relative', zIndex: 1 }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const provinceName = geo.properties?.PROVINSI || '';
              const coffeeInProvince = matchProvinceToData(provinceName, coffeeData);
              const isSelected = selectedCoffee && coffeeInProvince?.id === selectedCoffee.id;
              const isHovered = hoveredProvince === geo.rsmKey;
              const isClickable = coffeeInProvince && visibleIds.has(coffeeInProvince.id);
              const isDimmedCoffee = coffeeInProvince && selectedTaste && !visibleIds.has(coffeeInProvince.id);

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getFillColor(coffeeInProvince, isSelected, isHovered)}
                  stroke={strokeColor}
                  strokeWidth={0.9}
                  onMouseEnter={(evt) => {
                    setHoveredProvince(geo.rsmKey);
                    if (isClickable) {
                      const rect = evt.target.closest('svg')?.getBoundingClientRect();
                      if (rect) {
                        setTooltip({
                          show: true,
                          x: evt.clientX - rect.left,
                          y: evt.clientY - rect.top - 10,
                          name: coffeeInProvince.nama_daerah,
                          coffee: coffeeInProvince,
                        });
                      }
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredProvince(null);
                    setTooltip((t) => ({ ...t, show: false }));
                  }}
                  onClick={() => {
                    if (isClickable) onSelectCoffee(coffeeInProvince);
                  }}
                  style={{
                    default: {
                      outline: 'none',
                      opacity: isDimmedCoffee ? 0.46 : 1,
                    },
                    hover: {
                      outline: 'none',
                      cursor: isClickable ? 'pointer' : 'default',
                      opacity: isDimmedCoffee ? 0.6 : 1,
                    },
                    pressed: { outline: 'none', opacity: isDimmedCoffee ? 0.6 : 1 },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {tooltip.show && (
        <div
          className="pointer-events-none absolute z-20 rounded-xl border border-[#d8c7ad] bg-[#fffaf2] px-3 py-2 text-xs font-black text-[#1f1a14] shadow-[0_12px_35px_rgba(77,52,24,0.18)] dark:border-[#3a3329] dark:bg-[#242019] dark:text-[#fffaf2]"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translate(-50%, -100%)',
          }}
        >
          {tooltip.name}
        </div>
      )}

      {coffeeData.map((coffee) => {
        const isSelected = selectedCoffee?.id === coffee.id;
        const isHighlighted = visibleIds.has(coffee.id);
        return (
          <CoffeeMarkerLabel
            key={coffee.id}
            coffee={coffee}
            isSelected={isSelected}
            isHighlighted={isHighlighted}
            selectedTaste={selectedTaste}
            darkMode={darkMode}
            onSelectCoffee={isHighlighted ? onSelectCoffee : undefined}
          />
        );
      })}
    </div>
  );
}

function CoffeeMarkerLabel({ coffee, isSelected, isHighlighted, selectedTaste, darkMode, onSelectCoffee }) {
  const positions = {
    gayo: { top: '18%', left: '13%' },
    toraja: { top: '50%', left: '55%' },
    kintamani: { top: '68%', left: '48%' },
    ciwidey: { top: '65%', left: '38%' },
    bajawa: { top: '70%', left: '58%' },
  };

  const pos = positions[coffee.id];
  if (!pos) return null;

  return (
    <button
      type="button"
      className={`absolute z-10 flex items-center gap-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] dark:focus-visible:ring-offset-[#171510] ${
        isSelected ? 'scale-110' : 'scale-100'
      } ${selectedTaste && !isHighlighted ? 'opacity-35' : 'opacity-100'}`}
      style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }}
      onClick={() => onSelectCoffee?.(coffee)}
      disabled={!onSelectCoffee}
      aria-label={`Buka detail kopi ${coffee.nama_daerah}`}
    >
      <span
        className={`h-3 w-3 rounded-full border-2 shadow-[0_0_0_4px_rgba(255,250,242,0.75)] dark:shadow-[0_0_0_4px_rgba(17,16,13,0.75)] ${
          isSelected
            ? 'animate-pulse-soft border-[#8a4c20] bg-[#c47a2c]'
            : 'border-[#fffaf2] bg-[#2f6b4f]'
        }`}
      />
      <span
        className={`hidden rounded-full px-2 py-0.5 text-[10px] font-black shadow-sm sm:inline-block ${
          isSelected
            ? 'bg-[#1f1a14] text-[#fffaf2] dark:bg-[#fffaf2] dark:text-[#1f1a14]'
            : 'bg-[#fffaf2]/92 text-[#1f1a14]'
        }`}
        style={{
          textShadow: darkMode ? '0 1px 3px rgba(0,0,0,0.45)' : 'none',
        }}
      >
        {coffee.nama_daerah}
      </span>
    </button>
  );
}
