/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useMemo } from "react";
import Table, { indexID } from "../src/components/table"; // new
import { useRouter } from "next/router";
import "../styles/Home.module.css";
import Dialog from "@mui/material/Dialog";
import Avatar from "@mui/material/Avatar";
import Image from "next/image";
import { IoCloseCircleOutline, IoEyeSharp } from "react-icons/io5";
import { Api } from "../src/services/service";
import { IoSearch, IoCalendar } from "react-icons/io5";
import moment from "moment";

const GuardList = (props) => {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [singleData, setSingalData] = React.useState({});
  const [guardList, setGuardList] = React.useState([{}]);
  const [mainList, setMainList] = React.useState([{}]);

  useEffect(() => {
    getGuardList();
  }, []);

  const getGuardList = () => {
    props.loader(true);
    Api("post", "user/guardList", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setGuardList(res.data.guards);
          setMainList(res.data.guards);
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

  const searchList = async (text) => {
    if (text.length > 0) {
      const data = await mainList.filter((f) =>
        f.fullName.toLowerCase().includes(text.toLowerCase())
      );
      console.log(data);
      data.forEach((ele, index) => {
        ele.indexID = index + 1;
      });
      setGuardList(data);
    } else {
      setGuardList(mainList);
    }
    // if (search.length > 2 || search.length == 0) {
    // props.loader(true);
    // Api("post", "user/guardListSearch", { search }, router).then(
    //   async (res) => {
    //     props.loader(false);
    //     if (res?.status) {
    //       setGuardList(res.data.guards);
    //     } else {
    //       props.toaster({ type: "success", message: res?.message });
    //     }
    //   },
    //   (err) => {
    //     props.loader(false);
    //     props.toaster({ type: "error", message: err.message });
    //     console.log(err);
    //   }
    // );
    // }
  };

  const verifyDoc = (email, type) => {
    const data = {
      email,
      verified: type,
    };
    props.loader(true);
    Api("post", "user/verifyGuard", data, router).then(
      async (res) => {
        props.loader(false);

        if (res?.status) {
          console.log(res?.data.message);
          props.toaster({ type: "success", message: res?.data.message });
          handleClose();
          getGuardList();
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

  function verifyPassport({ value, row }) {
    return (
      <div className="flex justify-center items-center ">
        {row?.original?.identity?.map((item) => (
          <div key={item._id}>
            {item?.type === "PASSPORT" && (
              <input type="checkbox" checked readOnly />
            )}
          </div>
        ))}
      </div>
    );
  }

  function verifyLicence({ value, row }) {
    return (
      <div className="flex justify-center items-center ">
        {row?.original?.identity?.map((item) => (
          <div key={item._id}>
            {item?.type === "DL" && <input type="checkbox" checked readOnly />}
          </div>
        ))}
      </div>
    );
  }

  function siaBatch({ value, row }) {
    return (
      <div className="flex justify-center items-center ">
        {row?.original?.identity?.map((item) => (
          <div key={item._id}>
            {item?.type === "SI_BATCH" && (
              <p className="text-white">
                {moment(item.expire).format("DD MMM, YYYY")}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  }

  const verifyCol = ({ row }) => {
    console.log(row);
    return (
      <div className="flex justify-center items-center ">
        {/* {row?.original?.identity?.map((item) => ( */}
        <div>
          {row?.original?.verified === "Pending" ? (
            <p className="text-white">Pending</p>
          ) : row?.original?.verified === "true" ? (
            <p className="text-green-700">Verified</p>
          ) : (
            <p className="text-red-700">Suspended</p>
          )}
        </div>
        {/* ))} */}
      </div>
    );
  };

  function ActiveStatus({ row }) {
    return (
      <div
        className="flex justify-center items-center"
        onClick={() => {
          setSingalData(row.original);
          handleClickOpen();
        }}
      >
        <div className="h-7 w-9 bg-white rounded-sm ml-2 flex justify-center items-center">
          <IoEyeSharp className="text-red-700 h-4 w-4 " />
        </div>
      </div>
    );
  }

  const columns = useMemo(
    () => [
      {
        Header: "Guard ID",
        Cell: indexID,
      },
      {
        Header: "Guard Name",
        accessor: "fullName",
        // Cell: viewDetail,
      },
      {
        Header: "SIA Bach",
        Cell: siaBatch,
      },
      {
        Header: "Passport",
        Cell: verifyPassport,
      },
      {
        Header: "Driving Licence",
        Cell: verifyLicence,
      },

      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Status",
        Cell: verifyCol,
      },
      {
        Header: "Action",
        Cell: ActiveStatus,
      },
    ],
    []
  );

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="min-h-screen bg-black md:-mt-16 overflow-x-auto">
      <div className="pt-20 ">
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-3 rounded-xl border-t-4 border-red-700 md:mx-5 m mx-3">
          <div>
            <p className="text-white font-bold md:text-3xl text-lg">
              Guard List
            </p>
          </div>
          <div className="flex items-center justify-end ">
            <div className="h-10 w-10 bg-red-700 rounded-md ml-3 flex justify-center items-center">
              <IoSearch className="text-white text-xl" />
            </div>
            <input
              className="  rounded-md border-2 border-red-900 outline-none ml-2 text-white bg-black w-72 p-1.5 "
              onChange={(text) => {
                searchList(text.target.value);
              }}
            />
          </div>
        </div>
        <div className="px-5">
          <Table columns={columns} data={guardList} />
        </div>
        <Dialog open={open} onClose={handleClose}>
          <div className="p-5 border-2  border-red-900 bg-black relative overflow-hidden">
            <IoCloseCircleOutline
              className="text-red-700 h-8 w-8 absolute right-2 top-2"
              onClick={handleClose}
            />
            <div className="flex justify-start items-center">
              <Avatar
                alt={singleData.username}
                src={singleData.profile}
                sx={{ width: 60, height: 60 }}
              />
              <div className="ml-3">
                <p className="text-white md:text-lg text-xs">
                  {singleData?.username}
                </p>
                <p className="text-white md:text-lg text-xs">
                  {singleData.email}
                </p>
              </div>
            </div>
            <div className="flex flex-col  justify-center mt-5">
              {singleData?.identity?.map((item) => (
                <div key={item._id}>
                  {item?.type === "SI_BATCH" && (
                    <div className="md:w-80 md:h-64 w-60 h-48 relative rounded-lg ">
                      <Image
                        src="/idproofs.jpg"
                        width="20"
                        height="16"
                        alt="icon"
                        layout="responsive"
                        className="rounded-sm"
                      ></Image>
                    </div>
                  )}
                  {item?.type === "SI_BATCH" && (
                    <p className="mt-3 text-red-700 font-bold">
                      SIA Batch Ex. Date :-{" "}
                      <span className="text-white">
                        {moment(item.expire).format("DD MMM, YYYY")}
                      </span>
                    </p>
                  )}
                </div>
              ))}
              <div className="grid md:grid-cols-2 grid-cols-1">
                {singleData?.identity?.map((item) => (
                  <div key={item._id}>
                    {item?.type === "PASSPORT" && (
                      <div className="flex  mt-3">
                        <input
                          type="checkbox"
                          checked={true}
                          readOnly
                          title="Passport"
                        />
                        <p className="text-red-700 font-bold ml-3">Passport</p>
                      </div>
                    )}

                    {item?.type === "DL" && (
                      <div className="flex  mt-3">
                        <input
                          type="checkbox"
                          checked={true}
                          readOnly
                          title="Passport"
                        />
                        <p className="text-red-700  font-bold ml-3">
                          Driving Licence
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex  mt-5  justify-center ">
              <button
                className="bg-green-700 text-white rounded-md w-28 p-2 mr-2"
                onClick={() => {
                  verifyDoc(singleData.email, true);
                }}
              >
                Verify
              </button>
              <button
                className="bg-red-700 text-white rounded-md w-28 p-2"
                onClick={() => {
                  verifyDoc(singleData.email, false);
                }}
              >
                Suspend
              </button>
            </div>
          </div>
        </Dialog>
      </div>
    </div>
  );
};

export default GuardList;
