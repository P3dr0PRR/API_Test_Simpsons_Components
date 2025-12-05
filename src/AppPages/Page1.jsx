import React, { useEffect, useState } from "react";

import { Pagination } from "../Pagination/Pagination.jsx";

export function Page1() {
  const [apiCharacters, setApiCharacters] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 5;

  useEffect(() => {
    fetch(`https://thesimpsonsapi.com/api/characters?page=${currentPage}`)
      .then((response) => response.json())
      .then((data) => {
        setApiCharacters(data.results);
      })
      .catch((error) => {
        alert(error);
      });
  }, [currentPage]);

  return (
    <div>
      <div className="flex items-center justify-center w-full my-2">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>

      <div
        className="
          p-4 
          grid grid-cols-1 
          md:grid-cols-3 
          lg:grid-cols-4 
          gap-4 
          items-center
        "
      >
        {apiCharacters.map((character) => (
          <div
            key={character.id}
            className="
              group 
              hover:scale-105 
              hover:shadow-md 
              transition-transform 
              duration-300
              bg-stone-50 
              p-8 
              mb-2 
              rounded   
              w-full 
              max-w-sm 
              md:max-w-md 
              flex 
              flex-col 
              justify-center 
              items-center 
              gap-7 
              shadow-xl 
              shadow-stone-600 
              hover:shadow-yellow-400 
              hover:border-yellow-400 
              border-2
              h-[35rem]
            "
          >
            <h2 className="group-hover:font-bold text-3xl group-hover:text-2xl font-bold">
              {character.name}
            </h2>

            <img
              src={
                "https://cdn.thesimpsonsapi.com/200" + character.portrait_path
              }
              alt={character.name}
              className="group-hover:rotate-6 group-hover:border-yellow-400 border rounded-md"
            />

            <p className="mt-2 text-center font-semibold group-hover:transition-transform">
              {character.occupation}
            </p>

            <div className="flex justify-evenly px-2 mt-1 w-full group-hover:duration-300 group-hover:scale-105">
              <p className="p-1 border border-stone-400 rounded bg-stone-200">
                <span className="font-bold">Age:</span> {character.age}
              </p>

              <p
                className={`
                  p-1 
                  border 
                  rounded-md 
                  ${
                    character.status === "Alive"
                      ? "border-green-500 bg-green-200"
                      : "border-red-500 bg-red-200"
                  }
                `}
              >
                {character.status}
              </p>
            </div>

            <p className="group-hover:italic group-hover:text-yellow-600 break-words">
              "
              {
                character.phrases[
                  Math.floor(Math.random() * character.phrases.length)
                ]
              }
              "
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center w-full my-2">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
