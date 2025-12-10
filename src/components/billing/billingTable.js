/* eslint-disable react-hooks/exhaustive-deps */
import Table from "../../../src/components/table"; // new
import React, { useMemo } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { RiDeleteBinFill } from "react-icons/ri";

const BillingTable = (props) => {
  const columns = useMemo(
    () => [
      {
        Header: "Invoice ID",
        accessor: "_id",
      },
      {
        Header: "Client Name",
        accessor: "name",
      },
      {
        Header: "Start Date & time",
        accessor: "startDate",
      },
      {
        Header: "End Date & Time",
        accessor: "endDate",
      },
      {
        Header: "Amount",
        accessor: "amount",
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: amountSection,
      },
      {
        Header: "Action",
        Cell: ActionSection,
      },
    ],
    []
  );

  function amountSection({ value }) {
    return (
      <div className="flex">
        {/* <p>${value.amt}</p> */}
        <p
          className={`rounded-md py-1 px-2 w-20 text-center capitalize ${
            value === "paid" ? "bg-green-700" : "bg-red-700"
          }`}
        >
          {value === "paid" ? value : "Pending"}
        </p>
      </div>
    );
  }

  function ActionSection({ row }) {
    return (
      <div className="flex ">
        <div
          className="h-7 w-9 bg-white rounded-sm  flex justify-center items-center"
          onClick={() => {
            props.setBillId(row.original._id);
          }}
        >
          <IoEyeSharp className="text-red-700 h-4 w-4 " />
        </div>
        <div
          className="h-7 w-9 bg-red-700 rounded-sm ml-2 flex justify-center items-center"
          onClick={() => {
            props.deleteInvoice(row.original._id);
          }}
        >
          <RiDeleteBinFill className="text-white h-4 w-4 " />
        </div>
      </div>
    );
  }
  return <Table columns={columns} data={props.data} />;
};
export default BillingTable;
