import { useEffect, useState } from "react";
import API from "../api/api";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await API.get("/orders/my-orders");
      setOrders(res.data.orders);
    };

    fetchOrders();
  }, []);

  return (
    <main className="pt-32 relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-14">
      {/* Paper Texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      {/* Floral Background */}
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-red-100 blur-3xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Welcome Back
          </p>

          <h1 className="mt-3 font-serif text-6xl text-red-950">
            My Profile
          </h1>

          <p className="mt-4 text-gray-500">
            Manage your account and track your orders.
          </p>
        </div>

        {/* Profile Card */}
        <div className="relative mb-10">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[32px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[32px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-rose-100/70" />

            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              {/* Avatar */}
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#f7efe3] text-4xl font-bold text-red-950 shadow-md">
                {user.fullName?.charAt(0)?.toUpperCase() || "A"}
              </div>

              {/* Details */}
              <div className="flex-1">
                <h2 className="font-serif text-4xl text-red-950">
                  {user.fullName}
                </h2>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl bg-[#f8efe2] p-4">
                    <p className="text-xs uppercase tracking-widest text-red-900/60">
                      Email
                    </p>
                    <p className="mt-2 text-sm text-gray-700">
                      {user.email}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f8efe2] p-4">
                    <p className="text-xs uppercase tracking-widest text-red-900/60">
                      Phone
                    </p>
                    <p className="mt-2 text-sm text-gray-700">
                      {user.phone || "Not Added"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f8efe2] p-4">
                    <p className="text-xs uppercase tracking-widest text-red-900/60">
                      Orders
                    </p>
                    <p className="mt-2 text-lg font-semibold text-red-950">
                      {orders.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-serif text-4xl text-red-950">
              My Orders
            </h2>

            <span className="rounded-full bg-[#f7efe3] px-5 py-2 text-sm font-medium text-red-950">
              {orders.length} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-[32px] border border-[#eadcc8] bg-[#fffdf8] p-12 text-center shadow-[0_20px_50px_rgba(80,35,10,0.08)]">
              <p className="font-handwritten text-4xl text-amber-700">
                No Orders Yet
              </p>

              <p className="mt-4 text-gray-500">
                Your purchased sarees will appear here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {orders.map((order) => (
                <div key={order._id} className="relative">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-[#e3cfb3]" />

                  <div className="relative overflow-hidden rounded-[28px] border border-[#eadcc8] bg-[#fffdf8] p-6 shadow-[0_20px_50px_rgba(80,35,10,0.08)]">
                    <div className="grid gap-6 md:grid-cols-4">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-red-900/60">
                          Order Amount
                        </p>

                        <p className="mt-2 text-2xl font-bold text-red-950">
                          ₹{order.totalAmount}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-widest text-red-900/60">
                          Payment
                        </p>

                        <span
                          className={`mt-2 inline-block rounded-full px-4 py-2 text-sm font-medium ${
                            order.paymentStatus === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-widest text-red-900/60">
                          Delivery
                        </p>

                        <span
                          className={`mt-2 inline-block rounded-full px-4 py-2 text-sm font-medium ${
                            order.deliveryStatus === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {order.deliveryStatus}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-widest text-red-900/60">
                          Order ID
                        </p>

                        <p className="mt-2 text-sm text-gray-600">
                          #{order._id.slice(-8)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Profile;