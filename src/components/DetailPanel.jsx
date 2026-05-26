import React, { useState } from 'react';
import RadarChartComponent from './RadarChart';
import { Mountain, Thermometer, Settings2, Flame, X, Coffee, Sparkles, BookOpen, Route } from 'lucide-react';
import coffeeData from '../data/coffeeData.json';

const roastLabels = ['Light', 'Light-Medium', 'Medium', 'Medium-Dark', 'Dark'];

const glossaryItems = [
  { term: 'MDPL', meaning: 'Meter di atas permukaan laut. Ketinggian kebun sering memengaruhi kompleksitas rasa.' },
  { term: 'Body', meaning: 'Sensasi tebal atau ringan kopi di mulut, seperti bedanya susu full cream dan teh.' },
  { term: 'Acidity', meaning: 'Rasa segar seperti buah. Ini bukan berarti kopi basi atau rusak.' },
  { term: 'Earthy', meaning: 'Aroma tanah basah, kayu, rempah, atau herbal yang sering muncul di kopi Indonesia.' },
  { term: 'Process', meaning: 'Cara biji kopi diproses setelah dipanen. Ini bisa mengubah aroma, sweetness, dan body.' },
];

export default function DetailPanel({ coffee, onClose, darkMode, isMobile = false }) {
  const [showGlossary, setShowGlossary] = useState(false);

  if (!coffee) return null;

  const containerClass = isMobile
    ? 'bg-[#fffaf2] dark:bg-[#11100d] rounded-t-[1.75rem] px-5 pt-3 pb-8 max-h-[85vh] overflow-y-auto custom-scrollbar border-t border-[#d8c7ad] dark:border-[#3a3329]'
    : 'atlas-card sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto p-5 custom-scrollbar';

  return (
    <div className={containerClass}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] dark:text-[#e9b46d]">
            Origin Detail
          </p>
          <h3 className="mt-1 text-3xl font-black tracking-normal text-[#1f1a14] dark:text-[#fffaf2]">
            {coffee.nama_daerah}
          </h3>
          <p className="mt-1 text-sm font-bold text-[#71685c] dark:text-[#b8ad9c]">
            {coffee.provinsi}, Indonesia
          </p>
        </div>
        <button
          id="close-detail-panel"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8c7ad] bg-[#fffaf2] text-[#71685c] transition hover:border-[#c47a2c] hover:text-[#8a4c20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] dark:border-[#3a3329] dark:bg-[#242019] dark:text-[#b8ad9c] dark:hover:text-[#e9b46d]"
          aria-label="Tutup panel detail"
        >
          <X size={18} strokeWidth={2.6} />
        </button>
      </div>

      <section className="rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 shadow-sm dark:border-[#3a3329] dark:bg-[#191713]/78">
        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl bg-[#d8e5d8]/70 p-3 dark:bg-[#243528]">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#2f6b4f] dark:text-[#93c49d]">
              Beginner Friendly
            </p>
            <p className="mt-1 text-sm font-black text-[#1f1a14] dark:text-[#fffaf2]">
              {coffee.beginner_score}/5 cocok buat pemula
            </p>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((score) => (
              <span
                key={score}
                className={`h-2.5 w-2.5 rounded-full ${score <= coffee.beginner_score ? 'bg-[#2f6b4f] dark:bg-[#93c49d]' : 'bg-[#b9c8b8] dark:bg-[#3f4b3e]'}`}
              />
            ))}
          </div>
        </div>

        <GuideBlock title="Rasa singkat" text={coffee.rasa_singkat} />
        <GuideBlock title="Cocok untuk" text={coffee.cocok_untuk} />

        {coffee.catatan_rasa && (
          <div className="mt-4 flex flex-wrap gap-2">
            {coffee.catatan_rasa.map((note) => (
              <span key={note} className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c7ad] bg-[#f7f1e8] px-3 py-1.5 text-[11px] font-extrabold text-[#1f1a14] dark:border-[#3a3329] dark:bg-[#242019] dark:text-[#fffaf2]">
                <Sparkles size={12} className="text-[#c47a2c]" />
                {note}
              </span>
            ))}
          </div>
        )}
      </section>

      {coffee.saran_seduh && (
        <section className="mt-3 flex items-start gap-3 rounded-2xl border border-[#d8c7ad]/70 bg-[#efe4d3]/70 p-4 dark:border-[#3a3329] dark:bg-[#242019]/70">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f1a14] text-[#fffaf2] dark:bg-[#fffaf2] dark:text-[#1f1a14]">
            <Coffee size={18} strokeWidth={2.6} />
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a4c20] dark:text-[#e9b46d]">
              First Cup
            </p>
            <p className="text-sm font-black text-[#1f1a14] dark:text-[#fffaf2]">
              {coffee.saran_seduh}
            </p>
            <p className="mt-1 text-xs font-semibold leading-5 text-[#71685c] dark:text-[#b8ad9c]">
              {coffee.first_cup}
            </p>
          </div>
        </section>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        <InfoCard icon={<Mountain size={18} />} label="MDPL" value={coffee.mdpl} />
        <InfoCard icon={<Thermometer size={18} />} label="Suhu" value={coffee.suhu} />
        <InfoCard icon={<Settings2 size={18} />} label="Proses" value={coffee.metode_proses} compact />
      </div>

      <button
        type="button"
        onClick={() => setShowGlossary((value) => !value)}
        className="mt-3 flex w-full items-center justify-between rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 text-left transition hover:border-[#c47a2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] dark:border-[#3a3329] dark:bg-[#191713]/78"
      >
        <span className="flex items-center gap-2 text-sm font-black text-[#1f1a14] dark:text-[#fffaf2]">
          <BookOpen size={17} className="text-[#8a4c20] dark:text-[#e9b46d]" />
          Istilah kopi
        </span>
        <span className="text-xs font-extrabold text-[#8a4c20] dark:text-[#e9b46d]">
          {showGlossary ? 'Tutup' : 'Buka'}
        </span>
      </button>

      {showGlossary && (
        <section className="mt-2 rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 dark:border-[#3a3329] dark:bg-[#191713]/78">
          <div className="space-y-3">
            {glossaryItems.map((item) => (
              <div key={item.term}>
                <p className="text-xs font-black text-[#1f1a14] dark:text-[#fffaf2]">{item.term}</p>
                <p className="mt-1 text-xs font-semibold leading-5 text-[#71685c] dark:text-[#b8ad9c]">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {coffee.roast_level && (
        <section className="mt-3 rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 dark:border-[#3a3329] dark:bg-[#191713]/78">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a4c20] dark:text-[#e9b46d]">
              <Flame size={14} />
              Tingkat Sangrai
            </span>
            <span className="text-xs font-black text-[#1f1a14] dark:text-[#fffaf2]">
              {roastLabels[coffee.roast_level - 1]}
            </span>
          </div>
          <div className="flex h-2.5 gap-1.5">
            {[1, 2, 3, 4, 5].map((level) => {
              const colors = ['#e8c78d', '#d9a45e', '#c47a2c', '#8a4c20', '#4a2715'];
              const isActive = level <= coffee.roast_level;
              return (
                <div
                  key={level}
                  className="flex-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: isActive ? colors[level - 1] : darkMode ? '#342f26' : '#e1d2bd',
                    opacity: isActive ? 1 : 0.72,
                  }}
                />
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-3 rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 dark:border-[#3a3329] dark:bg-[#191713]/78">
        <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] dark:text-[#e9b46d]">
          Profil Rasa
        </p>
        <RadarChartComponent profilRasa={coffee.profil_rasa} darkMode={darkMode} />
      </section>

      {coffee.try_next?.length > 0 && (
        <section className="mt-3 rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-4 dark:border-[#3a3329] dark:bg-[#191713]/78">
          <p className="mb-3 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a4c20] dark:text-[#e9b46d]">
            <Route size={14} />
            Try Next
          </p>
          <div className="space-y-2">
            {coffee.try_next.map((next) => {
              const nextCoffee = coffeeData.find((item) => item.id === next.id);
              return (
                <div key={next.id} className="rounded-xl bg-[#f7f1e8] p-3 dark:bg-[#242019]">
                  <p className="text-sm font-black text-[#1f1a14] dark:text-[#fffaf2]">
                    {nextCoffee?.nama_daerah || next.id}
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-5 text-[#71685c] dark:text-[#b8ad9c]">
                    {next.alasan}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function GuideBlock({ title, text }) {
  return (
    <div className="mt-3 first:mt-0">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a4c20] dark:text-[#e9b46d]">
        {title}
      </p>
      <p className="mt-1 text-sm font-semibold leading-7 text-[#51483c] dark:text-[#d6ccb9]">
        {text}
      </p>
    </div>
  );
}

function InfoCard({ icon, label, value, compact = false }) {
  return (
    <div className="min-h-[104px] rounded-2xl border border-[#d8c7ad]/70 bg-[#fffaf2]/74 p-3 text-center shadow-sm dark:border-[#3a3329] dark:bg-[#191713]/78">
      <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-[#d8e5d8] text-[#3f6f4e] dark:bg-[#243528] dark:text-[#93c49d]">
        {icon}
      </div>
      <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#71685c] dark:text-[#b8ad9c]">
        {label}
      </p>
      <p className={`font-black leading-tight text-[#1f1a14] dark:text-[#fffaf2] ${compact ? 'text-[11px]' : 'text-sm'}`}>
        {value}
      </p>
    </div>
  );
}
