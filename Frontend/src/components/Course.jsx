

// import React from "react";
// import list from "../assets/list.json";
// import Cards from "./Cards";
// import { Link } from "react-router-dom";

// function Course() {
//   return (
//     <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">

//       <div className="mt-28 text-center">
//         <h1 className="text-2xl md:text-4xl">
//           We are delighted to have you{" "}
//           <span className="text-pink-500">Here! : )</span>
//         </h1>

//         <p className="mt-12">
//           Lorem ipsum dolor sit amet consectetur adipisicing elit.
//         </p>

//        <Link to="/">
//         <button className="bg-pink-500 px-4 py-2 text-white rounded-md hover:bg-green-600 duration-300 mt-6">
//           Back
//         </button>
//        </Link>

//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
//         {list.map((item) => (
//           <Cards key={item.id} item={item} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Course;
import React from "react";
import list from "../assets/list.json";
import Cards from "./Cards";
import { Link } from "react-router-dom";

function Course() {
  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">

      <div className="mt-16 md:mt-28 text-center">
        <h1 className="text-xl md:text-4xl font-semibold">
          We are delighted to have you{" "}
          <span className="text-pink-500">Here! : )</span>
        </h1>

        <p className="mt-6 md:mt-12 text-sm md:text-base text-gray-600 dark:text-gray-300">
          Start your reading journey with BookBuddy and enjoy essential features and enjoy the moment....
        </p>

        <Link to="/">
          <button className="mt-6 px-4 py-2 rounded-md bg-pink-500 text-white text-sm md:text-base hover:bg-green-600 transition-colors duration-300">
            Back
          </button>
        </Link>
      </div>

      <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {list.map((item) => (
          <Cards key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Course;
