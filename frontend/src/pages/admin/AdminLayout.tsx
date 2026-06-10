import { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f2] px-5">
        <div className="rounded-[32px] border border-[#eadcc8] bg-white p-10 text-center shadow-lg">
          <h1 className="font-serif text-4xl text-red-950">Access Denied</h1>
          <p className="mt-3 text-gray-500">Only admin can access this page.</p>
        </div>
      </div>
    );
  }

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links = [
    { name: "Dashboard", path: "/admin", icon: "📊" },
    { name: "Sarees", path: "/admin/sarees", icon: "🧵" },
    { name: "Categories", path: "/admin/categories", icon: "🏷️" },
    { name: "Orders", path: "/admin/orders", icon: "📦" },
    { name: "Users", path: "/admin/users", icon: "👥" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#eadcc8] bg-white/90 px-5 py-4 backdrop-blur-xl md:hidden">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-red-900/60">
            Admin
          </p>
          <h1 className="font-serif text-2xl text-red-950">
            Aristocrat
          </h1>
        </div>

        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-full bg-red-950 px-4 py-2 text-white"
        >
          Menu
        </button>
      </header>

      <div className="grid md:grid-cols-[280px_1fr]">
        {/* Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-[280px] transform bg-red-950 p-6 text-white transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="font-handwritten text-2xl text-amber-300">
                Aristocrat
              </p>

              <h2 className="font-serif text-3xl font-semibold">
                Admin Panel
              </h2>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="text-2xl md:hidden"
            >
              ×
            </button>
          </div>

          <nav className="space-y-3">
            {links.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition ${
                  isActive(item.path)
                    ? "bg-white text-red-950 shadow-lg"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}

            <button
              onClick={logout}
              className="mt-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <span>🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </nav>

          <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-white/60">Logged in as</p>
            <p className="mt-1 truncate font-semibold">
              {user.fullName || user.email || "Admin"}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-h-screen p-5 md:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;