/* eslint-disable no-unused-vars */
import "../styles/index.css";
import { useEffect, useState } from "react";
import { Logo } from "./components/Logo";
import { Search } from "./components/Search";
import { Results } from "./components/Results";
import { Navigation } from "./components/Navigation";
import { ListOfSearchedMovies } from "./components/ListOfSearchedMovies";
import { Movies } from "./components/Movies";
import { MovieSummary } from "./components/MovieSummary";
import { ListOfWatchedMovies } from "./components/ListOfWatchedMovies";
import { WatchedMoviesSummary } from "./components/WatchedMoviesSummary";
import { Main } from "./components/Main";
import { Loader } from "./components/Loader";
import { ErrorDisplayer } from "./components/ErrorDisplayer";
import { WelcomeMsg } from "./components/WelcomeMsg";
import { KEY } from "./constants/constants";

export default function MatnieeSearch() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  function handleMovieSelection(id) {
    setSelectedId((currSelectedId) => (currSelectedId === id ? null : id));
  }
  function handleCloseMovieSummary() {
    setSelectedId(null);
  }
  function handleAddToList(summaryMovieDetails) {
    setWatched((currSetWatched) => [...currSetWatched, summaryMovieDetails]);
    setSelectedId(null);
  }
  useEffect(() => {
    const controller = new AbortController();
    async function fetchMovies() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`Something went wrong in fetching`);
        }
        const data = await response.json();
        if (data?.Response === "False") {
          throw new Error("Movie not found ⛔");
        } else {
          setError("");
        }
        setMovies(data.Search);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    query.length && fetchMovies();
    !query.length && setMovies([]);
    return () => {
      controller.abort();
    };
  }, [query]);

  return (
    <>
      <Navigation>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <Results movies={movies} />
      </Navigation>
      <Main>
        <Movies>
          {isLoading && <Loader />}
          {error && <ErrorDisplayer message={error} />}
          {!isLoading && error === "" && !query.length && <WelcomeMsg />}
          {!isLoading && !error && (
            <ListOfSearchedMovies
              movies={movies}
              handleMovieSelection={handleMovieSelection}
            />
          )}
        </Movies>
        <Movies>
          {selectedId ? (
            <MovieSummary
              onAddToList={handleAddToList}
              selectedId={selectedId}
              onCloseMovie={handleCloseMovieSummary}
            />
          ) : (
            <>
              <WatchedMoviesSummary watched={watched} />
              <ListOfWatchedMovies watched={watched} />
            </>
          )}
        </Movies>
      </Main>
    </>
  );
}
