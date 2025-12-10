import React, { useEffect, useState, useMemo } from "react";
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import Table from "../src/components/get-in-touch/customTableAct";
import ReportsTable from "../src/components/reports/reportsTable";

function Reports(props) {
  const router = useRouter();
  const [GetInTouchData, setGetInTouchData] = useState([]);

  useEffect(() => {
    getReports();
  }, []);

  const columns = useMemo(
    () => [
      {
        Header: "Activity",
        Cell: ReportsMainList
        // Cell: ReportsTable,
      },
    ],
    []
  );

  function ReportsMainList({ row }) {
    return <ReportsTable row={row} {...props} getReports={getReports} router={router} />
  }

  const getReports = () => {
    props.loader(true);
    Api("get", "user/getreport", "", router).then(
      (res) => {
        console.log("res================>", res.data.incident);
        props.loader(false);

        if (res?.status) {
          setGetInTouchData(res?.data.incident);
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
    <div className="w-full mx-auto max-w-6xl overflow-x-auto md:pt-5 pt-20 bg-white">
      <div className="flex justify-center items-center">
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito md:mb-10">
          Reports
        </p>
      </div>
      <div className=" rounded-sm  ">
        <Table columns={columns} data={GetInTouchData} />
      </div>
    </div>
  );
}

export default Reports;
