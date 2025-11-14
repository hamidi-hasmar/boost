import { useParams } from "react-router-dom";
import useGetByIdData from "../hooks/useGetByIdData";
import NOIMAGE from "../../public/No_image_available.svg.webp";
import TwoCol from "../components/TwoCol";

function Details() {
  const url = "https://pokeapi.co/api/v2/pokemon/";
  const { id } = useParams<{ id: string }>();
  const { details, loading, error } = useGetByIdData(url + id);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="flex flex-row gap-6 justify-center items-center p-6">
      <div className="border-2 border-gray-200 p-4 rounded-2xl">
        <div className="flex justify-center items-center">
          <img
            src={details?.sprites.front_default ?? NOIMAGE}
            alt="image"
            width={300}
          />
        </div>

        <TwoCol
          field="Name"
          value={
            details?.name
              ? details.name.split("-").join(" ").charAt(0).toUpperCase() +
                details.name.split("-").join(" ").slice(1)
              : null
          }
        />
        <TwoCol field="ID" value={details?.id ?? null} />
        <TwoCol field="Height" value={details?.height ?? null} />
        <TwoCol field="Weight" value={details?.weight ?? null} />

        <div className="grid grid-cols-3 my-3 gap-1">
          Types:
          {details?.types.map((type, index) => (
            <div key={index} className="bg-green-300 rounded-3xl p-1">
              <p className="text-center text-sm">{type.type.name}</p>
            </div>
          ))}
        </div>

        <div className="my-3">
          Abilities:
          <ul className="list-disc px-6">
            {details?.abilities.map((ability, index) => (
              <li key={index}>{ability.ability.name}</li>
            ))}
          </ul>
        </div>

        <div className="my-3">
          Stats:
          <ul className="list-disc px-6">
            {details?.stats.map((stat, index) => (
              <li key={index}>
                <TwoCol
                  field={
                    stat.stat.name
                      .split("-")
                      .join(" ")
                      .charAt(0)
                      .toUpperCase() +
                    stat.stat.name.split("-").join(" ").slice(1)
                  }
                  value={stat.base_stat ?? null}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Details;
