import { NavLink, Outlet } from "react-router-dom";

const DICTIONARY = {
  brandBadge: "МАСТЕРСКАЯ",
  subtitle: "Кабинет продавца",
  nav: {
    overview: "Обзор",
    products: "Мои товары",
    orders: "Заказы и отгрузка",
    billing: "Финансы",
  },
};

const VENDOR_NAV_ITEMS = [
  { to: "/vendor", label: DICTIONARY.nav.overview, end: true },
  { to: "/vendor/products", label: DICTIONARY.nav.products, end: false },
  { to: "/vendor/orders", label: DICTIONARY.nav.orders, end: false },
  { to: "/vendor/billing", label: DICTIONARY.nav.billing, end: false },
];

export const VendorLayout = () => {
  return (
    <div className="min-h-screen bg-stone-50/70 font-sans">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-stone-900 text-white text-xs font-bold tracking-wide">
              {DICTIONARY.brandBadge}
            </span>
            <span className="text-xs text-stone-400">
              {DICTIONARY.subtitle}
            </span>
          </div>

          <nav className="flex items-center gap-1.5 overflow-x-auto py-1">
            {VENDOR_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-stone-900 text-white"
                      : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};
