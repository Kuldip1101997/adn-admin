/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";

import { useRouter } from "next/router";
import ActivityList from "../src/components/report/activityList";
import ActivityTable from "../src/components/report/activityTable.";
import { IoSearch, IoCalendar } from "react-icons/io5";
import { Api } from "../src/services/service";
import moment from "moment";

const Report = (props) => {
  const router = useRouter();
  const [incidentList, setIncidentList] = useState([]);
  const [notificationList, setNotificationList] = useState([]);
  useEffect(() => {
    getReport();
    getNotification();
  }, []);

  const getReport = () => {
    props.loader(true);
    Api("post", "provider/getAllIncident", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          res.data.incident.forEach((element) => {
            element.date = moment(element.createdAt).format(
              "DD/MM/yyyy hh:mm a"
            );
            element.name = element.posted_by.fullName;
          });

          setIncidentList(res.data.incident);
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

  const getNotification = () => {
    props.loader(true);
    Api("get", "notification", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setNotificationList(res?.data?.notifications);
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
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-4 rounded-xl border-t-8 border-red-700 md:mx-5 m mx-3">
          <div>
            <p className="text-white font-bold md:text-3xl text-lg">
              Activity Report
            </p>
          </div>
          <div className="flex justify-end items-center">
            <div className="flex rounded-lg w-60 bg-black">
              <button className="text-white bg-red-700 rounded-lg text-xs h-8  w-20 ">
                Today
              </button>
              <button className="text-white  rounded-lg text-xs py-0.5 h-8 w-20">
                Week
              </button>
              <button className="text-white  rounded-lg text-xs py-0.5 h-8 w-20">
                Month
              </button>
            </div>
            <div className="h-8 w-8 bg-red-700 rounded-md ml-3 flex justify-center items-center">
              <IoSearch className="text-white" />
            </div>
          </div>
        </div>
        <div className="p-5 border-2 border-red-900 rounded-lg md:mx-5 m mx-3">
          {notificationList.map((noti) => (
            <ActivityList data={noti} key={noti._id} />
          ))}

          {notificationList.length === 0 && (
            <p className="text-white font-bold text-lg text-center">
              There is no activities
            </p>
          )}
        </div>
      </div>
      <div className="pt-20 ">
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-4 rounded-xl border-t-8 border-red-700 md:mx-5 m mx-3">
          <div>
            <p className="text-white font-bold md:text-3xl text-lg">
              Incident Report
            </p>
          </div>
          {/* <div className="flex justify-end">
            <select className="  bg-red-700 outline-none text-white rounded-full font-bold text-lg px-5 ">
              <option className="text-red-700" value="">
                Select
              </option>
            </select>
            <div className="h-8 w-8 bg-red-700 rounded-md ml-3 flex justify-center items-center">
              <IoSearch className="text-white" />
            </div>
            <div className="h-8 w-8 bg-red-700 rounded-md ml-3 flex justify-center items-center">
              <IoCalendar className="text-white" />
            </div>
          </div> */}
        </div>
        <div className="px-5">
          <ActivityTable data={incidentList} />
        </div>
      </div>
    </div>
  );
};

export default Report;
