import { useState } from "react";
import Breadcrumb from "./Breadcrumb";

export default function Products() {
  const [sizeFilter, setSizeFilter] = useState(null);
  const [colorFilter, setColorFilter] = useState(null);

  const dogsArray = [
    { size: "S", color: "white", image: "https://placedog.net/225/225?id=1", name: "Gigi", age: 1 },
    { size: "M", color: "white", image: "https://placedog.net/225/225?id=2", name: "Tom", age: 2 },
    { size: "L", color: "white", image: "https://placedog.net/225/225?id=3", name: "Jake", age: 3 },
    { size: "S", color: "black", image: "https://placedog.net/225/225?id=4", name: "Hill", age: 1 },
    { size: "M", color: "black", image: "https://placedog.net/225/225?id=5", name: "Jack", age: 2 },
    { size: "L", color: "black", image: "https://placedog.net/225/225?id=6", name: "Jones", age: 3 },
    { size: "S", color: "brown", image: "https://placedog.net/225/225?id=7", name: "Herbert", age: 1 },
    { size: "M", color: "brown", image: "https://placedog.net/225/225?id=8", name: "Coco", age: 2 },
    { size: "L", color: "brown", image: "https://placedog.net/225/225?id=9", name: "Benny", age: 3 },
  ];

  const filteredDogs = dogsArray.filter((dog) => {
    if (sizeFilter && dog.size !== sizeFilter) return false;
    if (colorFilter && dog.color !== colorFilter) return false;
    return true;
  });

  return (
    <div className="flex flex-col items-center p-4 w-full">

      <h1 className="p-4 text-2xl font-bold">Adopt Page</h1>

      {/* 🟡 BREADCRUMB (AQUÍ SE PASAN LAS PROPS) */}
      <Breadcrumb sizeFilter={sizeFilter} colorFilter={colorFilter} />

      <main className="w-full">

        {/* 🟢 GRID DE PERROS */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {filteredDogs.map((dog) => (
            <div key={dog.name}>

              <div className="w-full rounded-md overflow-hidden">
                <img className="w-full" src={dog.image} alt={dog.name} />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">

                <div>
                  <span>Name:</span>
                  <p className="text-white bg-orange-900 rounded p-1 mt-1">
                    {dog.name}
                  </p>
                </div>

                <div>
                  <span>Size:</span>
                  <p className="text-white">{dog.size}</p>
                </div>

                <div>
                  <span>Color:</span>
                  <p className="text-white capitalize">{dog.color}</p>
                </div>

                <div>
                  <span>Age:</span>
                  <p className="text-white">
                    {dog.age} year{dog.age > 1 ? "s" : ""}
                  </p>
                </div>

              </div>
            </div>
          ))}

          {/* 🟠 FILTROS */}
          <div className="col-span-full mt-10">

            <h2 className="mb-2 text-xl font-semibold">Filter by</h2>

            {/* SIZE */}
            <div className="flex items-center gap-2 mb-4">
              <h3 className="w-12">Size:</h3>

              <button
                onClick={() => setSizeFilter(null)}
                className={`p-2 rounded-md min-w-14 ${
                  sizeFilter === null
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                All
              </button>

              <button
                onClick={() => setSizeFilter("S")}
                className={`p-2 rounded-md min-w-14 ${
                  sizeFilter === "S"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                S
              </button>

              <button
                onClick={() => setSizeFilter("M")}
                className={`p-2 rounded-md min-w-14 ${
                  sizeFilter === "M"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                M
              </button>

              <button
                onClick={() => setSizeFilter("L")}
                className={`p-2 rounded-md min-w-14 ${
                  sizeFilter === "L"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                L
              </button>
            </div>

            {/* COLOR */}
            <div className="flex items-center gap-2">

              <h3 className="w-12">Color:</h3>

              <button
                onClick={() => setColorFilter(null)}
                className={`p-2 rounded-md min-w-14 ${
                  colorFilter === null
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                All
              </button>

              <button
                onClick={() => setColorFilter("white")}
                className={`p-2 rounded-md min-w-14 ${
                  colorFilter === "white"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                White
              </button>

              <button
                onClick={() => setColorFilter("brown")}
                className={`p-2 rounded-md min-w-14 ${
                  colorFilter === "brown"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                Brown
              </button>

              <button
                onClick={() => setColorFilter("black")}
                className={`p-2 rounded-md min-w-14 ${
                  colorFilter === "black"
                    ? "bg-orange-900 text-white"
                    : "bg-white text-black"
                }`}
              >
                Black
              </button>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}