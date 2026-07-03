import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import Navbar from "../components/Navbar";
import MoviePoster from "../components/MoviePoster";
import { formatRupiah } from "../utils/format";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //Daftar Movie
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await client.get("/movies");
        setMovies(res.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Gagal memuat data film dari server."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 border-b border-neutral-200 pb-5">
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Now Showing
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-neutral-900">
            Daftar Film
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Pilih film untuk lihat detail
          </p>
        </div>

        {loading && <p className="text-sm text-neutral-500">loading film</p>}

        {error && (
          <div className="border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-800">
            {error}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="text-sm text-neutral-500">Belum ada film.</p>
        )}

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
          {movies.map((movie) => (
            <div key={movie.id} className="group flex flex-col">
              <Link to={`/movies/${movie.id}`} className="block">
                <div className="aspect-[2/3] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
                  <MoviePoster movie={movie} />
                </div>
                <div className="mt-3">
                  <h2
                    className="truncate text-sm font-medium text-neutral-900 underline-offset-4 group-hover:underline"
                    title={movie.movie_name}
                  >
                    {movie.movie_name}
                  </h2>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {movie.genre || "-"} · {formatRupiah(movie.price)}
                  </p>
                </div>
              </Link>
              <Link
                to={`/movies/${movie.id}`}
                className="mt-3 block bg-neutral-900 px-3 py-2 text-center text-xs font-medium uppercase tracking-wider text-white transition hover:bg-neutral-700"
              >
                Pesan Tiket
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
