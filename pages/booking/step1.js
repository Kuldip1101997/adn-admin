import React from "react";
import Badge from "@mui/joy/Badge";

function Step1() {
  return (
    <div className="min-h-screen bg-[url('/assets/booking-bg.png')]">
      <div className="h-24 w-full grid grid-cols-4 border-b-2 border-normalText">
        <div className="flex justify-start items-center pl-20">
          <img src="/assets/logox2.png" alt="logo" className="w-24" />
        </div>
        <div className="flex justify-center items-center border-l-2 border-normalText relative">
          <p className=" text-lg text-normalText font-bold ">When to clean</p>
          <p className=" text-lg text-normalText font-bold bg-white rounded-full py-2 px-5 -bottom-6 border-2 border-normalText absolute">
            1
          </p>
        </div>
        <div className="flex justify-center items-center border-l-2 border-normalText relative ">
          <p className=" text-lg text-normalText font-bold ">what to clean</p>
          <p className=" text-lg text-normalText font-bold bg-white rounded-full py-2 px-5 -bottom-6 border-2 border-normalText absolute">
            2
          </p>
        </div>
        <div className="flex justify-center items-center border-l-2 border-normalText relative">
          <p className=" text-lg text-normalText font-bold ">
            Personal Info & Payment
          </p>
          <p className=" text-lg text-normalText font-bold bg-white rounded-full py-2 px-5 -bottom-6 border-2 border-normalText absolute">
            3
          </p>
        </div>
      </div>
    </div>
  );
}

export default Step1;
