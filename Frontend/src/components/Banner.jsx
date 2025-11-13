import React from "react";
import banner from "../assets/image.jpg";
function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10 ">
        <div className=" order-2 md:order-1 max-w-full md:w-1/2 mt-12 md:mt-32">
          <div className="space-y-12">
            <h1 className="text-4xl font-bold">
              Hello, welcomes here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>

            <p className="text-xl">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Cupiditate u nam facere aspernatur tempora sectetur adipisicing
              elit. Cupiditate u nam tempora
            </p>
            <label className="flex items-center gap-2 w-80 bg-transparent border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2">
  <svg
    className="h-5 w-5 text-gray-500 dark:text-gray-400"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>

  <input
    type="email"
    placeholder="Enter your email to login"
    required
    className="flex-1 bg-transparent outline-none placeholder-gray-500 dark:placeholder-gray-300 text-black dark:text-white"
  />
</label>

            {/* <div className="validator-hint hidden">Enter valid email address</div> */}
          </div>
          <button className="btn btn-active btn-secondary mt-6 mb-12">
            Get Started
          </button>
        </div>
        <div className="order-1 max-w-500 md:w-1/2 mx-12  md:mx-32 md: mt-12">
          <img src={banner} className="w-122 h-82"></img>
        </div>
      </div>
    </>
  );
}

export default Banner;
