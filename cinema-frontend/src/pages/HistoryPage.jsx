import { useEffect, useState } from "react";
import client from "../api/client";
import Navbar from "../components/Navbar";
import { getUser } from "../auth";
import { formatRupiah, formatDateTime } from "../utils/format";

export default function HistoryPage() {
  const user = getUser();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await client.get("/orders", { params: { user_id: user.id } });
        setOrders(res.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Gagal memuat history pembelian."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user.id]);

  const handleCancel = async (id) => {
    try {
      await client.delete(`/orders/${id}`);
      setOrders(orders.filter((order) => order.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Gagal membatalkan pesanan.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 border-b border-neutral-200 pb-5">
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            My Tickets
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-neutral-900">
            History Pembelian
          </h1>
        </div>

        {loading && <p className="text-sm text-neutral-500">Memuat history</p>}

        {error && (
          <div className="border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-800">
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <p className="text-sm text-neutral-500">Belum ada pesanan.</p>
        )}

        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="grid grid-cols-1 gap-5 border border-neutral-200 p-5 sm:grid-cols-[1fr_auto]"
            >
              <div>
                <h2 className="text-lg font-semibold text-neutral-900">
                  {order.movie_name}
                </h2>
                <dl className="mt-3 divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
                  <div className="flex justify-between py-2">
                    <dt className="text-neutral-500">Tempat Duduk</dt>
                    <dd className="font-medium text-neutral-900">{order.seat}</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-neutral-500">Harga Tiket</dt>
                    <dd className="font-medium text-neutral-900">
                      {formatRupiah(order.price)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-neutral-500">Waktu Menonton</dt>
                    <dd className="font-medium text-neutral-900">
                      {formatDateTime(order.watch_at)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-neutral-500">Tanggal Pemesanan</dt>
                    <dd className="font-medium text-neutral-900">
                      {formatDateTime(order.created_at)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-start">
                <button
                  onClick={() => handleCancel(order.id)}
                  className="border border-neutral-900 px-4 py-2 text-sm font-medium uppercase tracking-wider text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
