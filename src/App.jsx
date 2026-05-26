import React, { useState, useCallback } from 'react';
import { Compass, MapPinned, Mountain, Sprout, Sparkles } from 'lucide-react';
import Header from './components/Header';
import IndonesiaMap from './components/IndonesiaMap';
import DetailPanel from './components/DetailPanel';
import { useDarkMode } from './hooks/useDarkMode';
import coffeeData from './data/coffeeData.json';

export default function App() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [selectedTaste, setSelectedTaste] = useState(null);

  const filteredCoffee = selectedTaste
    ? coffeeData.filter((coffee) => coffee.preference_tags?.includes(selectedTaste))
    : coffeeData;

  const handleSelectCoffee = useCallback((coffee) => {
    setSelectedCoffee((prev) => (prev?.id === coffee.id ? null : coffee));
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedCoffee(null);
  }, []);

  const handleSelectTaste = useCallback((tasteId) => {
    setSelectedTaste((prev) => (prev === tasteId ? null : tasteId));
    setSelectedCoffee(null);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1e8] text-[#1f1a14] selection:bg-[#c47a2c]/30 dark:bg-[#11100d] dark:text-[#fffaf2]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,229,216,0.65),transparent_34%),linear-gradient(115deg,rgba(255,250,242,0.9),rgba(239,228,211,0.2)_42%,rgba(196,122,44,0.12))] dark:bg-[radial-gradient(circle_at_top_left,rgba(63,111,78,0.18),transparent_32%),linear-gradient(115deg,rgba(36,32,25,0.92),rgba(17,16,13,0.4)_48%,rgba(196,122,44,0.08))]" />
      <div className="atlas-noise pointer-events-none fixed inset-0 opacity-[0.32] dark:opacity-[0.18]" />

      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="relative">
        <section className="mx-auto max-w-7xl px-4 pb-5 pt-24 sm:px-6 lg:px-8">
          <div className="grid gap-6 animate-fade-in lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#c47a2c]/25 bg-[#fffaf2]/75 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] shadow-sm dark:border-[#c47a2c]/30 dark:bg-[#191713]/80 dark:text-[#e9b46d]">
                <Compass size={13} />
                Atlas Kopi Indonesia
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.02] tracking-normal text-[#1f1a14] sm:text-5xl lg:text-6xl dark:text-[#fffaf2]">
                Peta Kopi Nusantara
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#71685c] sm:text-base dark:text-[#b8ad9c]">
                Jelajahi origin kopi lokal lewat peta interaktif, profil rasa, ketinggian tanam,
                proses pasca-panen, dan rekomendasi seduh dalam satu tampilan ringkas.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/70 p-2 shadow-[0_18px_50px_rgba(77,52,24,0.08)] backdrop-blur-xl dark:border-[#3a3329] dark:bg-[#191713]/70">
              <Stat icon={<MapPinned size={17} />} value={coffeeData.length} label="Origin" />
              <Stat icon={<Mountain size={17} />} value="1.9k" label="MDPL max" />
              <Stat icon={<Sprout size={17} />} value="5" label="Profil rasa" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row">
            <div className="min-w-0 flex-1">
              <div className="atlas-card overflow-hidden p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] dark:text-[#e9b46d]">
                      Interactive Map
                    </p>
                    <h2 className="text-lg font-black text-[#1f1a14] dark:text-[#fffaf2]">
                      Pilih provinsi penghasil kopi
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-[#71685c] dark:text-[#b8ad9c]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#3f6f4e]" />
                      Origin
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#c47a2c]" />
                      Aktif
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full border border-[#d8c7ad] bg-[#efe4d3] dark:border-[#3a3329] dark:bg-[#242019]" />
                      Lainnya
                    </span>
                  </div>
                </div>

                <IndonesiaMap
                  coffeeData={coffeeData}
                  filteredCoffee={filteredCoffee}
                  selectedCoffee={selectedCoffee}
                  selectedTaste={selectedTaste}
                  onSelectCoffee={handleSelectCoffee}
                  darkMode={darkMode}
                />
              </div>
            </div>

            <div className="hidden w-[390px] shrink-0 lg:block">
              {selectedCoffee ? (
                <div className="animate-slide-in-right">
                  <DetailPanel coffee={selectedCoffee} onClose={handleClosePanel} darkMode={darkMode} />
                </div>
              ) : (
                <TasteFinder
                  selectedTaste={selectedTaste}
                  onSelectTaste={handleSelectTaste}
                  onSelectCoffee={handleSelectCoffee}
                  filteredCoffee={filteredCoffee}
                />
              )}
            </div>
          </div>
        </section>

        {selectedCoffee && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-[#11100d]/55 backdrop-blur-xs"
              onClick={handleClosePanel}
            />
            <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] animate-slide-up">
              <div className="bottom-sheet-handle mt-3" />
              <DetailPanel
                coffee={selectedCoffee}
                onClose={handleClosePanel}
                darkMode={darkMode}
                isMobile
              />
            </div>
          </div>
        )}
      </main>

      <footer className="relative border-t border-[#d8c7ad]/60 py-7 text-center text-xs font-semibold text-[#8b8072] dark:border-[#3a3329] dark:text-[#756b5e]">
        <p>Peta Kopi Nusantara - Prototype Portfolio</p>
      </footer>
    </div>
  );
}

const tasteOptions = [
  { id: 'segar', label: 'Segar', hint: 'fruity dan ringan' },
  { id: 'manis', label: 'Manis', hint: 'madu, karamel, cokelat' },
  { id: 'bold', label: 'Bold', hint: 'tebal dan kuat' },
  { id: 'rendah_asam', label: 'Rendah asam', hint: 'lebih nyaman di lidah' },
  { id: 'cokelat', label: 'Cokelat', hint: 'aman untuk mulai' },
  { id: 'rempah', label: 'Rempah', hint: 'hangat dan earthy' },
];

function TasteFinder({ selectedTaste, onSelectTaste, onSelectCoffee, filteredCoffee }) {
  const recommendations = selectedTaste ? filteredCoffee : coffeeData.filter((coffee) => ['ciwidey', 'kintamani', 'gayo'].includes(coffee.id));

  return (
    <div className="atlas-card flex h-full min-h-[430px] flex-col p-6 animate-fade-in">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d8e5d8] text-[#3f6f4e] dark:bg-[#243528] dark:text-[#93c49d]">
        <Sparkles size={23} strokeWidth={2.4} />
      </div>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] dark:text-[#e9b46d]">
        Taste Finder
      </p>
      <h3 className="mt-2 text-2xl font-black leading-tight text-[#1f1a14] dark:text-[#fffaf2]">
        Mulai dari rasa yang kamu suka.
      </h3>
      <p className="mt-3 text-sm leading-7 text-[#71685c] dark:text-[#b8ad9c]">
        Pilih preferensi sederhana, lalu map akan menonjolkan origin yang paling cocok untuk dicoba.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {tasteOptions.map((taste) => {
          const active = selectedTaste === taste.id;
          return (
            <button
              key={taste.id}
              type="button"
              onClick={() => onSelectTaste(taste.id)}
              className={`rounded-2xl border p-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] ${
                active
                  ? 'border-[#c47a2c] bg-[#c47a2c] text-[#fffaf2] shadow-[0_10px_26px_rgba(138,76,32,0.22)]'
                  : 'border-[#d8c7ad] bg-[#fffaf2]/72 text-[#1f1a14] hover:border-[#c47a2c] dark:border-[#3a3329] dark:bg-[#242019]/72 dark:text-[#fffaf2]'
              }`}
            >
              <span className="block text-sm font-black">{taste.label}</span>
              <span className={`mt-1 block text-[11px] font-semibold ${active ? 'text-[#fff5df]' : 'text-[#71685c] dark:text-[#b8ad9c]'}`}>
                {taste.hint}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 border-t border-[#d8c7ad]/80 pt-5 dark:border-[#3a3329]">
        <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a4c20] dark:text-[#e9b46d]">
          {selectedTaste ? 'Cocok untuk pilihanmu' : 'Rekomendasi cepat'}
        </p>
        <div className="space-y-2">
          {recommendations.map((coffee) => (
            <button
              key={coffee.id}
              type="button"
              onClick={() => onSelectCoffee(coffee)}
              className="w-full rounded-2xl border border-[#d8c7ad] bg-[#fffaf2]/70 p-3 text-left transition hover:border-[#c47a2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] dark:border-[#3a3329] dark:bg-[#242019]/70"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-sm font-black text-[#1f1a14] dark:text-[#fffaf2]">{coffee.nama_daerah}</span>
                <span className="rounded-full bg-[#d8e5d8] px-2 py-0.5 text-[10px] font-black text-[#2f6b4f] dark:bg-[#243528] dark:text-[#93c49d]">
                  {coffee.beginner_score}/5
                </span>
              </span>
              <span className="mt-1 block text-xs font-semibold leading-5 text-[#71685c] dark:text-[#b8ad9c]">
                {coffee.rasa_singkat}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div className="rounded-xl bg-[#fffaf2] px-3 py-3 text-center shadow-sm dark:bg-[#242019]">
      <div className="mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#d8e5d8] text-[#3f6f4e] dark:bg-[#243528] dark:text-[#93c49d]">
        {icon}
      </div>
      <p className="text-base font-black text-[#1f1a14] dark:text-[#fffaf2]">{value}</p>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#71685c] dark:text-[#b8ad9c]">
        {label}
      </p>
    </div>
  );
}
