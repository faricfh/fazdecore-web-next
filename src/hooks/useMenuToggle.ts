import { useState } from "react";

export default function useMenuToggle(initialState = false) {
  const [isMenuOpen, setIsMenuOpen] = useState(initialState);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  return {
    isMenuOpen,
    toggleMenu,
    openMenu,
    closeMenu,
  };
}