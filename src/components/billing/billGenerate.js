/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect } from "react";
import InvoicesList from "./invoiceListTable";
import { IoSearch, IoCalendar } from "react-icons/io5";
import { Api } from "../../services/service";
import { checkForEmptyKeys } from "../../services/InputsNullChecker";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { useExcelDownloder } from "react-xls";

const getData = () => {
  const data = [
    {
      id: 123456781,
      name: "Jane Cooper",
      time: "03:00 am t0 06:00 am",
      amount: { amt: 80, type: "Paid" },
      date: "23/7/2022 to 25/7/2022",
      cycle: "weekly",
    },
    {
      id: 123456781,
      name: "Jane Cooper",
      time: "03:00 am t0 06:00 am",
      amount: { amt: 20, type: "Panding" },
      date: "23/7/2022 to 25/7/2022",
      cycle: "weekly",
    },
    {
      id: 123456781,
      name: "Jane Cooper",
      time: "03:00 am t0 06:00 am",
      amount: { amt: 80, type: "Paid" },
      date: "23/7/2022 to 25/7/2022",
      cycle: "weekly",
    },
  ];
  return [...data, ...data, ...data];
};

const Bill = (props) => {
  // const data = React.useMemo(() => getData(), []);
  const [submitted, setSubmitted] = useState(false);
  const [billInfo, setBillInfo] = useState({
    start: new Date(),
    end: new Date(),
    client_id: "",
  });
  // const [data, setData] = useState({});
  const { ExcelDownloder, Type } = useExcelDownloder();

  const tableRef = useRef(null);

  let data = {
    userdata: props?.exeldata,
  };

  const submit = () => {
    let { anyEmptyInputs } = checkForEmptyKeys(billInfo);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }

    Api("post", "admin/invoice", billInfo, props.router).then((res) => {
      console.log("res================>", res);
      props.loader(false);
      if (res.status) {
        if (res.data.invoice) {
          props.toaster({ type: "success", message: "Invoice generated" });
          setBillInfo({
            start: new Date(),
            end: new Date(),
            client_id: "",
          });
        } else {
          if (!res.data.invoice) {
            props.toaster({ type: "error", message: res.data.message });
          }
        }
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  return (
    <div>
      <div className="border-2 border-red-700 rounded-lg p-5">
        <div className="grid grid-cols-1">
          <p className="text-white text-lg font-semibold">Select Client</p>
          <select
            value={billInfo.client_id}
            onChange={(text) => {
              setBillInfo({ ...billInfo, client_id: text.target.value });
            }}
            className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black  p-1.5 "
          >
            <option value="">Select client</option>
            {props.opt.map((res) => (
              <option value={res.value} key={res.value}>
                {res.label}
              </option>
            ))}
          </select>
          {submitted && billInfo.client_id === "" && (
            <p className="text-red-700 mt-1">End date is required</p>
          )}
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 items-start">
          <div className="grid grid-cols-1 md:mr-2 ">
            <p className="text-white text-lg font-semibold mt-2">Start Date</p>
            <input
              value={billInfo.start}
              onChange={(text) => {
                setBillInfo({ ...billInfo, start: text.target.value });
              }}
              type="date"
              className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-1.5 "
            />
            {submitted && billInfo.start === "" && (
              <p className="text-red-700 mt-1">End date is required</p>
            )}
          </div>
          <div className="grid grid-cols-1">
            <p className="text-white text-lg font-semibold mt-2">End Date</p>
            <input
              value={billInfo.end}
              onChange={(text) => {
                setBillInfo({ ...billInfo, end: text.target.value });
              }}
              type="date"
              className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black  p-1.5 "
            />
            {submitted && billInfo.end === "" && (
              <p className="text-red-700 mt-1">End date is required</p>
            )}
          </div>
        </div>
        <div className="flex mt-5 justify-end">
          <button
            className="bg-green-700 text-white py-1 px-2 rounded-md"
            onClick={submit}
          >
            Generate Invoices
          </button>
          <button
            className="bg-white text-red-700 py-1 px-3 rounded-md ml-2"
            onClick={() => {
              setBillInfo({
                start: new Date(),
                end: new Date(),
                client_id: "",
              });
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="border-2 border-red-700 rounded-lg p-5">
          <p className="text-white text-lg font-bold">
            Customers serviced by invoice amount from{" "}
            {props?.guardRange?.startDate} to {props?.guardRange?.endDate}
          </p>

          <div className="flex justify-end">
            {/* <button className="bg-red-700 text-white py-1 px-3 rounded-md ml-2">
                Print
              </button> */}

            <ExcelDownloder
              data={data}
              filename={"book"}
              type={Type.Button} // or type={'button'}
            >
              <button className="bg-red-700 text-white py-1 px-3 rounded-md ml-2">
                Excel
              </button>
            </ExcelDownloder>

            {/* <button className="bg-red-700 text-white py-1 px-3 rounded-md ml-2">
                CVF
              </button>
              <button className="bg-red-700 text-white py-1 px-3 rounded-md ml-2">
                PDF
              </button> */}
          </div>
          {/* </div> */}
          <div className=" grid md:grid-cols-2 grid-cols-1  mt-5">
            <div className="grid grid-cols-1 md:mr-2 ">
              <p className="text-white text-lg font-semibold mt-2">
                Start Date
              </p>
              <input
                value={props?.guardRange?.startDate}
                onChange={(text) => {
                  props.setGuardRange({
                    ...props?.guardRange,
                    startDate: text.target.value,
                  });
                }}
                type="date"
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-1.5 "
              />
              {/* {submitted && billInfo.start === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )} */}
            </div>
            <div className="grid grid-cols-1">
              <p className="text-white text-lg font-semibold mt-2">End Date</p>
              <input
                value={props?.guardRange?.endDate}
                onChange={(text) => {
                  props.setGuardRange({
                    ...props?.guardRange,
                    endDate: text.target.value,
                  });
                }}
                type="date"
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black  p-1.5 "
              />
              {/* {submitted && billInfo.end === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )} */}
            </div>
            {/* <div className="flex items-center ">
              <div className="h-10 w-10 bg-red-700 rounded-md ml-3 flex justify-center items-center">
                <IoSearch className="text-white text-xl" />
              </div>
              <input className="  rounded-md border-2 border-red-900 outline-none ml-2 text-white bg-black w-full p-1.5 " />
            </div> */}
          </div>
          {/* <div className=" flex justify-end  mt-5">
            <button className="bg-green-700 text-white py-1 px-2 rounded-md">
              Generate Selected Invoices
            </button>
          </div> */}
          <div className=" flex justify-end  mt-5">
            <button
              className="bg-green-700 text-white py-1 px-2 rounded-md"
              onClick={() => props?.getGuardHistory()}
            >
              Search
            </button>
          </div>
        </div>
        <InvoicesList data={props?.gaurdHistory} {...props} refs={tableRef} />
        {/* <InvoicesList data={data} /> */}
      </div>
    </div>
  );
};

export default Bill;
