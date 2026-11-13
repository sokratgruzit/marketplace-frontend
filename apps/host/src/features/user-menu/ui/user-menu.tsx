import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Popover } from "../../../shared/ui/popover";
import { AuthState, clearSession } from "../../../app/store/auth.slice";

const DICTIONARY = {
  actions: {
    login: "Войти",
    logout: "Выйти из системы",
  },
  labels: {
    title: "Мой аккаунт",
    rolePrefix: "Роль: ",
    roles: {
      vendor: "Мастер",
      customer: "Покупатель",
      admin: "Администратор",
    },
  },
  links: {
    orders: "История моих заказов",
    notifications: "Центр уведомлений",
    disputes: "Мои споры и арбитраж",
    vendorOverview: "Кабинет мастера",
    vendorProducts: "Управление товарами",
    vendorOrders: "Заказы и отгрузка",
    vendorBilling: "Финансовый кабинет",
    adminOverview: "Мониторинг платформы",
    adminCategories: "Управление категориями",
    adminDisputes: "Арбитраж и споры",
  },
};

export const UserMenu = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Reads explicitly defined typed flags straight from your core auth slice layout
  const { status, role } = useSelector(
    (state: { auth: AuthState }) => state.auth,
  );

  const handleLogout = () => {
    // 1. Dispatches native action to clear Redux memory nodes and wipe auth_token key from localStorage
    dispatch(clearSession());

    // 2. Clear role key used by layout boundaries cleanly
    if (typeof window !== "undefined") {
      localStorage.removeItem("role");
    }

    // 3. Forced navigation back to core landing route location
    navigate("/");
    window.location.reload();
  };

  if (status !== "authenticated") {
    return (
      <Link
        to="/auth"
        className="h-10 px-5 bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm rounded-lg flex items-center transition-colors shadow-xs"
      >
        {DICTIONARY.actions.login}
      </Link>
    );
  }

  // Fallback to role initials since there is no user profile entity object in slice layout nodes
  const mockUserInitials = role ? role.substring(0, 2).toUpperCase() : "YM";

  return (
    <Popover
      trigger={
        <div className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 text-sm font-bold tracking-wider transition-colors shadow-xs">
          {mockUserInitials}
        </div>
      }
      className="w-64 py-2 text-stone-800 font-sans"
    >
      <div className="px-4 py-2.5 border-b border-stone-100">
        <p className="text-xs text-stone-400 font-medium uppercase tracking-wider">
          {DICTIONARY.labels.title}
        </p>
        <span className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded uppercase">
          {DICTIONARY.labels.rolePrefix}
          {role === "vendor"
            ? DICTIONARY.labels.roles.vendor
            : role === "admin"
              ? DICTIONARY.labels.roles.admin
              : DICTIONARY.labels.roles.customer}
        </span>
      </div>

      <div className="py-1">
        <Link
          to="/profile/orders"
          className="flex items-center px-4 py-2 text-sm hover:bg-stone-50 text-stone-700 hover:text-stone-900 font-medium"
        >
          {DICTIONARY.links.orders}
        </Link>
        <Link
          to="/profile/notifications"
          className="flex items-center px-4 py-2 text-sm hover:bg-stone-50 text-stone-700 hover:text-stone-900 font-medium"
        >
          {DICTIONARY.links.notifications}
        </Link>
        <Link
          to="/profile/disputes"
          className="flex items-center px-4 py-2 text-sm hover:bg-stone-50 text-stone-700 hover:text-stone-900 font-medium"
        >
          {DICTIONARY.links.disputes}
        </Link>
      </div>

      {role === "vendor" && (
        <div className="border-t border-stone-100 py-1 bg-stone-50/50">
          <Link
            to="/vendor"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.vendorOverview}
          </Link>
          <Link
            to="/vendor/products"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.vendorProducts}
          </Link>
          <Link
            to="/vendor/orders"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.vendorOrders}
          </Link>
          <Link
            to="/vendor/billing"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.vendorBilling}
          </Link>
        </div>
      )}

      {role === "admin" && (
        <div className="border-t border-stone-100 py-1 bg-stone-50/50">
          <Link
            to="/admin"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.adminOverview}
          </Link>
          <Link
            to="/admin/categories"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.adminCategories}
          </Link>
          <Link
            to="/admin/disputes"
            className="flex items-center px-4 py-2 text-sm hover:bg-amber-50/40 text-amber-900 font-semibold"
          >
            {DICTIONARY.links.adminDisputes}
          </Link>
        </div>
      )}

      <div className="border-t border-stone-100 pt-1 mt-1">
        <button
          onClick={handleLogout}
          type="button"
          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-semibold transition-colors"
        >
          {DICTIONARY.actions.logout}
        </button>
      </div>
    </Popover>
  );
};
