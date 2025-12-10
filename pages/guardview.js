/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import Image from "next/image";
import LocationDropdown from "../src/components/LocationDropdown";
import Profiledata from "../src/components/guardview/profiledata";
import BankDetail from "../src/components/guardview/BankDetail";
import AssignMentHistory from "../src/components/guardview/AssignMentHistory";
import { useRouter } from "next/router";
import { Context, userContext } from "../pages/_app";
import { Api } from "../src/services/service";

const Guardview = (props) => {
  const { organization } = props;
  const router = useRouter();
  console.log(props);
  const [menu, setMenu] = useState([
    { title: "Profile Data", active: true },
    { title: "Bank Info", active: false },
    { title: "Assignment History", active: false },
  ]);
  const [guardHistory, setGuardHistoey] = useState({});

  useEffect(() => {
    if (organization?.selectedGuard?.id) {
      getGuardHistory();
    }
  }, [organization]);

  const getGuardHistory = () => {
    // 6400aa4cf26028895f0b166e
    // organization?.selectedGuard?.id
    props.loader(true);
    Api(
      "get",
      `admin/gaurdJobHistory/${organization?.selectedGuard?.id}?startDate=${organization?.selectedGuard?.startDate}&endDate=${organization?.selectedGuard?.endDate}`,
      "",
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          console.log(res);
          setGuardHistoey(res.data);
          // setMainList(res.data.guards);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        props.loader(false);
        props.toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };

  const verifyDoc = () => {
    const data = {
      email: guardHistory?.gaurdDetails?.email,
      verified: false,
    };
    props.loader(true);
    Api("post", "user/verifyGuard", data, router).then(
      async (res) => {
        props.loader(false);

        if (res?.status) {
          console.log(res?.data.message);
          props.toaster({ type: "success", message: res?.data.message });
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        props.loader(false);
        props.toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };

  return (
    <div className="min-h-screen bg-black md:-mt-16">
      <div className="p-5 pt-20 ">
        <div className="grid grid-cols-2">
          <div className="flex">
            <div className="h-40 w-40 relative ml-0 md:ml-10  ">
              <Image
                src={"/images.png"}
                alt="icon"
                layout="fill" // required
                objectFit="cover"
                className="rounded-full"
              ></Image>
            </div>
            <div className="p-5">
              <p className="text-white">
                {guardHistory?.gaurdDetails?.fullName}
              </p>
              <p className="text-gray-500 text-sm">Field Staff</p>
            </div>
          </div>
          <div className="flex justify-end items-center">
            <button
              className="bg-red-700 text-white p-2 rounded-sm w-40 "
              onClick={() => {
                verifyDoc();
              }}
            >
              Suspend Staff
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-3 rounded-sm  border-t-4 border-red-700 ">
          {/* <div>
            <p className="text-white font-semibold text-sm ">
              <span className="text-gray-400">Recent post:</span> LSC -
              Reception
            </p>
            <p className="text-white font-semibold text-sm ">
              <span className="text-gray-400">Recent client:</span> London
              School of Commerce (LSC)
            </p>
            <p className="text-white font-semibold text-sm ">
              <span className="text-gray-400">SIA Batch No:</span> ade000001
            </p>
          </div> */}
        </div>
        <div className="  rounded-sm p-5">
          <div className="grid grid-cols-4 ">
            <div className="border-r-2 border-stone-800">
              {menu?.map((item, i) => (
                <li
                  key={i}
                  className="py-2  flex  px-5  align-middle "
                  onClick={() => {
                    item.active = true;
                    menu.forEach((ele) => {
                      ele.active = item?.title === ele.title;
                    });
                    setMenu([...menu]);
                  }}
                >
                  <a
                    className={`flex ml-2 font-bold hover:text-white cursor-pointer text-md ${
                      item?.active ? "text-white" : "text-red-900"
                    }`}
                  >
                    {item?.title}
                  </a>
                  <div className="text-right flex-1 ">
                    <Image
                      src={item?.active ? "/fwd-white.png" : "/fwd-red.png"}
                      width="8"
                      height="15"
                      alt="icon"
                      layout="fixed"
                    ></Image>
                  </div>
                </li>
              ))}
            </div>

            <div className="col-span-3   pl-10">
              {menu[0].active && (
                <div>
                  <Profiledata
                    guardHistory={guardHistory}
                    {...props}
                    router={router}
                    getGuardHistory={getGuardHistory}
                  />
                </div>
              )}
              {menu[1].active && (
                <div>
                  <BankDetail
                    guardHistory={guardHistory}
                    {...props}
                    router={router}
                    getGuardHistory={getGuardHistory}
                  />
                </div>
              )}
              {menu[2].active && (
                <div>
                  <AssignMentHistory guardHistory={guardHistory} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guardview;
