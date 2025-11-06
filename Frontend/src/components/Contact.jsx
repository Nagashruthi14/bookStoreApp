import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Your message has been submitted successfully!");
    reset(); // Clear the form after submission
    navigate("/"); // Redirect to homepage
  };

  return (
    <>
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="w-[400px] border-[2px] border-gray-200 shadow-md rounded-md bg-white p-6">
          <h3 className="font-bold text-xl mb-5 text-center">Contact Us</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Name */}
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-3 py-2 border rounded-md outline-none mb-1"
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-sm text-red-500 mb-2 block">
                This field is required
              </span>
            )}

            {/* Email */}
            <label className="block mb-1 font-medium mt-3">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md outline-none mb-1"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-sm text-red-500 mb-2 block">
                This field is required
              </span>
            )}

            {/* Message */}
            <label className="block mb-1 font-medium mt-3">Message</label>
            <textarea
              placeholder="Type your message"
              className="w-full px-3 py-2 border rounded-md outline-none"
              rows="4"
              {...register("message", { required: true })}
            />
            {errors.message && (
              <span className="text-sm text-red-500 mb-2 block">
                This field is required
              </span>
            )}

            {/* Submit Button */}
            <div className="flex justify-center mt-5">
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 duration-200"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
