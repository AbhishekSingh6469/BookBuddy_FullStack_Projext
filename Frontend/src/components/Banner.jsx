// import React from 'react'
// import image from "../assets/image.png"; 

// function Banner() {
//   return (
//    <>
//    <div className="max-w-screen-2xl container mx-auto md-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
//     <div className=" w-full md:w-1/2 mt-12  md:mt-32 order-2 md:order-1" >

//  <div className="space-y-12">

//     <h1 className="text-4xl font-bold ">Hello , welcome here to learn something <span className="text-pink-500">new everyday!!!</span></h1>
//     <p className="taxt-xl ">
//       Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut quibusdam saepe rerum velit amet quas sint, molestias facere? Ipsa officiis perferendis earum? Explicabo fuga quae aliquid numquam fugit eligendi tempora.
//     </p>


//     <label className="input validator dark:bg-slate-900 dark:text-white">
//   <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
//     <g
//       strokeLinejoin="round"
//       strokeLinecap="round"
//       strokeWidth="2.5"
//       fill="none"
//       stroke="currentColor"
//     >
//       <rect width="20" height="16" x="2" y="4" rx="2"></rect>
//       <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
//     </g>
//   </svg>
//   <input type="email" placeholder="mail@site.com" required />
// </label>
// <div className="validator-hint hidden">Enter valid email address</div>

//     </div>
//      <button className="btn btn-secondary ">Secondary</button>


//     </div>


//     <div className="min-w-auto md:w-1/2 order-1" >
//     <img src={image} className="w-92 h-92 ml-59 mt-25" alt="Banner" />
//     </div>
//    </div>
//    </>
//   )
// }

// export default Banner

import React from 'react'
import image from "../assets/image.png";

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 flex flex-col md:flex-row my-10">

        {/* Text Section */}
        <div className="w-full md:w-1/2 mt-10 md:mt-32 order-2 md:order-1">
          <div className="space-y-8 md:space-y-12">

            <h1 className="text-3xl md:text-4xl font-bold">
              Hello , welcome here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>

            <p className="text-base md:text-xl">

              Discover books you’ll love, organize your reading list, and enjoy
              a smarter way to read. BookBuddy is built to support students and
              book lovers on their reading journey.
            </p>

            <label className="input validator w-full  dark:border-gray-600">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="xyz@gmail.com" required />
            </label>

            <div className="validator-hint hidden">Enter valid email address</div>

            <button className="btn btn-secondary w-full md:w-auto">
              Secondary
            </button>

          </div>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center md:justify-end">
          <img
            src={image}
            className="w-64 h-64 md:w-96 md:h-96 mt-6 md:mt-20"
            alt="Banner"
          />
        </div>

      </div>
    </>
  )
}

export default Banner
