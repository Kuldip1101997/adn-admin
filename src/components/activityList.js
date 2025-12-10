import React, { useMemo } from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import moment from "moment";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { MdOutlineMicrowave } from "react-icons/md";
import { FaBroom, FaCommentDollar } from "react-icons/fa";
import { BiBuildingHouse } from "react-icons/bi";
import { MdRemoveRedEye, MdOutlineDelete } from 'react-icons/md'
import Swal from "sweetalert2";
import { Api } from "../services/service";


const ActivityList = ({ row, loader, toaster, getInTouch, router }) => {
  // loader, toaster 
  // console.log(props);
  const props = { data: row?.original };
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(!open);
    read()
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
          Api("delete", `user/delgetintouch/${props.data?._id}`, router).then(
            (res) => {
              console.log("res================>", res);
              loader(false);

              if (res?.status) {
                getInTouch(true)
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

  const read = () => {
    if (props.data.read === undefined || !props.data?.read) {

      Api("get", `getInTouch/${props.data?._id}`, router).then(
        (res) => {
          console.log("res================>", res);
          loader(false);
          props.data.read = true
          if (res?.status) {
            getInTouch(false)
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
      )



    };
  }

  return (
    <div className={`mt-2 `}>
      <div className={`${props?.data?.read ? 'bg-white' : 'bg-[#e3e3f7]'} md:px-3 p-2 rounded-xl border-t-8 border-2 border-custom-blue`}>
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
                  {props?.data?.name}
                </p>
                <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                  {props?.data?.email}
                </p>
                <p className="text-black text-xs	font-normal	font-nunito leading-[16px]">
                  {props?.data?.phone},
                </p>
              </div>
            </div>
            <div className="">
              <p className="text-sm  pt-2 text-custom-blue	font-normal	font-nunito leading-[24px]">
                Query -
                {/* <span className="text-custom-blue text-md 	font-nunito font-bold 	leading-[19px]">At {moment(props?.data?.createdAt).format("hh:mm A")}</span> */}
                {/* <span className="text-xs font-medium text-black">
                  ({props?.data?.slot?.time})
                </span> */}
              </p>
            </div>
          </div>



          <div>
            <div>
              <p className="text-sm text-custom-blue	font-bold	font-nunito leading-[24px]">{moment(props?.data?.createdAt).format("YYYY-MM-DD")}, {moment(props?.data?.createdAt).format("hh:mm A")}</p>
            </div>
            <div className=" flex items-center gap-4">
              <div className="flex justify-center items-center">
                <button onClick={() => { Alert(row?.original); console.log(row?.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
              </div>
              <div className="w-8 h-8 p-1 flex items-center justify-center rounded-full text-white font-semibold bg-custom-orange">
                {/* {
              props?.data?.userType?.charAt(0).toUpperCase()
             } */}
                {/* {
                // item?.userType?.charAt(0).toUpperCase()
                props?.data?.userType === "OVEN" &&
                <MdOutlineMicrowave />
              } */}

                {
                  props?.data?.userType === "ADN" &&
                  <FaBroom />
                }
                {
                  props?.data?.userType === "COMMERCIAL" &&
                  <BiBuildingHouse />
                }
              </div>
              {open ? (
                <TiArrowSortedUp className="text-custom-orange text-xl" />
              ) : (
                <TiArrowSortedDown className="text-custom-orange text-xl" />
              )}
            </div>
          </div>

        </div>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <p className="text-custom-gray md:text-sm text-sm	 font-semibold	font-nunito leading-sm ml-2">
            {props?.data?.description}
          </p>
        </Collapse>
      </div>
    </div>
  );
};

export default ActivityList;
