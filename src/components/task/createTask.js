/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-unknown-property */
import { useState, useEffect } from "react";
import { Api } from "../../services/service";
import { checkForEmptyKeys } from "../../services/InputsNullChecker";
import LocationDropdown from "../LocationDropdown";
// import { useRouter } from "next/router";
// import Constants from "../../src/services/constant";
import moment from "moment";
import { MultiSelect } from "react-multi-select-component";
// import { CalendarPicker, RangePicker } from "react-minimal-datetime-range";
// import "react-minimal-datetime-range/lib/react-minimal-datetime-range.min.css";
import JobFilter from "../JobFilter";
import DateTimeRangeContainer from "react-advanced-datetimerange-picker";
import Select from "react-dropdown-select";

const options = [];

const CreateTask = (props) => {
  console.log("createprops8*****************>S", props);
  // const router = useRouter();
  const [clientlist, setClientList] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [jobInfo, setJobInfo] = useState({
    startDate: moment(new Date()).format().slice(0, 16),
    endDate: moment(new Date()).format().slice(0, 16),
    // endDate: new Date().setDate(new Date().getDate() + 1),
    // startTime: "",
    // endTime: "",
    title: "",
    location: "",
    latitude: "",
    longitude: "",
    description: "",
    jobtype: "event",
    amount: "",
    jobPerson: "",
  });
  const [publics, setPublic] = useState(false);

  const [taskList, setTaskList] = useState([]);
  const [selected, setSelected] = useState([]);
  const [opt, setOpt] = useState([]);
  const [clientOpt, setClientOpt] = useState([]);
  const [selectClient, setSelectClient] = useState([]);

  // const [newDate, setNewDate] = useState([new Date(), new Date()]);
  const [client, setClient] = useState("");
  const [pageURL, setPageURL] = useState("");
  const [isNativeShare, setNativeShare] = useState(false);
  const [value, onChange] = useState(new Date());
  const [isOrg, setIsOrg] = useState(false);

  // useEffect(() => {
  //   setPageURL(window.location.href);
  //   if (navigator.share) {
  //     setNativeShare(true);
  //   }
  // }, []);

  let now = new Date();
  let startt = moment(new Date());
  // now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0
  // setJobInfo({
  //   ...jobInfo,
  //   endDate: moment(startt).add(1, "days").subtract(1, "seconds"),
  // });

  // let ends = moment(startt).add(30, "days").subtract(1, "seconds");
  let ends = moment(new Date());
  // let ends = moment(startt).add(1, "days").subtract(1, "seconds");

  let [start, setstart] = useState(startt);
  let [end, setend] = useState(ends);

  let ranges = {
    "Today Only": [moment(start), moment(end)],
    "Yesterday Only": [
      moment(start).subtract(1, "days"),
      moment(end).subtract(1, "days"),
    ],
    "3 Days": [moment(start).subtract(3, "days"), moment(end)],
  };
  let local = {
    format: "DD-MM-YYYY HH:mm",
    sundayFirst: false,
  };
  let maxDate = moment(start).add(24, "hour");

  let applyCallback = async (startDate, endDate) => {
    console.log(startDate._d, endDate._d);

    setJobInfo({
      ...jobInfo,
      startDate: startDate._d,
      endDate: endDate._d,
      hours: parseFloat(
        await JobFilter({
          startDate: startDate._d,
          endDate: endDate._d,
        })
      ).toFixed(2),
    });
    setstart(startDate);
    setend(endDate);
  };

  const getJobHour = async (startDate, endDate) => {
    console.log(jobInfo);
    // if (!!jobInfo?.startDate && !!jobInfo?.endDate) {
    setJobInfo({
      ...jobInfo,
      hours: parseFloat(await JobFilter({ startDate, endDate })).toFixed(2),
      startDate,
      endDate,
    });
    // }
  };

  let handleSelect = (date) => {
    console.log(date); // Momentjs object
  };

  useEffect(() => {
    if (props?.organization?._id || props.user.isOrganization) {
      setIsOrg(true);
    }
    setJobInfo({
      startDate: new Date(),
      endDate: new Date(),
      // startTime: "",
      // endTime: "",
      title: "",
      location: "",
      latitude: "",
      longitude: "",
      description:
        "Resumption: Please try to arrive 10 minutes before your resumption time so you can be at your duty post on time.\n\nDress code: Clean Black suit, white shirt, black shoes, and black tie.\n\nDuties: Customer service and security service.\n\nCancellation policy: If after accepting this shift, you change your mind, please notify the Operation Manager via text (07827297538) at least 48 hours before the start of your shift, otherwise you will be fined for not complying with our cancellation policy",
      jobtype: "event",
      amount: "",
      jobPerson: "",
    });
    getConfig();
    getStaff();
    getClientList("");
  }, []);

  useEffect(() => {
    if (!!props.jobId) {
      getJobDetail(props.jobId);
    }
    return () => {
      setJobInfo({
        startDate: new Date(),
        endDate: new Date(),
        title: "",
        location: "",
        latitude: "",
        longitude: "",
        description:
          "Resumption: Please try to arrive 10 minutes before your resumption time so you can be at your duty post on time.\n\nDress code: Clean Black suit, white shirt, black shoes, and black tie.\n\nDuties: Customer service and security service.\n\nCancellation policy: If after accepting this shift, you change your mind, please notify the Operation Manager via text (07827297538) at least 48 hours before the start of your shift, otherwise you will be fined for not complying with our cancellation policy",
        jobtype: "event",
        amount: "",
        jobPerson: "",
      });
    };
  }, [props.jobId, opt]);

  useEffect(() => {
    // if (client !== "") {
    //   console.log(JSON.parse(client));
    // }
    console.log(client);
    setJobInfo({
      ...jobInfo,
      location: client?.address,
      amount: client?.rate,
      client_id: client?._id,
      description:
        "Resumption: Please try to arrive 10 minutes before your resumption time so you can be at your duty post on time.\n\nDress code: Clean Black suit, white shirt, black shoes, and black tie.\n\nDuties: Customer service and security service.\n\nCancellation policy: If after accepting this shift, you change your mind, please notify the Operation Manager via text (07827297538) at least 48 hours before the start of your shift, otherwise you will be fined for not complying with our cancellation policy",
    });
  }, [client]);

  const getClientList = (client_id) => {
    props.loader(true);
    let url = "provider/client";
    if (props?.organization?._id) {
      url = `provider/client?org_id=${props?.organization?._id}`;
    }
    Api("get", url, "", props.router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          let options = [];
          res.data.clients.forEach((ele, index) => {
            options.push({
              label: ele.fullName,
              value: ele._id,
              disabled: false,
              rate: ele.rate,
              address: ele.address,
            });
            if (res.data.clients.length === index + 1) {
              setClientOpt(options);
              console.log("opt=========>", options);
            }
          });
          if (!!client_id) {
            console.log("bjhbjhihhiohnol", client_id);
            const c = res.data.clients.find((f) => f._id === client_id);
            console.log("bjhbjhihhiohnol", c);
            setSelectClient([
              {
                label: c.fullName,
                value: c._id,
                rate: c.rate,
                disabled: false,
                address: c.address,
              },
            ]);
            // setClient(c);
          }
          setClientList(res.data.clients);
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

  const getConfig = () => {
    props.loader(true);

    Api("get", "user/config", "", props.router).then((res) => {
      console.log("res================>", res);
      props.loader(false);
      if (res.status) {
        setTaskList(res.data.title);
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  const getStaff = () => {
    props.loader(true);

    // Api("post", "user/getStaff", "", props.router).then((res) => {
    Api("post", "user/guardList", "", props.router).then((res) => {
      console.log("res================>", res);
      props.loader(false);
      if (res.status) {
        let options = [];
        res.data.guards.forEach((ele, index) => {
          options.push({
            label: ele.fullName, //username
            value: ele._id,

            // disabled: props.repeat === "Update Task" ? true : false,
          });
          if (res.data.guards.length === index + 1) {
            setOpt(options);
          }
        });
        // setTaskList(res.data.title);
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  const updateJob = () => {
    console.log(jobInfo);
    const user = localStorage.getItem("userDetail");
    console.log(user);

    let { anyEmptyInputs } = checkForEmptyKeys(jobInfo);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }
    if (jobInfo.latitude == "" || jobInfo.longitude == "") {
      props.toaster({
        type: "error",
        message: "Please select location from list",
      });
      return;
    }
    if (selectClient[0].value !== undefined) {
      if (jobInfo.amount > selectClient[0].rate) {
        props.toaster({
          type: "error",
          message: `Please enter rate same or less as client rate `,
        });
        return;
      }
    }

    if (!!user) {
      const data = {
        title: jobInfo.title,
        amount: jobInfo.amount,
        description: jobInfo.description,
        posted_by:
          props?.organization?._id !== undefined
            ? props?.organization._id
            : props.user.id,
        startDate: moment(jobInfo.startDate).format(),
        endDate: moment(jobInfo.endDate).format(),
        type: jobInfo.jobtype,
        person: jobInfo.jobPerson,
        location: [jobInfo.longitude, jobInfo.latitude],
        address: jobInfo.location,
        public: publics,
        client_id: selectClient[0]?.value,
      };
      if (!publics) {
        if (selected.length == 0) {
          setSubmitted(true);
          return;
        }
        data.staff = [];
        selected.forEach((ele) => {
          data.staff.push(ele.value);
        });
        // data.staff = selected;
      }

      console.log("data1--->", data);
      Api("put", `jobs/${props.jobId}`, data, props.router).then((res) => {
        console.log("res================>", res);
        props.loader(false);
        if (res.status) {
          props.setShowForm(false);
          props.getJobs();
          props.updateTask();
          setJobInfo({
            startDate: new Date(),
            endDate: new Date(),
            title: "",
            location: "",
            latitude: "",
            longitude: "",
            description: "",
            jobtype: "event",
            amount: "",
            jobPerson: "",
          });
        } else {
          props.toaster({ type: "error", message: res.message });
        }
      });
    }
  };

  const submit = () => {
    console.log(jobInfo);
    const user = localStorage.getItem("userDetail");
    console.log(user);

    let { anyEmptyInputs } = checkForEmptyKeys(jobInfo);
    if (anyEmptyInputs.length > 0) {
      if (jobInfo.client_id === undefined) {
      } else {
        setSubmitted(true);
        return;
      }
    }

    if (jobInfo.amount == "") {
      setSubmitted(true);
      return;
    }

    if (jobInfo.latitude == "" || jobInfo.longitude == "") {
      props.toaster({
        type: "error",
        message: "Please select location from list",
      });
      return;
    }

    if (selectClient[0].value !== undefined) {
      if (jobInfo.amount > selectClient[0].rate) {
        props.toaster({
          type: "error",
          message: `Please enter rate same or less as client rate `,
        });
        return;
      }
    }

    if (jobInfo.rate == "") {
      props.toaster({
        type: "error",
        message: "Please select the rate per hour",
      });
      return;
    }
    console.log(
      moment(new Date(jobInfo?.startDate)).format("DD/MM/YYYY"),
      moment(new Date()).format("DD/MM/YYYY")
    );
    // if (
    //   moment(new Date(jobInfo?.startDate)).format() <
    //   moment(new Date()).format()
    // ) {
    //   props.toaster({
    //     type: "error",
    //     message: `Please select valid date `,
    //   });
    //   return;
    // }

    if (!!user) {
      const data = {
        title: jobInfo.title,
        amount: jobInfo.amount,
        description: jobInfo.description,
        // client_id: jobInfo.client_id,
        client_id: selectClient[0]?.value,
        posted_by:
          props?.organization?._id !== undefined
            ? props?.organization._id
            : props.user.id,
        startDate: moment(jobInfo.startDate).format(),
        endDate: moment(jobInfo.endDate).format(),
        type: jobInfo.jobtype,
        person: jobInfo.jobPerson,
        location: [jobInfo.longitude, jobInfo.latitude],
        address: jobInfo.location,
        public: publics,
      };

      console.log("data--->", data);
      if (!publics) {
        if (selected.length == 0) {
          setSubmitted(true);
          return;
        }
        data.staff = [];
        selected.forEach((ele) => {
          data.staff.push(ele.value);
        });
        // data.staff = selected;
      }

      console.log("data1--->", data);

      Api("post", "jobs", data, props.router).then((res) => {
        console.log("res================>", res);
        props.loader(false);
        if (res.status) {
          props.setShowForm(false);
          props.getJobs();
          props.updateTask();
          setJobInfo({
            startDate: new Date(),
            endDate: new Date(),
            title: "",
            location: "",
            latitude: "",
            longitude: "",
            description: "",
            jobtype: "event",
            amount: "",
            jobPerson: "",
          });
        } else {
          props.toaster({ type: "error", message: res.message });
        }
      });
    }
  };

  const getLocationVaue = (lat, add) => {
    console.log("lat=======>", lat);
    setJobInfo({
      ...jobInfo,
      latitude: lat.lat.toString(),
      longitude: lat.lng.toString(),
      location: add,
    });
  };

  const getJobDetail = (id) => {
    console.log(id);
    props.loader(true);

    Api("get", `jobs/${id}`, "", props.router).then(async (res) => {
      console.log("res=getjob detail===============>", res);
      props.loader(false);
      if (res.status) {
        console.log(
          'res?.data?.job?.startTime.toString().split(":00.000Z")[0]=>',
          new Date(res?.data?.job?.startDate).toISOString().slice(0, 16),
          moment(new Date(res?.data?.job?.startDate)).format().slice(0, 16)
        );
        setJobInfo({
          // startDate: moment(new Date(res.data?.job?.startDate)).format(),
          // endDate: moment(new Date(res.data?.job?.endDate)).format(),
          startDate: moment(new Date(res?.data?.job?.startDate))
            .format()
            .slice(0, 16),

          endDate: moment(new Date(res?.data?.job?.endDate))
            .format()
            .slice(0, 16),

          hours: parseFloat(
            await JobFilter({
              startDate: res?.data?.job?.startDate,
              endDate: res?.data?.job?.endDate,
            })
          ).toFixed(2),

          // startTime: res?.data?.job?.startTime
          // endTime: res?.data?.job?.endTime
          title: res.data?.job?.title,
          location: res?.data?.job?.address || "",
          latitude: res.data?.job?.location?.coordinates[1],
          longitude: res.data?.job?.location?.coordinates[0],
          description: res.data?.job?.description,
          jobtype: res.data?.job?.type,
          amount: res?.data?.job?.amount?.toString(),
          jobPerson: res?.data?.job?.person.toString() || "",

          // address: res?.data?.job?.address || '',
        });

        let now = new Date(res?.data?.job?.startDate);
        let startt = moment(now);
        //  moment(
        //   new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
        // );
        let end = new Date(res?.data?.job?.endDate);
        let ends = moment(end);
        // moment(
        //   new Date(end.getFullYear(), end.getMonth(), end.getDate(), 0, 0, 0, 0)
        // );

        setstart(startt);
        setend(ends);
        console.log(now, end);
        console.log(startt, ends);
        setPublic(res?.data?.job?.public);
        if (!!res?.data?.job?.client) {
          getClientList(res?.data?.job?.client);
        }

        if (!!opt) {
          // const st = ["630391e30d23940016288197"];

          const st = res?.data?.job?.invited;
          let c = [];
          st.forEach((el, i) => {
            console.log("331", opt, el);
            const check = opt.find((v) => v.value === el._id);
            console.log("333", check);
            if (!!check) {
              c.push(check);
            }

            if (st.length === i + 1) {
              console.log("c===================================c>", c);
              setSelected(c);
            }
          });
        }
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  return (
    <div className=" bg-white md:-mt-16 overflow-x-auto">
      <div className="pt-20 pb-5">
        <div className="grid grid-cols-2 bg-custom-lightBlue md:px-5 p-3 rounded-sm  border-t-4 border-custom-blue ">
          <div>
            <p className="text-black font-bold md:text-3xl text-lg">
              {props.repeat}
            </p>
          </div>
        </div>

        <div className=" border-2 border-custom-blue rounded-sm p-5">
          <div className="grid md:grid-cols-2 grid-cols-1 items-start">
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-custom-gray text-lg font-semibold">
                Task Name
              </p>
              <select
                value={jobInfo.title}
                onChange={(text) => {
                  setJobInfo({ ...jobInfo, title: text.target.value });
                }}
                name="cars"
                className={`rounded-md border-2 border-custom-blue mt-1 outline-none ${jobInfo.title === "" ? "text-custom-gray" : "text-custom-gray"
                  }  bg-black p-2`}
              >
                <option className="text-custom-blue" value="">
                  Select Task
                </option>
                {taskList.map((item, index) => (
                  <option
                    className="text-custom-blue"
                    value={item.name}
                    key={index}
                  >
                    {item.name}
                  </option>
                ))}
              </select>
              {submitted && jobInfo.title === "" && (
                <p className="text-custom-blue mt-1">Task Name is required</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1">
              <div className="grid grid-cols-1">
                <p className="text-custom-gray text-lg font-semibold">
                  {"Start Date & Time"}
                </p>
                <input
                  value={jobInfo?.startDate}
                  onChange={(text) => {
                    setJobInfo({ ...jobInfo, startDate: text.target.value });
                    getJobHour(text.target.value, jobInfo?.endDate);
                  }}
                  type="datetime-local"
                  className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-1.5 "
                />

                {/* {submitted && jobInfo.endDate === "" && (
                <p className="text-custom-blue mt-1">
                  End Date and Time is required
                </p>
              )} */}
              </div>

              <div className="grid grid-cols-1">
                <p className="text-custom-gray text-lg font-semibold">
                  {"End Date & Time"}
                </p>
                <input
                  value={jobInfo.endDate}
                  onChange={(text) => {
                    setJobInfo({ ...jobInfo, endDate: text.target.value });
                    getJobHour(jobInfo?.startDate, text.target.value);
                  }}
                  type="datetime-local"
                  className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-1.5 "
                />

                {/* {submitted && jobInfo.endDate === "" && (
                <p className="text-custom-blue mt-1">
                  End Date and Time is required
                </p>
              )} */}
              </div>
            </div>

            {/* <div className="grid md:grid-cols-1 grid-cols-1 items-start">
              <div className="grid grid-cols-1 ">
                <p className="text-white text-lg font-semibold">
                  {"Start Date & Time - End Date & Time"}
                </p>
                <DateTimeRangeContainer
                  ranges={ranges}
                  start={start}
                  end={end}
                  local={local}
                  applyCallback={applyCallback}
                  smartMode
                  
                >
                  <input
                    id="formControlsTextB"
                    type="text"
                    label="Text"
                    value={
                      moment(jobInfo?.startDate).format("DD-MM-YYYY HH:mm") +
                      "  ~  " +
                      moment(jobInfo?.endDate).format("DD-MM-YYYY HH:mm")
                    }
                    onChange={() => {}}
                    placeholder="Enter text"
                    className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-black p-1.5  w-full"
                  />
                </DateTimeRangeContainer>
              </div>

            </div> */}
          </div>

          <div
            className={`grid ${isOrg ? "md:grid-cols-2 " : "md:grid-cols-1"
              } grid-cols-1 mt-3 items-start`}
          >
            {isOrg && (
              <div className="grid md:grid-cols-1 grid-cols-1 mt-3 items-start mr-3">
                <p className="text-custom-gray text-lg font-semibold">
                  Select Client
                </p>
                {/* <MultiSelect
                  options={clientOpt}
                  value={selectClient}
                  onChange={(text) => {
                    selectClient.forEach((e) => {
                      if (e !== text) {
                        setSelectClient(text);
                      }
                    });
                    console.log(text);
                  }}
                  labelledBy="Select Client"
                  ClearSelectedIcon
                  disabled={publics}
                  hasSelectAll={false}
                /> */}
                <Select
                  options={clientOpt}
                  values={selectClient}
                  onChange={(values) => {
                    console.log(values);
                    setSelectClient(values);
                    setJobInfo({
                      ...jobInfo,
                      location: values[0]?.address,
                    });
                  }}
                  // color="#7F1D1D"
                  className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-1.5 w-full"
                  multi={false}
                />
                {/* <select
                  value={JSON.stringify(client)}
                  onChange={(text) => {
                    console.log(text.target.value);
                    setClient(JSON.parse(text.target.value));
                  }}
                  className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-black p-2 icncolor"
                >
                  <option value="">Select client</option>
                  {clientlist.map((res) => (
                    <option value={JSON.stringify(res)} key={res._id}>
                      {res.fullName}
                    </option>
                  ))}
                </select> */}
              </div>
            )}

            <div className="grid md:grid-cols-1 grid-cols-1 mt-3 items-start">
              <p className="text-custom-gray text-lg font-semibold">Hours</p>
              <input
                readOnly
                value={jobInfo?.hours}
                onChange={(text) => {
                  setJobInfo({ ...jobInfo, hours: text.target.value });
                }}
                min="0"
                type="number"
                placeholder="00"
                className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-1.5 icncolor"
              />
              {/* {submitted && jobInfo.amount === "" && (
                <p className="text-custom-blue mt-1">Hours is required</p>
              )} */}
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 mt-3 items-start">
            <div className="grid grid-cols-1 md:mr-2 ">
              <div className="grid grid-cols-2 mb-1">
                <p className="text-white text-lg font-semibold ">
                  Select Staff
                </p>
                <div className="flex justify-end items-center md:pr-5">
                  <input
                    type="checkbox"
                    className="mr-3"
                    checked={publics}
                    onChange={(text) => {
                      console.log(text.target.checked);
                      setPublic(text.target.checked);
                    }}
                  />
                  <p className="text-black text-sm font-semibold">
                    Post for Every One
                  </p>
                </div>
              </div>
              <MultiSelect
                options={opt}
                value={selected}
                onChange={(text) => {
                  console.log(text), setSelected(text);
                }}
                labelledBy="Select Staff"
                ClearSelectedIcon
                disabled={publics}
              />
              {submitted && !publics && selected.length == 0 && (
                <p className="text-custom-blue mt-1">Staff is required</p>
              )}
            </div>

            {/* <div className="grid grid-cols-1">
              <p className="text-white text-lg font-semibold">
                {"Start Date & Time"}
              </p>
              <DateTimePicker
                onChange={onChange}
                value={value}
                format="y-MM-dd h:mm a"
              />
              {submitted && jobInfo.endDate === "" && (
                <p className="text-custom-blue mt-1">
                  Start Date and Time is required
                </p>
              )}
            </div> */}

            <div className="grid grid-cols-1 ">
              <p className="text-custom-gray text-lg font-semibold">
                Rate per hour
              </p>
              <input
                value={jobInfo.amount}
                onChange={(text) => {
                  setJobInfo({ ...jobInfo, amount: text.target.value });
                }}
                min="0"
                type="number"
                placeholder="£ 00"
                className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-2 icncolor"
              />
              {submitted && jobInfo.amount === "" && (
                <p className="text-custom-blue mt-1">Amount is required</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 mt-3 items-start">
            <div className="grid grid-cols-1  items-start">
              <div className="grid grid-cols-1 md:mr-2">
                <p className="text-custom-gray text-lg font-semibold">
                  Number of Staff
                </p>
                <input
                  value={jobInfo.jobPerson}
                  onChange={(text) => {
                    setJobInfo({ ...jobInfo, jobPerson: text.target.value });
                  }}
                  min="0"
                  type="number"
                  placeholder="00"
                  className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-2 icncolor"
                />
                {submitted && jobInfo.jobPerson === "" && (
                  <p className="text-custom-blue mt-1">No.Staff is required</p>
                )}
              </div>
            </div>
            <LocationDropdown
              value={jobInfo.location}
              getLocationVaue={getLocationVaue}
              setJobInfo={setJobInfo}
              title="Work Location"
            />
          </div>

          <div className="grid md:grid-cols-1 grid-cols-1 mt-3 items-start">
            <p className="text-custom-gray text-lg font-semibold">
              Job Responsibility
            </p>
            <textarea
              value={jobInfo.description}
              onChange={(text) => {
                setJobInfo({ ...jobInfo, description: text.target.value });
              }}
              min="0"
              type="number"
              rows={5}
              className="rounded-md border-2 border-custom-blue mt-1 outline-none text-custom-gray bg-white p-2 icncolor"
            />
            {submitted && jobInfo.description === "" && (
              <p className="text-custom-blue mt-1">
                Job Responsibility is required
              </p>
            )}
          </div>

          <div className="flex justify-between mt-4">
            <button
              className="text-white bg-custom-blue rounded-sm  text-md py-21 w-36 h-10"
              onClick={props.repeat === "Update Task" ? updateJob : submit}
            >
              {/* {!props.repeat ? "Update" : "Create"} */}
              {props.repeat === "Create New Task" ? "Create" : props.repeat}
            </button>
            <button
              className="text-white bg-custom-blue rounded-sm  text-md py-21 w-36 h-10"
              onClick={() => {
                props.setShowForm(false);
                setJobInfo({
                  startDate: new Date(),
                  endDate: new Date(),
                  title: "",
                  location: "",
                  latitude: "",
                  longitude: "",
                  description: "",
                  jobtype: "event",
                  amount: "",
                  jobPerson: "",
                });
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
    // </html>
  );
};

export default CreateTask;
