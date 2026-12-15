import { useState } from "react";
import RightMenu from "./RightMenu";
import LiftMenu from "./LiftMenu";

export default function Main({ movies, average, tempWatchedData }) {
  const [watched, setWatched] = useState(tempWatchedData);
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
    <main className="main">
      <RightMenu movies={movies} />
      <LiftMenu
        watched={watched}
        avgImdbRating={avgImdbRating}
        avgUserRating={avgUserRating}
        avgRuntime={avgRuntime}
      />
    </main>
  );
}
