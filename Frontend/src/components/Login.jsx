// import React from "react";
// import { Link } from "react-router-dom";
// import { useForm, SubmitHandler } from "react-hook-form"

//   const {
//     handleSubmit,
//     formState: { errors },
//   } = useForm()
//   const onSubmit =   (data) => console.log(data)

// function Login({ show, onClose }) {
//   if (!show) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//       <div className="bg-white dark:bg-slate-900 dark:text-white p-6 rounded-lg w-96 shadow-lg">
//         <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
//      <div>
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <input
//           {...register("email", { required: true })}
//             type="email"
//             placeholder="Email"
//             className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
//           />
//            {errors.email && <span>This field is required</span>}


//           <input
//           {...register("password", { required: true })}
//             type="password"
//             placeholder="Password"
//             className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
//           />
//            {errors.password && <span>This field is required</span>}


//           <Link to="/"

//           >
//            <button  type="submit"
//             className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 duration-300 mt-3">Login</button>
//           </Link>
//         </form>

//         <Link to="/"
//           onClick={onClose}

//         >

//          <button  className="mt-4 w-full rounded-md border-[2px] text-center text-sm text-gray-500 hover:text-red-500 mt-3">Close</button>  
//         </Link>
//         <div>
//           <p>
//             Don't have an account?{" "}
//             <Link
//               // onClick={onClose}
//              to="/signup" className="text-pink-500 hover:underline cursor-pointer mt-6 hover:text-green-600 duration-900"
//             >
//               Sign Up
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;


import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login({ show, onClose }) {
  if (!show) return null;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white dark:bg-slate-900 dark:text-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-center underline">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
          />
          {errors.email && <span className="text-red-700">This field is required</span>}

          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
          />
          {errors.password && <span className="text-red-700">This field is required</span>}

          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-green-600 duration-300 mt-3 "
          >
            Login
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-md border-[2px] text-center text-sm text-gray-500 hover:text-red-500"
        >
          Close
        </button>

        <div className="mt-2">
          <p>
            Don't have an account?{" "}
            <Link
              to="/signup"
              onClick={onClose}
              className="text-pink-500 hover:underline hover:text-green-600 duration-300"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
