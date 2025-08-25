'use client';

import { Expand, Menu, Minimize } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

function Header({ sidebarOpen, setSidebarOpen }) {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  return (
    <nav className="flex items-center justify-between w-full">
      {/* left side */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="cursor-pointer focus:outline-none p-1"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>
        <Link href="/" className="hidden sm:block hover:underline transition">
          Dashboard
        </Link>
      </div>

      {/* Right side*/}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleFullScreen}
          className="cursor-pointer focus:outline-none"
          aria-label="Fullscreen"
        >
          {isFullScreen ? <Minimize size={20} /> : <Expand size={20} />}
        </button>
      </div>
    </nav>
  );
}

export default Header;
