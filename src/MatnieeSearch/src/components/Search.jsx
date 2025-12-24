import { useEffect, useRef } from "react";
import styles from "./Search.module.css";
export function Search({ query, setQuery }) {
  const searchBarHTMLElement = useRef(null);
  useEffect(function () {
    function callback(e) {
      if (e.code === "Enter") {
        searchBarHTMLElement.current.focus();
      }
      // console.log("VarName:e->", e);
    }
    document.addEventListener("keydown", callback);
    return () => {};
  }, []);
  return (
    <>
      <input
        className={styles.search}
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        ref={searchBarHTMLElement}
      />
    </>
  );
}
