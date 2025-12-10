/* eslint-disable react-hooks/exhaustive-deps */
import Table, { indexID } from "../../../src/components/table"; // new
import React, { useMemo, useContext } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { RiDeleteBinFill } from "react-icons/ri";
import { Context, userContext } from "../../../pages/_app";

const InvoicesList = (props) => {
  const [initial, setInitial] = useContext(Context);
  const columns = useMemo(
    () => [
      // {
      //   Header: "Select",
      //   Cell: selectSection,
      // },
      {
        Header: "No",
        Cell: indexID,
      },
      {
        Header: "Outlet Name",
        accessor: "name",
      },
      {
        Header: "Wage",
        accessor: "wages",
      },
      {
        Header: "Action",
        Cell: ActionSection,
      },
    ],
    []
  );

  function selectSection({ value }) {
    return (
      <div className="flex  items-center">
        <input type="checkbox" />
      </div>
    );
  }

  function ActionSection({ row, value }) {
    return (
      <div className="flex">
        <button
          className="bg-green-700 text-white py-1 px-2 rounded-md"
          onClick={() => {
            setInitial({
              ...indexID,
              selectedGuard: {
                id: row?.original?._id,
                startDate: props?.guardRange?.startDate,
                endDate: props?.guardRange?.endDate,
              },
            });
            props?.router.push("/guardview");
          }}
        >
          View
        </button>
      </div>
    );
  }
  return <Table columns={columns} data={props.data} refs={props.refs} />;
};
export default InvoicesList;
