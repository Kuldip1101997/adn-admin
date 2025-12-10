import React, { useEffect, useState, useContext } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { BsInfoCircleFill, BsPersonVideo3 } from "react-icons/bs";
import Checkbox from "@mui/material/Checkbox";
import { Api } from "../../src/services/service";
import { useRouter } from "next/router";
import { userContext } from "../_app";
import moment from "moment";
import Swal from "sweetalert2";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

function BookingDetails(props) {
  const [user, setUser] = useContext(userContext);
  const router = useRouter();
  const [bookingDetail, setBookingDetail] = useState({
    services: [],
  });
  const [bookId, setBookId] = useState("");
  const [conditions, setConditions] = useState(false);

  useEffect(() => {
    const serviceDetail = localStorage.getItem("service-detail");
    const schedule = localStorage.getItem("schedule");
    const contactDetail = localStorage.getItem("contactDetail");
    const code = localStorage.getItem("code");
    const card = localStorage.getItem("card");
    console.log(contactDetail);
    const id = localStorage.getItem("book_id");
    if (id) {
      setBookId(id);
    }
    setBookingDetail({
      serviceDetail: serviceDetail ? JSON.parse(serviceDetail) : {},
      schedule: schedule ? JSON.parse(schedule) : {},
      contactDetail: contactDetail ? JSON.parse(contactDetail) : {},
      code,
      card: card
        ? JSON.parse(card)
        : {
          number: "",
          exp: "",
          cvc: "",
        },
    });
  }, []);

  const getTotal = () => {
    let total = 0;
    let services = [];
    bookingDetail?.serviceDetail?.questions?.forEach((element) => {
      if (element?.type === "multi") {
        element.selected.forEach((ele) => {
          total = total + JSON.parse(ele).value;
          services.push(JSON.parse(ele));
        });
      } else if (element?.type === "quantity") {
        element.selected.forEach((ele) => {
          total =
            total + JSON.parse(ele).value * (JSON.parse(ele)?.quantity || 0);
          services.push(JSON.parse(ele));
        });
      } else {
        services.push(JSON.parse(element.selected));
        total = total + JSON.parse(element.selected).value;
      }
    });

    return total;
  };

  const submit = () => {
    console.log(bookingDetail?.card);
    if (!conditions) {
      props.toaster({
        type: "error",
        message: "Please accept Terms & Conditions",
      });
      return;
    }
    if (bookingDetail?.card === undefined) {
      props.toaster({ type: "error", message: "Card detail is required" });
      return;
    }
    console.log(bookingDetail?.card);
    if (
      bookingDetail?.card?.number === "" ||
      bookingDetail?.card?.number === undefined
    ) {
      props.toaster({ type: "error", message: "Card number is required" });
      return;
    }
    if (bookingDetail?.card?.number.length !== 16) {
      props.toaster({ type: "error", message: "Card number is invalid" });
      return;
    }

    if (
      bookingDetail?.card?.exp === "" ||
      bookingDetail?.card?.exp === undefined
    ) {
      props.toaster({
        type: "error",
        message: "Expiration date is required",
      });
      return;
    }
    const re = /^(0[1-9]|1[0-2])\/\d{2}$/;
    const regex = new RegExp(re);

    if (!regex.test(bookingDetail?.card?.exp)) {
      props.toaster({
        type: "error",
        message: "Expiration date format is invalid",
      });
      return;
    }

    let currentyear = moment(new Date()).format("YY");
    let curentmonth = moment(new Date()).format("MM");
    let textyear = bookingDetail?.card?.exp.split("/")[1];
    let textmonth = bookingDetail?.card?.exp.split("/")[0];
    console.log(currentyear, curentmonth, textyear, textmonth);
    if (currentyear > textyear) {
      props.toaster({
        type: "error",
        message: "Expiration date is invalid",
      });
      return;
    } else if (currentyear === textyear) {
      if (curentmonth > textmonth) {
        props.toaster({
          type: "error",
          message: "Expiration date is invalid",
        });
        return;
      } else if (curentmonth === textmonth) {
        props.toaster({
          type: "error",
          message: "Expiration date is invalid",
        });
        return;
      }
    }

    if (
      bookingDetail?.card?.cvc === "" ||
      bookingDetail?.card?.cvc === undefined
    ) {
      props.toaster({
        type: "error",
        message: "CVC is required",
      });
      return;
    }

    if (bookingDetail?.card?.cvc.length !== 3) {
      props.toaster({
        type: "error",
        message: "CVC is invalid",
      });
      return;
    }

    let services = [];
    let total = 0;
    bookingDetail?.serviceDetail?.questions?.forEach((element) => {
      if (element?.type === "multi" || element?.type === "quantity") {
        element.selected.forEach((ele) => {
          total = total + JSON.parse(ele).value;
          services.push(JSON.parse(ele));
        });
      } else {
        services.push(JSON.parse(element.selected));
        total = total + JSON.parse(element.selected).value;
      }
    });
    let url = "service/booking";
    let start = `${bookingDetail?.schedule.date}, ${bookingDetail?.schedule.time.split("to")[0]
      }`;
    let end = `${bookingDetail?.schedule.date}, ${bookingDetail?.schedule.time.split("to")[1]
      }`;
    let detail = {
      name: bookingDetail?.serviceDetail?.name,
      slot: {
        ...bookingDetail?.schedule,
        start_date: moment(start, "YYYY-MM-DD, h:mm A").format(),
        end_date: moment(end, "YYYY-MM-DD, h:mm A").format(),
      },
      location:
        bookingDetail?.contactDetail?.flat +
        "," +
        bookingDetail?.contactDetail?.street,
      services,
      contactInfo: contactDetail,
      card: bookingDetail?.card,
      fullObj: JSON.stringify(bookingDetail),
      service_id: bookingDetail?.serviceDetail?.selected_service.id,
      // booking_for: user?.id,
      amount: getTotal(),
      offset: 0,
    };

    if (router?.query?.for) {
      detail.id = bookId;
      url = "user/booking-update";
    }

    console.log(detail);

    props.loader(true);
    Api("post", url, detail, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          localStorage.removeItem("service-detail");
          localStorage.removeItem("schedule");
          localStorage.removeItem("contactDetail");
          localStorage.removeItem("code");
          localStorage.removeItem("card");
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Your booking has been created",
            showConfirmButton: true,
          });
          // props.toaster({ type: "success", message: res?.data?.message });
          if (router?.query?.for) {
            router.push("/myProfile/my-booking");
          } else {
            router.push("/");
          }
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  return (
    <div className="md:p-0 p-5">
      <div className="flex justify-center items-center md:pt-10  md:pb-3 md:py-10 py-5">
        <div className="md:flex justify-center items-center hidden">
          <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
            <p className="text-white font-nunito">01</p>
          </div>
          <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
            Service Details
          </p>
          <IoIosArrowRoundForward className="text-custom-orange text-4xl md:block hidden" />
        </div>

        <div className=" justify-center items-center md:flex hidden">
          <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
            <p className="text-white font-nunito">02</p>
          </div>
          <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
            Schedule
          </p>
          <IoIosArrowRoundForward className="text-custom-orange text-4xl" />
        </div>

        <div className=" justify-center items-center md:flex hidden">
          <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
            <p className="text-white font-nunito">03</p>
          </div>
          <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
            Contact Details
          </p>
          <IoIosArrowRoundForward className="text-custom-orange text-4xl" />
        </div>

        <div className=" justify-center items-center flex">
          <div className="h-8 w-8 rounded-full bg-custom-gray flex justify-center items-center">
            <p className="text-white font-nunito">04</p>
          </div>
          <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
            Complete Booking
          </p>
        </div>
      </div>

      <div className="w-full mx-auto max-w-6xl">
        <div className="flex flex-col justify-center items-center relative border border-custom-orange	rounded-3xl md:p-10 p-2 md:mt-10">
          <p className="text-black md:text-4xl text-lg	 font-bold	font-nunito  absolute md:-top-7 -top-3 bg-white px-5">
            Your Booking Details
          </p>

          <div className="w-full  grid md:grid-cols-2 grid-cols-1 h-full gap-2 pb-5">
            <div className="flex justify-start items-center h-full md:mb-0 mb-5">
              <p className="text-custom-gray md:text-lg text-sm	 font-bold font-nunito leading-[25px] md:w-36 w-32">
                Name :
              </p>
              <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  readOnly
                  className="font-nunito md:text-lg text-sm	 text-black font-semibold	w-full outline-none"
                  placeholder="Celine Dion"
                  value={bookingDetail?.contactDetail?.name}
                />
              </div>
            </div>
            <div className="flex justify-start items-center h-full">
              <p className="text-custom-gray md:text-lg text-sm	 font-bold font-nunito leading-[25px] md:w-36 w-32">
                Number :
              </p>
              <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  readOnly
                  className="font-nunito md:text-lg text-sm text-black	font-semibold	w-full outline-none"
                  placeholder="+44 789392142"
                  value={bookingDetail?.contactDetail?.number}
                />
              </div>
            </div>
          </div>
          <div className="w-full  grid md:grid-cols-2 grid-cols-1 h-full pb-5 gap-2">
            <div className="flex justify-start items-center h-full md:mb-0 mb-5">
              <p className="text-custom-gray md:text-lg text-sm	 font-bold font-nunito leading-[25px] md:w-36 w-32">
                Date / time :
              </p>
              <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  readOnly
                  className="font-nunito md:text-lg text-sm text-black	 font-semibold	w-full outline-none"
                  placeholder="15:00, Monday, 23 May"
                  value={` ${bookingDetail?.schedule?.date},${bookingDetail?.schedule?.time}`}
                />
              </div>
            </div>
            <div className="flex justify-start items-center h-full">
              <p className="text-custom-gray md:text-lg text-sm	 font-bold font-nunito leading-[25px] md:w-36 w-32">
                Post Code :
              </p>
              <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  className="font-nunito md:text-lg text-sm	text-black font-semibold	w-full outline-none"
                  placeholder="N31QB"
                  value={bookingDetail?.code}
                  readOnly
                />
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center h-full mb-5 w-full">
            <p className="text-custom-gray md:text-lg text-sm	 font-bold font-nunito leading-[25px] md:w-36 w-32">
              Address :
            </p>
            <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3 ml-5">
              <input
                readOnly
                className="font-nunito md:text-lg text-sm	text-black font-semibold	w-full outline-none"
                placeholder="Address"
                value={`${bookingDetail?.contactDetail?.flat},${bookingDetail?.contactDetail?.street} `}
              />
            </div>
          </div>
          <div className="flex md:flex-row flex-col justify-start items-start h-full w-full">
            <p className="text-custom-gray md:text-lg text-sm font-bold font-nunito leading-[25px] ">
              Service Details :
            </p>
            <div className="bg-white  md:w-9/12 w-full	rounded-lg border border-gray-400	p-5 md:ml-16 ">
              {bookingDetail?.serviceDetail?.questions?.map((item, i) => (
                <div key={i}>
                  {item?.type === "single" && (
                    <div className="flex justify-between items-center border-b border-gray-400 py-2">
                      <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                        {JSON.parse(item?.selected).title}
                      </p>

                      <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                        £{JSON.parse(item?.selected)?.value || 0}
                      </p>
                    </div>
                  )}

                  {item?.type === "multi" && (
                    <>
                      {item?.selected.map((items, ind) => (
                        <div
                          className="flex justify-between items-center border-b border-gray-400 py-2"
                          key={ind}
                        >
                          <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                            {JSON.parse(items).title}
                          </p>

                          <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                            £{JSON.parse(items).value}
                          </p>
                        </div>
                      ))}
                    </>
                  )}

                  {item?.type === "quantity" && (
                    <>
                      {item?.selected.map((items, ind) => (
                        <div
                          className="flex justify-between items-center border-b border-gray-400 py-2"
                          key={ind}
                        >
                          <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                            {JSON.parse(items).title}
                            {JSON.parse(items)?.quantity &&
                              " - (qty:" + JSON.parse(items).quantity + ")"}
                          </p>

                          <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                            £
                            {JSON.parse(items).value *
                              JSON.parse(items)?.quantity || 0}
                          </p>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              ))}
              {/* <div className="flex justify-between items-center border-b border-gray-400 py-2">
                <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                  1 Bedrooms
                </p>
                <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                  Edit
                </p>
              </div>
              <div className="flex justify-between items-center border-b border-gray-400 py-2">
                <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                  Carpets hoovered
                </p>

                <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                  Edit
                </p>
              </div>
              <div className="flex justify-between items-center  py-2">
                <p className="text-black md:text-lg text-sm  font-bold font-nunito leading-[25px]">
                  Equipment
                </p>

                <p className="text-custom-orange md:text-lg text-sm  font-semibold	 font-nunito leading-[25px]">
                  Edit
                </p>
              </div> */}
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between mt-10">
          <p className="text-black md:text-3xl text-xl	font-bold	font-nunito leading-[41px]">
            Service price
          </p>
          <p className="text-custom-orange md:text-3xl text-xl	font-bold	font-nunito leading-[41px]">
            £{getTotal()}
          </p>
        </div>
        <div className="flex flex-row justify-between py-5">
          <p className="text-black  md:text-3xl text-xl	font-bold	font-nunito ">
            Complete offset of the CO2 emmisions
          </p>
          <div className=" border-b border-custom-orange  max-w-max">
            <p className="text-custom-orange  md:text-3xl text-xl	font-bold	font-nunito leading-[41px]">
              £0
            </p>
          </div>
        </div>
        <div className="flex flex-row justify-between">
          <p className="text-custom-orange md:text-4xl text-2xl		font-bold	font-nunito leading-[55px]">
            Total
          </p>
          <p className="text-custom-orange md:text-4xl text-2xl	font-bold	font-nunito leading-[55px]">
            £{getTotal()}
          </p>
        </div>
        <div className="flex justify-center items-center">
          <p className="text-black md:text-5xl text-3xl	font-bold font-nunito leading-[68px] md:py-5">
            Payment
          </p>
        </div>
        <div className="flex flex-col justify-center items-center">
          <div className="bg-custom-lightBlue h-10 w-7/12	rounded-xl flex justify-between items-center px-3 mb-5 border border-custom-orange">
            <BsInfoCircleFill className="text-custom-orange" />
            <input
              className="md:text-2xl text-sm		font-nunito font-semibold	outline-none w-full bg-custom-lightBlue  pl-5"
              placeholder=" Your card will be charged upon booking confirmation"
            />
          </div>
          <p className="text-[#FF0000] text-xl font-semibold	font-nunito leading-[27px] mb-5">
            We accept All Card
          </p>

          <div className="bg-white h-56 md:w-7/12	 border border-custom-orange rounded-xl md:p-5 p-2">
            <div className="mb-5">
              <p className="text-custom-orange md:text-2xl	text-lg	 font-semibold font-nunito leading-[33px] mb-2">
                Card number:
              </p>
              <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3">
                <input
                  className="font-nunito md:text-lg text-sm	text-black font-semibold	w-full outline-none"
                  placeholder="123 456 789 123"
                  type="number"
                  value={bookingDetail?.card?.number}
                  onChange={(e) => {
                    setBookingDetail({
                      ...bookingDetail,
                      card: { ...bookingDetail?.card, number: e.target.value },
                    });
                  }}
                />
              </div>
            </div>
            <div className="flex justify-center gap-5 w-full">
              <div className="w-full">
                <p className="text-custom-orange md:text-2xl	text-lg	 font-semibold font-nunito leading-[33px] mb-2">
                  Expiration:
                </p>
                <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3">
                  <input
                    className="font-nunito md:text-lg text-black text-sm font-semibold	w-full outline-none"
                    placeholder="01 / 28"
                    value={bookingDetail?.card?.exp}
                    onChange={(e) =>
                      setBookingDetail({
                        ...bookingDetail,
                        card: { ...bookingDetail?.card, exp: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="w-full">
                <p className="text-custom-orange md:text-2xl	text-lg	 font-semibold font-nunito leading-[33px] mb-2">
                  CVC:
                </p>
                <div className="bg-white border border-custom-gray h-10 w-full rounded-xl flex justify-between items-center px-3">
                  <input
                    className="font-nunito md:text-lg text-black text-sm font-semibold	w-full outline-none"
                    placeholder="123"
                    value={bookingDetail?.card?.cvc}
                    onChange={(e) =>
                      setBookingDetail({
                        ...bookingDetail,
                        card: { ...bookingDetail?.card, cvc: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex row">
            <Checkbox
              className="pl-5"
              {...label}
              defaultChecked
              sx={{ "& .MuiSvgIcon-root": { fontSize: 25 } }}
              checked={conditions}
              onChange={(e, v) => {
                console.log(e, v);
                setConditions(v);
              }}
            />
            <p className="text-custom-gray md:text-lg text-xs		font-semibold	font-nunito leading-[25px] py-5">{`I have read and agree with Fantastic Service's`}
              <span className="text-custom-orange"> Privacy Policy</span> and
              <span className="text-custom-orange"> Terms & Conditions.</span>
            </p>
          </div>
          <div>
            <button

              onClick={() => submit()}
              type="button"
              className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl   mx-5  font-nunito  text-md text-center md:h-14 h-10	md:w-72 w-44 rounded-full	md:mb-10 "
            >
              Complete Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;
