/* eslint-disable @next/next/no-document-import-in-page */
/* eslint-disable @next/next/no-page-custom-font */
/* eslint-disable react-hooks/exhaustive-deps */
import "../styles/globals.css";
import "../styles/Home.module.css";
import "@fullcalendar/common/main.css";
import "@fullcalendar/daygrid/main.css";
import "@fullcalendar/timegrid/main.css";
// import "@fullcalendar/resource-timeline/main.css";
import "@fullcalendar/timeline/main.css";
import "react-advanced-datetimerange-picker/dist/style/DateTimeRange.css";

import Layout from "../src/components/layouts";
import Loader from "../src/components/loader";
import Toaster from "../src/components/toaster";
import { useEffect, useState, createContext } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Script from "next/script";
import OneSignal from 'react-onesignal';
// import { Html } from "next/document";

// const Phaser = dynamic(() => import("@ion-phaser/react"), { ssr: false });

export const Context = createContext();
export const userContext = createContext();
export const serviceContext = createContext();

// export const GolbalModal = ({ children, openModal }) => {
//   {
//     openModal && <>
//       <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
//         <div className="relative  my-6 mx-auto max-w-3xl md:w-1/2 w-full md:p-0 p-5">
//           <div className="px-5 pb-5 md:pt-10  border-0 rounded-md shadow-lg relative flex flex-col w-full bg-dark-blue outline-none focus:outline-none">
//             {children}
//           </div>
//         </div>
//       </div>
//     </>
//   }
// }

function MyApp({ Component, pageProps }) {
  // useOneSignal();
  const [initial, setInitial] = useState({});
  const [open, setOpen] = useState(false);
  // const [openModal, setOpenModal] = useState(false);
  const [user, setUser] = useState({});
  const [pageURL, setPageURL] = useState("");
  const [isNativeShare, setNativeShare] = useState(false);
  const [serviceDetails, setServiceDetails] = useState({});
  const [toast, setToast] = useState({
    type: "",
    message: "",
  });

  const router = useRouter();
  // useEffect(async () => (window.Phaser = await import(`phaser`)), []);

  useEffect(() => {
    setOpen(open);
  }, [open]);

  // useEffect(() => {
  //   setPageURL(window.location.href);
  //   if (navigator.share) {
  //     setNativeShare(true);
  //   }
  // }, []);

  useEffect(() => {
    setToast(toast);
    if (!!toast.message) {
      setTimeout(() => {
        setToast({ type: "", message: "" });
      }, 5000);
    }
  }, [toast]);

  useEffect(() => {
    getUserDetail();
    // if (typeof window !== 'undefined') {
    //   OneSignal.init({
    //     appId: '25abaadb-bb33-4a72-9035-53eb471e5b7a',
    //     // You can add other initialization options here
    //     notifyButton: {
    //       enable: true,
    //     },
    //     // Uncomment the below line to run on localhost. See: https://documentation.onesignal.com/docs/local-testing
    //     // allowLocalhostAsSecureOrigin: true
    //   });
    // }
  }, []);

  const getUserDetail = () => {
    const user = localStorage.getItem("userDetail");
    console.log("drfdtftfyfgyhftgytgfygf", user);
    if (!!user) {
      setUser(JSON.parse(user));
      if (JSON.parse(user)?.id === "6450e9bef4d2cc08c2ec0431") {
        router.push("/festaevent");
      } else {
        router.push("/tasks/task");
      }
      // if (router.route === "/") {
      // router.replace("/home");
      // }
    } else {
      if (router.route !== "/" && router.route !== "/signup") {
        router.push("/tasks/task");
      }
    }
  };



  return (
    <>
      {/* <Script
        async
     src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
      ></Script>
       <Script
        id="gtag"
        dangerouslySetInnerHTML={{
          __html: `  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
      appId: "25abaadb-bb33-4a72-9035-53eb471e5b7a",
    });
  });`,
        }}
      /> */}
    {/* <script src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js" defer></script> */}
    {/* <script async>
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
      appId: "25abaadb-bb33-4a72-9035-53eb471e5b7a",
    });
  });
</script> */}
    <userContext.Provider value={[user, setUser]}>
      <Context.Provider value={[initial, setInitial]}>
        <serviceContext.Provider value={[serviceDetails, setServiceDetails]}>

          <Loader open={open} />
          {/* <Html lang="en">
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Nunito:wght@200;300;400;500;600;700;800;900;1000&display=swap"
            rel="stylesheet"
          ></link> */}
          <div className="fixed right-5 top-20 min-w-max z-50">
            {!!toast.message && (
              <Toaster type={toast.type} message={toast.message} />
            )}
          </div>
          <Layout loader={setOpen} toaster={setToast}>
            <Loader open={open} />
            <div className="fixed right-5 top-20 min-w-max">
              {!!toast.message && (
                <Toaster type={toast.type} message={toast.message} />
              )}
            </div>
            <Component
              {...pageProps}
              loader={setOpen}
              toaster={setToast}
              organization={initial}
              user={user}
            // GolbalModal={GolbalModal}
            />
          </Layout>
          {/* </Html> */}
        </serviceContext.Provider>
      </Context.Provider>
    </userContext.Provider>
    </>
  );
}

export default MyApp;
