import React, { useContext, useEffect, useRef, useState } from "react";
import { AiFillCalendar } from "react-icons/ai";
import { FaChevronDown, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useRouter } from "next/router";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import moment from "moment";
import { serviceContext } from "../../pages/_app";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { Api } from "../services/service";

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
]
const datearray = []
const Calender = ({ props, setStep }) => {
  const router = useRouter();
  const ref = useRef();
  const [dates, setDates] = useState([]);
  const [slot, setSlot] = useState({
    date: '',
    time: "",
  });
  const [currentMonth, setCurrentMonth] = useState(
    moment(new Date()).format("YYYY-MM")
  );
  const disabledDates = [moment(new Date()).format('YYYY-MM-DD'), '2024-05-06', '2024-05-27', '2024-08-26', '2024-12-25', '2024-12-26'];
  // const disabledDates = [new Date('2024-05-06').getDate(), new Date('2024-05-27').getDate(),new Date('2024-08-26').getDate(),new Date('2024-12-25').getDate(),new Date('2024-12-26').getDate()];
  const [selectedDate, setSelectedDate] = useState(new Date)

  const [serviceDetails, setServiceDetails] = useContext(serviceContext)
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

    console.log(new Date(formattedDate) === slot.date)
    console.log(slot.date)
    console.log(formattedDate)
    if (!(slot.date === '' || formattedDate === slot.date)) {
      setTimes(timesArray)
      return
    }
    let newTimes = timesArray.filter((t) => {
      let today = new Date().toLocaleDateString('en-US')
      let time = t.split('to');
      if (new Date(Date.parse(today + ' ' + time[0])) > new Date()) {
        return true
      }
      return false
    })
    let filterTimesArray = newTimes.filter((t) => {
      let today = new Date().toLocaleDateString('en-US')
      let time = t.split('to');
      let diff = Math.abs(new Date(Date.parse(today + ' ' + time[0])) - new Date());
      const diffInHours = diff / (1000 * 60 * 60);

      if (diffInHours >= 1) {
        return true
      }
      return false
    })
    setTimes(filterTimesArray)
    //console.log(filterTimesArray)
  }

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
    filterTime()
  }, [slot.date])

  useEffect(() => {
    const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}

    setServiceDetails({ ...service })
    console.log(serviceDetails)
    const newSlot = localStorage.getItem('slot');
    console.log(newSlot)
    const detail = localStorage.getItem("schedule");
    if (newSlot) {
      console.log(new Date(service?.schedule?.date))
      const schedule = JSON.parse(newSlot)
      console.log(schedule)
      setSlot(schedule);
      setSelectedDate(schedule?.date)
      selectMonth(
        moment(schedule?.date, "YYYY-MM-DD").format("MM-DD-YYYY")
      );
      setCurrentMonth(
        moment(schedule?.date, "YYYY-MM-DD").format("YYYY-MM")
      );
    } else if (service?.schedule) {
      console.log(new Date(service?.schedule?.date))
      setSlot(service?.schedule);
      setSelectedDate(new Date(service?.schedule?.date))
      selectMonth(
        moment(service?.schedule?.date, "YYYY-MM-DD").format("MM-DD-YYYY")
      );
      setCurrentMonth(
        moment(service?.schedule?.date, "YYYY-MM-DD").format("YYYY-MM")
      );
    } else {

      setSlot({ ...slot, date: moment(new Date(new Date().setDate(new Date().getDate() + 1))).format("YYYY-MM-DD") })
      selectMonth(moment(new Date()).format("MM-DD-YYYY"));
    }
    filterTime()
    window.scrollTo(0, 0)
  }, []);

  const selectMonth = (type) => {
    var date = new Date(type);
    var month = date.getMonth();
    var newMonth = date.getMonth() + 1;
    date.setDate(1);
    var all_days = [];
    while (date.getMonth() === month) {
      // if(){}
      var d =
        date.getFullYear() +
        "-" +
        newMonth.toString().padStart(2, "0") +
        "-" +
        date.getDate().toString().padStart(2, "0");
      if (
        new Date(d) >= new Date(new Date().setDate(new Date().getDate() - 1))
      ) {
        all_days.push(d);
      }

      date.setDate(date.getDate() + 1);
    }

    setDates(all_days);
    //console.log(all_days);
    setTimes(times);
  };

  console.log(selectedDate)
  console.log(slot.date)

  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType },
    } = rest;
    return <button onClick={() => onClick()} />;
  };

  const updateBooking = () => {
    let start = `${slot.date}, ${slot?.time.split("to")[0]
      }`;
    let end = `${slot.date}, ${slot?.time.split("to")[1]
      }`;
    let newSlots = {
      ...slot,
      // ...serviceDetails?.schedule,
      start_date: moment(start, "YYYY-MM-DD, h:mm A").format(),
      end_date: moment(end, "YYYY-MM-DD, h:mm A").format(),
    }
    let detail = {
      slot: newSlots,
      id: localStorage.getItem('book-id'),
      fullObj: JSON.stringify({ serviceDetails: { ...serviceDetails, schedule: newSlots } }),
    };
    props.loader(true)
    Api("post", 'user/booking-update', { ...detail }, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          localStorage.removeItem("service-detail");
          setServiceDetails({})
          console.log(res.data)
          props.toaster({ type: "success", message: res?.data?.message });
          localStorage.removeItem('service-detail');
          localStorage.removeItem('for');
          localStorage.removeItem('contIfo');
          localStorage.removeItem('location');
          localStorage.removeItem('booking_for');
          localStorage.removeItem('code');
          localStorage.removeItem('slot');
          router.replace(`/jobs-details?id=${localStorage.getItem('book-id')}`);
          localStorage.removeItem('book-id');
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "success", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );

    // stripe branch
    const bDate1 = new Date('2024-05-06').getDate()
    const bDate2 = new Date('2024-05-27').getDate()

    const blackoutDates = [bDate1, bDate2]
  }

  return (
    <div className="w-full md:px-4 ">
      <p className="text-dark-blue text-2xl font-bold">Choose Date And Time</p>
      <div className="my-5 md:pr-4">
        <div className="text-custom-orange flex  mt-1 mb-4 mx-3 gap-4">
          {/* <AiFillCalendar className="self-center h-6 w-6" />
          <span className="text-xl">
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
          </span> */}
          {/* <FaChevronDown className="self-center h-6 w-6" /> */}
          {slot.date &&
            <Calendar inputRef={ref} value={new Date(slot.date)}
              onChange={(e) => {
                console.log(ref.current);
                setSlot({ ...slot, date: moment(new Date(e), "MM-DD-YYYY HH:mm:ss A").format("YYYY-MM-DD") });
              }}
              minDate={new Date(new Date().setDate(new Date().getDate() + 1))}
              // tileDisabled={({ date }) => console.log(moment(date).format("YYYY-MM-DD"))}
              tileDisabled={({ date }) => {
                // datearray.push(date)
                // console.log(datearray)
                return [0, 7].includes(date.getDay()) || disabledDates.includes(moment(date).format("YYYY-MM-DD"))
              }
              }
            // disabledDates={['2024-05-06', '2024-05-27']}
            />}
        </div>
        {/* 
        <div className="py-5 md:px-4">
          <Carousel
            responsive={responsive}
            deviceType="mobile"
            centerMode={true}
            focusOnSelect={true}
            className="!z-10"
          >
            {dates.map((d) => (
              <div
                key={d}
                onClick={() => setSlot({ ...slot, date: d, time: '' })}
                className={`border rounded-xl p-2 w-16 h-16  flex flex-col justify-center items-center cursor-pointer   ${slot?.date === d
                  ? "bg-custom-orange text-white"
                  : "bg-white text-custom-orange"
                  } `}
              >
                <p className="text-center text-sm font-semibold ">
                  {moment(new Date(d), "MM-DD-YYYY HH:mm:ss A").format("DD")}
                </p>
                <p className="text-xs font-semibold text-center ">
                  {" "}
                  {moment(new Date(d), "MM-DD-YYYY HH:mm:ss A").format("dddd")}
                </p>
              </div>
            ))}
          </Carousel>
        </div> */}

        <div className="w-full mx-auto border"></div>


        <div className="text-custom-orange flex mx-3  mt-4 mb-4 gap-4">
          <IoTime className="self-center h-6 w-6" />
          <span className="text-2xl">Time</span>
        </div>

        <div className="py-5 md:px-4">
          <Carousel
            responsive={responsivetime}
            centerMode={true}
            deviceType="mobile"
            focusOnSelect={true}
            className="!z-10"
          >
            {
              times?.length > 0 ?
                times.map((d) => (
                  <div
                    key={d}
                    className=" max-w-max"
                    onClick={() => setSlot({ ...slot, time: d })}
                  >
                    <div
                      className={`border rounded-xl p-3 m-2  cursor-pointer ${slot?.time === d
                        ? "bg-custom-orange text-white"
                        : "bg-white text-custom-orange"
                        } `}
                    >
                      <p className="text-center md:text-sm text-sm font-semibold ">
                        {d}
                      </p>
                    </div>
                  </div>
                ))
                :
                <p className="text-custom-orange w-[400px]  text-center">Slot Not Available for Today</p>
            }

          </Carousel>
        </div>

        <div className="max-w-full mx-auto border"></div>

        <div>
          <h2 className="text-3xl mt-10 text-black font-bold text-center">
            {slot?.time && slot?.time + ","}{" "}
            {slot?.date &&
              moment(slot.date, "YYYY-MM-DD").format("DD MMM, dddd")}
          </h2>
        </div>
        <div className="flex justify-center items-center mt-10">
          {!router?.query?.for && <button
            onClick={() => router.replace(`/booking/service-detail?&step=1`)}
            type="button"
            className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
          >
            Back
          </button>}
          {!router?.query?.for && <button

            onClick={() => {
              if (slot?.date === "" || slot?.time === "") {
                props.toaster({
                  type: "error",
                  message: "Please select date and time",
                });
                return;
              }
              setServiceDetails({ ...serviceDetails, schedule: slot })
              localStorage.setItem("service-detail", JSON.stringify({ ...serviceDetails, schedule: slot }));
              router.replace(`/booking/service-detail?&step=3`)

            }}
            type="button"
            className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5 right-5"
          >
            Next
          </button>}

          {router?.query?.for && <button
            onClick={updateBooking}
            type="button"
            className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-60 rounded-full	mb-5 right-5"
          >
            Reschedule
          </button>}

        </div>
      </div>
    </div>
  );
};

export default Calender;
