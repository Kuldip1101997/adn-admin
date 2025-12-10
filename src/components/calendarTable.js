/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-no-undef */
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid"; // a plugin!
import { useEffect, useState } from "react";
import resourceTimelinePlugin from "@fullcalendar/resource-timeline";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { FaBroom, FaCommentDollar, FaUserCheck } from "react-icons/fa";
import { ImLink } from "react-icons/im";

import moment from "moment";
import { IoChevronBack, IoChevronForward, IoRepeat } from "react-icons/io5";
import { MdDeleteForever, MdModeEditOutline, MdOutlineMicrowave } from "react-icons/md";
import { Api } from "../../src/services/service";
import { IoHome } from "react-icons/io5";

export function CalendarTable(props) {
  const [data, setData] = useState([]);
  const [mainData, setMainData] = useState([]);
  const [hoverData, setHoverData] = useState({});
  const [dateObj, setDateObj] = useState();

  useEffect(() => {
    if (!!props.data) {
      setDataTable();
    }
  }, [props.data]);

  const setDataTable = () => {
    const d = [];
    const e = [];
    console.log("props ===========================>", props.data);
    props?.data.forEach((ele, index) => {
      console.log(
        moment(new Date(ele?.slot?.date).toISOString()).format("yyyy-MM-DD")
      );
      d.push({
        title: ele?.slot?.time,
        id: ele._id,
        date: moment(ele?.slot?.date).format("yyyy-MM-DD"),
        ...ele,
      });
      e.push(ele);
      if (props?.data.length === index + 1) {
        console.log(d);
        setData(d);
        setMainData(e);
      }
    });
  };

  const deleteTask = (id, date) => {
    console.log(dateObj);
    props.loader(true);
    Api("delete", `jobs/${id}`, "", props.router).then(
      async (res) => {
        props.loader(false);
        if (res.status) {
          console.log(dateObj);
          props.getAllJobs(
            moment(dateObj.startDate).format(),
            moment(dateObj.endDate).format()
          );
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

  function renderInnerContent(innerProps, info) {
    return (
      <div className="fc-event-main-frame">
        {/* {innerProps.timeText && (
          <div className="fc-event-time">{innerProps.timeText}</div>
        )} */}
        {booking(innerProps, info)}
        {/* <div className="fc-event-title-container">
          <div className="fc-event-title fc-sticky"></div>
        </div> */}
      </div>
    );
  }

  function booking(arg, info) {
    const data = arg?.event?._def?.extendedProps;
    return (
      <div
        className="w-40 p-2 rounded-md bg-custom-orange"
        onClick={() => {
          const newData = {
            ...data,
            sd: moment(dateObj.startDate).format('YYYY/MM/DD'),
            ed: moment(dateObj.endDate).format('YYYY/MM/DD')
          }

          props.setSingleBook(newData);
          console.log(newData);
          props.setIsOpen(true);
        }}
      >
        <div>
          <div className="w-full flex items-center justify-between ">
            <div>
              <p className="text-white text-xs">{data?.slot?.time}</p>
              <p className="text-white">{data?.contactInfo?.name || data?.booking_for?.username} </p>
            </div>
            <div className="w-5 h-5 bg-white text-custom-orange rounded-full p-1 flex items-center justify-center text-md">


              {/* {
                // item?.userType?.charAt(0).toUpperCase()
                data?.userType === "OVEN" ?
                  <MdOutlineMicrowave />
                  :
                  <FaBroom />
              } */}
              {
                // item?.userType?.charAt(0).toUpperCase()
                data?.userType === "OVEN" &&
                <MdOutlineMicrowave />
              }
              {
                data?.userType === "ADN" &&
                <FaBroom />
              }
              {
                data?.userType === "COMMERCIAL" &&
                <FaCommentDollar />
              }
              {
                data?.userType === "REMOVAL" &&
                <IoHome />
              }
            </div>
          </div>
        </div>
      </div>
    );
  }

  const hoverComp = () => (
    <div className="bg-stone-700 p-2  rounded-sm w-40">
      <p className="text-white f11">Name : {hoverData?.name}</p>
      {/* <p className="text-white f11">Title : {hoverData?.title}</p> */}
      <p className="text-white f11">
        Start Time : {moment(new Date(hoverData?.startDate)).format("hh:mm A")}
      </p>
      <p className="text-white f11">
        End Time : {moment(new Date(hoverData?.endDate)).format("hh:mm A")}
      </p>
      <p className="text-white f11">Rate : {hoverData?.amount}</p>
      <div className="flex justify-start items-end mt-1">
        <Tooltip title={<p>Status</p>} arrow>
          <div
            className="w-4 h-4 bg-white rounded-sm flex justify-center items-center mr-1"
            onClick={() => {
              if (
                props?.organization?._id === undefined &&
                props?.user?.type === "ADMIN"
              ) {
                props.toaster({
                  type: "warning",
                  message: "Please select any organization",
                });
                return;
              }
              props.setAssignedUser(hoverData?.invites);
              props.setShowStatus(true);
            }}
          >
            <ImLink className="text-black text-md" />
          </div>
        </Tooltip>
        <Tooltip title={<p>Assign</p>} arrow>
          <div
            className="w-4 h-4 bg-white rounded-sm flex justify-center items-center mr-1"
            onClick={() => {
              console.log(hoverData);
              if (
                props?.organization?._id === undefined &&
                props?.user?.type === "ADMIN"
              ) {
                props.toaster({
                  type: "warning",
                  message: "Please select any organization",
                });
                return;
              }
              // props.setAssignedUser(hoverData?.invites);
              props.setOpenDialog(true);
              props.getGuardList(hoverData?.applicant);
              props.setJobID(hoverData?._id);
            }}
          >
            <FaUserCheck className="text-black text-md" />
          </div>
        </Tooltip>
        <Tooltip title={<p>Repeat</p>} arrow>
          <div
            className="w-4 h-4 bg-white rounded-sm flex justify-center items-center mr-1"
            onClick={() => {
              if (
                props?.organization?._id === undefined &&
                props?.user?.type === "ADMIN"
              ) {
                props.toaster({
                  type: "warning",
                  message: "Please select any organization",
                });
                return;
              }
              // props.goToTop();
              // props.setShowForm(true);
              // props.setJobID(hoverData?._id);
              // props.setRepeat("Repeat Task");

              props.getGuardList(hoverData?.applicant);
              props.setIsOpen(true);
              props.setJobID(hoverData?._id);
            }}
          >
            <IoRepeat className="text-black text-md" />
          </div>
        </Tooltip>
        <Tooltip title={<p>Edit</p>} arrow>
          <div
            className="w-4 h-4 bg-white rounded-sm flex justify-center items-center mr-1"
            onClick={() => {
              props.goToTop();
              props.setShowForm(true);
              props.setJobID(hoverData?._id);
              props.setRepeat("Update Task");
            }}
          >
            <MdModeEditOutline className="text-black text-md" />
          </div>
        </Tooltip>
        <Tooltip title={<p>Delete</p>} arrow>
          <div
            className="w-4 h-4 bg-white rounded-sm flex justify-center items-center"
            onClick={() => {
              deleteTask(hoverData?._id);
            }}
          >
            <MdDeleteForever className="text-black text-md" />
          </div>
        </Tooltip>
      </div>
    </div>
  );

  return (
    <div className="md:my-5 my-3 bg-white text-black">
      <FullCalendar
        datesSet={(arg) => {
          console.log(arg.start)
          setDateObj({ startDate: arg.start, endDate: arg.end });
          props.getAllJobs(
            moment(arg.start).format("yyyy/MM/DD").toString(),
            moment(arg.end).format("yyyy/MM/DD").toString()
          );
        }}
        eventMouseEnter={function (info) {
          if (info.event.id !== undefined || info.event.id !== "") {
            const e = mainData.find((t) => t._id === info.event.id);
            setHoverData(e);
          }
        }}
        eventContent={(arg, info) => {
          return renderInnerContent(arg, info);
          booking(arg);
          // <Tooltip title={booking()} arrow>
          //   {renderInnerContent(arg)}
          // </Tooltip>
        }}
        plugins={[dayGridPlugin, timeGridPlugin, resourceTimelinePlugin]}
        editable
        selectable
        headerToolbar={{
          left: "prev",
          center: "title",
          right: "Month,Week,Today next",
        }}
        customButtons={{
          Month: {
            text: "Month",
            click: function () {
              props.setShowCal("month");
            },
          },
          Week: {
            text: "Week",
            click: function () {
              props.setShowCal("week");
            },
          },
          Today: {
            text: "Today",
            click: function () {
              props.setShowCal("today");
            },
          },
        }}
        eventColor="#007CFA"
        // eventMaxWidth={50}
        events={[...data]}
        // eventsSet={hoverComp}
        views={{
          monthGrid: {
            firstDay: 1,
          },
        }}
      />
    </div>
  );
}
