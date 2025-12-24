/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { KEY } from "../constants/constants";
import StarRating from "./StarRating";
import { Loader } from "./Loader";

export function MovieSummary({ onAddToList, selectedId, onCloseMovie }) {
  const [isLoading, setIsLoading] = useState(false);
  const [movieDetails, setMovieDetails] = useState({});
  const [rating, setRating] = useState(0);
  const {
    Actors: actors,
    Director: director,
    Genre: genre,
    Plot: plot,
    Released: released,
    Runtime: runtime,
    Title: title,
    imdbRating,
    Poster: poster,
  } = movieDetails;
  useEffect(() => {
    async function getMovieDetails() {
      setIsLoading(true);
      const response = await fetch(
        `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
      );
      const data = await response.json();
      setIsLoading(false);
      setMovieDetails(data);
    }
    getMovieDetails();
  }, [selectedId]);

  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;
    return () => {
      document.title = "Matinee Search";
    };
  }, [title]);

  return (
    <>
      <div className="details">
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <header>
              <button className="btn-back" onClick={() => onCloseMovie()}>
                &larr;
              </button>
              <img src={poster} alt="Movie poster" />
              <div className="details-overview">
                <h2>{title}</h2>
                <p>
                  {released} &bull; {runtime}
                </p>
                <p>{genre}</p>
                <span>🌟 {imdbRating} IMDb rating</span>
              </div>
            </header>
            <section>
              <div className="rating">
                <StarRating
                  rating={rating}
                  setRating={setRating}
                  maxRating={10}
                  size={21}
                />
                {rating ? (
                  <button
                    onClick={() =>
                      onAddToList({
                        ...movieDetails,
                        userRating: rating,
                        runtime,
                      })
                    }
                    className="btn-add"
                  >
                    {" "}
                    + Add to list
                  </button>
                ) : (
                  <></>
                )}
              </div>
              <p>{plot}</p>
              <p>Starring {actors}</p>
              <p>Directed by {director}</p>
            </section>
          </>
        )}
      </div>
    </>
  );
}
