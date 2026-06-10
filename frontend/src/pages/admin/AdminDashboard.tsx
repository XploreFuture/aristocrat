import { useEffect, useState } from "react";
import API from "../../api/api";

const AdminDashboard = () => {
  const [sarees, setSarees] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const sareeRes = await API.get("/sarees");
      const orderRes = await API.get("/orders");
      const userRes = await API.get("/users");

      setSarees(sareeRes.data.sarees);
      setOrders(orderRes.data.orders);
      setUsers(userRes.data.users);
    };

    fetchData();
  }, []);

  const pendingOrders = orders.filter(
    (o: any) => o.deliveryStatus !== "Delivered"
  ).length;

  return (
    <div className="min-h-screen bg-[#f7f4ef] p-6 md:p-10">
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-red-900/60">
          Aristocrat Handloom
        </p>

        <h1 className="mt-2 font-serif text-5xl text-red-950">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-gray-500">
          Manage sarees, orders, customers and store activities.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[28px] border border-[#eadcc8] bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wider text-gray-500">
            Total Sarees
          </p>

          <h2 className="mt-3 text-5xl font-bold text-red-950">
            {sarees.length}
          </h2>

          <p className="mt-2 text-sm text-green-600">
            Products Available
          </p>
        </div>

        <div className="rounded-[28px] border border-[#eadcc8] bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wider text-gray-500">
            Total Orders
          </p>

          <h2 className="mt-3 text-5xl font-bold text-red-950">
            {orders.length}
          </h2>

          <p className="mt-2 text-sm text-blue-600">
            Orders Received
          </p>
        </div>

        <div className="rounded-[28px] border border-[#eadcc8] bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wider text-gray-500">
            Customers
          </p>

          <h2 className="mt-3 text-5xl font-bold text-red-950">
            {users.length}
          </h2>

          <p className="mt-2 text-sm text-purple-600">
            Registered Users
          </p>
        </div>

        <div className="rounded-[28px] border border-[#eadcc8] bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wider text-gray-500">
            Pending Orders
          </p>

          <h2 className="mt-3 text-5xl font-bold text-red-950">
            {pendingOrders}
          </h2>

          <p className="mt-2 text-sm text-orange-600">
            Need Attention
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10 rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
        <h2 className="font-serif text-3xl text-red-950">
          Quick Actions
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <a
            href="/admin/sarees"
            className="rounded-2xl bg-red-950 p-5 text-white transition hover:-translate-y-1"
          >
            <div className="text-3xl">🧵</div>
            <h3 className="mt-3 text-lg font-semibold">
              Manage Sarees
            </h3>
          </a>

          <a
            href="/admin/orders"
            className="rounded-2xl bg-[#8B4513] p-5 text-white transition hover:-translate-y-1"
          >
            <div className="text-3xl">📦</div>
            <h3 className="mt-3 text-lg font-semibold">
              Manage Orders
            </h3>
          </a>

          <a
            href="/admin/users"
            className="rounded-2xl bg-[#2D3748] p-5 text-white transition hover:-translate-y-1"
          >
            <div className="text-3xl">👥</div>
            <h3 className="mt-3 text-lg font-semibold">
              Manage Users
            </h3>
          </a>

          <a
            href="/admin/categories"
            className="rounded-2xl bg-[#1F6F5F] p-5 text-white transition hover:-translate-y-1"
          >
            <div className="text-3xl">🏷️</div>
            <h3 className="mt-3 text-lg font-semibold">
              Categories
            </h3>
          </a>
        </div>
      </div>

      {/* Recent Summary */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
          <h2 className="font-serif text-2xl text-red-950">
            Store Overview
          </h2>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between">
              <span>Total Products</span>
              <span className="font-semibold">{sarees.length}</span>
            </div>

            <div className="flex justify-between">
              <span>Total Customers</span>
              <span className="font-semibold">{users.length}</span>
            </div>

            <div className="flex justify-between">
              <span>Total Orders</span>
              <span className="font-semibold">{orders.length}</span>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
          <h2 className="font-serif text-2xl text-red-950">
            Order Status
          </h2>

          <div className="mt-6">
            <div className="mb-4 flex justify-between">
              <span>Pending Orders</span>
              <span className="font-semibold text-orange-600">
                {pendingOrders}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Delivered Orders</span>
              <span className="font-semibold text-green-600">
                {orders.length - pendingOrders}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;