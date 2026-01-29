import React from 'react'

function Footer() {
  return (
    <>
      <div>
        <hr></hr>
        <footer className="footer footer-horizontal footer-center text-base-content rounded p-10 ">
          <nav className="grid grid-flow-col gap-4">
            <a className="link link-hover  hover:text-blue-800 hoverunderline" href="/about">About us</a>
            <a className="link link-hover hover:text-blue-800  hover:underline" href="/contact">Contact</a>
            <a className="link link-hover hover:text-blue-800  hover:underline" href="/jobs">Jobs</a>

            <a className="link link-hover hover:text-blue-800 hover:underline" href="/press-kit">Press kit</a>
          </nav>
          <nav>
            <div className="grid grid-flow-col gap-4">
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="fill-current">
                  <path
                    d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                </svg>
              </a>
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="fill-current">
                  <path
                    d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                </svg>
              </a>
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="fill-current">
                  <path
                    d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                </svg>
              </a>
            </div>
          </nav>
          <aside>
            <p>Copyright © {new Date().getFullYear()} - All right reserved  </p>
            <p>Design and Developed by- <span className="font-semibold underline">Abhishek Singh</span></p>
          </aside>
        </footer>
      </div>
    </>

  )
}

export default Footer

// import React from "react";
// import Slider from "react-slick";

// // ✅ REQUIRED CSS FOR react-slick
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import Cards from "./Cards";
// import book from "../assets/list.json"; // ✅ FIX 1: import data

// function Freebook() {
//   const settings = {
//     dots: true,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 3,
//     initialSlide: 0,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 3,
//           infinite: true,
//           dots: true,
//         },
//       },
//       {
//         breakpoint: 600,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 2,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
//       <div>
//         <h1 className="font-semibold text-xl pb-2">
//           Free Offered Courses
//         </h1>
//         <p>
//           Lorem ipsum dolor sit amet, consectetur adipisicing elit.
//           Accusantium veritatis alias pariatur ad dolor repudiandae.
//         </p>
//       </div>

//       <div className="mt-6">
//         <Slider {...settings}>
//           {book.map((item) => (
//             <Cards key={item.id} item={item} />
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// }

// export default Freebook;
