import React, { useState } from 'react'
import { IoIosContact } from "react-icons/io";
import { FiPhoneCall } from 'react-icons/fi'
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import { TbMapPinCode } from 'react-icons/tb'
import { FaAddressBook, FaRegFileAlt } from 'react-icons/fa'
// import { checkForEmptyKeys } from "@/services/InputsNullChecker";
// import { Api } from "@/services/service";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import Head from "next/head";
import { Api, ApiFormData } from '../src/services/service';
import { checkForEmptyKeys } from '../src/services/InputsNullChecker';
import LocationDropdown from '../src/components/LocationDropdown';


const BecomeACleaner = (props) => {
    const router = useRouter();
    const [submitted, setSubmitted] = useState(false);
    const [described, setDescribed] = useState(false);
    const [agree, setAgree] = useState(false);
    const [steps, setSteps] = useState(1);
    const [location, setLocation] = useState([])
    const [beforeCleaning, setBeforeCleaning] = useState({
        afterCleaning: 'yes',
    })
    const [userDetail, setUserDetail] = useState({
        pincode: "",
        phone: "",
    });
    const [userInfo, setUserInfo] = useState({
        name: "",
        surname: "",
        city: "",
        address: "",
        email: "",
    });
    const [fileUpload, setFileUpload] = useState({
        photo: "",
        id: "",
        ni: "",
        proofAddress: "",
    });

    const goToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const checkCode = () => {
        if (!userDetail.pincode) {
            props.toaster({ type: "error", message: 'Post Code is required' });
            return
        }
        props.loader(true);
        Api("get", `service/available/${userDetail.pincode}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status && res?.data?.available) {

                    setSteps(2)
                } else {
                    Swal.fire({
                        position: "center",
                        icon: "error",
                        // title: res?.data?.message,
                        showConfirmButton: true,
                        // showDenyButton: true,
                        // denyButtonText: `Support?`,
                        html: `<p>This Post code is not available, Please call this number <a style='color:#122979; font-weight:700' href="tel:020 8933 37 61">020 8933 37 61</a> or this email <a style='color:#122979; font-weight:700' href="mailto:info@adncleaningservices.co.uk">info@adncleaningservices.co.uk</a></p>`
                    }).then((result) => {
                        if (result.isDenied) {
                            window.open("tel:020 8933 37 61")
                        }
                    });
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
        let { anyEmptyInputs } = checkForEmptyKeys(userInfo);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        if (userInfo.address && location.length === 0) {
            props.toaster({ type: "error", message: 'Plesae select address from list' });
            return
        }
        props.loader(true);
        // const data = {
        //     fullName: userInfo.name,
        //     phone: userDetail.phone,
        //     email: userInfo.email.toLowerCase(),
        //     address: userInfo.address,
        //     city: userInfo.city,
        //     criminalCaseDes: userInfo.describe,
        //     profile: fileUpload.photo,
        //     id: fileUpload.id,
        //     ni: fileUpload.ni,
        //     surname: userInfo.surname,
        //     proofAddress: fileUpload.proofAddress,
        //     username: userInfo.name,
        //     type: "CLEANER",
        //     userType: "ADN"
        // };
        const data = new FormData();
        data.append('fullName', userInfo.name);
        data.append('phone', userDetail.phone);
        data.append('email', userInfo.email.toLowerCase());
        data.append('address', userInfo.address,);
        data.append('city', userInfo.city);
        data.append('criminalCaseDes', userInfo.describe);
        data.append('profile', fileUpload.photo);
        data.append('id', fileUpload.id);
        data.append('ni', fileUpload.ni);
        data.append('surname', userInfo.surname);
        data.append('proofAddress', fileUpload.proofAddress);
        data.append('sername', userInfo.name);
        data.append('pincode', userDetail.pincode);
        data.append('userType', "ADN");
        data.append('location', location)
        ApiFormData("post", "becomecleaner", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {

                    router.push('/cleaners')
                    setUserDetail({
                        pincode: "",
                        phone: "",
                    })
                    setDescribed(false)
                    setAgree(false)
                    setUserInfo({
                        name: "",
                        surname: "",
                        city: "",
                        address: "",
                        email: "",
                    });
                    setFileUpload({
                        photo: "",
                        id: "",
                        ni: "",
                        proofAddress: "",
                    })
                    setLocation([])
                    setSteps(5)
                    props.toaster({ type: "success", message: 'THANK YOU FOR SUBMITTING YOUR APPLICATION!' });
                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
            }
        );
    };

    const getLocationVaue = (lat, add) => {
        console.log(add)
        setLocation([lat.lng, lat.lat])
        setUserInfo({ ...userInfo, address: add })
    };

    return (
        // <div className="w-full  min-h-screen  py-8 md:py-14 flex items-center justify-center m-auto max-w-6xl px-2 md:px-0 ">
        //     <div className="h-full w-full flex flex-col justify-center items-center">
        //         <div className="w-full mx-auto max-w-6xl h-full">

        //             <div className="flex w-full items-center justify-center h-full">
        //                 <div className="flex w-full  px-3 flex-col justify-center items-center md:px-7 bg-white  border rounded-xl shadow-xl">
        //                     <div className="py-6">
        //                         <h2 className="uppercase font-Rajdhani text-3xl font-bold text-custom-orange pt-2">
        //                             Become a Cleaner
        //                         </h2>
        //                     </div>

        //                     <div className="mb-3 block flex-col md:flex w-full justify-start ">
        //                         <div className='flex-row justify-center items-center  grid grid-cols-2 gap-3'>
        //                             <div className='flex justify-start border p-3 rounded-2xl'>
        //                                 <input className='text-black' type='radio' id='madam' value='female' checked={userDetail.gender === 'female'}
        //                                     onChange={(text) => {
        //                                         setUserDetail({ ...userDetail, gender: text.target.value });
        //                                     }} />
        //                                 <label className='ml-5 text-black' htmlFor="madam">Female</label>
        //                             </div>
        //                             <div className='flex justify-start border p-3 rounded-2xl'>
        //                                 <input className='text-black' type='radio' id='sir' value='male' checked={userDetail.gender === 'male'}
        //                                     onChange={(text) => {
        //                                         setUserDetail({ ...userDetail, gender: text.target.value });
        //                                     }} />
        //                                 <label className='ml-5 text-black' htmlFor="sir">Male</label>
        //                             </div>
        //                         </div>

        //                         <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-3'>
        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <IoIosContact className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <input
        //                                         placeholder="Name"
        //                                         className=" w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.name}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, name: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.name === "" && (
        //                                     <p className="text-red-700 mt-1">Name is required</p>
        //                                 )}
        //                             </div>

        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl justify-start items-center border outline-custom-orange mt-3">
        //                                     <FiPhoneCall className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <input
        //                                         placeholder="Phone Number"
        //                                         type="number"
        //                                         className=" w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail?.phoneNumber}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, phoneNumber: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail?.phoneNumber === "" && (
        //                                     <p className="text-red-700 mt-1">Phone Number is required</p>
        //                                 )}
        //                             </div>
        //                         </div>

        //                         <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-3'>
        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <AiOutlineMail className=" text-custom-gray h-5 w-5 ml-2" />

        //                                     <input
        //                                         placeholder="Email"
        //                                         className=" w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.email}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, email: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.email === "" && (
        //                                     <p className="text-red-700 mt-1">Email is required</p>
        //                                 )}
        //                             </div>

        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl justify-start items-center border outline-custom-orange mt-3">
        //                                     <TbMapPinCode className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <input
        //                                         placeholder="Pincode"
        //                                         type="text"
        //                                         className=" w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail?.pincode}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, pincode: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail?.pincode === "" && (
        //                                     <p className="text-red-700 mt-1">Pincode is required</p>
        //                                 )}
        //                             </div>
        //                         </div>

        //                         <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-3'>
        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl justify-start items-center border outline-custom-orange mt-3">
        //                                     <FaAddressBook className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <input
        //                                         placeholder="Address"
        //                                         type="text"
        //                                         className=" w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail?.address}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, address: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail?.address === "" && (
        //                                     <p className="text-red-700 mt-1">Address is required</p>
        //                                 )}
        //                             </div>

        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <FaRegFileAlt className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <p className='md:text-[17px] text-sm text-custom-gray font-normal pl-2'>Photo</p>
        //                                     <input
        //                                         type="file"
        //                                         className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.filePhoto}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, filePhoto: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.filePhoto === "" && (
        //                                     <p className="text-red-700 mt-1">File is required</p>
        //                                 )}
        //                             </div>
        //                         </div>

        //                         <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-3'>
        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <FaRegFileAlt className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <p className='md:text-[17px] text-sm text-custom-gray font-normal pl-2'>ID</p>
        //                                     <input
        //                                         type="file"
        //                                         className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.fileId}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, fileId: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.fileId === "" && (
        //                                     <p className="text-red-700 mt-1">File is required</p>
        //                                 )}
        //                             </div>

        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <FaRegFileAlt className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <p className='md:text-[17px] text-sm text-custom-gray font-normal pl-2'>NI</p>
        //                                     <input
        //                                         type="file"
        //                                         className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.fileNi}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, fileNi: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.fileNi === "" && (
        //                                     <p className="text-red-700 mt-1">File is required</p>
        //                                 )}
        //                             </div>
        //                         </div>

        //                         <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-3'>
        //                             <div>
        //                                 <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-3">
        //                                     <FaRegFileAlt className=" text-custom-gray h-5 w-5 ml-2" />
        //                                     <p className='md:text-[17px] text-sm text-custom-gray font-normal pl-2'>Proof of the address</p>
        //                                     <input
        //                                         type="file"
        //                                         className=" pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2 outline-none"
        //                                         value={userDetail.fileProofAddress}
        //                                         onChange={(text) => {
        //                                             setUserDetail({ ...userDetail, fileProofAddress: text.target.value });
        //                                         }}
        //                                     />
        //                                 </div>
        //                                 {submitted && userDetail.fileProofAddress === "" && (
        //                                     <p className="text-red-700 mt-1">File is required</p>
        //                                 )}
        //                             </div>
        //                         </div>

        //                         <div className="w-full my-8 text-center">
        //                             <button
        //                                 onClick={submit}
        //                                 type="button"
        //                                 className="text-white  sm:py-5 py-2 w-full rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl"
        //                             >
        //                                 Submit
        //                             </button>

        //                             {/* <p className="text-black text-sm font-nunito sm:mt-5 mt-2">
        //                                 Already have an account?
        //                                 <span
        //                                     onClick={() => {
        //                                         if (router?.query?.from) {
        //                                             router.push("/auth/signIn?from='booking'");
        //                                         } else {
        //                                             router.push("/auth/signIn");
        //                                         }
        //                                     }}
        //                                     className="text-black font-bold	ml-2 cursor-pointer"
        //                                 >
        //                                     Sign in
        //                                 </span>
        //                             </p> */}
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>

        <div className="w-full min-h-screen  py-8 md:py-14 flex flex-col items-center justify-center px-2 md:px-0 " style={{ background: 'linear-gradient(257.43deg, #92C0E9 0%, rgba(206, 228, 248, 0.28) 100%)' }}>
            {/* max-w-3xl  m-auto */}
            <Head>
                <title>ADN: Become a Cleaner - Earn more by working part-time or full-time with us.</title>
                <meta
                    name='description'
                    content='Discover lucrative opportunities with ADN as a cleaner. Elevate your earnings by joining our team for flexible part-time or full-time work. Embrace a rewarding career and unlock financial growth with us.'
                />
            </Head>
            <div className='w-full mx-auto max-w-7xl md:px-10  grid md:grid-cols-2 grid-cols-1'>
                <div className='flex flex-col md:justify-center md:items-center justify-center items-center'>
                    {/* <img className="md:w-28 w-20 object-cover" src="/logo3.png" alt="ADN cleaning service" /> */}
                    <h1 className='text-black md:text-[55px] text-xl font-bold md:leading-[55px] pt-10'>Become a Cleaner</h1>
                    {/* <p className='text-black md:text-lg	font-normal	pt-5'>Part time flexible cleaning role with £15/h average monthly rate or full time role with £1800+/month</p> */}
                    <div className="flex justify-center bg-gradient-to-l from-dark-blue to-custom-orange  items-center md:h-14 h-10 md:w-72 w-[240px] md:rounded-2xl  rounded-xl cursor-pointer mt-5 md:mb-0 mb-5">
                        <a type="button" className="md:text-2xl text-lg font-extrabold font-nunito leading-[41px] text-white" onClick={() => {
                            var element = document.querySelector('#become');
                            element.scrollIntoView({ behavior: 'smooth', block: 'start', });
                        }} >Become a Cleaner</a>
                    </div>
                </div>
                <div className='flex justify-end items-end'>
                    <img className='w-full h-full object-cover' src='/cleaners.png' />
                </div>
            </div>

            <div className='w-full mx-auto max-w-7xl md:px-10 pt-10'>
                <p className='text-black text-[32px] font-bold text-center'>What Is ADN Cleaning Service?</p>
                <p className='text-gray-500 text-xl font-normal pt-3 text-center'>ADN Cleaning Service is like a helper that brings together homes and cleaners, who we call ADN Cleaners. ADN Cleaning Service works as a strong platform to quickly and efficiently arrange services for our clients.</p>
                <p className='text-gray-500 text-xl font-normal pt-5 text-center'>Our platform makes it easy for people in the cleaning industry to find part-time or full-time work. We provide live training for ADN Cleaners to make sure the quality is top-notch. We prioritize the safety of both ADN Cleaners and customers and handle any issues that might come up between them.</p>
                <div className='w-full grid md:grid-cols-4 grid-cols-1 gap-5 pt-5'>
                    <div className='flex flex-col items-center'>
                        <img className='w-[70px]' src='/clock.png' />
                        <p className='text-black text-xl font-normal pt-5'>Flexible Schedule</p>
                        <p className='text-gray-500 text-xl font-normal text-center pt-1'>You decide when and how many hours you want to work</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img className='w-[70px]' src='/mop.png' />
                        <p className='text-black text-xl font-normal pt-5'>Training</p>
                        <p className='text-gray-500 text-xl font-normal text-center pt-1'>We provide mandatory training for all cleaners to guaranty high quality of service to customers</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img className='w-[70px]' src='/payment-method.png' />
                        <p className='text-black text-xl font-normal pt-5'>Easy Payments</p>
                        <p className='text-gray-500 text-xl	 font-normal text-center pt-1'>We deposit your earnings directly into your bank account once a week</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img className='w-[70px]' src='/insurance.png' />
                        <p className='text-black text-xl font-normal pt-5'>Safety</p>
                        <p className='text-gray-500 text-xl font-normal text-center pt-1'>Your safety at work is our priority
                        </p>
                    </div>
                </div>
            </div>

            <div className='w-full mx-auto max-w-7xl md:px-10 pt-10'>
                <p className='text-black text-[32px] font-bold text-center'>To get you started  </p>
                <p className='text-gray-500 text-xl	font-normal pt-3 text-center'>To work with ADN Cleaning service you need to</p>
                <div className='w-full grid md:grid-cols-3 grid-cols-1 pt-10'>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Sign up on the web site</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/check-box.png' />
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Upload required documents</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/google-docs.png' />
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Download ADN App on your smartphone</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/smartphone.png' />
                        </div>
                    </div>
                </div>
                <div className='w-full grid md:grid-cols-3 grid-cols-1 md:pt-10'>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Have an interview</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/user-1.png' />
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Receive a full-day training</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/mop.png' />
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Receive branded uniform and materials</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/medical.png' />
                        </div>
                    </div>
                </div>
                <div className='w-full grid grid-cols-1 md:pt-10'>

                    <div className='flex flex-col justify-center items-center '>
                        <p className='text-black text-xl font-normal pb-5 md:text-start text-center'>Start now</p>
                        <div className='h-40 w-40 bg-custom-light-blue hover:bg-dark-blue rounded-full flex items-center justify-center md:mb-0 mb-5'>
                            <img className='w-20 h-20' src='/checked-1.png' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full   mx-auto max-w-7xl md:px-10 grid md:grid-cols-2 grid-cols-1 pt-10'>
                <div className='flex justify-start items-start'>
                    <img className='w-full h-[90%] ' src='/cleaners.png' />
                    {/* object-cover */}
                </div>
                <div className='md:px-5 md:py-10 '>

                    <div className='flex flex-col justify-end items-end'>
                        <div className='flex flex-col md:justify-start justify-center md:items-start item-center md:w-[400px] w-[345px]'>
                            <p className='text-black text-[32px] font-bold  md:pt-0 pt-5 md:text-start text-center'>REQUIREMENTS</p>
                            <p className='text-gray-500 text-xl	font-normal md:text-start text-center'>To work with ADN you need to</p>
                        </div>
                        <div className='bg-white md:h-[300px] md:w-[400px] w-[345px] my-5 rounded p-5 '>
                            <div className='flex items-center pb-2'>
                                <img className='h-5 w-5' src='/tick.png' />
                                <p className='text-gray-500 text-base font-normal text-center pl-5'>Be at least 18 years old</p>
                            </div>
                            <div className='flex items-center pb-2'>
                                <img className='h-5 w-5' src='/tick.png' />
                                <p className='text-gray-500 text-base font-normal text-center pl-5'>Have the legal right to work in the UK</p>
                            </div>
                            <div className='flex items-center pb-2'>
                                <img className='h-5 w-5' src='/tick.png' />
                                <p className='text-gray-500 text-base font-normal text-center pl-5'>Own a smartphone</p>
                            </div>
                            <div className='flex items-center pb-2'>
                                <img className='h-5 w-5' src='/tick.png' />
                                <p className='text-gray-500 text-base font-normal text-center pl-5'>Give us copies of:</p>
                            </div>
                            <div className='pl-10'>
                                <div className='flex items-center pb-2'>
                                    <img className='h-5 w-5' src='/tick.png' />
                                    <p className='text-gray-500 text-base font-normal text-center pl-5'>Your photo</p>
                                </div>
                                <div className='flex items-center pb-2'>
                                    <img className='h-5 w-5' src='/tick.png' />
                                    <p className='text-gray-500 text-base font-normal text-center pl-5'>ID</p>
                                </div>
                                <div className='flex items-center pb-2'>
                                    <img className='h-5 w-5' src='/tick.png' />
                                    <p className='text-gray-500 text-base font-normal text-center pl-5'>National Insurance (NI)</p>
                                </div>
                                <div className='flex items-center pb-2'>
                                    <img className='h-5 w-5' src='/tick.png' />
                                    <p className='text-gray-500 text-base font-normal text-center pl-5'>Proof of address</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className='w-full mx-auto max-w-7xl md:px-10 pt-10'>
                <p className='text-black text-[32px] font-bold text-center'>We care most about keeping you safe at work.</p>
                <div className='flex justify-center items-center py-5'>
                    <button type="button" className={`${beforeCleaning.afterCleaning === 'yes' ? 'text-white bg-gradient-to-l from-dark-blue to-custom-orange' : 'text-dark-blue border-2 border-dark-blue'}  md:text-2xl text-lg font-extrabold font-nunito leading-[41px]   md:rounded-s-2xl rounded-s-xl cursor-pointer md:h-14 h-10 md:w-72 w-[240px] flex justify-center  items-center`} onClick={() => setBeforeCleaning({ ...beforeCleaning, afterCleaning: 'yes' })}>Before cleaning</button>
                    <button type="button" className={`${beforeCleaning.afterCleaning === 'no' ? ' text-white bg-gradient-to-l from-custom-orange to-dark-blue' : 'text-dark-blue border-2 border-dark-blue'} md:text-2xl text-lg font-extrabold font-nunito leading-[41px]   md:rounded-e-2xl rounded-e-xl cursor-pointer md:h-14 h-10 md:w-72 w-[240px] flex justify-center  items-center`} onClick={() => setBeforeCleaning({ ...beforeCleaning, afterCleaning: 'no' })}>After cleaning</button>
                </div>
                {beforeCleaning.afterCleaning === 'yes' && <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-5'>
                    <div>
                        <p className='text-gray-500 text-lg font-normal text-center'>{`We want to know who our customers are, so everyone must make an account with their name, email, and phone number before asking for a cleaner. This way, when you agree to a job, you'll know who asked, and we will too. Also, customers may have ratings and feedback from other cleaners, unless they're brand new to our service`}</p>
                    </div>
                    <div>
                        <p className='text-gray-500 text-lg font-normal text-center'>{`We're here for you all the time! Our team is always ready to help with any questions you have about your cleaning`}</p>
                    </div>
                </div>}
                {beforeCleaning.afterCleaning === 'no' && <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-5'>
                    <div>
                        <p className='text-gray-500 text-lg font-normal text-center'>{`Your account will be automatically charged for the cost. This means you won't need cash, and it helps prevent any problems with payments.`}</p>
                    </div>
                    <div>
                        <p className='text-gray-500 text-lg font-normal text-center'>After each job, you give a rating to your customer. We regularly check these ratings to make sure everyone you work for is respectful, just like you. If a customer breaks our rules, they might not be able to use ADN cleaning service anymore.</p>
                    </div>
                </div>}
            </div>

            <div className='w-full mx-auto max-w-7xl md:px-10 border-b-2	border-slate-400 pt-10'></div>

            <div id='become' className="w-full flex flex-col justify-center items-center pt-14">
                {/* h-full */}
                <div className="w-full mx-auto max-w-3xl ">
                    {/* h-full */}
                    <div className='flex flex-col justify-center items-center mb-12 pt-10'>
                        <p className='text-custom-orange text-3xl font-bold'>JOIN NOW</p>
                        <p className='text-black text-lg font-normal'>Sign up right now and fill in the form below</p>
                    </div>
                    <div className="flex w-full items-center justify-center">
                        <div className="relative flex w-[885px] min-h-[680px] px-3 flex-col justify-center items-center md:px-7 bg-white ">
                            <div className=' absolute top-10 w-full  md:px-10'>
                                <div className='relative flex justify-center items-center w-full'>
                                    <div className=' absolute w-[80%] md:h-3 h-2 rounded-full bg-gray-300'></div>
                                    <div className=' absolute w-[80%] md:h-3 h-2 rounded-full '>
                                        {steps === 2 && <div className=' absolute w-[25%] md:h-3 h-2 rounded-full bg-dark-blue'></div>}
                                        {steps === 3 && <div className=' absolute w-[50%] md:h-3 h-2 rounded-full bg-dark-blue'></div>}
                                        {steps === 4 && <div className=' absolute w-[75%] md:h-3 h-2 rounded-full bg-dark-blue'></div>}
                                        {steps === 5 && <div className=' absolute w-[100%] md:h-3 h-2 rounded-full bg-dark-blue'></div>}
                                    </div>
                                    <div className='absolute w-full grid grid-cols-5'>
                                        <div className='flex flex-col justify-center items-center'>
                                            <div className='h-8 w-8 bg-gray-300 rounded-full flex justify-center items-center'>
                                                <img className='w-6 h-6' src='/checked.png' />
                                            </div>
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            {steps < 2 && <div className='h-8 w-8 bg-gray-300 rounded-full'></div>}
                                            {steps > 1 && <div className='h-8 w-8 bg-gray-300 rounded-full flex justify-center items-center'>
                                                <img className='w-6 h-6' src='/checked.png' />
                                            </div>}
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            {steps < 3 && <div className='h-8 w-8 bg-gray-300 rounded-full'></div>}
                                            {steps > 2 && <div className='h-8 w-8 bg-gray-300 rounded-full flex justify-center items-center'>
                                                <img className='w-6 h-6' src='/checked.png' />
                                            </div>}
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            {steps < 4 && <div className='h-8 w-8 bg-gray-300 rounded-full'></div>}
                                            {steps > 3 && <div className='h-8 w-8 bg-gray-300 rounded-full flex justify-center items-center'>
                                                <img className='w-6 h-6' src='/checked.png' />
                                            </div>}
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            {steps < 5 && <div className='h-8 w-8 bg-gray-300 rounded-full'></div>}
                                            {steps > 4 && <div className='h-8 w-8 bg-gray-300 rounded-full flex justify-center items-center'>
                                                <img className='w-6 h-6' src='/checked.png' />
                                            </div>}
                                        </div>
                                    </div>
                                    <div className='absolute w-full md:grid grid-cols-5 top-5  hidden'>
                                        <div className='flex flex-col justify-center items-center'>
                                            <p className='text-black text-base font-normal text-center'>Post code</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            <p className='text-black text-base font-normal text-center'>Phone</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            <p className='text-black text-base font-normal text-center'>Provide personal data</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            <p className='text-black text-base font-normal text-center'>Upload your documents</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center'>
                                            <p className='text-black text-base font-normal text-center'>Finish</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {steps === 1 && <div className='w-full h-full  flex flex-col justify-start items-center'>
                                <div className="py-5 flex flex-col justify-start items-center">
                                    <img className='h-40 w-40' src='/your-location.png' />
                                    <h2 className="font-Rajdhani text-3xl font-bold text-custom-orange pt-5">
                                        Your Location
                                    </h2>
                                </div>

                                <div className="block flex-col md:flex w-full justify-start ">
                                    <div className='flex justify-center items-center w-full '>
                                        <div className="relative  md:w-1/2 w-full sm:pb-0 pb-1">
                                            <p className='text-black text-base font-normal pb-2'>Enter your Post Code</p>
                                            <input
                                                className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                value={userDetail.pincode}
                                                onChange={(text) => {
                                                    setUserDetail({ ...userDetail, pincode: text.target.value });
                                                }}
                                            />
                                            <button type="button" className="text-white  sm:py-2 py-2 w-28 rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl absolute bottom-[1px] right-[1px]" onClick={() => {
                                                checkCode()
                                            }}>Submit</button>
                                        </div>
                                        {/* {submitted && userDetail.email === "" && (
                                            <p className="text-red-700 mt-1">Email is required</p>
                                        )} */}
                                    </div>
                                </div>
                            </div>}

                            {steps === 2 && <div className='w-full h-full  flex flex-col justify-start items-center'>
                                <div className="py-5 flex flex-col justify-start items-center">
                                    <img className='h-40 w-40' src='/mobile-phone.png' />
                                    <h2 className="font-Rajdhani text-3xl font-bold text-custom-orange pt-5">
                                        Confirm Your Phone
                                    </h2>
                                </div>

                                <div className="block flex-col md:flex w-full justify-start ">
                                    <div className='flex justify-center items-center w-full '>
                                        <div className="relative  md:w-1/2 w-full sm:pb-0 pb-1">
                                            <p className='text-black text-base font-normal pb-2'>Enter your phone number</p>
                                            <input
                                                type='number'

                                                className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                value={userDetail.phone}
                                                onChange={(text) => {
                                                    setUserDetail({ ...userDetail, phone: text.target.value });
                                                }}
                                            />
                                            <button type="button" className="text-white  sm:py-2 py-2 w-28 rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl absolute bottom-[1px] right-[1px]" onClick={() => {
                                                if (!userDetail.phone) {
                                                    props.toaster({ type: "error", message: 'Phone number is required' });
                                                    return
                                                }

                                                if (userDetail.phone.toString().length !== 10) {
                                                    props.toaster({ type: "error", message: 'Phone number is not valid' });
                                                    return
                                                }
                                                setSteps(3)
                                            }}>Submit</button>
                                        </div>
                                        {/* {submitted && userDetail.email === "" && (
                                            <p className="text-red-700 mt-1">Email is required</p>
                                        )} */}
                                    </div>
                                </div>
                            </div>}

                            {steps === 3 && <div className='w-full'>
                                <div className="py-5 block flex-col md:flex w-full justify-start ">
                                    <div className='flex flex-col justify-start items-start w-full '>

                                        <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                                            <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal pb-2'>Name</p>
                                                    <input
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.name}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, name: text.target.value });
                                                        }}
                                                    />
                                                </div>
                                                {submitted && userInfo.name === "" && (
                                                    <p className="text-red-700 mt-1">Name is required</p>
                                                )}
                                            </div>
                                            <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal pb-2'>Surname</p>
                                                    <input
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.surname}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, surname: text.target.value });
                                                        }}
                                                    />
                                                </div>
                                                {submitted && userInfo.surname === "" && (
                                                    <p className="text-red-700 mt-1">Surname is required</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                                            <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal py-2'>City</p>
                                                    <input
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.city}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, city: text.target.value });
                                                        }}
                                                    />
                                                </div>
                                                {submitted && userInfo.city === "" && (
                                                    <p className="text-red-700 mt-1">City is required</p>
                                                )}
                                            </div>
                                            <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal py-2'>Address</p>
                                                    <div className='border  outline-custom-orange rounded-2xl'>
                                                        <LocationDropdown
                                                            color="#000000"
                                                            value={userInfo.address}
                                                            getLocationVaue={getLocationVaue}
                                                            setJobInfo={setUserInfo}
                                                            classes="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 outline-custom-orange flex  justify-center items-center"
                                                        />
                                                    </div>
                                                    {/* <input
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.address}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, address: text.target.value });
                                                        }}
                                                    /> */}
                                                </div>
                                                {submitted && userInfo.address === "" && (
                                                    <p className="text-red-700 mt-1">Address is required</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                                            <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal py-2'>E-mail</p>
                                                    <input
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.email}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, email: text.target.value });
                                                        }}
                                                    />
                                                </div>
                                                {submitted && userInfo.email === "" && (
                                                    <p className="text-red-700 mt-1">Email is required</p>
                                                )}
                                            </div>

                                        </div>

                                        <div className='flex justify-start items-center pt-5'>
                                            <input type='checkbox' onChange={(e) => {
                                                console.log(e);
                                                setDescribed(e.target.checked)
                                                if (e.target.checked) {
                                                    setUserInfo({ ...userInfo, describe: '' })
                                                } else {
                                                    delete userInfo.describe;
                                                    setUserInfo({ ...userInfo })
                                                }
                                            }} />
                                            <p className='text-black text-sm font-normal pl-2'>Tick if you have any criminal records</p>
                                        </div>

                                        <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                                            {described && <div className='w-full'>
                                                <div className="relative  w-full sm:pb-0 pb-1">
                                                    <p className='text-black text-base font-normal py-2'>Describe the reason</p>
                                                    <textarea
                                                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                        value={userInfo.describe}
                                                        onChange={(text) => {
                                                            setUserInfo({ ...userInfo, describe: text.target.value });
                                                        }}
                                                    ></textarea>
                                                </div>
                                                {submitted && userInfo.describe === "" && (
                                                    <p className="text-red-700 mt-1">Describe the reason is required</p>
                                                )}
                                            </div>}
                                        </div>

                                        <div className="w-full flex md:flex-row flex-col justify-center items-center pt-5 text-center gap-5">
                                            <button type="button" className="text-white  sm:py-3 py-2 md:w-96 w-full rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl" onClick={() => { setSteps(2) }}>Back</button>
                                            <button type="button" className="text-white  sm:py-3 py-2 md:w-96 w-full rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl" onClick={() => {
                                                let { anyEmptyInputs } = checkForEmptyKeys(userInfo);
                                                if (anyEmptyInputs.length > 0) {
                                                    setSubmitted(true);
                                                    return;
                                                }
                                                setSteps(4)
                                                setSubmitted(false);

                                            }}>Proceed to Document Upload</button>
                                        </div>
                                    </div>
                                </div>
                            </div>}

                            {steps === 4 && <div className='w-full mt-20'>
                                <div className="py-5 block flex-col md:flex w-full justify-start ">
                                    <div className='flex flex-col justify-center items-center w-full '>

                                        <div className='w-full'>
                                            <div className="relative  w-full sm:pb-0 pb-1">
                                                <p className='text-black text-base font-normal pb-2'>Photo</p>
                                                <input
                                                    type='file'
                                                    className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                    // value={fileUpload.photo}
                                                    onChange={(text) => {
                                                        setFileUpload({ ...fileUpload, photo: text.target.files[0] });
                                                    }}
                                                />
                                            </div>
                                            {submitted && fileUpload.photo === "" && (
                                                <p className="text-red-700 mt-1">Photo is required</p>
                                            )}
                                        </div>

                                        <div className='w-full'>
                                            <div className="relative  w-full sm:pb-0 pb-1">
                                                <p className='text-black text-base font-normal py-2'>ID</p>
                                                <input
                                                    type='file'
                                                    className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                    // value={fileUpload.id}
                                                    onChange={(text) => {
                                                        console.log(text)
                                                        setFileUpload({ ...fileUpload, id: text.target.files[0] });
                                                    }}
                                                />
                                            </div>
                                            {submitted && fileUpload.id === "" && (
                                                <p className="text-red-700 mt-1">ID is required</p>
                                            )}
                                        </div>

                                        <div className='w-full'>
                                            <div className="relative  w-full sm:pb-0 pb-1">
                                                <p className='text-black text-base font-normal py-2'>NI</p>
                                                <input
                                                    type='file'
                                                    className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                    // value={fileUpload.ni}
                                                    onChange={(text) => {
                                                        setFileUpload({ ...fileUpload, ni: text.target.files[0] });
                                                    }}
                                                />
                                            </div>
                                            {submitted && fileUpload.ni === "" && (
                                                <p className="text-red-700 mt-1">NI is required</p>
                                            )}
                                        </div>

                                        <div className='w-full'>
                                            <div className="relative  w-full sm:pb-0 pb-1">
                                                <p className='text-black text-base font-normal py-2'>Proof of the address</p>
                                                <input
                                                    type='file'
                                                    className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                                                    // value={fileUpload.proofAddress}
                                                    onChange={(text) => {
                                                        setFileUpload({ ...fileUpload, proofAddress: text.target.files[0] });
                                                    }}
                                                />
                                            </div>
                                            {submitted && fileUpload.proofAddress === "" && (
                                                <p className="text-red-700 mt-1">Proof of the address is required</p>
                                            )}
                                        </div>

                                        <div className='flex justify-center items-center pt-5'>
                                            <p className='text-black text-sm font-normal'>Max. Size file 2mb, .jpg or .png</p>
                                        </div>

                                        <div className='flex justify-center items-center pt-5'>
                                            <input type='checkbox' onChange={(e) => setAgree(e.target.checked)} />
                                            <p className='text-black text-sm font-normal pl-2'>I have read and agree to the<span className='text-black text-sm font-normal pl-2 underline' onClick={() => window.open('https://www.adncleaningservices.co.uk/terms-conditions/', '_blank')}>ADN Service Agreement</span></p>
                                        </div>

                                        <div className="w-full flex md:flex-row flex-col justify-center items-center pt-5 text-center gap-5">
                                            <button type="button" className="text-white  sm:py-3 py-2 md:w-96 w-full rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl" onClick={() => {
                                                setSteps(3);
                                                setFileUpload({
                                                    photo: "",
                                                    id: "",
                                                    ni: "",
                                                    proofAddress: "",
                                                })
                                            }}>Back</button>
                                            <button type="button" className="text-white  sm:py-3 py-2 md:w-96 w-full rounded-2xl bg-gradient-to-l from-dark-blue to-custom-orange text-xl" onClick={() => {
                                                // let { anyEmptyInputs } = checkForEmptyKeys(fileUpload);
                                                if (!agree) {
                                                    props.toaster({ type: "error", message: 'Please confirm your acceptance of the service agreement to proceed' });
                                                    return;
                                                }
                                                // setSubmitted(false);
                                                // setSteps(5)
                                                submit()
                                            }}>Become a Cleaner</button>
                                        </div>
                                    </div>
                                </div>
                            </div>}

                            {steps === 5 && <div className='w-full'>
                                <div className="py-5 flex flex-col justify-center items-center">
                                    <img className='h-40 w-40' src='/checked.png' />
                                    <h2 className="font-Rajdhani text-2xl font-bold text-custom-orange pt-5 text-center">
                                        Thanks You For Submitting Your Application!
                                    </h2>
                                    <p className='text-black text-lg font-normal text-center'>Please check your email for further instructions</p>
                                </div>
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BecomeACleaner