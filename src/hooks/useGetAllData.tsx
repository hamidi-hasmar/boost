import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchResults } from "../thunks/getAllThunk";
import type { AppDispatch, RootState } from "../store/store";

function useGetAllData() {
  const dispatch = useDispatch<AppDispatch>();
  const { results, count, next, previous, loading, error } = useSelector(
    (state: RootState) => state.getAll
  );

  const [offset, setOffset] = useState(0);

  useEffect(() => {
    dispatch(
      fetchResults({
        url: `https://pokeapi.co/api/v2/pokemon?limit=50&offset=${offset}`,
      })
    );
  }, [dispatch, offset]);

  useEffect(() => {
    const handleScroll = () => {
      const bottomOfWindow =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 400;
      if (bottomOfWindow && next && !loading) {
        setOffset((prev) => prev + 50);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [next, loading]);

  return { results, count, next, previous, loading, error };
}

export default useGetAllData;
