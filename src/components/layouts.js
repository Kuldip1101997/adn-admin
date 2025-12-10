/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/exhaustive-deps */
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useRef, createRef, useEffect, useContext } from "react";
import { IoList, IoChevronBack, IoCloseCircleOutline } from "react-icons/io5";
import dynamic from "next/dynamic";
import { Context, userContext } from "../../pages/_app";
import { Api } from "../services/service";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper, { PaperProps } from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { RiOrganizationChart } from "react-icons/ri";
import { SlBookOpen } from "react-icons/sl";
import * as rdd from "react-device-detect";
import { BiMap } from "react-icons/bi";
import { IoIosContact } from "react-icons/io";
import { MdSubscriptions, MdPayments, MdOutlineTouchApp, MdCleaningServices } from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
import { FaMicroblog, FaNetworkWired } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { TbPassword } from "react-icons/tb";

const menuItems = [
  // {
  //   href: "/home",
  //   title: "Dashbord",
  //   icon: "/home1.png",
  //   activeIcon: "/home.png",
  //   access: ["USER", "ORG", "ADMIN"],
  // },
  {
    href: "/tasks/task",
    title: "Booking",
    icon: <SlBookOpen />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/jobs",
    title: "Jobs",
    icon: <FaNetworkWired />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/reports",
    title: "Reports",
    icon: <TbReportSearch />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/customers",
    title: "Customers",
    icon: <IoIosContact />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/cleaners",
    title: "Cleaners",
    icon: <MdCleaningServices />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/payments",
    title: "Payments",
    icon: <MdPayments />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/locations",
    title: "Locations",
    icon: <BiMap />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/blog",
    title: "Blogs",
    icon: <FaMicroblog />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/get-in-touch",
    title: "GetInTouch",
    icon: <MdOutlineTouchApp />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/subscriber",
    title: "Subscriber",
    icon: <MdSubscriptions />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/profile",
    title: "Profile",
    icon: <CgProfile />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
  {
    href: "/changePassword",
    title: "Change Password",
    icon: <TbPassword />,
    activeIcon: "/home.png",
    access: ["USER", "ORG", "ADMIN"],
  },
];

const Layout = ({ children, loader, toaster }) => {
  const [toggleDrawer, setToggleDrawer] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [pageShow, setPageShow] = useState(false);
  const [orgList, setOrgList] = useState([]);
  const [userDetail, setUserDetail] = useState({});
  const [initial, setInitial] = useContext(Context);
  const [user, setUser] = useContext(userContext);
  const [userName, setUserName] = useState("ADMIN");
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [organizationOpen, setOrganizationOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOrganizationOpen(false);
  };

  useEffect(() => {
    setMobile(rdd.isMobile);
    if (rdd.isBrowser) {
      setToggleDrawer(true);
    }
    getUserDetail();
  }, [mobile]);

  const getUserDetail = () => {
    const user = localStorage.getItem("userDetail");
    if (!!user) {
      setUserDetail(JSON.parse(user));
      setUser(JSON.parse(user));
    } else {
      if (router.route !== "/" && router.route !== "/signup") {
        router.push("/");
      }
    }
  };

  useEffect(() => {
    getusername();
    router.events.on("routeChangeComplete", () => { });
  }, [user, initial]);

  const getOrg = () => {
    loader(true);
    Api("get", "organizations", "", router).then(
      async (res) => {
        loader(false);
        // ;
        if (res?.status) {
          setOrgList(res.data.users);
        } else {
          toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        loader(false);
        toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };

  const getusername = () => {
    setUserName(user.username);
    // if (user.type !== "ADMIN") {
    //   setUserName(user.username);
    // } else if (user.type === "ADMIN") {
    //   if (!!initial) {
    //     setUserName(initial.username);
    //   }
    // }
    // if (user.type === "ADMIN" && initial.username === undefined) {
    //   setUserName("ADMIN");
    // }

    console.log(userName, initial);
  };

  return (
    <div className="md:min-h-screen flex sm:flex-1 flex-col">
      {router.route !== "/" && router.route !== "/signup" && (
        <header
          className={`bg-white fixed top-0 w-full h-16 flex  font-semibold uppercase shadow-lg z-30 ${toggleDrawer && user?.id !== "6450e9bef4d2cc08c2ec0431"
            ? "ml-60"
            : "ml-0"
            }`}
        >
          <div className="flex justify-center items-center  ">
            {mobile && (
              <IoList
                className="text-custom-blue h-8 w-8 mx-5"
                onClick={() => {
                  setToggleDrawer(!toggleDrawer);
                }}
              />
            )}
            <div
              className={`flex-1  justify-center items-center ${toggleDrawer ? "hidden md:flex" : "flex"
                }`}
            >
              <div className="h-8 w-8 relative ml-0 md:ml-10  ">
                <img
                  onClick={() => router.push("/profile")}
                  src={user?.profile || "/images.png"}
                  alt="icon"

                  className="rounded-full cursor-pointer"
                />
                {/* layout="fill" // required
                  objectFit="cover" */}
              </div>
              <h2 className="text-xs text-custom-blue font-bold ml-2 uppercase ">
                {userName}
                {/* Admin */}
              </h2>
              {/* {!!user && user.type === "ADMIN" && (
                <div
                  className="ml-5 h-7 w-7 flex justify-center items-center bg-custom-blue rounded-md"
                  onClick={() => {
                    setOrganizationOpen(true);
                    getOrg();
                  }}
                >
                  <RiOrganizationChart className="text-white text-xl" />
                </div>
              )} */}
            </div>

            <div
              className={`flex-1  fixed right-5 justify-end ${toggleDrawer ? "hidden md:flex" : "flex"
                }`}
            >
              <div
                className="flex-1 flex justify-center item-center cursor-pointer"
                onClick={handleClickOpen}
              >
                {/* <div className="mx-2 border-r-2 border-custom-blue px-2">
                  <Image
                    src="/signout.png"
                    width="15"
                    height="15"
                    alt="icon"
                    layout="fixed"
                  ></Image>
                </div> */}
                {/* <p className="text-xs text-custom-orange font-semibold mt-0.5 capitalize ">
                  Sign out
                </p> */}
                <button className='text-white text-lg bg-custom-blue font-medium font-nunito w-28 h-10 rounded-[8px] ml-3'>Sign out</button>
              </div>
            </div>
          </div>
        </header>
      )}
      {router.route !== "/" &&
        router.route !== "/signup" &&
        toggleDrawer &&
        user?.id !== "6450e9bef4d2cc08c2ec0431" && (
          /*bg-stone-800*/
          <aside
            className={`bg-white w-60  fixed  min-h-screen z-40 border-r-2 border-custom-lightBlue`}
          >
            {/* <div className="py-3 w-full justify-center text-center border-b-2 border-custom-lightBlue">
              <Image
                src="/logo.png"
                width="180"
                height="180"
                alt="icon"
                layout="fixed"
                className="my-2"
              ></Image>
            </div> */}
            <div className=" w-60 h-60 p-4  border-4 flex justify-center items-center  border-b-2 border-custom-lightBlue">
              <img src="/logo.png" className="rounded-md overflow-hidden" />
            </div>

            <nav>
              <ul>
                {menuItems.map((item) => (
                  <div key={item.title}>
                    {item?.access?.includes(user?.usertype) && (
                      <li
                        className="py-2  flex  px-5 border-b-2 border-custom-lightBlue align-middle "
                        onClick={() => {
                          router.push(item.href);
                          if (mobile) {
                            setToggleDrawer(!toggleDrawer);
                          }
                        }}
                      >
                        {/* className="justify-center align-middle" */}
                        <div className={`flex justify-center align-middle hover:text-custom-orange cursor-pointer text-base	 ${router.asPath === item.href
                          ? "text-custom-orange"
                          : "text-custom-blue"
                          }`}>
                          {item.icon}
                        </div>
                        {/* <div className="justify-center align-middle ">
                          <Image
                            src={
                              router.asPath === item.href
                                ? item.activeIcon
                                : item.icon
                            }
                            width="15"
                            height="15"
                            alt="icon"
                            layout="fixed"
                          ></Image>
                        </div> */}
                        <Link href={item.href}>
                          <a
                            className={`flex ml-2 font-bold hover:text-custom-orange cursor-pointer  text-sm font-nunito ${router.asPath === item.href
                              ? "text-custom-orange"
                              : "text-custom-blue"
                              }`}
                          >
                            {item.title}
                          </a>
                        </Link>
                        {/* <div className="text-right flex-1 ">
                          <Image
                            src={
                              router.asPath === item.href
                                ? "/fwd-white.png"
                                : "/fwd-red.png"
                            }
                            width="8"
                            height="15"
                            alt="icon"
                            layout="fixed"
                          ></Image>
                        </div> */}
                      </li>
                    )}
                  </div>
                ))}

              </ul>
            </nav>
          </aside>
        )}
      <div className="flex flex-col md:flex-row z-0">
        <main
          className={
            router.route !== "/" &&
              router.route !== "/signup" &&
              toggleDrawer &&
              user?.id !== "6450e9bef4d2cc08c2ec0431"
              ? " md:pl-60 md:w-full  md:pt-16"
              : "flex-1"
          }
        >
          {/* {pageShow ? children : loader(true)} */}
          {children}
        </main>
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="draggable-dialog-title"
      >
        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
          Alert
        </DialogTitle>
        <DialogContent>
          <DialogContentText>Do you want to logout ?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              router.push("/");
              localStorage.clear();
              setOpen(false);
              setUser({});
              setInitial({});
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={organizationOpen} onClose={handleClose}>
        <div className="px-5 pt-20 pb-5 border-2  border-custom-blue bg-black relative overflow-hidden w-80">
          <IoCloseCircleOutline
            className="text-custom-blue h-8 w-8 absolute right-2 top-2"
            onClick={handleClose}
          />
          <p className="text-white text-lg font-semibold">Organization</p>
          <select
            className="w-full bg-white text-white border-2 border-custom-blue rounded-md p-2 mt-2 outline-none"
            value={JSON.stringify(initial)}
            onChange={(text) => {
              // console.log(text.target.value);
              setInitial(JSON.parse(text.target.value));
              handleClose();
            }}
          >
            <option value={JSON.stringify({})}>Select</option>
            {orgList.map((item) => (
              <option value={JSON.stringify(item)} key={item._id}>
                {item.username}
              </option>
            ))}
          </select>
        </div>
      </Dialog>
    </div>
  );
};

export default Layout;
