/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import { BiMap } from 'react-icons/bi'
import { useRouter } from "next/router";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlineDateRange } from "react-icons/md";
import { TbListDetails } from "react-icons/tb";
import { Api } from '../src/services/service';
import moment from 'moment';
import { FormControlLabel, FormGroup, Switch } from '@material-ui/core';
import { LuCalendarRange } from "react-icons/lu";
import { IoMdAdd } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import { MdOutlinePayments } from "react-icons/md";
import { FiPrinter } from "react-icons/fi";
import { BsThreeDots } from "react-icons/bs";
import Select from 'react-select';
import { MdOutlineCancel } from "react-icons/md";
import dynamic from "next/dynamic";
const GlobalModal = dynamic(() => import("../src/components/Modal/modal"));
import { GoogleMap, useJsApiLoader, LoadScript, DrawingManager, Polygon, DistanceMatrixService, Marker } from "@react-google-maps/api";
import * as rdd from "react-device-detect";
import { MdCancel } from 'react-icons/md'
import CreateJob from '../src/components/createJob';
import CheckCode from '../src/components/CheckCode';
import Swal from "sweetalert2";
import * as htmlToImage from "html-to-image";
import Stripe from '../src/components/StripeCreatePayment';

function JobsDetails(props) {
    const router = useRouter();
    console.log(router)
    const [userJobDetails, setUserJobDetails] = useState([]);
    const [modalIsOpen, setIsOpen] = React.useState(false);
    const [opt, setOpt] = useState([]);
    const [selected, setSelected] = useState([]);
    const [guardList, setGuardList] = React.useState([]);

    const [userModel, setUserModel] = useState(false);
    const [createPayment, setCreatePatment] = useState(false);
    const [open, setOpen] = useState(false);
    const [map, setMap] = React.useState(null);
    const [step, setStep] = React.useState(1)
    const handleClose = () => {
        setOpen(false);
        // setOrganizationOpen(false);
        setUserModel(false)
    };

    const libraries = ["places"];
    const containerStyle = {
        width: rdd.isMobile ? "100%" : "100%",
        height: rdd.isMobile ? "100%" : "192px",
    };
    const [center, setCenter] = useState({
        lat: 51.46716,
        lng: -0.0606,
    });

    useEffect(() => {
        if (router.query.payment_intent_client_secret) {
            updateBooking()
        } else {
            jobDetails()
        }

        getCleaners()
    }, []);


    // const { isLoaded } = useJsApiLoader({
    //     id: 'google-map-script',
    //     googleMapsApiKey: process.env.NEXT_PUBLIC_MAP_KEY
    // })


    // const onLoad = React.useCallback(function callback(map) {
    //     // This is just an example of getting and using the map instance!!! don't just blindly copy!
    //     const bounds = new window.google.maps.LatLngBounds(center);
    //     map.fitBounds(bounds);

    //     setMap(map)
    // }, [])

    // const onUnmount = React.useCallback(function callback(map) {
    //     setMap(null)
    // }, [])

    const sendinvoice = () => {
        Swal.fire({
            title: 'Are You sure you want to send invoice to the client',
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes",
            cancelButtonText: "No"
        }).then(function (result) {
            if (result.isConfirmed) {
                props.loader(true);
                var node = document.getElementById("my-node");

                htmlToImage
                    .toPng(node)
                    .then(function (dataUrl) {
                        // setIsCapture(false);

                        const data = {
                            // bill?.client?.email
                            // email: userJobDetails.contactInfo.email,
                            book_id: userJobDetails._id,
                            attachment: dataUrl,
                            name: 'Invoice.png'
                        };

                        Api("post", "sendAttachedwithEmail", data, router).then(
                            (res) => {
                                props.loader(false);
                                if (res.status) {
                                    props.toaster({ type: "success", message: "Sent Successfully" });
                                } else {
                                    props.toaster({ type: "error", message: res.message });
                                }
                            },
                            (err) => {
                                props.loader(false);
                            }
                        );
                    })
                    .catch(function (error) {
                        props.loader(false);
                        console.error("oops, something went wrong!", error);
                    });
            }
        })

    };




    useEffect(() => {
        let newArray = opt?.filter((o) =>
            userJobDetails?.invites?.some((f) => o?.value === f?.invited?._id)
        );
        console.log(newArray);
        setSelected(newArray);
    }, [userJobDetails]);

    const adminReject = (type) => {
        let url = ''
        let title = ''
        if (type) {
            title = "Do you want to Active the booking?"
            url = 'admin/active'
        } else {
            title = "Do you want to cancel the booking?"
            url = 'admin/reject'
        }
        Swal.fire({
            title,
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes",
            cancelButtonText: "No"
        })
            .then(function (result) {
                if (result.isConfirmed) {
                    const data = {
                        id: userJobDetails?._id,
                    };

                    props.loader(true);
                    Api("post", url, data, router).then(
                        async (res) => {
                            props.loader(false);
                            if (res?.status) {
                                setUserJobDetails({ ...userJobDetails, active: type });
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
                }
            })


    };

    const assignJob = () => {
        props.loader(true);
        let assignId = [];
        selected.forEach((ele) => {
            // if (assinedUser.length > 0) {
            //   assinedUser.forEach((e) => {
            //     if (ele?.value !== e) {
            //       assignId.push(ele.value);
            //     }
            //   });
            // } else {
            assignId.push(ele.value);
            // }
        });
        console.log(assignId);
        const data = {
            // applicant: assignId,
            id: userJobDetails._id,
            invited: assignId,
            posted_by: userJobDetails?.booking_for?._id,
        };
        Api("post", `user/invite`, data, router).then(async (res) => {
            props.loader(false);
            if (res.status) {
                jobDetails()
                assignId = []
                props.toaster({ type: "success", message: res.data.message || "" });
            } else {
                props.toaster({ type: "success", message: res.message });
            }
        });
    };

    const getCleaners = (item) => {
        props.loader(true);
        Api("get", "get-cleaners", "", router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    let options = [];
                    res.data.forEach((ele, index) => {
                        options.push({
                            label: ` ${ele.username}${ele?.pincode ? '-' : ''}${ele?.pincode || ''}`,
                            value: ele._id,
                            disabled: false,
                        });
                        // if (res.data.guards.length === index + 1) {
                        //   console.log(item);
                        //   if (item !== undefined) {
                        //     setAssignedUser(item);
                        //     const opts = options.filter((el) => {
                        //       return item?.find((element) => {
                        //         return element === el.value;
                        //       });
                        //     });
                        //     console.log(opts);
                        //     setSelected(opts);
                        //   }

                        setOpt(options);
                        let newArray = options?.filter((o) =>
                            userJobDetails?.invites?.some((f) => o?.value === f?.invited?._id)
                        );
                        console.log(newArray);
                        setSelected(newArray);
                        console.log("opt=========>", options);
                        // }
                    });
                    setGuardList(res.data);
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

    const jobDetails = () => {
        props.loader(true);
        Api("get", `user/jobDetails/${router?.query?.id}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setUserJobDetails(res?.data);
                    // setMainUser(res?.data);
                    if (res?.data?.paymentStatus === 'SUCCESS') {
                        setStep(5)
                    } else if (res?.data?.invites?.length > 0) {
                        let data = res?.data?.invites.find(f => f.status === "ACCEPTED")
                        if (data.isSubmitted) {
                            setStep(4)
                        } else if (data.isStart) {
                            setStep(3)
                        } else {
                            setStep(2)
                        }

                    } else {
                        setStep(1)
                    }
                    setCenter({
                        lat: res?.data?.location?.coordinates[1],
                        lng: res?.data?.location?.coordinates[0],
                    })
                }
                console.log(res?.data)
                // else {
                //   console.log(res?.data?.message);
                //   props.toaster({ type: "error", message: res?.data?.message });
                // }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const updateBooking = () => {
        props.loader(true);
        const Data = {
            id: router?.query?.id,
            payment_intent_client_secret: router?.query?.payment_intent_client_secret,
        }
        Api("post", '/user/booking-update', Data, router).then(
            (res) => {
                props.loader(false);
                if (res?.status) {
                    jobDetails()
                }
                console.log(res?.data)

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const handleDialogClose = () => {
        setIsOpen(false);
    };

    const onEdit = (type) => {
        localStorage.setItem('service-detail', JSON.stringify(JSON.parse(userJobDetails?.fullObj).serviceDetails));
        localStorage.setItem('for', 'update');
        localStorage.setItem('book-id', userJobDetails?._id);
        localStorage.setItem('code', userJobDetails?.postcode);
        localStorage.setItem('contIfo', JSON.stringify(userJobDetails?.contactInfo));
        localStorage.setItem('slot', JSON.stringify(userJobDetails?.slot));
        if (userJobDetails?.otherInfo && userJobDetails?.otherInfo.length > 0) {
            localStorage.setItem('otherInfo', JSON.stringify(userJobDetails?.otherInfo));
        }

        if (userJobDetails?.location) {
            localStorage.setItem('location', JSON.stringify(userJobDetails?.location));
        }

        if (type === 'address') {
            router.push('/booking/service-detail?&step=4&for=update')
        } if (type === 'date') {
            router.push('/booking/service-detail?&step=2&for=update')
        } if (type === 'regularCleaning') {
            router.push('booking/service-detail?step=3&id=undefined&for=update')
        }
    }

    const capturePayment = () => {
        props.loader(true);
        Api("get", `payment/capture/${userJobDetails._id}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setUserJobDetails({ ...userJobDetails, paymentStatus: 'SUCCESS' })
                    props.toaster({ type: "success", message: res.message });
                }
                console.log(res?.data)

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    function convertMinutesToHoursAndMinutes() {

        let minutes = 0
        userJobDetails?.services?.forEach((item) => {
            if (item.quantity) {
                minutes = minutes + (item.quantity * item.value)
            }
        }
        )
        console.log(minutes)
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}m`
    }

    return (
        <div className="px-5 pb-5 md:pt-5 pt-20">
            <div onClick={() => router.back()} className='flex flex-row items-center cursor-pointer'>
                <IoIosArrowBack />
                <p className='text-black text-base font-bold font-nunito'>All Jobs</p>
            </div>
            <div className='flex justify-between'>
                <div>
                    <p className='text-black text-2xl font-bold mb-2 font-nunito'>{userJobDetails?.name} <span className='text-gray-500	 text-2xl font-normal'>for</span> {userJobDetails?.contactInfo?.name} <span className='text-gray-500 text-base font-normal'>Job {userJobDetails?._id}</span></p>
                    {/* <select className='bg-custom-blue p-2 rounded-lg outline-none text-white text-base font-bold ml-2' placeholder='Territory London'>
                        <option className='p-5 text-white text-base font-normal'>Territory <span className='text-2xl'>London</span></option>
                    </select> */}
                </div>
                {/* <div>
                    <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='All Territories'>
                        <option className='p-5'>London</option>
                    </select>
                </div> */}
            </div>

            <div className='bg-custom-lightgray w-full  mt-5 mb-10 rounded justify-center items-center grid md:grid-cols-5 grid-cols-1'>
                {/* <div>

            </div> */}
                <p className={` text-xl font-bold text-center font-nunito py-2 h-full ${step > 0 ? 'bg-custom-blue text-white ' : 'text-black'} `}>Scheduled</p>
                <p className={` text-xl font-bold text-center font-nunito py-2 h-full ${step > 1 ? 'bg-custom-blue text-white ' : 'text-black'} `}>En Route</p>
                <p className={` text-xl font-bold text-center font-nunito py-2 h-full ${step > 2 ? 'bg-custom-blue text-white ' : 'text-black'} `}>Started</p>
                <p className={` text-xl font-bold text-center font-nunito py-2 h-full ${step > 3 ? 'bg-custom-blue text-white ' : 'text-black'} `}>Complete</p>
                <p className={` text-xl font-bold text-center font-nunito py-2 h-full ${step > 4 ? 'bg-custom-blue text-white ' : 'text-black'} `}>Paid</p>
            </div>

            <div className='grid md:grid-cols-5 grid-cols-1  w-full md:gap-5'>
                <div className='col-span-3 w-full'>
                    <div className='border border-custom-orange rounded-lg col-span-3 w-full bg-white h-auto shadow-xl'>

                        {/* {userJobDetails?.location && isLoaded &&
                            // < LoadScript
                            //     id="script-loader"
                            //     googleMapsApiKey={process.env.NEXT_PUBLIC_MAP_KEY}
                            //     language="en"
                            //     region="us"
                            //     libraries={libraries}
                            //     loadingElement

                            // >
                            <GoogleMap
                                mapContainerStyle={containerStyle}
                                center={center}
                                zoom={13.5}
                                onLoad={onLoad}
                                onUnmount={onUnmount}

                            >
                                <Marker
                                    onClick={() => window.open("https://maps.google.com?q=" + center.lat + "," + center.lng)}
                                    position={center}
                                ></Marker>
                            </GoogleMap>
                            // </LoadScript>
                        } */}


                        <div className='py-5 px-10 grid md:grid-cols-10 grid-cols-1'>
                            <div className='md:mt-5 md:mb-0 mb-2'>
                                <BiMap className='h-7 w-7' />
                            </div>
                            <div className='col-span-6'>
                                <p className='text-black text-xs font-bold font-nunito  md:mb-0 mb-2'>JOB LOCATION</p>
                                <p className='text-black text-2xl font-bold font-nunito'>{userJobDetails?.contactInfo?.address}</p>
                                <p className='text-black text-base font-semibold font-nunito'>{userJobDetails?.postcode}</p>
                                <p className='text-black text-base font-semibold mt-2 cursor-pointer' onClick={() => window.open("https://maps.google.com?q=" + center.lat + "," + center.lng)}>View directions</p>
                            </div>
                            <div className='col-span-3 flex md:justify-end justify-start md:mt-0 mt-2'>
                                <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-36 h-10 rounded-[8px]' onClick={() => { onEdit('address') }}
                                >Edit address</button>
                            </div>
                        </div>
                        <div className='border-b border-custom-gray'></div>

                        <div className='py-5 px-10 grid md:grid-cols-10 grid-cols-1 '>
                            <div className='md:mt-5 md:mb-0 mb-2'>
                                <MdOutlineDateRange className='h-7 w-7' />
                            </div>
                            <div className='col-span-4 md:mt-0 mt-8'>
                                <p className='text-black text-xs font-bold font-nunito  md:mb-0 mb-2'>DATE & TIME</p>
                                <p className='text-black text-2xl font-bold font-nunito'>{userJobDetails?.slot?.time}</p>
                                <p className='text-black text-base font-semibold font-nunito'>{moment(userJobDetails?.slot?.date).format('dddd - MMM DD, YYYY')}</p>
                            </div>
                            <div className='col-span-5 flex justify-end gap-3 md:mt-0 mt-2'>
                                {userJobDetails?.active && <button className='text-black text-xl bg-none font-semibold font-nunito w-24 h-10 rounded-[8px] border-custom-blue border' onClick={() => adminReject(false)}>Cancel</button>}
                                {!userJobDetails?.active && <button className='text-black text-xl bg-none font-semibold font-nunito w-24 h-10 rounded-[8px] border-custom-blue border' onClick={() => adminReject(true)}>Active</button>}
                                <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-36 h-10 rounded-[8px]' onClick={() => { onEdit('date') }}>Reschedule</button>
                            </div>
                        </div>
                        <div className='border-b border-custom-gray'></div>

                        <div className='py-5 px-10'>
                            <div className='grid md:grid-cols-10 grid-cols-1 '>
                                <div className='md:mt-5  md:mb-0 mb-2'>
                                    <TbListDetails className='h-7 w-7' />
                                </div>
                                <div className='col-span-6'>
                                    <p className='text-black text-xs font-bold font-nunito  md:mb-0 mb-2'>JOB DETAILS</p>
                                    <p className='text-black text-2xl font-bold font-nunito'>{userJobDetails?.name}</p>
                                    {/* <p className='text-black text-base font-bold font-nunito'>Domestic Cleaning Services</p> */}
                                    {userJobDetails?.name === 'Regular Cleaning' && <p className='text-black text-base font-normal font-nunito'><span className='font-bold'>Total Hours :</span> {convertMinutesToHoursAndMinutes()}</p>}

                                    {/* <p className='text-black text-base font-normal font-nunito'>{moment(userJobDetails?.slot?.start_date).format("hh")} hours {moment(userJobDetails?.slot?.start_date).format("mm")} minutes</p> */}

                                    {/* 5 hours 15 minutes */}
                                </div>
                                <div className='col-span-3 flex md:justify-end justify-start md:mt-0 mt-2'>
                                    <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-36 h-10 rounded-[8px]' onClick={() => { onEdit('regularCleaning') }}>Edit service</button>
                                </div>
                            </div>
                            {/* <div className='pl-[56px] pt-5'>
                            <p className='text-black text-base font-bold font-nunito'>Property Type?</p>
                            <p className='text-black text-base font-normal font-nunito'>Flat</p>
                        </div> */}
                            <div className='pl-[50px] pt-5'>
                                {userJobDetails?.name === 'Regular Cleaning' && userJobDetails?.services?.map((ser, i) => (
                                    <div key={i}>
                                        <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                            {ser?.title}{ser?.quantity > 0 && ` - ${ser?.value * ser?.quantity} mins`}
                                        </p>
                                    </div>
                                ))}

                                {userJobDetails?.name !== 'Regular Cleaning' && userJobDetails?.services?.map((ser, i) => (
                                    <div key={i}>
                                        {i === 0 && <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                            {ser?.title}
                                        </p>}
                                        {i !== 0 && <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                            {ser?.title}{ser?.quantity > 0 ? ` - £${ser?.value * ser?.quantity}` : `- £${ser?.value}`}
                                        </p>}
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>

                    <div className='border border-custom-orange rounded-lg col-span-3 w-full bg-white h-auto shadow-xl md:mt-10 mt-5'>
                        <div className='py-5 md:px-10 px-5 bg-white rounded-lg' id="my-node" >
                            {/* grid md:grid-cols-9  w-full */}
                            <div className='flex justify-between' >
                                <div className='col-span-3'>
                                    <div className='flex flex-row pb-2'>
                                        <p className='text-black text-2xl font-bold font-nunito'>Invoice</p>
                                        <button className='text-white text-sm  bg-custom-blue font-normal font-nunito w-12 h-8 rounded-[8px] flex justify-center items-center ml-3'>Draft</button>
                                    </div>
                                    <p className='text-black text-base font-normal font-nunito'>Due Feb 13, 2024</p>
                                </div>
                                {/* <div className='col-span-3'>
                                    <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold md:mb-0 mb-2 font-nunito' placeholder='Add Payment'>
                                        <option value='payment' className='font-nunito'>Add Payment</option>
                                        <option value='create' className='font-nunito'>Create a charge </option>
                                        <option value='record' className='font-nunito'>Record a payment</option>
                                    </select>
                                </div> */}
                                <div className='flex justify-center'>
                                    <div className='flex justify-center text-white text-sm  bg-custom-blue font-normal font-nunito w-8 h-8 rounded-[8px]  items-center text-center'>
                                        <MdOutlineMail className='h-5 w-5 text-white' onClick={sendinvoice} />
                                    </div>
                                </div>
                                {/* <div className='flex justify-center'>
                                    <div className='flex justify-center text-white text-sm  bg-custom-blue font-normal font-nunito w-8 h-8 rounded-[8px]  items-center text-center'>
                                        <FiPrinter className='h-5 w-5 text-white' />
                                    </div>
                                </div>
                                <div className='flex justify-center'>
                                    <div className='flex justify-center text-white text-sm  bg-custom-blue font-normal font-nunito w-8 h-8 rounded-[8px]  items-center text-center'>
                                        <BsThreeDots className='h-5 w-5 text-white' />
                                    </div>
                                </div> */}
                            </div>

                            <div className='flex justify-between py-5'>
                                <div>

                                    {/* <p className='text-black text-lg font-bold font-nunito'>£0.00</p>
                                    <p className='text-black text-base font-normal font-nunito'>£0.00</p> */}
                                </div>
                                <div>
                                    <p className='text-black text-lg font-bold font-nunito'>£{userJobDetails?.amount}</p>
                                    <p className='text-black text-base font-normal font-nunito'>Amount due</p>
                                </div>
                            </div>

                            <div className='border-b border-custom-gray'></div>

                            <div>
                                <div className='flex justify-between py-5'>
                                    <div>
                                        <p className='text-black text-base font-bold font-nunito'>{userJobDetails?.name}</p>
                                    </div>
                                    {/* <div className='flex flex-row justify-center items-center'>
                                        <p className='text-black text-base font-normal font-nunito pr-5'>Amount due</p>
                                        <MdEdit className='h-5 w-5' />
                                    </div> */}
                                </div>

                                {/* <div>
                                    <p className='text-black text-base font-normal font-nunito'>2 Bedrooms (£180.00)</p>
                                    <p className='text-black text-base font-normal font-nunito'>1 living room (£50.00)</p>
                                    <p className='text-black text-base font-normal font-nunito'>1 Bathroom (£50.00)</p>
                                </div> */}

                                <div >
                                    {/* className='pl-[50px] pt-5' */}
                                    {userJobDetails?.name === 'Regular Cleaning' && userJobDetails?.services?.map((ser, i) => (
                                        <div key={i}>
                                            <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                                {ser?.title}{ser?.quantity > 0 && ` (${ser?.value * ser?.quantity} mins)`}
                                            </p>
                                        </div>
                                    ))}

                                    {userJobDetails?.name !== 'Regular Cleaning' && userJobDetails?.services?.map((ser, i) => (
                                        <div key={i}>
                                            {i === 0 && <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                                {ser?.title}
                                            </p>}
                                            {i !== 0 && <p className="text-black md:text-base text-sm font-normal font-nunito leading-sm ml-2">
                                                {ser?.title}{ser?.quantity > 0 ? `  (£${ser?.value * ser?.quantity})` : `- £${ser?.value}`}
                                            </p>}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className='border-b border-custom-gray pt-3 pb-5'></div>

                            <div className='flex'>
                                {/* <button className='text-black text-lg font-semibold font-nunito w-[145px] h-10 rounded-[8px] my-5 flex justify-between items-center px-1 hover:bg-custom-blue hover:text-white'><IoMdAdd className='text-black hover:text-white' />Add line Item</button> */}
                                {userJobDetails?.name === 'Regular Cleaning' && <div className='flex w-full items-center pr-5'>
                                    <p className='text-black text-lg font-bold  font-nunito'>Total Hours</p>
                                    {userJobDetails?.name === 'Regular Cleaning' && <p className='text-black text-base font-normal font-nunito pl-5'> {convertMinutesToHoursAndMinutes()}</p>}

                                </div>}
                                <div className='flex flex-col justify-center  items-end w-full'>
                                    {/* <div className='flex'>
                                        <p className='text-black text-base font-normal w-full font-nunito'>Subtotal</p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'>£{userJobDetails?.amount}</p>
                                    </div>
                                    <div className='flex'>
                                        <p className='text-black text-base font-normal w-full  font-nunito'>Add discount</p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'></p>
                                    </div>
                                    <div className='flex'>
                                        <p className='text-black text-base font-normal w-full font-nunito'>Add tax</p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'></p>
                                    </div>
                                    <div className='flex'>
                                        <p className='text-black text-base font-normal w-full font-nunito'>Add tip</p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'>—</p>
                                    </div>
                                    <div className='flex'>
                                        <p className='text-black text-base font-normal w-full font-nunito'>Total </p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'>£0.00</p>
                                    </div>
                                    <div className='flex'>
                                        <p className='text-black text-base font-normal w-full font-nunito'>Amount paid</p>
                                        <p className='text-black text-base font-normal font-nunito pl-5 w-48 text-right'>£0.00</p>
                                    </div> */}

                                    <div className='flex'>
                                        <p className='text-black text-lg font-bold w-full font-nunito'>Total due</p>
                                        <p className='text-black text-lg font-bold font-nunito pl-5 w-48 text-right'>£{userJobDetails?.amount}</p>
                                    </div>
                                </div>
                            </div>

                            {/* <div className='border-b border-custom-gray  pt-5'></div>

                            <div className='pt-5'>
                                <p className='text-black text-base font-bold font-nunito'>Payments</p>
                                <div className='flex flex-col text-center justify-center items-center pt-5'>
                                    <MdOutlinePayments className='h-5 w-5' />
                                    <p className='text-black text-base font-bold font-nunito'>No payments</p>
                                    <p className='text-black text-base font-normal font-nunito text-center'>When you process or record a payment for this invoice, it will appear here.</p>
                                </div>
                            </div> */}

                        </div>
                    </div>
                </div>

                <div className='col-span-2 md:mt-0 mt-5'>
                    <div className='border border-custom-orange rounded-lg  w-full bg-white p-5 h-auto shadow-xl'>
                        <div className='flex justify-between items-center'>
                            <div>
                                <p className='text-black text-lg font-bold font-nunito'>Customer</p>
                            </div>
                            <div>
                                {/* <p className='text-black text-base font-medium font-nunito'>Edit</p> */}
                            </div>
                        </div>

                        <div className='flex justify-start items-center my-3'>
                            <div>
                                <p className='bg-[#2A2862] rounded-full h-10 w-10 text-white text-xl font-normal font-nunito flex justify-center items-center cursor-pointer'>{userJobDetails?.contactInfo?.name?.charAt(0).toUpperCase()}</p>
                            </div>
                            <p className='text-black text-xl font-bold font-nunito ml-2'>{userJobDetails?.contactInfo?.name}</p>
                        </div>

                        <div className='flex justify-start items-center mb-3'>
                            <div>
                                <IoCallOutline className='h-5 w-5' />
                            </div>
                            <p className='text-black text-base font-semibold font-nunito ml-2'>{userJobDetails?.contactInfo?.number}</p>
                        </div>

                        <div className='flex justify-start items-center mb-3'>
                            <div>
                                <MdOutlineMail className='h-5 w-5' />
                            </div>
                            <p className='text-black text-base font-semibold font-nunito ml-2'>{userJobDetails?.contactInfo?.email}</p>
                        </div>

                        <div className='border-b border-custom-gray'></div>

                        <div>
                            <div className='flex justify-between items-center mt-3'>
                                <div>
                                    <p className='text-black text-sm font-bold font-nunito'>BILLING ADDRESS</p>
                                </div>
                                <div>
                                    {/* <p className='text-black text-base font-medium font-nunito'>Edit</p> */}
                                </div>
                            </div>
                            <p className='text-black text-base font-medium font-nunito mb-3'>{userJobDetails?.contactInfo?.address}</p>
                        </div>

                        {/* <div className='border-b border-custom-gray'></div> */}

                        {/* <div>
                            <div className='flex justify-between items-center mt-3'>
                                <div>
                                    <p className='text-black text-sm font-bold font-nunito'>EXPECTED PAYMENT METHOD</p>
                                </div>
                                <div>
                                   
                                </div>
                            </div>
                            <div className='flex items-center'>
                                <img className='h-5 w-10 rounded' src='/map.jpg' />
                                <p className='text-black text-base font-medium font-nunito pl-2 flex justify-center items-center'>Mastercard •••• 5447</p>
                            </div>
                        </div> */}
                        {/* <div className='border-b border-custom-gray'></div>
                        <div className='flex flex-col mt-3'>
                            <p className='text-black text-sm font-bold font-nunito'>EXPECTED PAYMENT METHOD</p>
                            <p className='text-black text-base font-medium font-nunito'>Same as service address</p>
                            <p className='text-black text-base font-semibold font-nunito mb-3'>Add a card to charge later</p>
                        </div> */}
                    </div>

                    <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>
                        <div className='flex justify-start items-center mb-5'>
                            <p className='text-black text-lg font-bold font-nunito'>Team</p>
                        </div>
                        <div className='flex justify-between items-center mb-2'>
                            <div>
                                <p className='text-black text-base font-bold font-nunito'>JOB REQUIREMENTS</p>
                            </div>
                            <div>
                                {/* <p className='text-black text-base font-medium font-nunito'>Edit</p> */}
                            </div>
                        </div>
                        <div className='flex justify-between items-center mb-2'>
                            <div>
                                <p className='text-black text-base font-semibold font-nunito'>Workers needed</p>
                            </div>
                            <div>
                                <p className='text-black text-base font-medium font-nunito'>1 service provider</p>
                            </div>
                        </div>
                        <div className='flex justify-between items-center mb-2'>
                            <div>
                                <p className='text-black text-base font-semibold font-nunito'>Skills needed
                                </p>
                            </div>
                            <div>
                                <p className='text-black text-base font-medium font-nunito'>No skill tags required
                                </p>
                            </div>
                        </div>
                        <div className='border-b border-custom-gray'></div>

                        <div>
                            <div className='flex justify-between items-center mt-2'>
                                <div>
                                    <p className='text-black text-sm font-bold font-nunito'>ASSIGNED</p>
                                </div>
                                <div>
                                    {/* <p className='text-black text-base font-medium font-nunito cursor-pointer' onClick={() => { setIsOpen(true); }}>Assign more</p> */}
                                    <button className='text-white text-base bg-custom-blue font-medium font-nunito w-32 h-10 rounded-[8px] cursor-pointer' onClick={() => { setIsOpen(true); }}>Assign more</button>
                                </div>
                            </div>

                            {userJobDetails?.invites?.map((item, i) => (
                                <div key={i} className='flex justify-between items-center my-3'>
                                    <div className='flex'>
                                        <p className='bg-[#2A2862] rounded-full h-8 w-8 text-white text-sm font-normal font-nunito flex justify-center items-center cursor-pointer'>{item?.invited?.fullName?.charAt(0).toUpperCase()}</p>
                                        <p className='text-black text-lg font-semibold font-nunito ml-2'>{item?.invited?.fullName}</p>
                                    </div>
                                    <div>
                                        {!item?.isStart && <p className='text-red-400 text-xs font-bold font-nunito'>Not Started</p>}
                                        {item?.isStart && !item?.isSubmitted && <p className='text-green-400 text-xs font-bold font-nunito'>Started</p>}
                                        {item?.isSubmitted && <p className='text-green-400 text-xs font-bold font-nunito'>{item?.totalhrs} Hours</p>}
                                    </div>
                                </div>))}
                        </div>

                        {/* <div className='border-b border-custom-gray pt-2'></div>

                        <div className='flex justify-between'>
                            <div className='mt-2'>
                                <p className='text-black text-base font-semibold font-nunito'>Offer job to service providers</p>
                                <p className='text-black text-base font-normal font-nunito'>Allows qualified, available providers to see and claim this job.</p>
                            </div>
                            <div className='flex justify-center items-center'>
                                <Switch defaultChecked />
                            </div>
                        </div> */}
                    </div>

                    <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>
                        <div className='flex justify-start items-center mb-5'>
                            <p className='text-black text-lg font-bold font-nunito'>Comments</p>
                        </div>
                        {!userJobDetails?.contactInfo?.comment && <div className='flex flex-col text-center justify-center items-center'>
                            <LuCalendarRange className='h-5 w-5' />
                            <p className='text-black text-base font-bold font-nunito'>No internal job or customer notes</p>
                            <p className='text-black text-base font-normal font-nunito'>Notes and attachments are only visible to employees with appropriate permissions.</p>
                            {/* <button className='text-black text-lg border border-custom-blue font-semibold font-nunito w-[115px] h-10 rounded-[8px] my-5 flex justify-between items-center px-1'><IoMdAdd />Add Note</button> */}
                        </div>}
                        {userJobDetails?.contactInfo?.comment && <div className='flex flex-col text-center justify-center items-center'>
                            <LuCalendarRange className='h-5 w-5' />
                            {/* <p className='text-black text-base font-bold font-nunito'>No internal job or customer notes</p> */}
                            <p className='text-black text-base font-normal font-nunito'>{userJobDetails?.contactInfo?.comment}</p>
                            {/* <button className='text-black text-lg border border-custom-blue font-semibold font-nunito w-[115px] h-10 rounded-[8px] my-5 flex justify-between items-center px-1'><IoMdAdd />Add Note</button> */}
                        </div>}

                        <div className='border-b border-custom-gray pt-5'></div>

                        {userJobDetails.otherInfo?.length > 0 && <div>
                            <p className="text-black text-xl font-semibold pt-5">Other Information </p>
                            <div className="pt-5">
                                {/* border border-custom-blue bg-[#ffffff12] rounded-xl  */}
                                {userJobDetails.otherInfo?.map((item, i) => (
                                    <div key={i}>
                                        <div className={` justify-start items-start ${!item?.value ? 'hidden' : 'flex'}`}>
                                            <input className="h-5 w-5" type="checkbox" checked={item?.value} readOnly={true} />
                                            <p className="text-black md:text-base	text-sm	font-normal pl-5">{item?.title}</p>
                                        </div>
                                        {item?.des && <div>
                                            <p className="text-black text-xl font-semibold py-2">Key Pickup Note</p>
                                            <p className="w-full rounded-[7px] py-2 outline-none text-black"  >{item?.des}</p>
                                        </div>}
                                    </div>
                                ))}
                            </div>
                        </div>}
                    </div>

                    {userJobDetails?.active && <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>

                        {userJobDetails?.payment_intent_client_secret && userJobDetails.active && <div>
                            <div>
                                <div className='flex justify-between items-center '>
                                    <div>
                                        <p className='text-black text-lg font-bold font-nunito'>Payment</p>
                                    </div>
                                    <div>
                                        {userJobDetails.paymentStatus === 'PENDING' && <button className='text-white text-base bg-custom-blue font-medium font-nunito w-36 h-10 rounded-[8px] cursor-pointer' onClick={capturePayment}>Capture Payment</button>}
                                        {userJobDetails.paymentStatus === 'SUCCESS' && <buttom disabled={true} className=' md:text-lg text-[10px] font-normal font-nunito cursor-pointer bg-[#19163790] text-white rounded-md p-2' >Captured</buttom>}
                                    </div>
                                </div>
                            </div>
                            <div className='border-b border-custom-gray pt-2'></div>
                        </div>}
                        {!userJobDetails?.payment_intent_client_secret && userJobDetails.active && <div>
                            <div className='flex justify-between mb-5'>
                                <div className='mt-2'>
                                    <p className='text-black text-lg font-bold font-nunito'>Payment</p>

                                </div>
                                <div className='flex justify-center items-center'>
                                    <button className='text-white text-base bg-custom-blue font-medium font-nunito w-36 h-10 rounded-[8px] cursor-pointer' onClick={() => { setCreatePatment(true) }}>Create Payment</button>
                                </div>
                            </div>
                            {createPayment && <Stripe jobdetail={userJobDetails} props={props} />}
                        </div>}
                    </div>}

                    {/* <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>
                        <div className='flex justify-start items-center mb-5'>
                            <p className='text-black text-lg font-bold font-nunito'>Customer notifications</p>
                        </div>
                        <div className='flex flex-col justify-start items-start'>
                            <p className='text-black text-base font-bold font-nunito'>NOTIFICATION PREFERENCES</p>
                            <FormGroup>
                                <FormControlLabel className='font-nunito' control={<Switch defaultChecked />} label="Emails" />
                                <FormControlLabel className='font-nunito' control={<Switch defaultChecked />} label="Text messages" />
                            </FormGroup>
                        </div>
                        <div className='flex justify-start items-center'>
                            <div className='bg-[#2A2862] rounded-full h-10 w-10  flex justify-center items-center'>
                                <MdOutlineMail className='text-white h-5 w-5' />
                            </div>
                            <div className='pl-5'>
                                <p className='text-black text-sm font-normal font-nunito'>Confirmation</p>
                                <p className='text-black text-sm font-bold font-nunito'>Appointment Confirmation</p>
                                <p className='text-black text-sm font-normal font-nunito'>15 days ago · Email · Opened</p>
                            </div>
                        </div>
                    </div> */}

                    {/* <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>
                        <div className='flex flex-col justify-start items-start mb-5'>
                            <p className='text-black text-lg font-bold font-nunito pb-4'>Customer feedback</p>
                            <p className='text-black text-base font-normal font-nunito'>An email will be sent to the customer asking them to rate the service after the job is marked complete.</p>
                        </div>
                    </div> */}

                    {/* <div className='border border-custom-orange rounded-lg col-span-2 w-full bg-white p-5 h-auto md:mt-10 mt-5 shadow-xl'>
                        <div className='flex flex-col justify-start items-start mb-5'>
                            <p className='text-black text-lg font-bold font-nunito pb-4'>Conversion summary</p>
                        </div>
                    </div> */}

                    {/* <GlobalModal small={true} isOpen={modalIsOpen} handleCloseModal={() => {

                        setIsOpen(false);
                    }}> */}
                    {modalIsOpen &&
                        <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                            <div className="relative w-full my-6 mx-auto max-w-2xl bg-dark-blue rounded-xl">
                                {/*content*/}
                                <div className="border-0 rounded-md p-5 shadow-2xl relative flex flex-col w-full bg-dark-blue outline-none focus:outline-none">
                                    <div className="w-full  bg-dark-blue">
                                        <div>
                                            <div className="flex justify-end">
                                                <MdOutlineCancel
                                                    onClick={() => {
                                                        setIsOpen(false);
                                                    }}
                                                    className="text-white text-2xl	 absolute md:right-2 right-4 md:top-2 top-2"
                                                />
                                            </div>

                                            <div>
                                                {userJobDetails.active && (
                                                    <div className="w-full grid grid-cols-1">
                                                        <div>
                                                            <div>
                                                                <p className="text-white text-xl font-semibold py-2">Assign Job</p>
                                                                <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                                                                    <div className="relative w-auto mx-auto max-w-3xl bg-transparent">
                                                                        <div className="rounded-md relative flex flex-col w-full bg-transparent outline-none focus:outline-none">
                                                                            <div className="px-0  relative  md:h-auto w-auto">
                                                                                <Select
                                                                                    options={opt}
                                                                                    value={selected}
                                                                                    isSearchable={true}
                                                                                    isMulti={true}
                                                                                    onChange={(text) => {
                                                                                        setSelected(text);
                                                                                        console.log(text);
                                                                                    }}
                                                                                    labelledBy="Select Staff"
                                                                                    ClearSelectedIcon
                                                                                    className="!h-auto"
                                                                                />
                                                                            </div>
                                                                            <div className="flex items-center justify-end rounded-b">
                                                                                <button
                                                                                    className="text-white bg-custom-orange rounded-md  text-md  w-24 h-8 mt-2 ml-2 mb-2"
                                                                                    type="button"
                                                                                    onClick={() => {
                                                                                        assignJob();
                                                                                        setIsOpen(false);

                                                                                    }}
                                                                                >
                                                                                    Assign
                                                                                </button>
                                                                            </div>

                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                )}

                                            </div>


                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>}

                    {/* </GlobalModal> */}
                </div>
            </div>


            {
                open &&
                <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                    <div className="relative w-auto my-6 mx-auto max-w-2xl">
                        <div className="border-0 rounded-md shadow-2xl relative flex flex-col w-full bg-white outline-none focus:outline-none p-5">
                            <div className='flex justify-end'>
                                <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                            </div>
                            <CheckCode {...props} setOpen={handleClose} value={userJobDetails?.postcode} for='update' />
                        </div>
                    </div>
                </div>
            }

            {
                userModel &&
                <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                    <div className="relative w-auto my-6 mx-auto max-w-2xl">
                        <div className="border-0 rounded-md shadow-2xl relative flex flex-col w-full bg-white outline-none focus:outline-none">
                            <div className='flex justify-end absolute top-5 right-5'>
                                <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                            </div>
                            <CreateJob {...props} setUserModel={setUserModel} setOpen={setOpen} current={userJobDetails?.booking_for} />
                        </div>
                    </div>
                </div>
            }

        </div >
    )
}

export default JobsDetails