import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Card from "./Card";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";


function Freebook() {
  const[book,setBook]=useState([])
useEffect(()=>{
const getBook=async()=>{
  try {
  const res = await axios.get("http://localhost:4001/book")
  const data =res.data.filter((data) => data.category === "Free")
  setBook(data)
  } catch (error) {
    console.log(error)
  }
}
getBook();
},[])
 console.log(book);
var settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 3,
  responsive: [
    {
      breakpoint: 1280, 
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 1024, 
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 650, 
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
      <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fuga
          blanditiis est sed reprehenderit itaque delectus reiciendis illum
          suscipit alias quasi.Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fuga
          blanditiis est sed reprehenderit itaque delectus reiciendis illum
          suscipit alias quasi
        </p>
      </div>
      
      <div>
        <Slider {...settings}>
    {book.map((item) => (
      <Card item={item} key={item.id} />
    ))}
    </Slider>
      </div>
      </div>
    </>
  );
}

export default Freebook;
