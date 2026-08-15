import { X } from "lucide-react";

import NavLinks from "./NavLinks";
import Button from "../common/Button";

function MobileMenu({ isOpen,activeSection,closeMenu }) {
  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
        isOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeMenu}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-80 max-w-[85%]
        border-l border-white/10
        bg-zinc-950/90
        backdrop-blur-2xl
        shadow-2xl
        transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Close Button */}
          <div className="flex justify-end p-6">
            <button
              onClick={closeMenu}
              className="rounded-lg p-2 text-white transition hover:bg-white/10"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
            <div className="px-8 pb-6">
                <h2 className="text-2xl font-bold text-white">
                    Navigation
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                    Explore my portfolio.
                </p>
                </div>
            </div>

          {/* Navigation */}
          <div className="flex flex-1 items-center justify-center">
            <NavLinks
              activeSection={activeSection}
              onLinkClick={closeMenu}
              mobile
            />
          </div>

          {/* Resume Button */}
          <div className="p-6">
            <Button onClick={closeMenu} className="w-full">
              Resume
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;