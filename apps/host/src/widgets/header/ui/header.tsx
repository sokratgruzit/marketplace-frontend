import { Link, NavLink } from "react-router-dom";
import { UserMenu } from "../../../features/user-menu/ui/user-menu";

// Clean Text Layer Dictionary Pattern - Completely extracted out of the component scope
const DICTIONARY = {
  brand: "Ярмарка Мастеров",
  search: {
    placeholder: "Искать товары ручной работы...",
    button: "Найти",
  },
  badges: {
    notifications: "Уведомления",
    cart: "Корзина",
  },
};

/**
 * High-Fidelity App Shell Header Widget.
 * Orchestrates global search layout inputs, cross-domain navigation actions,
 * and aggregates reactive indicators with feature-sliced user session states.
 */
export const Header = () => {
  // Mock counters for visual UI layout sync (will be replaced by real slice selectors later)
  const mockCartCount = 3;
  const mockNotificationsCount = 5;

  return (
    <header className="h-20 bg-white border-b border-stone-200 px-8 flex items-center justify-between gap-8 sticky top-0 z-40 shadow-xs font-sans">
      {/* 1. Core Platform Identity Node */}
      <Link to="/" className="flex items-center gap-2 select-none shrink-0">
        <span className="font-extrabold text-stone-900 tracking-tight text-xl bg-linear-to-r from-brand-600 to-amber-600 bg-clip-text">
          {DICTIONARY.brand}
        </span>
      </Link>

      {/* 2. Global Omnichannel Search Field Component */}
      <div className="flex-1 max-w-2xl flex items-center">
        <div className="w-full flex border-2 border-stone-200 focus-within:border-brand-500 rounded-lg overflow-hidden transition-colors bg-stone-50/50">
          <input
            type="text"
            placeholder={DICTIONARY.search.placeholder}
            className="w-full h-11 px-4 text-sm text-stone-800 bg-transparent placeholder-stone-400 outline-hidden"
          />
          <button
            type="button"
            className="h-11 px-6 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition-colors border-l border-stone-200 shrink-0"
          >
            {DICTIONARY.search.button}
          </button>
        </div>
      </div>

      {/* 3. Global Control Center Block & Dynamic State Indicators */}
      <div className="flex items-center gap-6 shrink-0">
        {/* Notifications Icon Badge Anchor Link */}
        <NavLink
          to="/profile/notifications"
          className={({ isActive }) =>
            `relative p-2 rounded-lg transition-colors flex items-center justify-center ${isActive ? "text-brand-600 bg-brand-50" : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"}`
          }
          title={DICTIONARY.badges.notifications}
        >
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
          {mockNotificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
              {mockNotificationsCount}
            </span>
          )}
        </NavLink>

        {/* Cart Icon Badge Anchor Link */}
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `relative p-2 rounded-lg transition-colors flex items-center justify-center ${isActive ? "text-brand-600 bg-brand-50" : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"}`
          }
          title={DICTIONARY.badges.cart}
        >
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
          {mockCartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              {mockCartCount}
            </span>
          )}
        </NavLink>

        {/* Separator Node Element */}
        <div className="w-px h-6 bg-stone-200" />

        {/* 4. Integrated Smart Session UserMenu Feature Module */}
        <UserMenu />
      </div>
    </header>
  );
};
