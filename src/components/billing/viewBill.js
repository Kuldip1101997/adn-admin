/* eslint-disable react/display-name */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Api } from "../../services/service";
import { useRouter } from "next/router";
import JobTable from "./jobTable";
import moment from "moment";
import { AiFillCloseSquare } from "react-icons/ai";
import { BiRefresh } from "react-icons/bi";

const ViewBill = React.forwardRef((props, ref) => {
  const { billId, setBillId } = props;
  const router = useRouter();
  const [jobList, setJoblist] = useState([]);
  const [bill, setBill] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (billId !== undefined && billId !== "") {
      getInvoice();
    }
  }, [billId]);

  const submit = () => {
    const data = {
      start: bill?.startDate,
      end: bill?.endDate,
      client_id: bill?.client?._id,
      timestamp: moment(),
      invoiceID: bill?._id,
    };

    Api("post", "admin/invoice", data, router).then((res) => {
      console.log("res================>", res);
      props.loader(false);
      if (res.status) {
        props.toaster({ type: "success", message: "Invoice Updated" });
        getInvoice();
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  const getInvoice = () => {
    props.loader(true);
    Api("get", `admin/invoice/${billId}`, "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setBill({
            ...res.data.invoices[0],
            vat: (res.data.invoices[0].amount / 100) * 20,
            total:
              (res.data.invoices[0].amount / 100) * 20 +
              res.data.invoices[0].amount,
          });
          setNote(res?.data?.invoices[0]?.note || "");
          setJoblist(res.data.invoices[0].jobDetails);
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

  const updateStatus = () => {
    props.loader(true);

    Api(
      "patch",
      `admin/invoice/${billId}/status`,
      { status: "paid" },
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          props.toaster({ type: "success", message: res?.data?.message });
          setBill({
            ...bill,
            status: "paid",
          });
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

  const createContext = () => {
    props.loader(true);

    Api("post", `admin/invoice/note/${billId}`, { note }, router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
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
  };

  return (
    <div className="m-5" ref={ref}>
      <div className="flex justify-end items-center d_none">
        <BiRefresh
          className="bg-red-700 text-white text-3xl mr-2 rounded-sm"
          onClick={() => {
            console.log("clicked");
            submit();
          }}
        />

        <AiFillCloseSquare
          className="text-red-700 text-4xl mr-2"
          onClick={() => {
            props.setBillId("");
          }}
        />
      </div>

      <div className="grid md:grid-cols-2 grid-cols-1 border-b-2 border-gray-700">
        <div className="grid grid-cols-1">
          <div className="py-3 w-full border-b-2 border-stone-800">
            <Image
              src="/logo.png"
              width="180"
              height="180"
              alt="icon"
              layout="fixed"
              className="my-2"
            ></Image>
          </div>
        </div>
        <div className="grid grid-cols-1">
          <div className="flex flex-col justify-start items-end p-3  ">
            <button
              className="bg-green-700 rounded-sm text-white p-1 w-28 d_none"
              onClick={updateStatus}
              disabled={bill?.status === "paid"}
            >
              {bill?.status === "paid" ? "Paid" : "Mark as paid"}
            </button>
            <p className="text-white mt-2">INVOICE NO. {bill?._id}</p>
            <p className="text-white mt-1">
              {moment(bill?.createdAt).format("DD, MMM YYYY")}
            </p>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1  mt-5">
        <div className="grid grid-cols-1">
          <div className="flex flex-col justify-start items-start p-3  ">
            <p className="text-white font-bold">Client</p>
            <p className="text-white mt-2 font-bold text-sm">
              Name:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.billingName}
              </span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Address:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.billingAddress}
              </span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Contact #:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.phoneNumber}
              </span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1">
          <div className="flex flex-col justify-start items-end p-3  ">
            <p className="text-white font-bold">Payment Details:</p>
            <p className="text-white mt-2 font-bold text-sm">
              V.A.T Reg #:{" "}
              <span className="text-neutral-500 font-normal">899525846</span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Account Name:{" "}
              <span className="text-neutral-500 font-normal">
                JK ORGANIZATION LTD
              </span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Account No:{" "}
              <span className="text-neutral-500 font-normal">41425374</span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Bank Name:{" "}
              <span className="text-neutral-500 font-normal">HSBC</span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Sort code:{" "}
              <span className="text-neutral-500 font-normal">40-06-20</span>
            </p>
          </div>
        </div>
      </div>

      <div>
        <JobTable data={jobList} />
      </div>

      <div className="grid md:grid-cols-2 grid-cols-1  mt-5">
        <div className="grid grid-cols-1">
          <div className="flex flex-col justify-start items-start p-3  ">
            <p className="text-white mt-2 font-bold text-sm">
              Address:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.billingAddress}
              </span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Phone #:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.phoneNumber}
              </span>
            </p>
            <p className="text-white mt-1 font-bold text-sm">
              Email:{" "}
              <span className="text-neutral-500 font-normal">
                {bill?.client?.email}
              </span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1">
          <div className="flex flex-col justify-start items-end p-3  ">
            <p className="text-neutral-500 font-normal text-sm  ">
              Sub - Total amount:{" "}
              <span className="text-white mt-2 font-bold ">
                £{bill?.amount}
              </span>
            </p>
            <p className="text-neutral-500 font-normal text-sm  ">
              VAT 20%:{" "}
              <span className="text-white mt-2 font-bold ">
                £{bill?.vat?.toFixed(2)}
              </span>
            </p>
            <p className="text-neutral-500 font-normal text-sm  ">
              Discount:
              <span className="text-white mt-2 font-bold ">-----</span>
            </p>
            <p className="text-neutral-500 font-normal text-sm  ">
              Grand Total:{" "}
              <span className="text-white mt-2 font-bold ">£{bill?.total}</span>
            </p>
            <div className="flex mt-5 d_none">
              <button
                className="bg-red-700 rounded-sm text-white p-1 text-sm"
                onClick={() => {
                  setOpenDialog(true);
                }}
              >
                View Note
              </button>
              <button
                className="bg-red-700 rounded-sm text-white ml-1 p-1 text-sm"
                onClick={props.handlePrint}
              >
                Print Invoice
              </button>
              <button className="bg-red-700 rounded-sm text-white ml-1 p-1 text-sm">
                Send Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b-2 border-gray-700 pb-5">
        <p className="text-white text-xs text-normal">
          Please quote your invoice number and customer ref in all
          correspondence or when making payment. Failure to do so may result in
          us being unable to identify your account or cause a delay in applying
          your payment. For payment enquiries or to discuss the content of this
          invoice please contact: Olsi Kasa 0773 751 8194
        </p>
        <p className="text-white text-bold mt-2">
          PLEASE NOTE THAT PAYMENT IS DUE WITHIN 7 DAYS OF INVOICE DATE, THANK
          YOU FOR YOUR COOPERATION
        </p>
      </div>
      <p className="text-white text-normal text-xs py-3">
        © 2022 JK Security Limited
      </p>

      {openDialog ? (
        <>
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none d_none">
            <div className="relative my-6 w-1/2">
              <div className="border-2 rounded-md shadow-lg relative flex flex-col w-full bg-black outline-none focus:outline-none border-red-900">
                <div className="flex items-start justify-between p-5   rounded-t">
                  <h3 className="text-2xl font-semibold text-white">Note</h3>
                </div>
                <div className="px-5 pt-5 pb-5 border-0  bg-black relative  md:h-auto w-full">
                  <textarea
                    className="w-full text-black p-1"
                    rows={8}
                    value={note}
                    onChange={(text) => {
                      console.log(text);
                      setNote(text.target.value);
                    }}
                  ></textarea>
                </div>

                <div className="flex items-center justify-end p-3  bg-black rounded-b">
                  <button
                    className="text-green-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    type="button"
                    onClick={() => {
                      createContext();
                    }}
                  >
                    Create
                  </button>
                  <button
                    className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    type="button"
                    onClick={() => {
                      setOpenDialog(false);
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </div>
  );
});

export default ViewBill;
