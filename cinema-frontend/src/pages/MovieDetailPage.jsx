import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import client from "../api/client";
import Navbar from "../components/Navbar";
import MoviePoster from "../components/MoviePoster";
import { getUser } from "../auth";
import { formatRupiah, formatDate, priceWithTax, TAX_RATE } from "../utils/format";

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUser();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ seat: "", watch_at: "", ticket: 1 });
  const [booking, setBooking] = useState(false);
  const [bookError, setBookError] = useState("");

  // Detail Film
  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await client.get(`/movies/${id}`);
        setMovie(res.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Film tidak ditemukan atau server error."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setBookError("");
    setBooking(true);

    //handling form order
    try {
      await client.post("/orders", {
        user_id: user.id,
        movie_id: movie.id,
        watch_at: form.watch_at,
        seat: form.seat,
        ticket: form.ticket,
      });
      navigate("/history", { replace: true });
    } catch (err) {
      setBookError(
        err.response?.data?.message || "Gagal membuat pesanan."
      );
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-10">
        <Link
          to="/movies"
          className="mb-8 inline-block text-sm text-neutral-500 underline-offset-4 transition hover:text-neutral-900 hover:underline"
        >
          Kembali ke daftar film
        </Link>

        {loading && <p className="text-sm text-neutral-500">Memuat detail film</p>}

        {error && (
          <div className="border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-800">
            {error}
          </div>
        )}

        {!loading && !error && movie && (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[260px_1fr]">
            <div className="aspect-[2/3] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
              <MoviePoster movie={movie} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400">
                {movie.genre || "Film"}
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-neutral-900">
                {movie.movie_name}
              </h1>

              <dl className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-500">Genre</dt>
                  <dd className="font-medium text-neutral-900">{movie.genre || "-"}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-500">Durasi</dt>
                  <dd className="font-medium text-neutral-900">
                    {movie.duration ? `${movie.duration} menit` : "-"}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-500">Tanggal Rilis</dt>
                  <dd className="font-medium text-neutral-900">
                    {formatDate(movie.release_date)}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 border-t-2 border-neutral-900 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-widest text-neutral-400">
                    Harga Tiket
                  </span>
                  <span className="text-2xl font-semibold text-neutral-900">
                    {formatRupiah(priceWithTax(movie.price))}
                  </span>
                </div>
                <p className="mt-1 text-right text-xs text-neutral-500">
                  Harga film {formatRupiah(movie.price)} + pajak {TAX_RATE * 100}%
                </p>
              </div>

              <form onSubmit={handleBook} className="mt-8 space-y-5">
                <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-900">
                  Pesan Tiket
                </h2>

                {bookError && (
                  <div className="border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-800">
                    {bookError}
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500">
                    Tempat Duduk
                  </label>
                  <input
                    type="text"
                    name="seat"
                    value={form.seat}
                    onChange={handleChange}
                    required
                    placeholder="A1"
                    className="w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none transition focus:border-neutral-900"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500">
                    Waktu Menonton
                  </label>
                  <input
                    type="datetime-local"
                    name="watch_at"
                    value={form.watch_at}
                    onChange={handleChange}
                    required
                    className="w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none transition focus:border-neutral-900"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500">
                    Jumlah Tiket
                  </label>
                  <input
                    type="number"
                    name="ticket"
                    min="1"
                    value={form.ticket}
                    onChange={handleChange}
                    required
                    className="w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none transition focus:border-neutral-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={booking}
                  className="w-full bg-neutral-900 px-4 py-2.5 text-sm font-medium uppercase tracking-wider text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {booking ? "Memproses..." : "Konfirmasi Pesanan"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
