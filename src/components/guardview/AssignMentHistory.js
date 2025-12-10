import React, { useState, useMemo, useEffect } from "react";
import Table, { indexID } from "../../../src/components/table"; // new
import { IoSearch, IoCalendar } from "react-icons/io5";
import moment from "moment";

const AssignMentHistory = (props) => {
  const [userInfo, setUserInfo] = useState([]);
  const [mainData, setMainData] = useState([]);

  useEffect(() => {
    let guardHistory = [];
    props?.guardHistory?.jobs.forEach((element) => {
      guardHistory.push({
        name: element?.client?.fullName,
        rate: element?.client?.rate,
        hrs: element?.job_hrs,
        wage: element?.amount,
        status: "ACCEPTED",
        date: moment(element?.startDate).format("YYYY-MM-DD"),
        assignPost: element?.address,
      });
    });
    setMainData(guardHistory);
    setUserInfo(guardHistory);
  }, [props]);

  const columns = useMemo(
    () => [
      {
        Header: "#",
        Cell: indexID,
      },
      {
        Header: "Name",
        accessor: "name",
      },
      {
        Header: "Rate",
        accessor: "rate",
      },
      {
        Header: "Hours",
        accessor: "hrs",
      },
      {
        Header: "Wage",
        accessor: "wage",
      },
      {
        Header: "Status",
        accessor: "status",
      },

      {
        Header: "Date",
        accessor: "date",
      },

      {
        Header: "Assignment Post",
        accessor: "assignPost",
      },
    ],
    []
  );

  const searchList = (value) => {
    console.log(value);
    if (value?.length > 0) {
      let filterData = mainData?.filter((f) =>
        f?.name?.toLowerCase()?.includes(value?.toLowerCase())
      );
      setUserInfo(filterData);
    } else {
      setUserInfo(mainData);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-3 rounded-xl border-t-4 border-red-700 md:mx-0  mx-3">
        <div>
          {/* <p className="text-white font-bold md:text-3xl text-lg">Guard List</p> */}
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
      <Table columns={columns} data={userInfo} />
    </div>
  );
};

export default AssignMentHistory;
