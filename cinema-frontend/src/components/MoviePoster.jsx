import { movieImageUrl } from "../utils/format";

// Menampilkan gambar movie (grayscale, agar konsisten monokrom).
// Bila tidak ada gambar, tampilkan placeholder inisial nama film.
export default function MoviePoster({ movie, className = "" }) {
  const url = movieImageUrl(movie.image);

  if (url) {
    return (
      <img
        src={url}
        alt={movie.movie_name}
        className={`h-full w-full object-cover grayscale ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-neutral-100 ${className}`}
    >
      <span className="text-4xl font-light text-neutral-400">
        {movie.movie_name?.charAt(0).toUpperCase()}
      </span>
    </div>
  );
}
