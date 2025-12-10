/* eslint-disable react-hooks/exhaustive-deps */
import CustomCalendarTable from "./customCalendar";
import React, { useEffect, useMemo, useState } from "react";
import { IoChevronBack, IoChevronForward, IoRepeat } from "react-icons/io5";
// import { FaBroom, FaUserCheck } from "react-icons/fa";
import moment from "moment";
import { MdDeleteForever, MdModeEditOutline, MdOutlineMicrowave } from "react-icons/md";
import { ImLink } from "react-icons/im";
import Tooltip from "@mui/material/Tooltip";
import { Api } from "../../../src/services/service";
import { FaBroom, FaCommentDollar, FaUserCheck } from "react-icons/fa";
import { IoHome } from "react-icons/io5";

const TodayTable = (props) => {
  const [curruntDate, setCurrentDate] = useState(new Date());
  const [data, setData] = useState([]);
  const [dateObj, setDateObj] = useState(props.date);

  useEffect(() => {
    if (!!props.data) {
      setDataTable();
    }
  }, [props.data]);

  const setDataTable = () => {
    const d = [];
    setData([]);

    props?.data.forEach((ele, index) => {
      if (
        moment(ele.slot.date).format("DD/MM/YYYY") ===
        moment(curruntDate).format("DD/MM/YYYY")
      ) {
        const el = {
          ...ele,
          sd: dateObj.startDate,
          ed: dateObj.endDate,
        };
        d.push(el);
        console.log(d);
        setData([{ book: d }]);
      }
    });
  };

  function dateRange(startDate, endDate, steps = 1) {
    const dateArray = [];
    let currentDate = new Date(startDate);

    while (currentDate <= new Date(endDate)) {
      dateArray.push(new Date(currentDate));
      currentDate = moment(new Date(currentDate, "YYYY/MM/DD")).add(
        steps,
        "days"
      );
    }

    return dateArray;
  }

  const columns = useMemo(
    () => [
      {
        Header: "Detail",
        accessor: "book",
        Cell: booking,
      },
    ],
    []
  );

  useEffect(() => {
    props.getAllJobs(
      // moment(new Date(new Date().setDate(new Date().getDate()))).format(
      //   "yyyy/MM/DD"
      // ),
      // moment(new Date(new Date().setDate(new Date().getDate() + 1))).format(
      //   "yyyy/MM/DD"
      // )
      moment(new Date().setHours(0, 0, 0, 0)).format("yyyy/MM/DD"),
      moment(new Date(curruntDate.setDate(curruntDate.getDate() + 1)).setHours(0, 0, 0, 0)).format("yyyy/MM/DD")
    );
  }, []);

  const backWeek = () => {
    setCurrentDate(new Date(curruntDate.setDate(curruntDate.getDate() - 1)));
    props.getAllJobs(
      // moment(new Date(curruntDate.setDate(curruntDate.getDate()))).format(
      //   "yyyy/MM/DD"
      // ),
      // moment(new Date(curruntDate.setDate(curruntDate.getDate() + 1))).format(
      //   "yyyy/MM/DD"
      // )
      moment(new Date(curruntDate).setHours(0, 0, 0, 0)).format( "yyyy/MM/DD"),
      moment(new Date(curruntDate.setDate(curruntDate.getDate() + 1)).setHours(0, 0, 0, 0)).format( "yyyy/MM/DD")
    );
  };

  const nextWeek = () => {
    setCurrentDate(new Date(curruntDate.setDate(curruntDate.getDate() + 1)));
    props.getAllJobs(
      // moment(new Date(curruntDate.setDate(curruntDate.getDate()))).format(
      //   "yyyy/MM/DD"
      // ),
      // moment(new Date(curruntDate.setDate(curruntDate.getDate() + 1))).format(
      //   "yyyy/MM/DD"
      // )
      moment(new Date(curruntDate).setHours(0, 0, 0, 0)).format( "yyyy/MM/DD"),
      moment(new Date(curruntDate.setDate(curruntDate.getDate() + 1)).setHours(0, 0, 0, 0)).format( "yyyy/MM/DD")
    );
  };

  const deleteTask = (id, task) => {
    console.log(task.sd, task.ed);
    props.loader(true);
    Api("delete", `jobs/${id}`, "", props.router).then(
      async (res) => {
        props.loader(false);
        if (res.status) {
          console.log(dateObj);
          props.getAllJobs(moment(task.sd).format(), moment(task.ed).format());
        } else {
          props.toaster({ type: "success", message: res.message });
        }
      },
      (err) => {
        props.loader(false);
        props.toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };

  function booking({ value, row }) {
    return (
      <div className="w-40 ">
        {!!value ? (
          <div>
            {value?.map((item, index) => (
              <div
                onClick={() => {
                  props.setSingleBook(item);
                  console.log(item);
                  props.setIsOpen(true);
                }}
                className="w-full  p-2 m-1 rounded-md bg-custom-orange flex items-center justify-between"
                key={index}
              >
                <div>
                  <p className="text-white text-xs">{item?.slot.time} </p>
                  <p className="text-white">{item?.contactInfo?.name || item?.booking_for?.username} </p>
                </div>
                <div className="w-6 h-6 bg-white text-custom-orange rounded-full p-1 flex items-center justify-center text-md">

                  {
                    // item?.userType?.charAt(0).toUpperCase()
                    item?.userType === "OVEN" &&
                    <MdOutlineMicrowave />
                  }
                  {
                    item?.userType === "ADN" &&
                    <FaBroom />
                  }
                  {
                    item?.userType === "COMMERCIAL" &&
                    <FaCommentDollar />
                  }
                  {
                    item?.userType === "REMOVAL" &&
                    <IoHome />
                  }
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="md:m-5 m-3">
      <div className=" bg-stone-900  rounded-sm border-t-4 border-custom-orange  relative">
        <div className="grid md:grid-cols-4 grid-cols-3 items-center bg-custom-blue md:px-5 p-3 rounded-sm   relative">
          <div className="col-span-1">
            <div
              className="md:h-10 h-7 md:w-12 w-8 rounded-md border-2 border-custom-orange flex items-center justify-center cursor-pointer bg-custom-orange"
              onClick={() => {
                backWeek();
              }}
            >
              <IoChevronBack className="text-white md:text-xl text-xs" />
            </div>
          </div>
          <div className=" md:block hidden col-span-2">
            <p className="text-white text-center text-lg ">
              {" "}
              {curruntDate.toString()}{" "}
            </p>
          </div>
          <div className="flex items-center justify-end w-full md:col-span-1 col-span-2">
            <div className="flex md:h-10 h-7 border-2 border-custom-orange rounded-sm items-center justify-center md:mr-5 mr-1 bg-custom-orange">
              <button
                className="text-white px-3 md:h-10 h-7 hover:bg-custom-gray md:text-md f10"
                onClick={() => {
                  props?.setShowCal("month");
                }}
              >
                Month
              </button>
              <button
                onClick={() => {
                  props?.setShowCal("week");
                }}
                className="text-white px-3 md:h-10 h-7 hover:bg-custom-gray  rounded-sm f10  md:text-md"
              >
                Week
              </button>
              <button className="text-white px-3 md:h-10 h-7 bg-custom-gray border-custom-gray md:text-md f10">
                Today
              </button>
            </div>
            <div
              className="md:h-10 h-7 md:w-12 w-8 rounded-md border-2 border-custom-orange flex items-center justify-center cursor-pointer bg-custom-orange"
              onClick={nextWeek}
            >
              <IoChevronForward className="text-white md:text-xl text-xs " />
            </div>
          </div>
        </div>
        <div className=" md:hidden block">
          <p className="text-white text-center md:text-xl pb-1 f10 ">
            {curruntDate.toString()}
          </p>
        </div>
      </div>

      <CustomCalendarTable columns={columns} data={data} />
    </div>
  );
};
export default TodayTable;
