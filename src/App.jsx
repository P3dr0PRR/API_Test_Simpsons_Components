import React, { useState } from "react";

import { Header } from "./Header/Header";
import { Page0 } from "./AppPages/Page0.jsx";
import { Page1 } from "./AppPages/Page1.jsx";
import { Footer } from "./Footer/Footer.jsx";

const SimpsonsApp = () => {
  const [page, setPage] = useState(0);

  if (page === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Page0 setPage={setPage} />
      </div>
    );
  }

  if (page === 1) {
    return (
      <div className="bg-sky-400 min-h-screen flex flex-col items-center justify-between">
        <Header className="h-44 w-44" />
        <Page1 />
        <Footer />
      </div>
    );
  }

  return null;
};

export default SimpsonsApp;
