import { Bell, Menu, Search } from "lucide-react";

export function Topbar({ onMenuClick }) {
  return (
    <header className="px-4 md:px-6 py-6">
      <div className="flex items-center justify-between">
        {/* LEFT */}

        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="
              lg:hidden
              h-11
              w-11
              rounded-xl
              bg-white
              flex
              items-center
              justify-center
              shadow-sm
            "
          >
            <Menu size={20} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>

            <p className="text-sm text-slate-500">Good morning, Romi 👋</p>
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-3">
          <div
            className="
              hidden md:flex
              items-center
              gap-2
              h-12
              w-72
              px-4
              rounded-2xl
              bg-white
              shadow-sm
            "
          >
            <Search size={18} />

            <input
              placeholder="Search..."
              className="
                flex-1
                bg-transparent
                outline-none
                text-sm
              "
            />
          </div>

          <button
            className="
              h-12
              w-12
              rounded-2xl
              bg-white
              shadow-sm
              flex
              items-center
              justify-center
            "
          >
            <Bell size={18} />
          </button>

          <div
            className="
              h-12
              w-12
              rounded-2xl
              bg-gradient-to-br
              from-amber-400
              to-orange-500
            "
          />
        </div>
      </div>
    </header>
  );
}
