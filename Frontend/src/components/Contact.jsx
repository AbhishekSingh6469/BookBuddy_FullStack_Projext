import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Contact() {
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  const handleCloseSignup = () => {
    navigate(-1); // go back to previous page
    // OR: navigate("/") if you want fixed home redirect
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900">
        <div className="bg-white dark:bg-slate-800 dark:text-white p-6 rounded-lg w-96 shadow-lg relative">

          {/* CLOSE BUTTON */}
          <Link to="/"
            onClick={handleCloseSignup}
            className="absolute top-2 right-3 text-xl font-bold text-gray-500 hover:text-red-500"
          >
            ×
          </Link>

          <h2 className="text-2xl font-bold mb-4 text-center underline text-black">Contact</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input
              {...register("name", { required: true })}
              type="text"
              placeholder="Name"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
            />
            {errors.name && <span className="text-red-700">This field is required</span>}

            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="Email"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
            />
            {errors.email && <span className="text-red-700">This field is required</span>}



            {/* <input
              {...register("textarea", { required: true })}
              type="textarea"
              placeholder="Enter your message....."
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:border-gray-600"
            />
            {errors.textarea && <span className="text-red-700">This field is required</span>} */}


            <textarea
              {...register("textarea", { required: true })}
              placeholder="Enter your message....."
              rows={5}   // ✅ gives vertical space
              className="w-full px-3 py-3 border rounded-md outline-none resize-none
             dark:bg-slate-800 dark:border-gray-600"
            />

            {errors.textarea && (
              <span className="text-red-700">This field is required</span>
            )}


            <button
              type="submit"
              className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-green-800 duration-300 "
            >
              Send Message
            </button>

          </form>




        </div>
      </div>

      {/* LOGIN MODAL */}
      <Login show={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}

export default Contact;