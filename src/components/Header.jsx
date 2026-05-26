import React from 'react';
import { Coffee, Moon, Sun } from 'lucide-react';

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-[#d8c7ad]/70 bg-[#fffaf2]/78 backdrop-blur-xl dark:border-[#3a3329] dark:bg-[#11100d]/78">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-[#1f1a14] dark:text-[#fffaf2]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1f1a14] text-[#fffaf2] shadow-sm dark:bg-[#fffaf2] dark:text-[#1f1a14]">
            <Coffee size={19} strokeWidth={2.6} />
          </div>
          <div>
            <h2 className="text-sm font-black tracking-normal">Kopi Nusantara</h2>
            <p className="hidden text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a4c20] dark:text-[#e9b46d] sm:block">
              Origin Atlas
            </p>
          </div>
        </div>

        <button
          id="dark-mode-toggle"
          onClick={toggleDarkMode}
          className="relative h-9 w-[4.25rem] rounded-full border border-[#d8c7ad] bg-[#efe4d3] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c47a2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] dark:border-[#3a3329] dark:bg-[#242019] dark:focus-visible:ring-offset-[#11100d]"
          aria-label={darkMode ? 'Aktifkan light mode' : 'Aktifkan dark mode'}
        >
          <span
            className="absolute top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#fffaf2] text-[#8a4c20] shadow-[0_4px_14px_rgba(77,52,24,0.2)] transition-transform duration-300 dark:bg-[#11100d] dark:text-[#e9b46d]"
            style={{
              transform: darkMode ? 'translateX(34px)' : 'translateX(4px)',
            }}
          >
            {darkMode ? <Moon size={14} /> : <Sun size={14} />}
          </span>
        </button>
      </div>
    </header>
  );
}
