import { Search, ShoppingBag, UserRound } from 'lucide-react';
import React from 'react';

const Navbar = () => {
    return (
        <header className="relative z-50 flex h-[68px] items-center justify-between px-5 md:px-12">
          {/* LOGO */}
          <h1 className="font-serif text-[25px] italic tracking-tight text-[#35291f]">
            Titasweb
          </h1>

          {/* NAVIGATION */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-[13px] text-[#6e6256] md:flex">
            <button className="transition hover:text-[#9c5038]">New in</button>

            <button className="transition hover:text-[#9c5038]">Fiction</button>

            <button className="transition hover:text-[#9c5038]">
              Staff picks
            </button>

            <button className="transition hover:text-[#9c5038]">
              Non-fiction
            </button>
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-2">
            {[Search, UserRound, ShoppingBag].map((Icon, index) => (
              <button
                key={index}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/35 text-[#40362e] shadow-sm backdrop-blur-md transition hover:bg-white/75"
              >
                <Icon size={17} strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </header>
    );
};

export default Navbar;