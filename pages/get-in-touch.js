import React, { useEffect, useState, useMemo } from "react";
import { MdDelete } from "react-icons/md";
import { BiEdit } from "react-icons/bi";
import ActivityList from "../src/components/activityList";
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import Table from "../src/components/get-in-touch/customTableAct";


function GetInTouch(props) {
  const router = useRouter();
  const [GetInTouchData, setGetInTouchData] = useState([]);
  const [allData, setAllData] = useState([]);
  const [filterVal, setFilterVAl] = useState("All");

  useEffect(() => {
    getInTouch(true);
  }, []);

  const columns = useMemo(
    () => [
      {
        Header: "Activity",
        Cell: ActvityMainList
        // Cell: ActivityList
        //  < {...props} />,
      },
    ],
    []
  );

  function ActvityMainList({ row }) {
    return <ActivityList row={row} {...props} getInTouch={getInTouch} router={router} />
  }



  const filter = (e) => {
    console.log(e.target.value)
    setFilterVAl(e.target.value)
    if (e.target.value === "ALL") {
      setGetInTouchData(allData)
      return
    }
    let filterData = allData.filter((data) => data.userType === e.target.value)
    setGetInTouchData(filterData)
  }

  const getInTouch = (type) => {
    props.loader(type);
    Api("get", "get-getInTouch", "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setGetInTouchData(res?.data);
          setAllData(res?.data);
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
  // console.log(filterVal)
  return (
    <div className="w-full mx-auto max-w-6xl overflow-x-auto md:pt-5 pt-20 bg-white">
      <div className="flex justify-center items-center">
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito ">
          Get In Touch
        </p>
      </div>

      <div className="w-full p-3 flex justify-end">
        <select className="p-2 border-2 border-black rounded-md"
          value={filterVal}
          onChange={filter} >
          <option value={'ALL'}>ALL</option>
          <option value={'ADN'}>ADN</option>
          <option value={'OVEN'}>OVEN</option>
          <option value={'COMMERCIAL'}>COMMERCIAL</option>
        </select>
      </div>
      {/* {GetInTouchData.map((item, i) => (
        <div key={i}>
          <ActivityList data={item} />
        </div>
      ))} */}
      <div className=" rounded-sm  ">
        {/* {filterData.map((noti) => (
            <ActivityList data={noti} key={noti._id} />
          ))} */}
        <Table columns={columns} data={GetInTouchData} />

        {/* {filterData.length === 0 && (
          <p className="text-white font-bold text-lg text-center">
            There is no activities
          </p>
        )} */}
      </div>
    </div>
  );
}

export default GetInTouch;
