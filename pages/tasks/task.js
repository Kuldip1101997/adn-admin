/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useState, useContext, useMemo } from "react";
import { useRouter } from "next/router";
import { Api } from "../../src/services/service";
import Table, { indexID } from "../../src/components/table";
import CreateTask from "../../src/components/task/createTask";
import CustomCalendarTable from "../../src/components/task/customCalendar";
import WeekDayTable from "../../src/components/task/weekDayTable";
import TodayTable from "../../src/components/task/todayTable";
import Select from 'react-select';
import Dialog from "@mui/material/Dialog";
import { IoList, IoChevronBack, IoCloseCircleOutline } from "react-icons/io5";
import { MultiSelect } from "react-multi-select-component";
import { Context, userContext } from "../../pages/_app";
import { CalendarTable } from "../../src/components/calendarTable";
import Modal from "react-modal";
import moment from "moment";
import { MdOutlineCancel } from "react-icons/md";

import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import Swal from "sweetalert2";
import dynamic from "next/dynamic";
// import GlobalModal from '../../src/components/Modal/modal';
const GlobalModal = dynamic(() => import("../../src/components/Modal/modal"));
const Task = (props) => {
  console.log(props);
  const router = useRouter();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [openDialogs, setOpenDialogs] = useState(false);
  const [user, setUser] = useContext(userContext);
  const [jobList, setJobList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showCal, setShowCal] = useState("week");
  const [jobID, setJobID] = useState("");
  const [adminjobList, setAdminjobList] = useState([]);
  const [allJobs, setAlljobs] = useState([]);
  const [filterVal, setFilterVAl] = useState("All");
  const [dateObj, setDateObj] = useState({
    startDate: "",
    endDate: "",
  });
  const [image, setImage] = useState("");
  const [openImage, setOpenImage] = useState("");
  const [repeat, setRepeat] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [opt, setOpt] = useState([]);
  const [selected, setSelected] = useState([]);
  const [showStatus, setShowStatus] = useState(false);
  const [assinedUser, setAssignedUser] = useState([]);
  const [guardList, setGuardList] = React.useState([]);
  const [modalIsOpen, setIsOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [selectedLenght, setLength] = React.useState(0);
  const [jobInfo, setJobInfo] = useState({
    currentWeek: false,
    startDate: "",
    endDate: "",
    repeatType: "Daily",
  });
  const [open, setOpen] = useState(false);
  const [singleBook, setSingleBook] = React.useState({});
  const [days, setDays] = useState([
    {
      day: "Mon",
      value: 1,
      selected: false,
    },
    {
      day: "Tue",
      value: 2,
      selected: false,
    },
    {
      day: "Wed",
      value: 3,
      selected: false,
    },
    {
      day: "Thu",
      value: 4,
      selected: false,
    },
    {
      day: "Fri",
      value: 5,
      selected: false,
    },
    {
      day: "Sat",
      value: 6,
      selected: false,
    },
    {
      day: "Sun",
      value: 0,
      selected: false,
    },
  ]);



  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      width: "50%",
      maxHeight: "75%",
      transform: "translate(-50%, -50%)",
      background: "white",
      borderRadius: "10px",
      borderColor: "#FE7237",
      borderWidth: "2px",
      boxShadow: "rgba(0, 0, 0, 0.2) 3px 0px 17px 13px",
    },
  };

  const customStyles1 = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      width: "40%",
      maxHeight: "75%",
      transform: "translate(-50%, -50%)",
      background: "white",
      borderRadius: "10px",
      borderColor: "#FE7237",
      borderWidth: "2px",
      boxShadow: "rgba(0, 0, 0, 0.2) 3px 0px 17px 13px",
      overFlow: "visible !important",
    },
  };


  const filter = (e) => {
    console.log(e.target.value)
    setFilterVAl(e.target.value)
    if (e.target.value === "ALL") {
      setAdminjobList(allJobs)
      return
    }
    let filterData = allJobs.filter((data) => data.userType === e.target.value)
    setAdminjobList(filterData)
  }


  useEffect(() => {
    console.log(dateObj);
    console.log(user);
  }, [dateObj, user]);

  useEffect(() => {
    let newArray = opt?.filter((o) =>
      singleBook?.invites?.some((f) => o?.value === f?.invited?._id)
    );
    console.log(newArray);
    setSelected(newArray);
  }, [singleBook]);

  useEffect(() => {
    getCleaners();
  }, []);

  function convertMinutesToHoursAndMinutes() {
    if (singleBook) {
      let minutes = 0
      singleBook?.services?.forEach((item) => {
        if (item.quantity) {
          minutes = minutes + (item.quantity * item.value)
        }
      }
      )
      console.log(minutes)
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m`
    }

    // return { hours, minutes: remainingMinutes };
  }

  function openModal() {
    setIsOpen(true);
  }

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    // subtitle.style.color = "#f00";
  }

  function closeModal() {
    setIsOpen(false);
    setSingleBook({})
  }

  const adminReject = (type) => {
    let url = ''
    let title = ''
    if (type) {
      title = "Do you want to Active the booking?"
      url = 'admin/active'
    } else {
      title = "Do you want to cancel the booking?"
      url = 'admin/reject'
    }
    Swal.fire({
      title,
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    })
      .then(function (result) {
        if (result.isConfirmed) {
          const data = {
            id: singleBook?._id,
          };

          props.loader(true);


          Api("post", url, data, router).then(
            async (res) => {
              props.loader(false);
              if (res?.status) {
                setSingleBook({ ...singleBook, active: type });
                props.toaster({ type: "success", message: res?.data?.message });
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
        }
      })


  };

  const adminDelete = () => {
    Swal.fire({
      title: "Do you want to delete the booking?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    })
      .then(function (result) {
        if (result.isConfirmed) {


          props.loader(true);
          Api("delete", `user/delBooking/${singleBook?._id}`, '', router).then(
            async (res) => {
              props.loader(false);
              if (res?.status) {
                getAllJobs(singleBook?.sd, singleBook?.ed)
                closeModal()
                // setSingleBook({ ...singleBook, active: false });
                props.toaster({ type: "success", message: res?.data?.message });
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
        }
      })


  };

  const getCleaners = (item) => {
    props.loader(true);
    Api("get", "get-cleaners", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          let options = [];
          res.data.forEach((ele, index) => {
            options.push({
              label: ` ${ele.username}${ele?.pincode ? '-' : ''}${ele?.pincode || ''}`,
              value: ele._id,
              disabled: false,
            });
            // if (res.data.guards.length === index + 1) {
            //   console.log(item);
            //   if (item !== undefined) {
            //     setAssignedUser(item);
            //     const opts = options.filter((el) => {
            //       return item?.find((element) => {
            //         return element === el.value;
            //       });
            //     });
            //     console.log(opts);
            //     setSelected(opts);
            //   }

            setOpt(options);
            console.log("opt=========>", options);
            // }
          });
          setGuardList(res.data);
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

  const getAllJobs = (startDate, endDate) => {
    setUser({
      ...user,
      startDate,
      endDate,
    });

    console.log("jbjnnjnj==>", dateObj);
    let data = {
      startDate,
      endDate,
      // org_id:
    };

    if (props?.organization?._id) {
      data = {
        ...data,
        org_id: props?.organization?._id,
      };
    }

    props.loader(true);
    setJobID("");
    Api(
      "get",
      `admin/bookings?startDate=${startDate}&endDate=${endDate}`,
      "",
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setDateObj({ startDate, endDate });
          // setJobList(res.data.jobs);
          setAdminjobList(res.data.bookings);
          setAlljobs(res.data.bookings);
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

  const updateTask = () => {
    getAllJobs(dateObj.startDate, dateObj.endDate);
  };

  const assignJob = () => {
    props.loader(true);
    let assignId = [];
    selected.forEach((ele) => {
      // if (assinedUser.length > 0) {
      //   assinedUser.forEach((e) => {
      //     if (ele?.value !== e) {
      //       assignId.push(ele.value);
      //     }
      //   });
      // } else {
      assignId.push(ele.value);
      // }
    });
    console.log(assignId);
    const data = {
      // applicant: assignId,
      id: singleBook._id,
      invited: assignId,
      posted_by: singleBook?.booking_for?._id,
    };
    Api("post", `user/invite`, data, router).then(async (res) => {
      props.loader(false);
      if (res.status) {
        // setSelected([]);
        setJobID("");
        assignId = [];
        setAssignedUser([]);
        updateTask();
        props.toaster({ type: "success", message: res.data.message || "" });
      } else {
        props.toaster({ type: "success", message: res.message });
      }
    });
  };

  const repeatJob = () => {
    if (jobInfo?.startDate === "" || jobInfo?.endDate === "") {
      setSubmitted(true);
      return;
    }

    let assignId = [];
    selected.forEach((ele) => {
      // if (assinedUser.length > 0) {
      //   assinedUser.forEach((e) => {
      //     if (ele?.value !== e) {
      //       assignId.push(ele.value);
      //     }
      //   });
      // } else {
      assignId.push(ele.value);
      // }
    });
    console.log(assignId);
    let repeat = [] || "";
    if (jobInfo?.repeatType === "Weekly") {
      days.forEach((ele) => {
        if (ele.selected) {
          repeat.push(ele.value);
        }
      });
    } else {
      repeat = 1;
    }
    setLength(repeat.length);
    if (jobInfo?.repeatType === "Weekly" && repeat.length === 0) {
      setSubmitted(true);
      props.toaster({ type: "error", message: "please select the day(s)" });
      return;
    }
    const data = {
      staff: assignId,
      startDate: jobInfo?.startDate,
      endDate: jobInfo?.endDate,
      repeat,
    };
    //     POST http://localhost:3006/v1/api/admin/repeatJob/{job_id}

    // Body:   startDate, endDate, repeat=[1,2,3,4](for weekly), staff
    props.loader(true);
    Api("post", `admin/repeatJob/${jobID}`, data, router).then(
      async (res) => {
        props.loader(false);
        if (res.status) {
          setSelected([]);
          setJobID("");
          assignId = [];
          setAssignedUser([]);
          updateTask();
          setIsOpen(false);
          setJobInfo({
            currentWeek: false,
            startDate: "",
            endDate: "",
            repeatType: "Daily",
          });
          setSubmitted(false);
          props.toaster({ type: "success", message: res.data.message || "" });
        } else {
          props.toaster({ type: "success", message: res.message });
        }
      },
      (err) => {
        props.loader(false);
      }
    );
  };

  const deleteTask = (id, date) => {
    console.log(dateObj);
    props.loader(true);
    Api("delete", `jobs/${id}`, "", router).then(
      async (res) => {
        props.loader(false);
        if (res.status) {
          console.log(dateObj);
          adminjobList.splice(
            adminjobList.findIndex((a) => a._id === id),
            1
          );

          props.toaster({ type: "success", message: res.data.message });
          setAdminjobList(adminjobList);
          setAlljobs(adminjobList);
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

  const assignedUser = (item) => {
    getCleaners(item);
  };

  function ActionButton({ row }) {
    return (
      <div className="flex  items-center">
        <button
          className="bg-green-700 w-20 rounded-sm py-1 text-white text-sm mr-5"
          onClick={() => {
            setJobID(row.original._id);
            setShowForm(true);
            // router.push(`/tasks/${row.original._id}`);
            // update(row);
          }}
        >
          Update
        </button>
        <button
          className="bg-red-700 w-20 rounded-sm py-1 text-white text-sm"
          onClick={() => {
            deleteTask(row.original._id, row.getRowProps.index);
          }}
        >
          Delete
        </button>
      </div>
    );
  }

  const columns = React.useMemo(
    () => [
      {
        Header: "ID",
        Cell: indexID,
      },
      {
        Header: "Title",
        accessor: "title",
      },
      {
        Header: "Action",
        Cell: ActionButton,
      },
    ],
    []
  );

  const handleClose = () => {
    setOpenDialog(false);
  };

  const handleDialogClose = () => {
    setOpen(false);
  };

  const overRideJob = () => {
    if (singleBook?.invites?.length >= 1) {
      setOpen(true)
      return
    }
    assignJob();
  }

  return (
    <div className="min-h-screen  md:-mt-16 overflow-x-auto bg-white pt-20 ">


      {/* <div className="pt-20 px-5 ">
        {showForm && (
          <CreateTask
            {...props}
            router={router}
            setShowForm={setShowForm}
            getJobs={getJobs}
            jobId={jobID}
            updateTask={updateTask}
            repeat={repeat}
          />
        )}
        <div
          className={`grid ${
            !showForm ? "md:grid-cols-2 " : "md:grid-cols-1"
          } mt-3 items-start`}
        >
          {!showForm && (
            <div className="">
              <button
                className="bg-custom-orange text-white p-2 rounded-sm w-40 "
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
                  if (!showForm) {
                    setJobID("");
                  }
                  setRepeat("Create New Task");
                  setShowForm(!showForm);
                }}
              >
                Create New Task
              </button>
            </div>
          )}
          <div className="flex justify-end">
            <button
              className={`bg-custom-orange text-white p-2 rounded-sm w-20 `}
              onClick={() => {
                getAllJobs(dateObj?.startDate, dateObj?.endDate);
              }}
            >
              Refresh
            </button>
          </div>
        </div>
      </div> */}
      <div className="flex flex-col justify-center items-center">
        <div className="flex justify-center items-center">
          <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
            Booking
          </p>
        </div>
        <div className="w-full px-5 pb-2 md:pt-0 pt-4 flex justify-end">

          <select className="p-2 border-2 border-black rounded-md"
            value={filterVal}
            onChange={filter}
          >
            <option value={'ALL'}>ALL</option>
            <option value={'ADN'}>ADN</option>
            <option value={'OVEN'}>OVEN</option>
            <option value={'COMMERCIAL'}>COMMERCIAL</option>
            <option value={'REMOVAL'}>REMOVAL</option>
          </select>
        </div>
      </div>
      <div>
        {showCal === "month" && (
          <CalendarTable
            setShowCal={setShowCal}
            getAllJobs={getAllJobs}
            data={adminjobList}
            setShowForm={setShowForm}
            setJobID={setJobID}
            deleteTask={deleteTask}
            setRepeat={setRepeat}
            {...props}
            goToTop={goToTop}
            setOpenDialog={setOpenDialog}
            date={dateObj}
            getCleaners={getCleaners}
            setAssignedUser={setAssignedUser}
            setShowStatus={setShowStatus}
            router={router}
            setIsOpen={setIsOpen}
            setSingleBook={setSingleBook}
          />
        )}
      </div>
      <div>
        {showCal === "week" && (
          <WeekDayTable
            setShowCal={setShowCal}
            getAllJobs={getAllJobs}
            data={adminjobList}
            setAdminjobList={setAdminjobList}
            setShowForm={setShowForm}
            setJobID={setJobID}
            deleteTask={deleteTask}
            setRepeat={setRepeat}
            {...props}
            goToTop={goToTop}
            setOpenDialog={setOpenDialog}
            date={dateObj}
            assignedUser={assignedUser}
            getCleaners={getCleaners}
            setAssignedUser={setAssignedUser}
            setShowStatus={setShowStatus}
            router={router}
            setIsOpen={setIsOpen}
            setSingleBook={setSingleBook}
          />
        )}
      </div>
      <div>
        {showCal === "today" && (
          <TodayTable
            setShowCal={setShowCal}
            getAllJobs={getAllJobs}
            data={adminjobList}
            setShowForm={setShowForm}
            setJobID={setJobID}
            deleteTask={deleteTask}
            setRepeat={setRepeat}
            {...props}
            goToTop={goToTop}
            setOpenDialog={setOpenDialog}
            date={dateObj}
            getCleaners={getCleaners}
            setAssignedUser={setAssignedUser}
            setShowStatus={setShowStatus}
            router={router}
            setIsOpen={setIsOpen}
            setSingleBook={setSingleBook}
          />
        )}
      </div>
      {/* <div className="px-5 overflow-visible">
        <Table columns={columns} data={jobList} />
      </div> */}



      <Dialog
        open={openImage}
        onClose={() => {
          setImage("");
          setOpenImage(false);
        }}
      >
        <div className="p-5 bg-transparent relative overflow-hidden">
          <IoCloseCircleOutline
            className="text-red-700 h-8 w-8 absolute right-2 top-2"
            onClick={() => {
              setImage("");
              setOpenImage(false);
            }}
          />
          <div className="flex flex-col  justify-center mt-5">
            <div className="md:w-auto md:h-auto w-60 h-auto relative rounded-lg">
              <img src={image} className="rounded-sm  w-full object-contain" />
            </div>
          </div>
        </div>
      </Dialog>

      <Modal
        isOpen={openDialogs}
        ariaHideApp={false}
        style={customStyles1}
        contentLabel="Example Modal"
      >
        <div className="bg-white">
          <div className="w-auto rounded-[30px]  relative">
            <div className="relative w-auto mx-auto max-w-3xl">
              <div className="rounded-md relative flex flex-col w-full bg-white outline-none focus:outline-none">
                <div className="flex items-start justify-between rounded-t">
                  <h3 className="text-2xl font-semibold text-black">
                    Assign Job
                  </h3>
                </div>

                <div className="px-0 pt-5 pb-5 bg-white relative  md:h-auto w-auto">
                  <MultiSelect
                    options={opt}
                    value={selected}
                    onChange={(text) => {
                      setSelected(text);
                    }}
                    labelledBy="Select Staff"
                    ClearSelectedIcon
                    className="!h-auto"
                  />
                </div>

                <div className="flex items-center justify-end bg-white rounded-b">
                  <button
                    className="text-custom-orange background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    type="button"
                    onClick={() => {
                      setOpenDialog(false);
                      assignJob();
                    }}
                  >
                    Assign
                  </button>
                  <button
                    className="text-custom-orange background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    type="button"
                    onClick={() => {
                      console.log("ebfffbf");
                      setOpenDialogs(false);
                    }}
                  >
                    Close
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </Modal>

      <GlobalModal small={true} isOpen={modalIsOpen} handleCloseModal={() => {
        setIsOpen(false);
        setTimeout(() => {
          setSingleBook({})
        }, 500);
      }}>
        <div className="w-full  bg-transparent">
          <div>
            <div className="flex justify-end">
              <MdOutlineCancel
                onClick={() => {
                  // setSingleBook({})
                  setIsOpen(false);
                }}
                className="text-white text-2xl	 absolute md:right-2 right-4 md:top-2 top-2"
              />
            </div>

            <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
              <p className="text-white text-xl	font-nunito font-extrabold	leading-[19px] mb-5 text-center">
                {singleBook?.name} -{" "}
                {singleBook?.active ? (
                  <span className="text-green-700">Active</span>
                ) : (
                  <span className="text-red-500 ">Canceled</span>
                )}
              </p>
              <div className="w-full grid md:grid-cols-3 grid-cols-1">
                <div>
                  <p className="text-white text-sm	md:text-base	font-nunito font-normal mb-2">
                    Name - {singleBook?.contactInfo?.name || singleBook?.booking_for?.username}
                  </p>
                  <p className="text-white text-sm	md:text-base font-normal	font-nunito">
                    Date -  {moment(singleBook?.slot?.date).format("DD MMM YY")}
                  </p>
                </div>
                <div>
                  <p className=" text-white text-sm	md:text-base font-nunito font-medium mb-2">
                    Amount -{" "}
                    <span className="text-xs font-medium text-white">
                      £{singleBook?.amount}
                    </span>
                  </p>
                  <p className="text-white text-sm	md:text-base font-normal	font-nunito">
                    Time - {singleBook?.slot?.time}
                  </p>
                </div>
                <div>
                  <a href={`tel:${singleBook?.contactInfo?.number}`} className="text-white text-sm	md:text-base	font-nunito font-medium">
                    Phone No. - {singleBook?.contactInfo?.number}
                  </a>
                  <p className="text-white text-sm	md:text-base	font-normal	font-nunito mt-2">
                    Job Location - {singleBook?.contactInfo?.address}
                  </p>
                </div>
              </div>
            </div>

            <div>

              {singleBook.active && (
                <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-5">
                  <div>
                    {/* <div>
                    <p className="text-white text-xl font-semibold py-2">Job & Details</p>
                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                      {singleBook?.name === 'Regular Cleaning' && singleBook?.services?.map((ser, i) => (
                        <div key={i}>

                          <p className="text-white md:text-base text-sm	 font-normal	font-nunito leading-sm ml-2">
                            {ser?.title}{ser?.quantity > 0 && ` - ${ser?.value * ser?.quantity} mins`}
                          </p>
                        </div>
                      ))}

                      {singleBook?.name !== 'Regular Cleaning' && singleBook?.services?.map((ser, i) => (
                        <div key={i}>
                          {i === 0 && <p className="text-black md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                            {ser?.title}
                          </p>}
                          {i !== 0 && <p className="text-black md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                            {ser?.title}{ser?.quantity > 0 ? ` - £${ser?.value * ser?.quantity}` : `- £${ser?.value}`}
                          </p>}
                        </div>
                      ))}
                    </div>
                  </div> */}

                    {/* <div>
                    <p className="text-white text-xl font-semibold py-2">Client Note</p>
                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                      {singleBook.otherInfo?.map((item, i) => (
                        <div key={i}>
                          <div className={` justify-start items-start ${!item?.value ? 'hidden' : 'flex'}`}>
                            <input className="h-5 w-5" type="checkbox" checked={item?.value} readOnly={true} />
                            <p className="text-white md:text-base	text-sm	font-normal pl-5">{`Q${i + 1}`}- {item?.title}</p>
                          </div>
                          {item?.des && <div>
                            <p className="text-white text-xl font-semibold py-2">Key Pickup Note</p>
                            <textarea className="w-full rounded-[7px] p-2 outline-none" placeholder="Description" rows="3" value={item?.des} readOnly={true}></textarea>
                          </div>}
                        </div>
                      ))}
                    </div>
                  </div> */}

                    <div>
                      <p className="text-white text-xl font-semibold py-2">Assign Job</p>
                      <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">

                        <div className="relative w-auto mx-auto max-w-3xl bg-transparent">
                          <div className="rounded-md relative flex flex-col w-full bg-transparent outline-none focus:outline-none">
                            <div className="px-0  relative  md:h-auto w-auto">
                              <Select
                                options={opt}
                                value={selected}
                                isSearchable={true}
                                isMulti={true}
                                onChange={(text) => {
                                  setSelected(text);
                                  console.log(text);
                                }}
                                labelledBy="Select Staff"
                                ClearSelectedIcon
                                className="!h-auto"
                              />
                            </div>

                            <div className="flex items-center justify-end rounded-b">
                              <button
                                className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2 mb-2"
                                type="button"
                                onClick={() => {
                                  assignJob();
                                  setOpenDialog(false);

                                }}
                              >
                                Assign
                              </button>
                            </div>
                            <Dialog
                              open={open}
                            >
                              <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                                Alert
                              </DialogTitle>
                              <DialogContent>
                                <DialogContentText>Do you want to override Job?</DialogContentText>
                              </DialogContent>
                              <DialogActions>
                                <Button autoFocus onClick={handleDialogClose}>
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() => {
                                    setOpen(false);
                                    assignJob();
                                  }}
                                >
                                  Yes
                                </Button>
                              </DialogActions>
                            </Dialog>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>

                  <div>
                    {/* <div>
                    <p className="text-white text-xl font-semibold py-2">Assign Job</p>
                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                      {singleBook.active && (
                        <div className="relative w-auto mx-auto max-w-3xl bg-transparent">
                          <div className="rounded-md relative flex flex-col w-full bg-transparent outline-none focus:outline-none">
                            {
                              <div className="px-0  relative  md:h-auto w-auto">
                                <Select
                                  options={opt}
                                  value={selected}
                                  isSearchable={true}
                                  isMulti={true}
                                  onChange={(text) => {
                                    setSelected(text);
                                    console.log(text);
                                  }}
                                  labelledBy="Select Staff"
                                  ClearSelectedIcon
                                  className="!h-auto"
                                />
                              </div>
                            }

                            <div className="flex items-center justify-end rounded-b">
                              <button
                                className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2 mb-2"
                                type="button"
                                onClick={() => {
                                  assignJob();
                                  setOpenDialog(false);

                                }}
                              >
                                Assign
                              </button>
                            </div>
                            <Dialog
                              open={open}
                            >
                              <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                                Alert
                              </DialogTitle>
                              <DialogContent>
                                <DialogContentText>Do you want to override Job?</DialogContentText>
                              </DialogContent>
                              <DialogActions>
                                <Button autoFocus onClick={handleDialogClose}>
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() => {
                                    setOpen(false);
                                    assignJob();
                                  }}
                                >
                                  Yes
                                </Button>
                              </DialogActions>
                            </Dialog>
                          </div>
                        </div>
                      )}
                    </div>
                  </div> */}

                    <div>
                      <p className="text-white text-xl font-semibold py-2">Invited user</p>
                      {singleBook.active && (
                        <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                          {singleBook?.invites?.map((item, i) => (
                            <div key={i}>
                              <div className="grid grid-cols-2">
                                <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                  {i + 1}. {item?.invited?.username}
                                </p>

                                <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                  {item?.status}
                                </p>
                              </div>
                              {item?.after && item?.before && (
                                <div className="grid grid-cols-2">
                                  <div>
                                    <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                      Before
                                    </p>
                                    <img
                                      onClick={() => {
                                        setImage(item.before);
                                        setOpenImage(true);
                                      }}
                                      src={item.before}
                                      className="h-40 w-40 rounded-md object-cover"
                                    />
                                  </div>

                                  <div>
                                    <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                      After
                                    </p>
                                    <img
                                      onClick={() => {
                                        setImage(item.after);
                                        setOpenImage(true);
                                      }}
                                      src={item.after}
                                      className="h-40 w-40 rounded-md object-cover"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* <div>
                    <p className="text-white text-xl font-semibold py-2">Note</p>
                    {singleBook.active && (
                      <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                        <div>

                          <textarea className="w-full rounded-[7px] p-2 outline-none" placeholder="Description" rows="3" value={singleBook?.contactInfo?.comment} readOnly={true}></textarea>
                        </div>
                      </div>
                    )}
                  </div> */}


                  </div>

                </div>
              )}

              <div className="flex justify-center items-center pt-6">
                <button
                  onClick={() => { setIsOpen(false); router.push(`/jobs-details?id=${singleBook?._id}`) }}
                  className="text-white bg-custom-orange rounded-md  text-md  w-28 h-8 mt-2 ml-2">
                  Jobs Details
                </button>
                {singleBook?.active && (
                  <button
                    onClick={() => adminReject(false)}
                    className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2">
                    Cancel
                  </button>
                )}
                {!singleBook?.active && (
                  <button
                    onClick={() => adminReject(true)}
                    className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2">
                    Active
                  </button>
                )}
                <button
                  onClick={adminDelete}
                  className="text-white bg-red-600 rounded-md  text-md  w-24 h-8 mt-2 ml-2">
                  Delete
                </button>
              </div>
            </div>



          </div>
        </div>
      </GlobalModal>

      {/* { ? (modalIsOpen
        <>
     
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative  my-6 mx-auto max-w-3xl md:w-1/2 w-full md:p-0 p-5">
              <div className="px-5 pb-5 md:pt-10  border-0 rounded-md shadow-lg relative flex flex-col w-full bg-dark-blue outline-none focus:outline-none">
                <div className="w-full  bg-transparent">
                  <div>
                    <div className="flex justify-end">
                      <MdOutlineCancel
                        onClick={() => {
                          setSingleBook({})
                          setIsOpen(false);
                        }}
                        className="text-custom-orange text-2xl	 absolute md:right-2 -right-4 md:top-2 -top-4"
                      />
                    </div>
                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                      <p className="text-white text-xl	font-nunito font-extrabold	leading-[19px] mb-5 text-center">
                        {singleBook?.name} -{" "}
                        {singleBook?.active ? (
                          <span className="text-green-700">Active</span>
                        ) : (
                          <span className="text-red-500 ">Canceled</span>
                        )}
                      </p>
                      <div className="w-full grid grid-cols-3">
                        <div>
                          <p className="text-white text-sm	md:text-base	font-nunito font-normal mb-2">
                            Name - {singleBook?.contactInfo?.name || singleBook?.booking_for?.username}
                          </p>
                          <p className="text-white text-sm	md:text-base font-normal	font-nunito">
                            Date -  {moment(singleBook?.slot?.date).format("DD MMM YY")}
                          </p>
                        </div>
                        <div>
                          <p className=" text-white text-sm	md:text-base font-nunito font-medium mb-2">
                            Amount -{" "}
                            <span className="text-xs font-medium text-white">
                              £{singleBook?.amount}
                            </span>
                          </p>
                          <p className="text-white text-sm	md:text-base font-normal	font-nunito">
                            Time - {singleBook?.slot?.time}
                          </p>
                        </div>
                        <div>
                          <a href={`tel:${singleBook?.contactInfo?.number}`} className="text-white text-sm	md:text-base	font-nunito font-medium">
                            Phone No. - {singleBook?.contactInfo?.number}
                          </a>
                          <p className="text-white text-sm	md:text-base	font-normal	font-nunito mt-2">
                            Job Location - {singleBook?.location}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>

                      <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-5">
                        <div>
                          <div>
                            <p className="text-white text-xl font-semibold py-2">Job & Details</p>
                            <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                              {singleBook?.name === 'Regular Cleaning' && singleBook?.services?.map((ser, i) => (
                                <div key={i}>

                                  <p className="text-white md:text-base text-sm	 font-normal	font-nunito leading-sm ml-2">
                                    {ser?.title}{ser?.quantity > 0 && ` - ${ser?.value * ser?.quantity} mins`}
                                  </p>
                                </div>
                              ))}

                              {singleBook?.name !== 'Regular Cleaning' && singleBook?.services?.map((ser, i) => (
                                <div key={i}>
                                  {i === 0 && <p className="text-black md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                    {ser?.title}
                                  </p>}
                                  {i !== 0 && <p className="text-black md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                    {ser?.title}{ser?.quantity > 0 ? ` - £${ser?.value * ser?.quantity}` : `- £${ser?.value}`}
                                  </p>}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-white text-xl font-semibold py-2">Client Note</p>
                            <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                              {singleBook.otherInfo?.map((item, i) => (
                                <div key={i}>
                                  <div className={` justify-start items-start ${!item?.value ? 'hidden' : 'flex'}`}>
                                    <input className="h-5 w-5" type="checkbox" checked={item?.value} readOnly={true} />
                                    <p className="text-white md:text-base	text-sm	font-normal pl-5">{`Q${i + 1}`}- {item?.title}</p>
                                  </div>
                                  {item?.des && <div>
                                    <p className="text-white text-xl font-semibold py-2">Key Pickup Note</p>
                                    <textarea className="w-full rounded-[7px] p-2 outline-none" placeholder="Description" rows="3" value={item?.des} readOnly={true}></textarea>
                                  </div>}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div>
                            <p className="text-white text-xl font-semibold py-2">Assign Job</p>
                            <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                              {singleBook.active && (
                                <div className="relative w-auto mx-auto max-w-3xl bg-transparent">
                                  <div className="rounded-md relative flex flex-col w-full bg-transparent outline-none focus:outline-none">
                                    {
                                      <div className="px-0  relative  md:h-auto w-auto">
                                        <Select
                                          options={opt}
                                          value={selected}
                                          isSearchable={true}
                                          isMulti={true}
                                          onChange={(text) => {
                                            setSelected(text);
                                            console.log(text);
                                          }}
                                          labelledBy="Select Staff"
                                          ClearSelectedIcon
                                          className="!h-auto"
                                        />
                                      </div>
                                    }

                                    <div className="flex items-center justify-end rounded-b">
                                      <button
                                        className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2 mb-2"
                                        type="button"
                                        onClick={() => {
                                          assignJob();
                                          setOpenDialog(false);

                                        }}
                                      >
                                        Assign
                                      </button>
                                    </div>
                                    <Dialog
                                      open={open}
                                    >
                                      <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                                        Alert
                                      </DialogTitle>
                                      <DialogContent>
                                        <DialogContentText>Do you want to override Job?</DialogContentText>
                                      </DialogContent>
                                      <DialogActions>
                                        <Button autoFocus onClick={handleDialogClose}>
                                          Cancel
                                        </Button>
                                        <Button
                                          onClick={() => {
                                            setOpen(false);
                                            assignJob();
                                          }}
                                        >
                                          Yes
                                        </Button>
                                      </DialogActions>
                                    </Dialog>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div>
                            <p className="text-white text-xl font-semibold py-2">Invited user</p>
                            {singleBook.active && (
                              <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                                {singleBook?.invites?.map((item, i) => (
                                  <div key={i}>
                                    <div className="grid grid-cols-2">
                                      <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                        {i + 1}. {item?.invited?.username}
                                      </p>

                                      <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                        {item?.status}
                                      </p>
                                    </div>
                                    {item?.after && item?.before && (
                                      <div className="grid grid-cols-2">
                                        <div>
                                          <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                            Before
                                          </p>
                                          <img
                                            onClick={() => {
                                              setImage(item.before);
                                              setOpenImage(true);
                                            }}
                                            src={item.before}
                                            className="h-40 w-40 rounded-md object-cover"
                                          />
                                        </div>

                                        <div>
                                          <p className="text-white md:text-base text-sm	 font-semibold	font-nunito leading-sm ml-2">
                                            After
                                          </p>
                                          <img
                                            onClick={() => {
                                              setImage(item.after);
                                              setOpenImage(true);
                                            }}
                                            src={item.after}
                                            className="h-40 w-40 rounded-md object-cover"
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <div>
                            <p className="text-white text-xl font-semibold py-2">Note</p>
                            {singleBook.active && (
                              <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                                <div>
                                
                                  <textarea className="w-full rounded-[7px] p-2 outline-none" placeholder="Description" rows="3" value={singleBook?.contactInfo?.comment} readOnly={true}></textarea>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex justify-center items-center pt-6">
                            {singleBook?.active && (
                              <button
                                onClick={adminReject}
                                className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2"
                              >

                                Cancel
                              </button>
                            )}
                            <button
                              onClick={adminDelete}
                              className="text-white bg-red-600 rounded-md  text-md  w-24 h-8 mt-2 ml-2"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>



                  </div>
                </div>
              </div>
            </div>
          </div>
     
        </>
      ) : null} */}

    </div>
  );
};

export default Task;
