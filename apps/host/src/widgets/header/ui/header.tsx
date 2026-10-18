import { useState, useEffect, FormEvent } from "react";
import { Link, NavLink, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { UserMenu } from "../../../features/user-menu/ui/user-menu";

const DICTIONARY = {
  brand: "ЯМА",
  search: { placeholder: "Искать товары..." },
  badges: {
    home: "Главная",
    notifications: "Уведомления",
    cart: "Корзина",
    profile: "Кабинет",
  },
};

export const Header = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") || "",
  );

  // Элитарный подсчет общего количества товаров в динамическом слайсе Redux
  const cartCount = useSelector((state: any) => {
    if (!state.cart || !state.cart.items) return 0;
    return state.cart.items.reduce(
      (sum: number, item: any) => sum + item.quantity,
      0,
    );
  });

  const mockNotificationsCount = 5;

  useEffect(() => {
    setSearchValue(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    const trimmedValue = searchValue.trim();
    if (trimmedValue) {
      newParams.set("search", trimmedValue);
      newParams.set("page", "1");
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 md:h-20 bg-white border-b border-stone-200 px-4 md:px-8 flex items-center justify-between gap-4 w-full shadow-xs font-sans select-none touch-action-manipulation">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-extrabold text-stone-900 tracking-tight text-lg md:text-xl bg-linear-to-r from-brand-600 to-amber-600 bg-clip-text">
            {DICTIONARY.brand}
          </span>
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-2xl flex items-center"
        >
          <div className="w-full flex items-center border border-stone-200 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500 rounded-lg overflow-hidden transition-all bg-stone-50/50 pr-1 md:pr-2">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={DICTIONARY.search.placeholder}
              className="w-full h-9 md:h-11 px-3 md:px-4 text-base md:text-sm text-stone-800 bg-transparent placeholder-stone-400 outline-hidden"
            />
            <button
              type="submit"
              className="p-1.5 md:p-2 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 active:bg-stone-200/80 transition-colors shrink-0 cursor-pointer flex items-center justify-center"
            >
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5 md:w-6 md:h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z"
                />
              </svg>
            </button>
          </div>
        </form>
        <div className="hidden md:flex items-center gap-6 shrink-0">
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
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <div className="w-px h-6 bg-stone-200" />

          <UserMenu />
        </div>
      </header>

      {/* ==================== MOBILE BOTTOM TAB BAR ==================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_12px_rgba(0,0,0,0.03)] select-none touch-action-manipulation">
        <div className="h-16 w-full max-w-md mx-auto flex items-center justify-around px-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-colors ${isActive ? "text-brand-600" : "text-stone-400 active:text-stone-900"}`
            }
          >
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            <span className="text-[10px] font-medium mt-1 tracking-tight">
              {DICTIONARY.badges.home}
            </span>
          </NavLink>

          <NavLink
            to="/profile/notifications"
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-colors ${isActive ? "text-brand-600" : "text-stone-400 active:text-stone-900"}`
            }
          >
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
              />
            </svg>
            {mockNotificationsCount > 0 && (
              <span className="absolute top-1 right-2 min-w-4 h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white animate-pulse">
                {mockNotificationsCount}
              </span>
            )}
            <span className="text-[10px] font-medium mt-1 tracking-tight">
              {DICTIONARY.badges.notifications}
            </span>
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-colors ${isActive ? "text-brand-600" : "text-stone-400 active:text-stone-900"}`
            }
          >
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-1 right-2 min-w-4 h-4 px-1 bg-brand-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
            <span className="text-[10px] font-medium mt-1 tracking-tight">
              {DICTIONARY.badges.cart}
            </span>
          </NavLink>
        </div>
      </nav>
    </>
  );
};
