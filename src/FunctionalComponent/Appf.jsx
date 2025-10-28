import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbarf from "./Navbarf";
import Footerf from "./Footerf";
import Homef from "./Homef";

export default function Appf() {
  return (
    <>
      <BrowserRouter>
        <Navbarf />
        <Routes>
          <Route path="/" element={<Homef  />}></Route>
          <Route path="/All" element={<Homef  q="All"/>}></Route>
          <Route path="/Politics" element={<Homef q="Politics" />}></Route>
          <Route path="/Crime" element={<Homef />}></Route>
          <Route path="/Science" element={<Homef />}></Route>
          <Route path="/Technology" element={<Homef />}></Route>
          <Route path="/Sports" element={<Homef />}></Route>
          <Route path="/Cricket" element={<Homef />}></Route>
          <Route path="/Entertainment" element={<Homef />}></Route>
          <Route path="/Economics" element={<Homef />}></Route>
          <Route path="/World" element={<Homef />}></Route>
          <Route path="/India" element={<Homef />}></Route>
          <Route path="/Jokes" element={<Homef />}></Route>{" "}
          <Route path="/" element={<Homef />}></Route>
          <Route path="/Mahakumbh" element={<Homef />}></Route>
        </Routes>
        <Footerf />
      </BrowserRouter>
    </>
  );
}
