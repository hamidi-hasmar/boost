import useGetByIdData from "../hooks/useGetByIdData";
import NOIMAGE from "../../public/No_image_available.svg.webp";
import { useNavigate } from "react-router-dom";

function GridView({ url, name }: { url: string; name: string }) {
  const navigate = useNavigate();
  const { details, loading, error } = useGetByIdData(url);

  const handleNavigate = (id: string) => {
    navigate(`/details/${id}`);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div
      className="border-gray-200 rounded-2xl border-2 p-2 my-4 flex flex-col justify-center
    hover:bg-gray-200 transition-all duration-100 transform hover:scale-105 hover:shadow-lg
    animate-float"
      onClick={() => handleNavigate(details?.id.toString() || "")}
    >
      {error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <>
          <img
            src={details?.sprites.front_default ?? NOIMAGE}
            alt=""
            loading="lazy"
          />
          <p className="text-center mt-2">
            {name
              ? name.split("-").join(" ").charAt(0).toUpperCase() +
                name.split("-").join(" ").slice(1)
              : null}
          </p>
        </>
      )}
    </div>
  );
}

export default GridView;
