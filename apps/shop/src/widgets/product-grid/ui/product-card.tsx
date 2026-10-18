import { Link } from "react-router-dom";
import { Product } from "@marketplace-frontend/api";

const DICTIONARY = {
  currency: "₽",
};

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-col bg-white border border-stone-200/80 rounded-2xl p-3 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:border-stone-300 hover:shadow-xs transition-all cursor-pointer group"
    >
      {/* Visual media placeholder bounding box anchor */}
      <div className="w-full aspect-square bg-stone-50 rounded-xl mb-3 overflow-hidden border border-stone-100 flex items-center justify-center shrink-0">
        {product.mainImage ? (
          <img
            src={product.mainImage}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-8 h-8 text-stone-300 group-hover:text-stone-400 transition-colors"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
        )}
      </div>

      {/* Core details layout vector blocks */}
      <div className="flex-1 flex flex-col justify-between gap-2">
        <h4 className="text-xs md:text-sm font-semibold text-stone-800 group-hover:text-brand-600 transition-colors line-clamp-2 leading-tight">
          {product.title}
        </h4>

        <div className="flex items-baseline gap-1 mt-auto">
          <span className="text-sm md:text-base font-extrabold text-stone-950">
            {Math.floor(product.price / 100)}
          </span>
          <span className="text-[10px] md:text-xs font-semibold text-stone-500 uppercase">
            {DICTIONARY.currency}
          </span>
        </div>
      </div>
    </Link>
  );
};
