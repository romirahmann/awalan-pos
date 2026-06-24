import { LayoutDashboard, ShoppingCart, Package, Settings } from "lucide-react";

export function MobileNav() {
  return (
    <div
      className="
        lg:hidden
        fixed
        bottom-5
        left-1/2
        -translate-x-1/2
        z-50
      "
    >
      <div
        className="
          flex
          items-center
          gap-2
          p-2
          rounded-3xl
          bg-white/90
          backdrop-blur-xl
          border
          border-slate-200
          shadow-lg
        "
      >
        <button
          className="
            h-12
            w-12
            rounded-2xl
            bg-slate-900
            text-white
            flex
            items-center
            justify-center
          "
        >
          <LayoutDashboard size={20} />
        </button>

        <button
          className="
            h-12
            w-12
            rounded-2xl
            flex
            items-center
            justify-center
          "
        >
          <ShoppingCart size={20} />
        </button>

        <button
          className="
            h-12
            w-12
            rounded-2xl
            flex
            items-center
            justify-center
          "
        >
          <Package size={20} />
        </button>

        <button
          className="
            h-12
            w-12
            rounded-2xl
            flex
            items-center
            justify-center
          "
        >
          <Settings size={20} />
        </button>
      </div>
    </div>
  );
}
