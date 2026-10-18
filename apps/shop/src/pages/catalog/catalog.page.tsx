import { CategoryFilter } from "../../features/category-filter";
import { ProductGrid } from "../../widgets/product-grid";

const DICTIONARY = {
  title: "Все товары",
};

/**
 * Modern High-Density E-Commerce Layout.
 * Strips away legacy sidebars to mirror Ozon/WB high-density footprints.
 * Positions tree nodes into a sleek horizontal chip-stream and maximizes screen estate.
 */
export const CatalogPage = () => {
  return (
    <div className="w-full min-h-screen bg-stone-50/60 text-stone-900 font-sans p-3 md:p-5 antialiased select-none touch-action-manipulation">
      <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-4">
        {/* Compact E-Commerce Header with dynamic count potential */}
        <div className="flex items-center justify-between px-1">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight text-stone-900">
            {DICTIONARY.title}
          </h1>
        </div>

        {/* Top Perimeter: Categories transformed into a modern swift horizontal slider */}
        <div className="w-full bg-white border border-stone-200/60 rounded-xl p-2 md:p-3 shadow-[0_1px_3px_rgba(0,0,0,0.02)] overflow-hidden">
          <CategoryFilter />
        </div>

        {/* Main High-Density Matrix Space - Full width allocation with tight padding metrics */}
        <main className="w-full bg-white border border-stone-200/60 rounded-xl p-3 md:p-4 min-h-[60vh] shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <ProductGrid />
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;
