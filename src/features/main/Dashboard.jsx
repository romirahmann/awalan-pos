import {
  ArrowUpRight,
  ShoppingCart,
  Wallet,
  Package,
  Users,
  AlertTriangle,
} from "lucide-react";

const stats = [
  {
    title: "Omzet Hari Ini",
    value: "Rp 1.250.000",
    icon: Wallet,
    growth: "+12%",
  },
  {
    title: "Transaksi",
    value: "73",
    icon: ShoppingCart,
    growth: "+8%",
  },
  {
    title: "Produk Terjual",
    value: "112",
    icon: Package,
    growth: "+15%",
  },
  {
    title: "Pelanggan Baru",
    value: "18",
    icon: Users,
    growth: "+4%",
  },
];

const topProducts = [
  {
    name: "Creamy Aren",
    sold: 35,
  },
  {
    name: "Americano",
    sold: 22,
  },
  {
    name: "Cafe Latte",
    sold: 17,
  },
  {
    name: "Matcha Latte",
    sold: 14,
  },
];

const recentTransactions = [
  {
    invoice: "INV-001",
    amount: "Rp 48.000",
    time: "2 menit lalu",
  },
  {
    invoice: "INV-002",
    amount: "Rp 32.000",
    time: "5 menit lalu",
  },
  {
    invoice: "INV-003",
    amount: "Rp 24.000",
    time: "12 menit lalu",
  },
];

const lowStocks = [
  {
    name: "Fresh Milk",
    stock: "3 Liter",
  },
  {
    name: "Cup 12oz",
    stock: "20 pcs",
  },
  {
    name: "Gula Aren",
    stock: "1 Kg",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* HERO */}

      <section
        className="
          relative
          overflow-hidden
          rounded-3xl
          bg-slate-900
          p-6
          md:p-8
          text-white
        "
      >
        <div className="relative z-10">
          <p className="text-slate-300">Selamat Datang Kembali 👋</p>

          <h1 className="mt-2 text-3xl font-bold">Good Morning, Romi</h1>

          <p className="mt-3 max-w-xl text-slate-400">
            Hari ini ada 73 transaksi dengan total omzet Rp 1.250.000.
          </p>

          <button
            className="
              mt-6
              h-12
              px-5
              rounded-2xl
              bg-white
              text-slate-900
              font-medium
              hover:opacity-90
              transition
            "
          >
            + Buat Pesanan Baru
          </button>
        </div>

        <div
          className="
            absolute
            -right-16
            -top-16
            h-64
            w-64
            rounded-full
            bg-white/10
          "
        />
      </section>

      {/* KPI */}

      <section
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-4
        "
      >
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
                bg-white
                rounded-3xl
                p-5
                border
                border-slate-100
              "
            >
              <div className="flex items-center justify-between">
                <div
                  className="
                    h-11
                    w-11
                    rounded-2xl
                    bg-slate-100
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Icon size={20} />
                </div>

                <span
                  className="
                    text-xs
                    font-medium
                    text-green-600
                  "
                >
                  {item.growth}
                </span>
              </div>

              <h3 className="mt-4 text-sm text-slate-500">{item.title}</h3>

              <p className="mt-1 text-2xl font-bold">{item.value}</p>
            </div>
          );
        })}
      </section>

      {/* GRID CONTENT */}

      <section
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >
        {/* TOP PRODUCT */}

        <div
          className="
            xl:col-span-1
            bg-white
            rounded-3xl
            border
            border-slate-100
            p-5
          "
        >
          <h2 className="font-semibold">Produk Terlaris</h2>

          <div className="mt-5 space-y-4">
            {topProducts.map((item, index) => (
              <div
                key={item.name}
                className="
                  flex
                  items-center
                  justify-between
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      h-9
                      w-9
                      rounded-xl
                      bg-slate-100
                      flex
                      items-center
                      justify-center
                      font-semibold
                    "
                  >
                    {index + 1}
                  </div>

                  <span>{item.name}</span>
                </div>

                <span className="font-medium">{item.sold} cup</span>
              </div>
            ))}
          </div>
        </div>

        {/* TRANSAKSI */}

        <div
          className="
            xl:col-span-2
            bg-white
            rounded-3xl
            border
            border-slate-100
            p-5
          "
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Transaksi Terbaru</h2>

            <button
              className="
                flex
                items-center
                gap-2
                text-sm
                text-slate-500
              "
            >
              Lihat Semua
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {recentTransactions.map((trx) => (
              <div
                key={trx.invoice}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-slate-100
                  p-4
                "
              >
                <div>
                  <p className="font-medium">{trx.invoice}</p>

                  <p className="text-sm text-slate-500">{trx.time}</p>
                </div>

                <span className="font-semibold">{trx.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOW STOCK */}

      <section
        className="
          bg-white
          rounded-3xl
          border
          border-slate-100
          p-5
        "
      >
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-amber-500" />

          <h2 className="font-semibold">Stok Menipis</h2>
        </div>

        <div
          className="
            mt-5
            grid
            grid-cols-1
            md:grid-cols-3
            gap-4
          "
        >
          {lowStocks.map((item) => (
            <div
              key={item.name}
              className="
                rounded-2xl
                bg-amber-50
                border
                border-amber-100
                p-4
              "
            >
              <p className="font-medium">{item.name}</p>

              <p className="text-sm text-amber-700 mt-1">Sisa {item.stock}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
