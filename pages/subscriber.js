import React, { useMemo, useEffect, useState } from "react";
import Table, { indexID } from "../src/components/table"; // new
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import moment from "moment/moment";
import { MdRemoveRedEye, MdOutlineDelete } from 'react-icons/md'
import Swal from "sweetalert2";

function Subscriber(props) {
  const router = useRouter();
  const [subscriber, setsubscriber] = useState([]);
  const [userDetail, setUserDetail] = useState({})

  useEffect(() => {
    getSubscriber();
  }, []);

  const Alert = (user) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to proceed with the deletion?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete"
    })
      .then(function (result) {
        if (result.isConfirmed) {
          const data = {
            id: user._id,
          }
          console.log(data)
          console.log(user)
          // return
          props.loader(true);
          Api("post", "del-subscriber", data, router).then(
            (res) => {
              console.log("res================>", res);
              props.loader(false);

              if (res?.status) {

                getSubscriber()
                props.toaster({ type: "success", message: res?.data?.message });
              } else {
                console.log(res?.data?.message);
                props.toaster({ type: "error", message: res?.data?.message });
              }
            },
            (err) => {
              props.loader(false);
              console.log(err);
              props.toaster({ type: "error", message: err?.data.message });
            }
          );
        }
        else if (result.isDenied) { }
      });
  };

  const getSubscriber = () => {
    props.loader(true);
    Api("get", "get-subscriber", "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setsubscriber(res?.data);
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

  const dataFormet = ({ velue }) => moment(velue).format("DD/MM/YYYY");

  const columns = useMemo(
    () => [
      {
        Header: "No",
        Cell: indexID,
      },

      {
        Header: "Date",
        accessor: "createdAt",
        Cell: dataFormet,
      },

      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Action",
        Cell: Action,
      },
    ],
    []
  );

  function Action({ row }) {
    // console.log(row?.original)
    return (
      < div className='flex gap-3'>
        <button onClick={() => { Alert(row?.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
      </div >
    )
  }
  return (
    <div className="px-5 pb-5 overflow-x-auto md:pt-5 pt-20 bg-white">
      <div className="flex justify-center items-center">
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito md:mb-10 mb-5">
          Subscriber
        </p>
      </div>

      <Table columns={columns} data={subscriber} />
    </div>
  );
}

export default Subscriber;
