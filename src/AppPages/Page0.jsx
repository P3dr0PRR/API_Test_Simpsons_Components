import React from "react";
import { Header } from "../Header/Header";
import { About } from "../About/About";
import { Footer } from "../Footer/Footer.jsx";

export function Page0({ setPage }) {
  return (
    <div className="bg-sky-400 flex-1 flex flex-col items-center justify-center gap-8">
      <Header className="" />
      <About />
      <button
        onClick={() => setPage(1)}
        className=" p-4 bg-yellow-300 rounded-lg hover:bg-yellow-400 transition-transform duration-300 hover:scale-105"
      >
        Load More Simpsons Characters
      </button>
      <Footer />
    </div>
  );
}
