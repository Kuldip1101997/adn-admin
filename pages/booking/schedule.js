import React, { useEffect, useState } from "react";
import { AiFillCalendar } from "react-icons/ai";
import { FaChevronDown, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useRouter } from "next/router";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import moment from "moment";
import BookingDetails from "./booking-details";

let timesArray = [
  "9:00 AM to 10:00 AM",
  "10:00 AM to 11:00 AM",
  "11:00 AM to 12:00 PM",
  "12:00 PM to 1:00 PM",
  "1:00 PM to 2:00 PM",
  "2:00 PM to 3:00 PM",
  "3:00 PM to 4:00 PM",
  "4:00 PM to 5:00 PM",
  "5:00 PM to 6:00 PM",
  "6:00 PM to 7:00 PM",
];

const Schedule = (props) => {
  const router = useRouter();
  const [dates, setDates] = useState([]);
  const [slot, setSlot] = useState({
    date: "",
    time: "",
  });
  const [currentMonth, setCurrentMonth] = useState(
    moment(new Date()).format("YYYY-MM")
  );

  const [times, setTimes] = useState([
    "9:00 AM to 10:00 AM",
    "10:00 AM to 11:00 AM",
    "11:00 AM to 12:00 PM",
    "12:00 PM to 1:00 PM",
    "1:00 PM to 2:00 PM",
    "2:00 PM to 3:00 PM",
    "3:00 PM to 4:00 PM",
    "4:00 PM to 5:00 PM",
    "5:00 PM to 6:00 PM",
    "6:00 PM to 7:00 PM",
  ]);

  const filterTime = () => {
    let dateObject = new Date();

    let year = dateObject.getFullYear();
    let month = String(dateObject.getMonth() + 1).padStart(2, "0");
    let day = String(dateObject.getDate()).padStart(2, "0");
    let formattedDate = year + "-" + month + "-" + day;

    if (!(slot.date === "" || formattedDate === slot.date)) {
      setTimes(timesArray);
      return;
    }
    let newTimes = timesArray.filter((t) => {
      let today = new Date().toLocaleDateString("en-US");
      let time = t.split("to");
      if (new Date(Date.parse(today + " " + time[0])) > new Date()) {
        return true;
      }
      return false;
    });
    let filterTimesArray = newTimes.filter((t) => {
      let today = new Date().toLocaleDateString("en-US");
      let time = t.split("to");
      let diff = Math.abs(
        new Date(Date.parse(today + " " + time[0])) - new Date()
      );
      const diffInHours = diff / (1000 * 60 * 60);

      if (diffInHours >= 1) {
        return true;
      }
      return false;
    });
    setTimes(filterTimesArray);
    console.log(filterTimesArray);
  };

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 9,
      slidesToSlide: 9,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 8,
      slidesToSlide: 8,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 5,
      slidesToSlide: 5,
    },
    mobile: {
      breakpoint: { max: 464, min: 300 },
      items: 3,
      slidesToSlide: 3,
    },
  };

  const responsivetime = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
      slidesToSlide: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5,
      slidesToSlide: 5,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
      slidesToSlide: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 300 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  useEffect(() => {
    filterTime();
  }, [slot]);
  useEffect(() => {
    const detail = localStorage.getItem("schedule");
    if (detail) {
      setSlot(JSON.parse(detail));
      console.log("date===========>");
      selectMonth(
        moment(JSON.parse(detail)?.date, "YYYY-MM-DD").format("MM-DD-YYYY")
      );
      setCurrentMonth(
        moment(JSON.parse(detail)?.date, "YYYY-MM-DD").format("YYYY-MM")
      );
    } else {
      selectMonth(moment(new Date()).format("MM-DD-YYYY"));
    }
  }, []);

  const selectMonth = (type) => {
    console.log("type============>", type);
    // var date = new Date(type);
    // var month = date.getMonth();
    // var newMonth = date.getMonth() + 1;
    // date.setDate(1);
    // var all_days = [];
    // while (date.getMonth() === month) {
    //   // if(){}
    //   var d =
    //     date.getFullYear() +
    //     "-" +
    //     newMonth.toString().padStart(2, "0") +
    //     "-" +
    //     date.getDate().toString().padStart(2, "0");
    //   if (
    //     new Date(d) >= new Date(new Date().setDate(new Date().getDate() - 1))
    //   ) {
    //     all_days.push(d);
    //   }

    //   date.setDate(date.getDate() + 1);
    // }

    // setDates(all_days);
    // console.log(all_days);
    // setTimes(times);
  };

  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType },
    } = rest;
    return <button onClick={() => onClick()} />;
  };
  return (
    <div className="max-w-6xl mx-auto my-10">
      <div className="my-10">
        <div className="flex justify-center items-center  pb-3 md:py-10 ">
          <div className=" justify-center items-center md:flex hidden">
            <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
              <p className="text-white font-nunito">01</p>
            </div>
            <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
              Service Details
            </p>
            <IoIosArrowRoundForward className="text-custom-orange text-4xl md:block hidden" />
          </div>

          <div className=" justify-center items-center flex">
            <div className="h-8 w-8 rounded-full bg-custom-orange  flex justify-center items-center">
              <p className="text-white font-nunito">02</p>
            </div>
            <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
              Schedule
            </p>
            <IoIosArrowRoundForward className="text-custom-gray text-4xl" />
          </div>

          <div className=" justify-center items-center md:flex hidden">
            <div className="h-8 w-8 rounded-full bg-custom-gray flex justify-center items-center">
              <p className="text-white font-nunito">03</p>
            </div>
            <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
              Contact Details
            </p>
            <IoIosArrowRoundForward className="text-custom-gray text-4xl" />
          </div>

          <div className=" justify-center items-center md:flex hidden">
            <div className="h-8 w-8 rounded-full bg-custom-gray flex justify-center items-center">
              <p className="text-white font-nunito">04</p>
            </div>
            <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
              Complete Booking
            </p>
          </div>
        </div>
        <div className="text-custom-orange flex  mt-1 mb-4 mx-3 gap-4">
          <AiFillCalendar className="self-center h-6 w-6" />
          <span className="text-2xl">
            <input
              type="month"
              min={moment(new Date()).format("YYYY-MM")}
              className="outline-none focus-none"
              value={currentMonth}
              onChange={(e) => {
                setCurrentMonth(e?.target?.value);
                selectMonth(
                  moment(e?.target?.value, "YYYY-MM").format("MM-DD-YYYY")
                );
              }}
            ></input>
          </span>
          {/* <FaChevronDown className="self-center h-6 w-6" /> */}
        </div>
        <div className="py-5">
          <Carousel
            responsive={responsive}
            deviceType="mobile"
            centerMode={true}
            focusOnSelect={true}
          >
            {dates.map((d) => (
              <div
                key={d}
                onClick={() => setSlot({ ...slot, date: d, time: "" })}
                className={`border rounded-xl p-2 w-20 h-20  flex flex-col justify-center items-center   ${slot?.date === d
                  ? "bg-custom-orange text-white"
                  : "bg-white text-custom-orange"
                  } `}
              >
                <p className="text-center text-xl font-semibold ">
                  {moment(d, "YYYY-MM-DD").format("DD")}
                </p>
                <p className="text-xs font-semibold text-center ">
                  {" "}
                  {moment(d, "YYYY-MM-DD").format("dddd")}
                </p>
              </div>
            ))}
          </Carousel>
        </div>
        <div className="max-w-5xl mx-auto border"></div>
        <div className="text-custom-orange flex mx-3  mt-4 mb-4 gap-4">
          <IoTime className="self-center h-6 w-6" />
          <span className="text-2xl">Time</span>
        </div>

        <div className="py-5">
          <Carousel
            responsive={responsivetime}
            centerMode={true}
            deviceType="mobile"
            focusOnSelect={true}
          >
            {times?.length > 0 ? (
              times.map((d) => (
                <div
                  key={d}
                  className=" max-w-max"
                  onClick={() => setSlot({ ...slot, time: d })}
                >
                  <div
                    className={`border rounded-xl p-2 m-2 ${slot?.time === d
                      ? "bg-custom-orange text-white"
                      : "bg-white text-custom-orange"
                      } `}
                  >
                    <p className="text-center md:text-md text-xs font-semibold">
                      {d}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-custom-orange w-[400px] text-center">
                Slot Not Available for Today
              </p>
            )}
          </Carousel>
        </div>

        <div className="max-w-5xl mx-auto border"></div>

        <div>
          <h2 className="text-3xl mt-10 text-black font-bold text-center">
            {slot?.time && slot?.time + ","}{" "}
            {slot?.date &&
              moment(slot.date, "YYYY-MM-DD").format("DD MMM, dddd")}
          </h2>
        </div>
        <div className="flex justify-center items-center mt-10">
          <button
            onClick={() => router.back()}
            type="button"
            className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
          >
            Back
          </button>
          <button
            onClick={() => {
              if (slot?.date === "" || slot?.time === "") {
                props.toaster({
                  type: "error",
                  message: "Please select date and time",
                });
                return;
              }
              localStorage.setItem("schedule", JSON.stringify(slot));
              if (router?.query?.for) {
                router.push("/booking/contact-detail?for=update");
              } else {
                router.push("/booking/contact-detail");
              }
            }}
            type="button"
            className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5 right-5"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
