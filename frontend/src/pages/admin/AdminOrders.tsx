import { useEffect, useState } from "react";
import API from "../../api/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);

  const fetchOrders = async () => {
    const res = await API.get("/orders");
    setOrders(res.data.orders);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (
    id: string,
    paymentStatus: string,
    deliveryStatus: string
  ) => {
    await API.put(`/orders/${id}/status`, {
      paymentStatus,
      deliveryStatus,
    });

    fetchOrders();
  };

  return (
    <div>
      <h1 className="text-4xl font-serif text-red-950 mb-8">
        Manage Orders
      </h1>

      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl p-6 shadow">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <h3 className="font-bold text-lg">{order.customerName}</h3>
                <p>{order.phone}</p>
                <p className="text-sm text-gray-600">{order.address}</p>
              </div>

              <div>
                <p className="font-bold">Items:</p>
                {order.items.map((item: any, index: number) => (
                  <p key={index} className="text-sm">
                    {item.name} x {item.quantity} — ₹{item.price}
                  </p>
                ))}
                <p className="mt-2 font-bold">Total: ₹{order.totalAmount}</p>
              </div>

              <div className="space-y-3">
                <select
                  value={order.paymentStatus}
                  onChange={(e) =>
                    updateStatus(order._id, e.target.value, order.deliveryStatus)
                  }
                  className="border p-3 rounded-xl w-full"
                >
                  <option value="Pending">Payment Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Failed">Failed</option>
                </select>

                <select
                  value={order.deliveryStatus}
                  onChange={(e) =>
                    updateStatus(order._id, order.paymentStatus, e.target.value)
                  }
                  className="border p-3 rounded-xl w-full"
                >
                  <option value="Pending">Pending</option>
                  <option value="Packed">Packed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <a
                  href={`https://wa.me/${order.phone}`}
                  target="_blank"
                  className="block bg-green-600 text-white text-center py-3 rounded-xl"
                >
                  Contact on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;