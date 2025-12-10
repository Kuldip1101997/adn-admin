import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Api } from "../services/service";
import { IoLocationSharp } from "react-icons/io5";

function CheckCode(props) {
  const router = useRouter();
  const [code, setCode] = useState(props?.value || '');

  useEffect(() => {
    if (props?.value) {
      setCode(props?.value)
      return
    }
    const checkCodes = localStorage.getItem('booking_for')
    if (checkCodes) {

      const codes = JSON.parse(checkCodes)
      setCode(codes?.pincode)
    }
  }, [props]);


  const checkCode = () => {
    props.loader(true);
    Api("get", `service/available/${code}`, "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status && res?.data?.available) {
          props.setOpen(false)
          props.toaster({ type: "success", message: res?.data?.message });
          localStorage.setItem("code", code);
          if (props.for) {
            router.push(
              `/booking/service-detail/?step=1&id=${props?.id}&for=update`
            );
            return
          }
          router.push(
            `/booking/service-detail/?step=1&id=${props?.id}`
          );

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
    <div>
      {/* className="md:flex hidden" */}
      <div className="py-5 w-full relative">
        {/* sm:w-2/3  */}
        <div className="flex items-center justify-between border border-custom-orange rounded-2xl ">
          <input
            type="text"
            placeholder="Enter Your Post Code"
            className="py-2  pl-5 outline-none rounded-2xl  marker:border w-full "
            value={code}
            onChange={(e) => setCode(e?.target?.value)}
          />
          <div className=" right-2 rounded-3xl top-8 py-2 px-4">
            <IoLocationSharp className="text-custom-orange text-lg" />
          </div>
        </div>
      </div>
      <div className="self-center w-full">
        <button
          style={{
            background: "linear-gradient(270deg, #191637 0%, #167DD8 100%)",
          }}
          onClick={() => {
            if (code === "") {
              props.toaster({
                type: "error",
                message: "Post code is required ",
              });
              return;
            }
            checkCode();
          }}
          type="button"
          className="text-white  font-bold md:text-xl py-2 px-6 w-full  font-nunito  text-md text-center rounded-2xl right-5"
        >
          {/* md:ml-4 ml-2 */}
          Quote Me
        </button>
      </div>
    </div>
  );
}

export default CheckCode;
