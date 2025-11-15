import useGetAllData from "../hooks/useGetAllData";
import { Suspense, lazy } from "react";

const GridView = lazy(() => import("../components/GridView"));

function Home() {
  const { results, next, loading, error } = useGetAllData();

  return (
    <div>
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-5 w-3/4 p-1 md:p-2 lg:p-0 mx-auto">
        {results?.map((item, index) => (
          <Suspense key={index} fallback={<p>Loading...</p>}>
            <GridView key={index} url={item.url} name={item.name} />
          </Suspense>
        ))}
      </div>
      {error && (
        <div className="my-4">
          <p className="text-red-500 text-center">Error: {error}</p>
        </div>
      )}
      {loading && (
        <div className="my-4">
          <p className="text-center">Loading more Pokémon...</p>
        </div>
      )}
      {!next && !loading && !error && (
        <div className="my-4">
          <p className="text-center">No more Pokemon</p>
        </div>
      )}
    </div>
  );
}

export default Home;
