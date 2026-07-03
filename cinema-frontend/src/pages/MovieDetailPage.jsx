import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../api/client";
import Navbar from "../components/Navbar";
import MoviePoster from "../components/MoviePoster";
import { formatRupiah, formatDate } from "../utils/format";

export default function MovieDetailPage() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil detail 1 movie berdasarkan id di URL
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

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-10">
        <Link
          to="/movies"
          className="mb-8 inline-block text-sm text-neutral-500 underline-offset-4 transition hover:text-neutral-900 hover:underline"
        >
          ← Kembali ke daftar film
        </Link>

        {loading && <p className="text-sm text-neutral-500">Memuat detail film</p>}

        {error && (
          <div className="border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-800">
            {error}
          </div>
        )}

        {!loading && !error && movie && (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[260px_1fr]">
            {/* Poster */}
            <div className="aspect-[2/3] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
              <MoviePoster movie={movie} />
            </div>

            {/* Informasi detail */}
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

              <div className="mt-8 flex items-baseline justify-between border-t-2 border-neutral-900 pt-4">
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  Harga Tiket
                </span>
                <span className="text-2xl font-semibold text-neutral-900">
                  {formatRupiah(movie.price)}
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
