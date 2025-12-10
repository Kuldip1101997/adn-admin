import React, { useMemo } from "react";
import Collapse from "@mui/material/Collapse";
import moment from "moment";
import { useState } from "react";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { MdRemoveRedEye, MdOutlineDelete } from 'react-icons/md'
import Swal from "sweetalert2";
import { Api } from "../../services/service";
// import { Api } from "../services/service";

const ReportsTable = ({ row, loader, toaster, getReports, router }) => {

  const props = { data: row?.original };
  const [open, setOpen] = useState(false);
  //console.log(props);
  const handleClick = () => {
    setOpen(!open);
  };

  const Alert = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to proceed with the deletion?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete"
    })
      .then(function (result) {
        if (result.isConfirmed) {
          // const data = {
          //   id: user._id,
          // }
          // console.log(data)
          // console.log(user)
          // return
          loader(true);
          Api("delete", `user/delReport/${props.data?._id}`, router).then(
            (res) => {
              console.log("res================>", res);
              loader(false);

              if (res?.status) {
                getReports()
                toaster({ type: "success", message: res?.data?.message });
              } else {
                console.log(res?.data?.message);
                toaster({ type: "error", message: res?.data?.message });
              }
            },
            (err) => {
              loader(false);
              console.log(err);
              toaster({ type: "error", message: err?.data.message });
            }
          );
        }
        else if (result.isDenied) { }
      });
  };

  return (
    <div className="mt-2">
      <div className="bg-white md:px-3 p-2 rounded-xl border-t-8 border-2 border-custom-blue">
        <div onClick={handleClick} className="flex justify-between w-full">
          <div className=" w-auto rounded-[30px]  relative">
            <div className="flex flex-row	items-center">
              <div className="flex justify-center  bg-custom-orange h-12 w-12 rounded-full mr-3">
                <button className="text-white  font-bold md:text-sm font-nunito  text-md text-center ">
                  {moment(props?.data?.createdAt).format("DD")}
                  <br />
                  {moment(props?.data?.createdAt).format("MMM")}
                </button>
              </div>

              <div className="flex flex-col">
                <p className="text-custom-blue text-md 	font-nunito font-bold 	leading-[19px]">
                  {props?.data?.title}
                </p>
                <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                  {props?.data?.details}
                </p>
                <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                  {props?.data?.posted_by?.fullName},
                </p>
                <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                  {props?.data?.posted_by?.email},
                </p>
              </div>
            </div>

            {/* onClick={() => { Alert(row?.original); console.log(row?.original) }} */}
            {/* <div className="">
              <p className="text-sm  pt-2 text-custom-blue	font-normal	font-nunito leading-[24px]">
                My Issue -
                <span className="text-xs font-medium text-black">
                  ({props?.data?.slot?.time})
                </span>
              </p>
            </div> */}
          </div>

          <div className="flex gap-5">
            <div className="flex justify-center items-center">
              <button onClick={() => { Alert(row?.original); console.log(row?.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
            </div>
            {open ? (
              <TiArrowSortedUp className="text-custom-orange text-xl" />
            ) : (
              <TiArrowSortedDown className="text-custom-orange text-xl" />
            )}
          </div>

        </div>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <div className="p-4">
            <h2 className="text-custom-orange text-xl"> {props.data?.job?.name}</h2>
            <div className="grid grid-cols-3 w-full p-2">
              <div>
                <p className="text-custom-orange text-md	font-nunito font-medium		leading-[19px] mt-2">
                  Date & Time
                </p>
                <div className="flex flex-row	items-center">
                  <div className="flex flex-col">
                    <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                      {props.data?.job?.slot?.time}
                    </p>
                    <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                      {moment(props.data?.job?.slot?.date).format(
                        "dddd, MMM DD, YYYY"
                      )}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-custom-orange text-md	font-nunito font-medium		leading-[19px] mt-2">
                  Job Location
                </p>
                <div className="flex flex-row	items-center">
                  <div className="flex flex-col">
                    <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                      {props.data?.job?.location}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-custom-orange text-md	font-nunito font-medium		leading-[19px] mt-2">
                  Job & Details
                </p>
                {props.data?.job?.services?.map((ser, i) => (
                  <div className="flex flex-row items-center " key={i}>
                    <p className="text-black md:text-sm text-sm	 font-semibold	font-nunito leading-sm ml-2">
                      {ser?.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* <p className="text-custom-gray md:text-sm text-sm	 font-semibold	font-nunito leading-sm ml-2">
            {props?.data?.description}
          </p> */}
        </Collapse>
      </div>
    </div>
  );
};

export default ReportsTable;
