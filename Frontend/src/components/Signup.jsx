import React from "react";
import {Link} from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
function Signup() {
     const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm();
    
      const onSubmit = (data) => console.log(data);
    
  return (
    <>
      <div className="flex h-screen items-center justify-center">
        <div className="w-[400px] border-[2px] border-gray-200 shadow-md  rounded-md relative bg-white p-4 ">
          <div className="modal-content">
            <form method="dialog"  onSubmit={handleSubmit(onSubmit)}>
              {/* if there is a button in form, it will close the modal */}
              <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </Link>
            
            <h3 className="font-bold text-lg mb-3">Signup</h3>
            <div>
                <span>Name</span>
              <br />
              <input
                type="text"
                placeholder="Enter Your Full Name"
                className="w-80 px-3 border rounded-md outline-none mb-5"
                {...register("name", { required: true })}
              />
               <br/>
              {errors.name && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
              <br/>   
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-80 px-3 border rounded-md outline-none mb-5"
                 {...register("email", { required: true })}
             />
             <br/>
              {errors.email && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
              <br />
              <span>Password</span>
              <br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-80 px-3 border rounded-md "
                {...register("password", { required: true })}
              />
              <br/>
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            {/*buttons*/}
            <div className="flex justify-around mt-4">
              <button className="bg-pink-500 text-white px-3 py-1 rounded-md hover:bg-pink-700 duration-200">
                Signup
              </button>
              <p className="text-md">
                Have account?{" "}
                <button
                 
                  className="underline text-blue-500 cursor-pointer"
                onClick={()=>
                    document.getElementById("my_modal_3").showModal()
                }
                >
                  Login
                </button>
                <Login/>
              </p>
            </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
