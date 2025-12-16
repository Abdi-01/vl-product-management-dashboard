import { Link, useLocation } from "react-router-dom"

export default function Sidebar() {
  const location = useLocation()

  const navItems = [
    { path: "/", icon: "dashboard", label: "Dashboard" },
    { path: "/products", icon: "inventory_2", label: "Products" },
    { path: "/categories", icon: "sell", label: "Categories" },
    { path: "/orders", icon: "shopping_cart", label: "Orders" },
    { path: "/users", icon: "group", label: "Users" },
  ]

  return (
    <aside className="w-64 flex-shrink-0 bg-(--color-background-light) border-r border-(--color-primary)/20">
      <div className="flex h-full min-h-[700px] flex-col justify-between p-4">
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-center px-3 py-2">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-gradient-to-br from-sky-400 to-blue-500" />
            <div className="flex flex-col">
              <h1 className="text-(--color-text-dark) text-base font-bold leading-normal">ProductAdmin</h1>
              <p className="text-(--color-text-light) text-sm font-normal leading-normal">Workspace</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2 mt-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-full transition-colors ${
                  location.pathname === item.path
                    ? "bg-(--color-primary)/20 text-(--color-text-dark)"
                    : "text-(--color-text-dark) hover:bg-(--color-primary)/10"
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <p className="text-sm font-medium leading-normal">{item.label}</p>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-1">
          <Link
            to="/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-full text-(--color-text-dark) hover:bg-(--color-primary)/10 transition-colors"
          >
            <span className="material-symbols-outlined">settings</span>
            <p className="text-sm font-medium leading-normal">Settings</p>
          </Link>
        </div>
      </div>
    </aside>
  )
}
