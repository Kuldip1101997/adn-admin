import React, { useContext, useEffect, useRef, useState } from "react";
import { IoIosContact } from "react-icons/io";
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import { useRouter } from "next/router";
// import { userContext } from "../_app";
import Swal from "sweetalert2";
import Head from "next/head";
import ChangePassword from "../src/components/changePassword";
import { checkForEmptyKeys } from "../src/services/InputsNullChecker";
import { Api, ApiFormData } from "../src/services/service";
import { userContext } from "./_app";
import { MdEdit } from "react-icons/md";

function Profile(props) {
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const f = useRef(null);
  const [ProfileData, setProfileData] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [userDetail, setUserDetail] = useState({
    name: "",
    email: "",
    profile: "",
    userimg: ''
  });

  useEffect(() => {
    profile();
    props.loader(false);
  }, []);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    let key = event.target.name;
    reader.onloadend = () => {
      const base64 = reader.result;
      console.log(base64);
      setUserDetail({ ...userDetail, userimg: base64, profile: file });
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const profile = () => {
    props.loader(true);
    Api("get", "profile", "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setProfileData(res?.data);
          setUserDetail({
            name: res?.data?.username,
            email: res?.data?.email,
            userimg: res?.data?.profile || "/Rectangle-62.png",
            profile: res?.data?.profile
          });
          setUser({ ...user, ...res?.data })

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

  const submit = () => {
    let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }
    props.loader(true);
    // const data = {
    //   email: userDetail.email.toLowerCase(),
    //   username: userDetail.name,
    //   profile: userDetail.profile,
    // };
    const data = new FormData()
    data.append('email', userDetail.email.toLowerCase())
    data.append('username', userDetail.name)
    data.append('profile', userDetail.profile)
    ApiFormData("post", "updateprofile", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          profile()
          // localStorage.setItem("userDetail", JSON.stringify(res.data));
          // localStorage.setItem("token", res.data.token);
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

  const deleteAccount = () => {
    Swal.fire({
      position: "center",
      icon: "error",
      title:
        "Delete your Account ?",
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        setUser({})
        localStorage.removeItem("userDetail")
        router.push('/')
        props.toaster({ type: "success", message: "Account Deleted" });
      }
    });

  }

  return (
    <div className=" bg-white w-full md:min-h-screen   px-2 md:px-0  flex flex-col justify-center items-center pt-16 md:pt-0">
      {/* md:-mt-24 py-6 pt-16 md:pt-24*/}
      <Head>
        <title>Affordable, Reliable, and Personalized  Deep cleaning services in London | ADN</title>
        <meta
          name='description'
          content='ADN cleaning services provide top-notch Deep Cleaning, Move Out Cleaning, Carpet Cleaning, commercial cleaning and more in London. Get a free quote now!'
        />
      </Head>
      <div className="w-full mx-auto max-w-2xl flex flex-col  justify-center items-center self-center  rounded-xl md:shadow-xl  py-5 px-3 md:mt-0 mt-5">
        <div className="flex justify-center items-center md:pt-5 pt-5 pb-5">
          <h1 className="text-black text-3xl	font-nunito font-bold	">My Profile</h1>
        </div>

        <div className="flex flex-col justify-center items-center">
          {userDetail.userimg &&
            <div className="w-28 h-28 rounded-full relative">
              <img
                src={userDetail.userimg}
                className="w-28 h-28 rounded-full object-cover border-2 border-custom-orange p-1"
                alt=""
              />
              <MdEdit onClick={() => {
                f.current.click();
              }} className="bg-dark-blue absolute z-50 cursor-pointer text-white p-1 border-2 border-white rounded-full h-8 w-8 right-0 bottom-1" />
            </div>}
          <input
            type="file"
            ref={f}
            className="hidden"
            onChange={handleImageChange}
          />
        </div>

        <div className="md:px-20 px-5 py-5 self-center rounded-xl w-full">
          <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange ">
            <IoIosContact className=" text-custom-gray h-5 w-5 ml-2" />
            <input
              className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
              placeholder="Name"
              value={userDetail.name}
              onChange={(text) => {
                setUserDetail({ ...userDetail, name: text.target.value });
              }}
            />
          </div>
          {submitted && userDetail.name === "" && (
            <p className="text-red-700 mt-1">Name is required</p>
          )}

          <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
            <AiOutlineMail className=" text-custom-gray h-5 w-5 ml-2" />
            <input
              className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
              placeholder="Email"
              value={userDetail.email}
              onChange={(text) => {
                setUserDetail({ ...userDetail, email: text.target.value });
              }}
            />
          </div>
          {submitted && userDetail.email === "" && (
            <p className="text-red-700 mt-1">Email is required</p>
          )}

          <div className="flex justify-center items-center mt-5">
            <button
              onClick={submit}
              type="button"
              className="text-white bg-gradient-to-l from-dark-blue to-custom-orange   font-nunito   text-center md:h-14 h-10 w-full rounded-2xl"
            >
              Update
            </button>
          </div>
          <div className="flex justify-center items-center mt-5">
            <button
              onClick={deleteAccount}
              type="button"
              className="text-white bg-red-500  font-nunito   text-center md:h-14 h-10 w-full rounded-2xl"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>


    </div>
  );
}

export default Profile;
