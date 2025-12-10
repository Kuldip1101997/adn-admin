/* eslint-disable react-hooks/exhaustive-deps */
import Table, { indexID } from "../../../src/components/table"; // new { indexID }
import React, { useMemo } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { RiDeleteBinFill } from "react-icons/ri";
import { MdDeleteForever, MdModeEditOutline } from "react-icons/md";

function ClientTable(props) {
  const columns = useMemo(
    () => [
      {
        Header: "ID",
        // Cell: indexID,
        accessor: "indexID",
      },
      {
        Header: "Name",
        accessor: "fullName",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Phone",
        accessor: "phoneNumber",
      },
      {
        Header: "Action",
        Cell: ActionSection,
      },
    ],
    []
  );

  function ActionSection({ row }) {
    return (
      <div className="flex ">
        <div
          className="h-7 w-9 bg-red-700 rounded-sm ml-2 flex justify-center items-center"
          onClick={() => {
            props.setClientID(row.original._id);
            props.setShowForm(true);
            props.goToTop();
          }}
        >
          <MdModeEditOutline className="text-white h-4 w-4 " />
        </div>
        <div
          className="h-7 w-9 bg-red-700 rounded-sm ml-2 flex justify-center items-center"
          onClick={() => {
            props.deleteClient(row.original._id);
          }}
        >
          <RiDeleteBinFill className="text-white h-4 w-4 " />
        </div>
      </div>
    );
  }

  function statusSection({ value }) {
    return <p className={`${"text-green-700"} text-semibold`}>Done</p>;
  }

  return <Table columns={columns} data={props.data} />;
}

export default ClientTable;
