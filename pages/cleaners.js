import React, { useMemo, useState, useEffect } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import Table, { indexID } from "../src/components/table"; // new
import { Api } from '../src/services/service';
import { useRouter } from "next/router";
import { MdRemoveRedEye } from 'react-icons/md'
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { MdCancel, MdOutlineDelete } from 'react-icons/md'
import { IoIosContact } from "react-icons/io";
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import {
    checkForEmptyKeys,
    checkEmail,
} from "../src/services/InputsNullChecker";
import { BiSolidUser } from 'react-icons/bi'
import { FiPhoneCall } from 'react-icons/fi'
import { TbMapPinCode } from 'react-icons/tb'
import { FaAddressBook } from 'react-icons/fa'
import Swal from "sweetalert2";
import { MdLocalPhone } from "react-icons/md";
import { MdOutlineAddLocationAlt } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import dynamic from "next/dynamic";
const GlobalModal = dynamic(() => import("../src/components/Modal/modal"));

function Cleaners(props) {
    const router = useRouter();
    const [allJobs, setAlljobs] = useState([]);
    const [cleaners, setCleaners] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [open, setOpen] = useState(false);
    const [openPopup, setOpenPopup] = useState(false);
    const [organizationOpen, setOrganizationOpen] = useState(false);
    const [mainuser, setMainUser] = useState([]);
    const [userDetail, setUserDetail] = useState({
        email: "",
        password: "",
        name: "",
        phoneNumber: "",
        address: "",
        pincode: "",
        gender: 'male'
        // madam: "",
        // sir: "",
    });
    const [cleanersData, setCleanersData] = useState({})
    const [fullUserDetail, setFullUserDetail] = useState({});
    const columns = useMemo(
        () => [
            {
                Header: "PROFILE",
                Cell: charAt,
            },
            {
                Header: "NAME-PINCODE",
                Cell: fullName,
            },
            {
                Header: "EMAIL",
                accessor: "email",
                // Cell: customer,
            },
            {
                Header: "Available",
                accessor: "available",
                Cell: available,
            },
            // {
            //     Header: "ASSIGNEE(S)",
            //     accessor: "assignee",
            //     // Cell: assignee,
            // },
            {
                Header: "STATUS",
                Cell: status,
            },
            {
                Header: "ACTION",
                Cell: Action,
                // Cell: total,
            },
        ],
        []
    );


    const Alert = (id) => {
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

                    props.loader(true);
                    Api("post", "del-user", { id }, router).then(
                        (res) => {
                            console.log("res================>", res);
                            props.loader(false);

                            if (res?.status) {
                                setFullUserDetail({})
                                getCleaners()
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
                } else if (result.isDenied) {
                    setFullUserDetail({})
                }

            });
    };

    const handleClose = () => {
        setOpen(false);
        setOrganizationOpen(false);
    };

    const handleClose1 = () => {
        setOpenPopup(false);
        setOrganizationOpen(false);
    };

    function fullName({ row }) {
        console.log(row?.original?.fullName)
        return (
            < div >
                <p className=' text-black text-lg font-normal font-nunito cursor-pointer'>{row?.original?.fullName}{row?.original?.pincode ? '-' : ''}{row?.original?.pincode}</p>
            </div >
        )
    }


    function available({ value }) {
        return (
            < div >
                <p className={` ${value ? 'text-green-400' : 'text-red-400'} before:text-black text-lg font-bold font-nunito cursor-pointer`}>{value ? 'Yes' : 'No'}</p>
            </div >
        )
    }

    function charAt({ row }) {
        console.log(row?.original?.fullName)
        return (
            < div >
                {!row?.original?.profile && <p className='bg-custom-blue rounded-full h-10 w-10 text-white text-lg font-normal font-nunito flex justify-center items-center cursor-pointer'>{row?.original?.fullName?.charAt(0).toUpperCase()}</p>}
                {row?.original?.profile && <img className='rounded-full h-10 w-10' src={row?.original?.profile} />}
            </div >
        )
    }

    function status({ row }) {
        return (
            < div >
                <p className='text-black'>{row.original.verified}</p>
            </div >
        )
    }

    function Action({ row }) {
        return (
            < div className='flex gap-3'>
                <button onClick={() => { setOpenPopup(true); setCleanersData(row.original); console.log(row.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded'><MdRemoveRedEye className='h-5 w-5 text-white' /></button>
                <button onClick={() => { Alert(row?.original?._id); }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
            </div >
        )
    }

    useEffect(() => {
        getCleaners();
    }, []);

    const getCleaners = () => {
        props.loader(true);
        Api("get", "get-cleaners", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setCleaners(res?.data);
                    setMainUser(res?.data);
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

    const submit = () => {
        let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        props.loader(true);
        const data = {
            email: userDetail.email.toLowerCase(),
            fullName: userDetail.name,
            username: userDetail.name,
            password: userDetail.password,
            phone: userDetail.phoneNumber,
            address: userDetail.address,
            pincode: userDetail.pincode,
            gender: userDetail.gender,
            type: "CLEANER",
            userType: "ADN"
        };
        Api("post", "signUp", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    //   if (router?.query?.from) {
                    //     router.push("/auth/signIn?from='booking'");
                    //   } else {
                    //     router.push("/auth/signIn");
                    //   }
                    getCleaners()
                    setOpen(false);
                    setUserDetail({
                        email: "",
                        password: "",
                        name: "",
                        phoneNumber: "",
                        address: "",
                        pincode: "",
                        gender: 'male'
                    });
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
    };

    const verifyCleaner = (verified) => {
        props.loader(true);
        const data = {
            "email": cleanersData.email,
            verified
        };
        Api("post", "user/verifyCleaner", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setOpenPopup(false);
                    props.toaster({ type: "success", message: res?.data?.message });
                    getCleaners();
                    // if(verified){
                    //     props.toaster({ type: "success", message: res?.data?.message });
                    // }else{
                    //     props.toaster({ type: "success", message: res?.data?.message });
                    // }
                    //   if (router?.query?.from) {
                    //     router.push("/auth/signIn?from='booking'");
                    //   } else {
                    //     router.push("/auth/signIn");
                    //   }
                    // getCleaners()
                    // setOpen(false);
                    // setUserDetail({
                    //     email: "",
                    //     password: "",
                    //     name: "",
                    // });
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
    };

    const Searchfilter = (s) => {
        console.log(s)
        if (s) {
            const newData = mainuser.filter((f) => f.fullName.toLowerCase().includes(s.toLowerCase()) || f.email.toLowerCase().includes(s.toLowerCase()))
            setCleaners(newData)
        } else {
            setCleaners(mainuser)
        }
        // console.log(newData)
    }

    const imageOnError = (event) => {
        event.currentTarget.src = '/images.png';
        // event.currentTarget.className = "error";
    };

    return (
        <div className="px-5 pb-5 overflow-x-auto md:pt-5 pt-20 bg-white">
            {/* <div className="flex justify-between items-center"> */}
            <div className='flex justify-center items-center mb-5'>
                <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
                    Cleaners
                </p>
            </div>
            <div className='flex justify-end items-end'>
                <button onClick={() => router.push('/become-a-cleaner')} className='text-white text-xl bg-custom-blue font-semibold font-nunito w-48 h-12 rounded-[8px] ml-3' >Add Cleaners</button>
            </div>
            {/* </div> */}

            <div className="flex flex-col mt-5">
                {/* <div className='flex justify-between  px-5 py-2  rounded-lg border-custom-orange border-2'>
                    <div className='flex flex-row items-center'>
                        <p className='text-black md:text-lg font-nunito cursor-pointer' >
                            All Jobs
                        </p>
                    </div>
                </div> */}
                <div className='flex flex-row justify-between p-5 rounded-lg border-custom-orange border-2'>
                    <div className='relative md:w-[30%] w-full'>
                        <input className='text-black border-custom-orange border py-2 pr-2 pl-10 outline-none rounded-lg w-[100%]' type='text' placeholder='Search cleaners...' onChange={(text) => Searchfilter(text.target.value)} />
                        <AiOutlineSearch className='absolute h-5 w-5 text-custom-gray top-[10px] left-[5px]' />
                    </div>
                    {/* <div>
                        <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold' placeholder='Any invoice Status'>
                            <option className='	p-5'>Any invoice status</option>
                        </select>
                        <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='Any invoice Status'>
                            <option className='p-5'>All service territories</option>
                        </select>
                        <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='Any invoice Status'>
                            <option className='p-5'>Assigned All</option>
                        </select>
                        <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='Any invoice Status'>
                            <option className='p-5'><span>Soty by:</span> Soonest</option>
                        </select>
                    </div> */}
                </div>

                <div>
                    <Table columns={columns} data={cleaners} />
                </div>
            </div>



            {/* <div className="p-5">
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="draggable-dialog-title"
                >
                    <div className='md:w-[400px] w-[330px]'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='w-full relative'>
                                <div className='flex justify-center items-center'>
                                    <p className='text-black font-nunito flex justify-center items-center'>New cleaners</p>
                                </div>
                                <div className='flex justify-end items-end absolute right-0 top-0'>
                                    <MdCancel onClick={handleClose} className='h-8 w-8' />
                                </div>
                            </div>
                        </DialogTitle>
                        <DialogContent>
                            <div className="mb-3 block flex-col md:flex w-full justify-start ">
                                <div className='flex-row justify-center items-center mb-5 grid grid-cols-2 gap-3'>
                                    <div className='flex justify-start border p-2 rounded-lg'>
                                        <input className='text-black' type='radio' id='madam' value='female' checked={userDetail.gender === 'female'}
                                            onChange={(text) => {
                                                setUserDetail({ ...userDetail, gender: text.target.value });
                                            }} />
                                        <label className='ml-5' htmlFor="madam">Madam</label>
                                    </div>
                                    <div className='flex justify-start border p-2 rounded-lg'>
                                        <input className='text-black' type='radio' id='sir' value='male' checked={userDetail.gender === 'male'}
                                            onChange={(text) => {
                                                setUserDetail({ ...userDetail, gender: text.target.value });
                                            }} />
                                        <label className='ml-5' htmlFor="sir">Sir</label>
                                    </div>
                                </div>

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange ">
                                    <IoIosContact className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Name"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.name}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, name: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.name === "" && (
                                    <p className="text-red-700 mt-1">Name is required</p>
                                )}

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <FiPhoneCall className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Phone Number"
                                        type="number"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.phoneNumber}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, phoneNumber: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.phoneNumber === "" && (
                                    <p className="text-red-700 mt-1">Phone Number is required</p>
                                )}

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <TbMapPinCode className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Pincode"
                                        type="text"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.pincode}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, pincode: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.pincode === "" && (
                                    <p className="text-red-700 mt-1">Pincode is required</p>
                                )}

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <AiOutlineMail className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Email"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.email}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, email: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.email === "" && (
                                    <p className="text-red-700 mt-1">Email is required</p>
                                )}

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <FaAddressBook className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Address"
                                        type="text"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.address}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, address: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.address === "" && (
                                    <p className="text-red-700 mt-1">Address is required</p>
                                )}

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <AiFillLock className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Password"
                                        type="password"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none"
                                        value={userDetail.password}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, password: text.target.value });
                                        }}
                                    />
                                </div>
                                {submitted && userDetail.password === "" && (
                                    <p className="text-red-700 mt-1">Password is required</p>
                                )}

                            </div>
                        </DialogContent>
                        <DialogActions className='!p-0 !flex !justify-center !items-center'>
                            <div className='flex justify-center items-center px-[24px] pb-[24px] w-full gap-3'>
                                <button onClick={submit} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]' >Save Cleaners</button>
                                <button onClick={handleClose} className='text-black text-base bg-none font-semibold font-nunito w-full h-10 rounded-[8px] border-custom-blue border'>Cancel</button>
                            </div>
                        </DialogActions>
                    </div>
                </Dialog>
            </div> */}

            {/* <div className="p-5">
                <Dialog
                    open={openPopup}
                    onClose={handleClose1}
                    aria-labelledby="draggable-dialog-title">
                    <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                    </DialogTitle>
                    <DialogContent>
                        <div className='flex-row grid grid-cols-5'>
                            <div className='h-16 w-16  bg-custom-blue rounded-full flex justify-center items-center'>
                                {cleanersData?.profile && <img className='h-16 w-16 rounded-full' src={cleanersData?.profile} />}
                                {!cleanersData?.profile && <p className='text-white text-3xl font-normal'>{cleanersData?.fullName?.charAt(0).toUpperCase()}</p>}
                            </div>
                            <div className=' col-span-3 pl-5'>
                                <p className='text-black text-lg font-normal'>{cleanersData.fullName}</p>
                                <p className='text-black text-lg font-normal'>{cleanersData.email}</p>
                            </div>
                            <div className='flex justify-end'>
                                <MdCancel onClick={handleClose1} className='h-8 w-8' />
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions className='!p-0'>
                        <div className='flex justify-center items-center px-[24px] pb-[24px] w-full gap-3'>
                            <button onClick={() => verifyCleaner("VERIFIED")} className='text-white text-base bg-custom-blue font-semibold font-nunito w-28 h-10 rounded-[8px]'>Verify</button>
                            <button onClick={() => verifyCleaner("SUSPENDED")} className='text-white text-base bg-custom-orange font-semibold font-nunito w-28 h-10 rounded-[8px]'>Suspend</button>
                        </div>
                    </DialogActions>
                </Dialog>
            </div> */}

            {/* <div className="p-5">
                <Dialog
                    open={openPopup}
                    onClose={handleClose1}
                    aria-labelledby="draggable-dialog-title">
                    <div className='md:w-[700px] w-[350px] rounded bg-dark-blue md:overflow-hidden overflow-auto'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='flex-row relative mt-5 md:mr-5'>
                                <div className='flex justify-center items-center'>
                                    <p className='text-4xl	text-white font-bold underline underline-offset-1 font-nunito'>Cleaners</p>
                                </div>
                                <div className='flex justify-end items-end absolute right-0 top-0'>
                                    <div className='bg-white h-10 w-10 flex justify-center items-center rounded-full'>
                                        <img onClick={handleClose1} className='h-6 w-6 text-dark-blue' src='/maki_cross.svg' />
                                    </div>
                                </div>
                            </div>
                        </DialogTitle>
                        <DialogContent>
                            <div className='md:px-5 md:pb-5'>
                                <div className='grid md:grid-cols-3 grid-cols-1 w-full md:gap-5'>
                                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12]  col-span-2">
                                        <div className="mb-3 block flex-col md:flex w-full justify-start">
                                            <div className='flex flex-col justify-center items-center mb-5'>
                                                {cleanersData?.profile && <img className='bg-[#2A2862] rounded-full h-16 w-16 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer' src={cleanersData?.profile} />}
                                                {!cleanersData?.profile && <p className='bg-[#2A2862] rounded-full h-16 w-16 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer'>{cleanersData?.fullName?.charAt(0).toUpperCase()}</p>}
                                                <p className='text-white text-base font-semibold font-nunito mt-2'>{cleanersData?.fullName} </p>
                                            </div>

                                            <div className='w-full'>
                                                <div className='flex justify-start items-center mb-5'>
                                                    <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                        <MdLocalPhone className='h-5 w-5 text-dark-blue' />
                                                    </div>
                                                    <p className='text-white text-base font-semibold font-nunito ml-2'>Phone No. - {cleanersData?.phone}</p>
                                                </div>
                                                <div className='flex justify-start items-center mb-5'>
                                                    <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                        <MdLocalPhone className='h-5 w-5 text-dark-blue' />
                                                    </div>
                                                    <p className='text-white text-base font-semibold font-nunito ml-2'>Post code - {cleanersData?.pincode}</p>
                                                </div>
                                                <div className='flex justify-start items-center mb-5'>
                                                    <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                        <MdOutlineAddLocationAlt className='h-5 w-5 text-dark-blue' />
                                                    </div>
                                                    <p className='text-white text-base font-semibold font-nunito ml-2'>Email - {cleanersData?.email}</p>
                                                </div>
                                                <div className='flex justify-start items-center mb-5'>
                                                    <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                        <MdLocationOn className='h-5 w-5 text-dark-blue' />
                                                    </div>
                                                    <p className='text-white text-base font-semibold font-nunito ml-2'>Address - {cleanersData?.address}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="border border-white p-5 rounded-xl bg-[#ffffff12] md:mt-0 mt-5">
                                        <div className="mb-3 block flex-col md:flex w-full justify-start">
                                            <div className='flex flex-col justify-start items-start mb-5'>
                                                <p className='text-white text-base font-semibold font-nunito mb-2'>ID</p>
                                                <img className='h-16 rounded' src={cleanersData?.id} onError={imageOnError} />
                                            </div>
                                            <div className='flex flex-col justify-start items-start mb-5'>
                                                <p className='text-white text-base font-semibold font-nunito mb-2'>NI</p>
                                                <img className='h-16 rounded' src={cleanersData?.ni} onError={imageOnError} />
                                            </div>
                                            <div className='flex flex-col justify-start items-start mb-5'>
                                                <p className='text-white text-base font-semibold font-nunito mb-2'>Proof Address</p>
                                                <img className='h-16 rounded' src={cleanersData?.proofAddress} onError={imageOnError} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex justify-center items-center w-full gap-3 pt-5'>
                                    <button onClick={() => verifyCleaner("VERIFIED")} className='text-white text-base bg-custom-blue font-semibold font-nunito w-28 h-10 rounded-[8px]'>Verify</button>
                                    <button onClick={() => verifyCleaner("SUSPENDED")} className='text-white text-base bg-custom-orange font-semibold font-nunito w-28 h-10 rounded-[8px]'>Suspend</button>
                                </div>
                            </div>
                        </DialogContent>
                    </div>
                </Dialog>
            </div> */}

            <GlobalModal small={false} isOpen={openPopup} handleCloseModal={() => {
                setOpenPopup(false);
            }}>
                <div className='rounded bg-dark-blue '>
                    {/* md:w-[700px] w-[350px] */}
                    {/* md:overflow-hidden overflow-auto */}
                    <div className='flex-row relative pb-5'>
                        {/* mt-5 md:mr-5 */}
                        <div className='flex justify-center items-center'>
                            <p className='text-4xl	text-white font-bold underline underline-offset-1 font-nunito'>Cleaners</p>
                        </div>
                        <div className='flex justify-end items-end absolute right-0 top-0'>
                            <div className='bg-white h-10 w-10 flex justify-center items-center rounded-full'>
                                <img onClick={handleClose1} className='h-6 w-6 text-dark-blue' src='/maki_cross.svg' />
                            </div>
                        </div>
                    </div>
                    <div className=''>
                        {/* md:px-5 md:pb-5 */}
                        <div className='grid md:grid-cols-3 grid-cols-1 w-full md:gap-5'>
                            <div className="border border-white px-5 pt-5 rounded-xl bg-[#ffffff12]  col-span-2">
                                <div className="mb-3 block flex-col md:flex w-full justify-start">
                                    <div className='flex flex-col justify-center items-center mb-5'>
                                        {cleanersData?.profile && <img className='bg-[#2A2862] rounded-full h-16 w-16 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer' src={cleanersData?.profile} />}
                                        {!cleanersData?.profile && <p className='bg-[#2A2862] rounded-full h-16 w-16 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer'>{cleanersData?.fullName?.charAt(0).toUpperCase()}</p>}
                                        <p className='text-white text-base font-semibold font-nunito mt-2'>{cleanersData?.fullName} </p>
                                    </div>

                                    <div className='w-full'>
                                        <div className='flex justify-start items-center mb-5'>
                                            <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                <MdLocalPhone className='h-5 w-5 text-dark-blue' />
                                            </div>
                                            <p className='text-white text-base font-semibold font-nunito ml-2'>Phone No. - {cleanersData?.phone}</p>
                                        </div>
                                        <div className='flex justify-start items-center mb-5'>
                                            <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                <MdOutlineAddLocationAlt className='h-5 w-5 text-dark-blue' />
                                            </div>
                                            <p className='text-white text-base font-semibold font-nunito ml-2'>Post code - {cleanersData?.pincode}</p>
                                        </div>
                                        <div className='flex justify-start items-center mb-5'>
                                            <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                <MdOutlineMail className='h-5 w-5 text-dark-blue' />
                                            </div>
                                            <p className='text-white text-base font-semibold font-nunito ml-2'>Email - {cleanersData?.email}</p>
                                        </div>
                                        <div className='flex justify-start items-center'>
                                            <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                <MdLocationOn className='h-5 w-5 text-dark-blue' />
                                            </div>
                                            <p className='text-white text-base font-semibold font-nunito ml-2'>Address - {cleanersData?.address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="border border-white px-5 pt-5 rounded-xl bg-[#ffffff12] md:mt-0 mt-5">
                                <div className="mb-3 block flex-col md:flex w-full justify-start">
                                    <div className='flex flex-col justify-start items-start mb-5'>
                                        <p className='text-white text-base font-semibold font-nunito mb-2'>ID</p>
                                        <img className='h-16 rounded' src={cleanersData?.id} onError={imageOnError} />
                                    </div>
                                    <div className='flex flex-col justify-start items-start mb-5'>
                                        <p className='text-white text-base font-semibold font-nunito mb-2'>NI</p>
                                        <img className='h-16 rounded' src={cleanersData?.ni} onError={imageOnError} />
                                    </div>
                                    <div className='flex flex-col justify-start items-start'>
                                        <p className='text-white text-base font-semibold font-nunito mb-2'>Proof Address</p>
                                        <img className='h-16 rounded' src={cleanersData?.proofAddress} onError={imageOnError} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-center items-center w-full gap-3 pt-5'>
                            <button onClick={() => verifyCleaner("VERIFIED")} className='text-white text-base bg-custom-blue font-semibold font-nunito w-28 h-10 rounded-[8px]'>Verify</button>
                            <button onClick={() => verifyCleaner("SUSPENDED")} className='text-white text-base bg-red-600 font-semibold font-nunito w-28 h-10 rounded-[8px]'>Suspend</button>
                        </div>
                    </div>
                </div>
            </GlobalModal>
        </div>
    )
}

export default Cleaners