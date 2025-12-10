/* eslint-disable react-hooks/exhaustive-deps */
import { DoughnutChart } from "../src/components/daughnutChart";
import { LineChart } from "../src/components/lineChart";
import { StockBarChart } from "../src/components/stackedBarChar";
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import moment from "moment";
import DateTimeRangeContainer from "react-advanced-datetimerange-picker";

const Statistics = (props) => {
  const { user, organization } = props;
  const router = useRouter();
  const [stockBar, setStockBar] = useState();
  const [bar, setBar] = useState();
  const [line, setLine] = useState();
  const [orgId, setOrgId] = useState("");
  const [daughNut, setDaughNut] = useState();
  const [types, setTypes] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showDate, setShowDate] = useState(false);
  console.log(props);
  const [jobInfo, setJobInfo] = useState({
    startDate: moment(new Date()).format("YYYY-MM-DD"),
    endDate: moment(
      new Date(new Date().setDate(new Date().getDate() + 1))
    ).format("YYYY-MM-DD"),
  });

  let startt = moment(new Date());
  let ends = moment(new Date());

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
    format: "YYYY-MM-DD",
    sundayFirst: false,
  };
  useEffect(() => {
    var curr = new Date(); // get current date
    var first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week
    var last = first + 7; // last day is the first day + 6

    var firstday = moment(
      new Date(curr.setDate(first + 1)).toUTCString()
    ).format("YYYY-MM-DD");
    var lastday = moment(new Date(curr.setDate(last)).toUTCString()).format(
      "YYYY-MM-DD"
    );
    console.log("firstday", firstday);
    console.log("lastday", lastday);
    const currDate = new Date().getTime();
    const lastWDate = moment(
      new Date(currDate - 7 * 60 * 60 * 24 * 1000)
    ).format("YYYY-MM-DD");
    console.log(lastWDate);
    if (organization._id !== undefined) {
      setOrgId(organization._id);
      getline(
        `admin/stats/1/${organization._id}/AGGREGATE?startDate=${firstday}&endDate=${lastday}`
      );
      getStockBar(
        `admin/stats/3/${organization._id}/AGGREGATE?startDate=${firstday}&endDate=${lastday}`
      );
      getDaughNut(
        `admin/stats/4/${organization._id}?startDate=${firstday}&endDate=${lastday}`
      );
    } else if (user?.isOrganization) {
      setOrgId(user?._id || user?.id);
      getline(
        `admin/stats/1/${
          user?._id || user?.id
        }/AGGREGATE?startDate=${firstday}&endDate=${lastday}`
      );
      getStockBar(
        `admin/stats/3/${
          user?._id || user?.id
        }/AGGREGATE?startDate=${firstday}&endDate=${lastday}`
      );
      getDaughNut(
        `admin/stats/4/${
          user?._id || user?.id
        }?startDate=${firstday}&endDate=${lastday}`
      );
    }
  }, [organization]);

  const changeType = (view) => {
    getline(`admin/stats/1/${orgId}/${view}`);
    getStockBar(`admin/stats/3/${orgId}/${view}`);
    getDaughNut(`admin/stats/4/${orgId}`);
  };

  let applyCallback = async (startDate, endDate) => {
    console.log(startDate._d, endDate._d);

    setJobInfo({
      startDate: moment(startDate._d).format("YYYY-MM-DD"),
      endDate: moment(endDate._d).format("YYYY-MM-DD"),
    });
    setstart(startDate);
    setend(endDate);
  };

  const getline = (url) => {
    props.loader(true);
    Api("GET", url, "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setLine(res.data);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };

  const getBar = (url) => {
    props.loader(true);
    Api("GET", url, "", router).then(
      async (res) => {
        props.loader(false);
        console.log(res);
        if (res?.status) {
          setBar(res.data);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };

  const getStockBar = (url) => {
    props.loader(true);
    Api("GET", url, "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setStockBar(res.data);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };

  const getDaughNut = (url) => {
    props.loader(true);
    Api("GET", url, "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setDaughNut(res.data);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };

  return (
    <div className="min-h-screen bg-black md:p-5 p-3  pt-16 md:mt-0 pb-10">
      {showForm && (
        <div className="h-auto">
          <div className=" pb-5">
            <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-3 rounded-sm  border-t-4 border-red-700 ">
              <div>
                <p className="text-white font-bold md:text-3xl text-lg">
                  Select Report Period
                </p>
              </div>
            </div>

            <div className=" border-2 border-red-700 rounded-sm p-5">
              <div className="grid  grid-cols-1 items-start">
                <div className="grid grid-cols-1 ">
                  <p className="text-white text-lg font-semibold">
                    {"Start Date - End Date"}
                  </p>
                  <DateTimeRangeContainer
                    className="cal"
                    ranges={ranges}
                    start={start}
                    end={end}
                    local={local}
                    applyCallback={applyCallback}
                    smartMode
                    // noMobileMode
                  >
                    <input
                      id="formControlsTextB"
                      type="text"
                      label="Text"
                      value={jobInfo?.startDate + "  ~  " + jobInfo?.endDate}
                      onChange={() => {}}
                      placeholder="Enter text"
                      className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-1.5  w-full"
                    />
                  </DateTimeRangeContainer>
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <button
                  className="text-white bg-red-700 rounded-sm  text-md py-21 w-36 h-10"
                  onClick={() => {
                    console.log("======================>", orgId);
                    setShowForm(false);
                    setShowDate(true);
                    getline(
                      `admin/stats/1/${orgId}/${types}?startDate=${jobInfo?.startDate}&endDate=${jobInfo?.endDate}`
                    );
                    getStockBar(
                      `admin/stats/3/${orgId}/${types}?startDate=${jobInfo?.startDate}&endDate=${jobInfo?.endDate}`
                    );
                    getDaughNut(
                      `admin/stats/4/${orgId}?startDate=${jobInfo?.startDate.toString()}&endDate=${jobInfo?.endDate.toString()}`
                    );
                  }}
                >
                  Query
                </button>
                <button
                  className="text-white bg-red-700 rounded-sm  text-md py-21 w-36 h-10"
                  onClick={() => {
                    setShowForm(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between w-full md:col-span-1 col-span-2 mb-2">
        <div>
          {!showForm && (
            <button
              className={`text-white px-3 md:h-10 h-7 hover:bg-red-700 md:text-md f10 border-2 border-red-700 `}
              onClick={() => {
                setShowForm(true);
              }}
            >
              Enter Report Period
            </button>
          )}
        </div>
        <div>
          <p className="text-white">{showDate}</p>
        </div>
        <div className="flex md:h-10 h-7  rounded-sm items-center justify-center   bg-black">
          <button
            className={`text-white px-3 md:h-10 h-7 hover:bg-red-700 md:text-md f10 border-2 border-red-700 ${
              types === "AGGREGATE" && "bg-red-700 border-red-700"
            }`}
            onClick={() => {
              setShowDate(false);
              setTypes("AGGREGATE");
              changeType("AGGREGATE");
            }}
          >
            Aggregate view
          </button>

          <button
            className={`text-white px-3 md:h-10 h-7 hover:bg-red-700 md:text-md f10 border-2 border-red-700 ml-2 ${
              types === "MONTHLY" && "bg-red-700 border-red-700"
            }`}
            onClick={() => {
              setShowDate(false);
              setTypes("MONTHLY");
              changeType("MONTHLY");
            }}
          >
            Month view
          </button>

          <button
            className={`text-white px-3 md:h-10 h-7 hover:bg-red-700 md:text-md f10 border-2 border-red-700 ml-2 ${
              types === "DAILY" && "bg-red-700 border-red-700"
            }`}
            onClick={() => {
              setShowDate(false);
              setTypes("DAILY");
              changeType("DAILY");
            }}
          >
            Daily view
          </button>
        </div>
      </div>
      <div className="bg-white rounded-md max-h-80">
        <LineChart data={line} />
      </div>
      <div className="bg-white rounded-md max-h-80 mt-5">
        <StockBarChart stockBar={stockBar} />
      </div>
      <div className="  max-h-96 mt-5 ">
        <div className="bg-white rounded-md pb-5">
          <p className="text-center py-4 font-semibold text-sm text-gray-700">
            {daughNut?.message}
          </p>
          <DoughnutChart daughNut={daughNut} />
        </div>
      </div>
    </div>
  );
};

export default Statistics;
