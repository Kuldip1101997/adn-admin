/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import moment from "moment";

const Index = (props) => {
  const { user, organization } = props;
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [guardList, setGuardList] = useState([]);
  const [userIncome, setUserIncome] = useState({});
  console.log(props);

  useEffect(() => {
    getusername();
  }, [props]);

  useEffect(() => {
    getGuardList();
    userHistory();
  }, []);

  const getusername = () => {
    if (user.type !== "ADMIN") {
      setUserName(user.username);
    } else if (user.type === "ADMIN") {
      if (!!organization) {
        setUserName(organization.username);
      }
    }
    if (user.type === "ADMIN" && organization.username === undefined) {
      setUserName("ADMIN");
    }

    console.log(userName, organization);
  };

  const getGuardList = () => {
    props.loader(true);
    Api("post", "user/guardList", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          setGuardList(res.data.guards);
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

  const userHistory = () => {
    props.loader(true);
    Api("get", "admin/dashboard/stats", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          console.log(res);
          setUserIncome(res.data[0]);
          // setGuardList(res.data.guards);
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

  // text-slate-300

  return (
    <div className="h-screen bg-white md:-mt-16">
      <div className="p-5 pt-20 ">
        <div className="border-2 border-custom-blue rounded-xl p-5">
          <h1 className="text-black md:text-3xl text-xl font-bold">
            {moment(new Date()).format("ddd, DD MMM yyyy")}
          </h1>
          <h1 className="text-black md:text-3xl text-xl font-bold md:mt-5 mt-2">
            Hello <span className="text-custom-blue uppercase">{userName}</span>{" "}
          </h1>
        </div>

        <div className="grid md:grid-cols-3 grid-col-1 mt-5 ">
          <div className="bg-custom-blue p-5  rounded-xl md:mr-3 mt-2">
            <p className="font-bold text-lg text-center">Total Live Guard</p>
            <p className="text-black md:text-3xl text-2xl font-bold text-center md:py-5">
              {guardList.length}
            </p>
          </div>

          <div className="bg-custom-blue p-5  rounded-xl mt-2">
            <p className="font-bold text-lg text-center">Total Income</p>
            <p className="text-black md:text-3xl text-2xl font-bold text-center md:py-5">
              £ {userIncome?.income?.toFixed(2)}
            </p>
          </div>

          <div className="bg-custom-blue p-5  rounded-xl md:ml-3 mt-2">
            <p className="font-bold text-lg text-center">Total Pay</p>
            <p className="text-black md:text-3xl text-2xl font-bold text-center md:py-5">
              £ {userIncome?.pay?.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
