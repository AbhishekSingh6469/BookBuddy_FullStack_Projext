

import React from "react";
// import Home from "./components/home/Home.jsx";


// import Course from "./components/Course";
// import {} from "react-router-dom";

// function App() {
//   return (
//     <>

//     <Home/>
//      <Course/>

//      <Routes>
//       <Route  path="/" element={<Home />} />
//       <Route  path="/course" element={<Course />} />
//      </Routes>



//     </>
//   );
// }

// export default App;

import Home from "./home/Home";
// import Course from "./components/Course";

import { Routes, Route } from "react-router-dom";

import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import Contacts from "./contacts1/Contacts";
import Abouts from "./abouts/Abouts";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/course" element={<Courses />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contacts />} />
      <Route path="/about" element={<Abouts />} />

    </Routes>

  );
}

export default App;

