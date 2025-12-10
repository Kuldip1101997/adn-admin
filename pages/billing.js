/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useRef, createRef } from "react";

import { useRouter } from "next/router";
import BillingTable from "../src/components/billing/billingTable";
import Bill from "../src/components/billing/billGenerate";
import { Api } from "../src/services/service";
import moment from "moment";
import ViewBill from "../src/components/billing/viewBill";
import ReactToPrint, { useReactToPrint } from "react-to-print";

const Billing = (props) => {
  const componentRef = createRef();
  const router = useRouter();
  const [type, setType] = useState("man");
  const [clientlist, setClientList] = React.useState([]);
  const [opt, setOpt] = useState([]);
  const [selected, setSelected] = useState([]);
  const [billList, setBillList] = React.useState([]);
  const [billId, setBillId] = useState();
  const [guardRange, setGuardRange] = useState({
    endDate: moment(new Date()).format("YYYY-MM-DD"),
    startDate: moment(
      new Date(new Date().getTime() - 7 * 60 * 60 * 24 * 1000)
    ).format("YYYY-MM-DD"),
  });
  const [gaurdHistory, setGuardHistory] = useState([]);
  const [exeldata, setExelData] = useState([]);

  useEffect(() => {
    getClientList();
    getBillList();
    getGuardHistory();
  }, [type]);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "JK Security | Invoice",
    copyStyles: true,
    // print: true,
    bodyClass: "bg-black",
    pageStyle: `@media print {
      .d_none{
          display: none !important;
        },
        .grid{
          display: flex !important;
        }
    }`,
  });

  const getGuardHistory = () => {
    props.loader(true);
    Api(
      "get",
      `admin/gaurdPay?startDate=${guardRange?.startDate}&endDate=${guardRange?.endDate}`,
      "",
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setGuardHistory(res.data);
          let d = [];
          res.data?.forEach((element, i) => {
            d.push({
              No: i + 1,
              "Outlet Name": element?.name,
              Wage: element?.wages,
            });
          });
          setExelData(d);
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

  const getClientList = () => {
    props.loader(true);
    Api("get", "provider/client", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          let options = [];
          res.data.clients.forEach((ele, index) => {
            options.push({
              label: ele.fullName,
              value: ele._id,
              disabled: false,
            });
            if (res.data.clients.length === index + 1) {
              setOpt(options);
              // console.log("opt=========>", options);
            }
          });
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

  const deleteInvoice = (id) => {
    props.loader(true);
    Api("delete", `admin/invoice/${id}`, "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          props.toaster({
            type: "success",
            message: "Invoice deleted successfully",
          });
          getBillList();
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

  const getBillList = () => {
    props.loader(true);
    Api("get", "admin/invoice", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          // let options = [];
          res.data.invoices.forEach((ele, index) => {
            ele.endDate = moment(ele.endDate).format("DD-MM-YYYY HH:mm:ss");
            ele.startDate = moment(ele.startDate).format("DD-MM-YYYY HH:mm:ss");
            ele.name = ele.client.fullName;

            // options.push({
            //   label: ele.fullName,
            //   value: ele._id,
            //   disabled: false,
            // });
            // if (res.data.clients.length === index + 1) {
            //   setOpt(options);
            //   console.log("opt=========>", options);
            // }
          });
          setBillList(res.data.invoices);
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

  return (
    <div className="min-h-screen bg-black md:-mt-16 overflow-x-auto">
      <div className="pt-20 ">
        {billId !== undefined && billId !== "" && (
          <div>
            <ViewBill
              {...props}
              setBillId={setBillId}
              billId={billId}
              ref={componentRef}
              handlePrint={handlePrint}
            />
          </div>
        )}
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-4 rounded-xl border-t-8 border-red-700 md:mx-5 m mx-3">
          <div>
            <p className="text-white font-bold md:text-3xl text-lg">Billing</p>
          </div>
          <div className="flex justify-end items-center">
            <div className="flex rounded-lg max-w-max bg-black">
              <button
                className={`${
                  type === "man" && "bg-red-700"
                } text-white  rounded-lg text-xs px-5 h-8`}
                onClick={() => {
                  setType("man");
                }}
              >
                Manage Invoices
              </button>
              <button
                className={`${
                  type === "gen" && "bg-red-700"
                } text-white  rounded-lg text-xs px-5 h-8`}
                onClick={() => {
                  setType("gen");
                }}
              >
                Generate Invoices
              </button>
            </div>
          </div>
        </div>

        <div className="px-5">
          {type === "man" ? (
            <>
              {/* {billList?.length > 0 && ( */}
              <BillingTable
                data={billList}
                setBillId={setBillId}
                deleteInvoice={deleteInvoice}
              />
              {/* )} */}
            </>
          ) : (
            <Bill
              opt={opt}
              selected={selected}
              setSelected={setSelected}
              guardRange={guardRange}
              setGuardRange={setGuardRange}
              getGuardHistory={getGuardHistory}
              gaurdHistory={gaurdHistory}
              router={router}
              exeldata={exeldata}
              {...props}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Billing;
