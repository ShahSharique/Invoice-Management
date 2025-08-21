// const makeApiCall = async () => {
//     const res = "https://dummyjson.com/auth/login";
//     const response = await fetch(res);
//     console.log(response);
import React from "react";

const About = () => {
  return (
    <div className="px-4 py-6 flex justify-center">
      <div className="w-full max-w-3xl">
        <h2 className="text-2xl sm:text-3xl text-center py-4 font-bold">
          About
        </h2>
        <p className="text-base sm:text-lg text-gray-800 bg-amber-200 rounded-xl shadow-md p-4 sm:p-6 leading-relaxed text-center">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum porro
          corporis commodi quis consectetur, aspernatur, perferendis nobis odio
          et accusamus quia nesciunt fugiat pariatur, alias voluptates modi quae
          ipsa incidunt? Cum hic sunt ipsa doloribus eligendi consequatur
          consectetur dolorem, vel esse, perspiciatis impedit. Consequuntur
          sequi nam praesentium temporibus repudiandae molestias, repellendus
          nostrum maxime accusantium numquam blanditiis inventore nesciunt
          voluptatum ut.
        </p>
      </div>
    </div>
  );
};

export default About;
