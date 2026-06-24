import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  X,
  LogOut,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    name: "Kasir",
    icon: ShoppingCart,
    badge: 3,
  },
  {
    name: "Produk",
    icon: Package,
  },
  {
    name: "Pelanggan",
    icon: Users,
  },
  {
    name: "Laporan",
    icon: BarChart3,
  },
];

function SidebarItem({ icon: Icon, label, active = false, badge }) {
  return (
    <button
      className={`
        w-full
        h-12
        flex
        items-center
        gap-3
        px-4
        rounded-2xl
        transition-all
        duration-200
        ${
          active
            ? "bg-slate-900 text-white shadow-sm"
            : "text-slate-600 hover:bg-slate-100"
        }
      `}
    >
      <div className="relative">
        <Icon size={20} />

        {badge && (
          <span
            className="
              absolute
              -top-1
              -right-2
              min-w-4
              h-4
              px-1
              rounded-full
              bg-red-500
              text-white
              text-[10px]
              flex
              items-center
              justify-center
            "
          >
            {badge}
          </span>
        )}
      </div>

      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}

export function Sidebar({ open, onClose }) {
  return (
    <>
      {/* MOBILE OVERLAY */}

      <div
        onClick={onClose}
        className={`
          fixed
          inset-0
          z-40
          bg-black/30
          backdrop-blur-sm
          transition-opacity
          duration-300
          lg:hidden
          ${open ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* MOBILE + TABLET */}

      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-72
          bg-white
          border-r
          border-slate-200
          shadow-xl
          transition-transform
          duration-300
          ease-out
          lg:hidden
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SidebarContent onClose={onClose} />
      </aside>

      {/* DESKTOP */}

      <aside
        className="
          hidden
          lg:flex
          fixed
          left-4
          top-4
          bottom-4
          z-40
          w-72
          bg-white
          border
          border-slate-200
          rounded-3xl
          shadow-sm
          overflow-hidden
        "
      >
        <SidebarContent />
      </aside>
    </>
  );
}

function SidebarContent({ onClose }) {
  return (
    <div className="flex flex-col w-full">
      {/* HEADER */}

      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="
                h-12
                w-12
                rounded-2xl
                bg-slate-900
                text-white
                flex
                items-center
                justify-center
                text-lg
              "
            >
              ☕
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">AWALAN POS</h2>

              <p className="text-xs text-slate-500">Coffee Management</p>
            </div>
          </div>

          {onClose && (
            <button onClick={onClose} className="lg:hidden">
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* MENU */}

      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {menus.map((menu) => (
            <SidebarItem
              key={menu.name}
              icon={menu.icon}
              label={menu.name}
              active={menu.active}
              badge={menu.badge}
            />
          ))}
        </nav>
      </div>

      {/* USER */}

      <div className="p-4 border-t border-slate-100">
        <div
          className="
            flex
            items-center
            gap-3
            p-3
            rounded-2xl
            bg-slate-50
          "
        >
          <div
            className="
              h-12
              w-12
              rounded-full
              bg-gradient-to-br
              from-amber-400
              to-orange-500
            "
          />

          <div className="flex-1">
            <p className="font-medium text-sm">Romi Rahman</p>

            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>

        <button
          className="
            mt-3
            w-full
            h-12
            flex
            items-center
            gap-3
            px-4
            rounded-2xl
            text-slate-600
            hover:bg-red-50
            hover:text-red-600
            transition-all
          "
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
