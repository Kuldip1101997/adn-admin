import React, { useEffect, useState, useContext } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import TextField from "@mui/material/TextField";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";
import { useRouter } from "next/router";
import { checkForEmptyKeys } from "../../src/services/InputsNullChecker";
import { userContext } from "../_app";

function ContactDetail(props) {
  const [user, setUser] = useContext(userContext);
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [contactDetail, setContactDetail] = useState({
    name: user?.username || "",
    number: "",
    flat: "",
    street: "",
    postcode: "",
  });

  useEffect(() => {
    const postcode = localStorage.getItem("code");
    setContactDetail({
      ...contactDetail,
      postcode,
    });
    const detail = localStorage.getItem("contactDetail");
    if (detail) {
      setContactDetail(JSON?.parse(detail));
    }
  }, []);
  return (
    <div className="min-h-screen">
      <div className="w-full mx-auto max-w-6xl md:p-0 p-5">
        <div className="flex justify-center items-center pt-10 md:pb-10 pb-0">
          <div className="md:flex justify-center items-center hidden">
            <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
              <p className="text-white font-nunito">01</p>
            </div>
            <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
              Service Details
            </p>
            <IoIosArrowRoundForward className="text-custom-orange text-4xl" />
          </div>

          <div className="md:flex justify-center items-center hidden">
            <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
              <p className="text-white font-nunito">02</p>
            </div>
            <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
              Schedule
            </p>
            <IoIosArrowRoundForward className="text-custom-orange text-4xl" />
          </div>

          <div className="flex justify-center items-center ">
            <div className="h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center">
              <p className="text-white font-nunito">03</p>
            </div>
            <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
              Contact Details
            </p>
            <IoIosArrowRoundForward className="text-custom-gray text-4xl md:block hidden" />
          </div>

          <div className="md:flex justify-center items-center hidden">
            <div className="h-8 w-8 rounded-full bg-custom-gray flex justify-center items-center">
              <p className="text-white font-nunito">04</p>
            </div>
            <p className="text-custom-gray font-bold text-6 text-xl px-2 font-nunito">
              Complete Booking
            </p>
          </div>
        </div>
      </div>

      <section className="p-5">
        <div className="w-full mx-auto max-w-6xl">
          <div className="flex flex-row  items-center mb-5">
            <IoMdContact className="h-auto w-6 text-custom-orange" />
            <p className="md:text-2xl text-xl	 text-custom-orange font-bold font-nunito leading-[35px] ml-5">
              Contact Details
            </p>
          </div>

          <div className="w-full  grid md:grid-cols-2 grid-cols-1 h-full pb-5">
            <div className="flex justify-center items-center h-full md:mb-0 mb-5">
              <p className="text-custom-gray text-lg font-bold font-nunito leading-[25px]">
                Name :
              </p>
              <div className="bg-white border border-custom-gray h-10 md:w-96 w-56 rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  className="font-nunito text-lg font-semibold text-black	w-full outline-none"
                  placeholder="Celine Dion"
                  value={contactDetail.name}
                  onChange={(e) =>
                    setContactDetail({
                      ...contactDetail,
                      name: e?.target?.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="flex justify-center items-center h-full">
              <p className="text-custom-gray text-lg font-bold font-nunito leading-[25px]">
                Number :
              </p>
              <div className="bg-white border border-custom-gray h-10 md:w-96 w-52 rounded-xl flex justify-between items-center px-3 ml-5">
                <input
                  className="font-nunito text-lg font-semibold text-black	w-full outline-none"
                  placeholder="+44 789392142"
                  value={contactDetail.number}
                  type="number"
                  onChange={(e) =>
                    setContactDetail({
                      ...contactDetail,
                      number: e?.target?.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <div className="flex flex-row  items-center mb-5">
            <FaMapMarkerAlt className="h-auto md:w-6 w-5 text-custom-orange" />
            <p className="md:text-2xl text-xl text-custom-orange font-bold font-nunito leading-[35px] ml-5 ">
              Address
            </p>
          </div>
          <div className="w-full h-full flex flex-col justify-center items-center mb-10">
            <div className="flex flex-col justify-center items-center h-full md:w-4/5 w-full">
              <p className="text-custom-orange md:text-2xl text-xl font-semibold font-nunito leading-[33px] mr-10 mb-5">
                Where Should we Serve you ?
              </p>
              <div className="bg-white border border-custom-gray h-14 w-full rounded-xl flex justify-between items-center px-3 mb-10">
                <input
                  className="font-nunito text-lg font-semibold text-black	w-full outline-none"
                  placeholder="Flat / Unit / Building number"
                  value={contactDetail.flat}
                  onChange={(e) =>
                    setContactDetail({
                      ...contactDetail,
                      flat: e?.target?.value,
                    })
                  }
                />
              </div>

              <div className="bg-white border border-custom-gray h-14 w-full rounded-xl flex justify-between items-center px-3 mb-5">
                <input
                  className="font-nunito text-lg font-semibold text-black	w-full outline-none"
                  placeholder="Please enter your street."
                  value={contactDetail.street}
                  onChange={(e) =>
                    setContactDetail({
                      ...contactDetail,
                      street: e?.target?.value,
                    })
                  }
                />
              </div>

              {/* <div className="w-full  h-full mb-10 ">
                <TextField
                  className=" h-12 !p-0 w-full text-black"
                  error
                  id="outlined-error-helper-text"
                  label="Street Name"
                  helperText="Please enter your street."
                  value={contactDetail.street}
                  onChange={(e) =>
                    setContactDetail({
                      ...contactDetail,
                      street: e?.target?.value,
                    })
                  }
                />
              </div> */}
              <div className="w-full  h-full mt-5">
                <div className="bg-white border-dashed border-2  border-custom-gray h-14 w-full rounded-md flex justify-between items-center px-3 ">
                  <input
                    className="font-nunito text-lg font-semibold text-black w-full outline-none"
                    disabled
                    placeholder="N31QB"
                    value={contactDetail.postcode}
                    onChange={(e) =>
                      setContactDetail({
                        ...contactDetail,
                        postcode: e?.target?.value,
                      })
                    }
                  />
                  <Tooltip
                    title="The postcode cannot be changed on this Step Because the time slot you Selected is based on it."
                    className=""
                  >
                    <button>
                      <BsFillQuestionCircleFill className="text-custom-orange" />
                    </button>
                  </Tooltip>
                  {/* <Tooltip
                arrow
                title="The postcode cannot be changed on this Step Because the time slot you Selected is based on it."
              >
                <BsFillQuestionCircleFill className="text-custom-orange" />
              </Tooltip> */}
                </div>
              </div>
            </div>
          </div>

          {/* <div className="pt-10 pb-5">
            <p className="text-custom-orange md:text-3xl text-2xl font-bold font-nunito leading-[41px]">
              Please list your cleaning priorities in the comment box below to
              make the best use of your booked time.
            </p>
          </div>

          <textarea
            rows={5}
            placeholder=" e.g. Focus on bathroom, kitchen and dusting."
            className="text-custom-gray text-lg	font-normal	font-nunito leading-[25px]  bg-custom-lightBlue h-28 w-full rounded-xl p-5 outline-none"
          ></textarea> */}
          <div className="flex justify-center items-center mt-10">
            <button
              onClick={() => router.back()}
              type="button"
              className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
            >
              Back
            </button>
            <button
              style={{ background: 'linear-gradient(270deg, #191637 0%, #167DD8 100%)' }}
              onClick={() => {
                let { anyEmptyInputs, errorString } =
                  checkForEmptyKeys(contactDetail);
                // if (anyEmptyInputs.length > 0) {
                //   setSubmitted(true);
                //   console.log(errorString);
                //   props.toaster({ type: "error", message: errorString });
                //   return;
                // }

                if (user?.token === undefined) {
                  router.push("/auth/signIn?from=booking");
                  return;
                }

                if (contactDetail?.name === "") {
                  props.toaster({ type: "error", message: "Name is required" });
                  return;
                }
                if (contactDetail?.number === "") {
                  props.toaster({
                    type: "error",
                    message: "Contact number is required",
                  });
                  return;
                }
                if (contactDetail?.flat === "") {
                  props.toaster({
                    type: "error",
                    message: 'Flat / Unit / Building number" is required',
                  });
                  return;
                }

                if (contactDetail?.street === "") {
                  props.toaster({
                    type: "error",
                    message: "Street Name is required",
                  });
                  return;
                }
                if (contactDetail?.postcode === "") {
                  props.toaster({
                    type: "error",
                    message: "Zip Code is required",
                  });
                  return;
                }
                console.log(contactDetail);
                localStorage.setItem(
                  "contactDetail",
                  JSON.stringify(contactDetail)
                );
                if (router?.query?.for) {
                  router.push("/booking/booking-details?for=update");
                } else {
                  router.push("/booking/booking-details");
                }
              }}
              type="button"
              className="text-white bg-custom-orange font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-40 rounded-full	mb-5 right-5"
            >
              Proceed
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactDetail;
