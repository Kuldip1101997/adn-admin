import React, { useEffect, useState, useMemo } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import { Api } from '../src/services/service';
import { useRouter } from "next/router";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { MdCancel } from 'react-icons/md'
import { IoIosContact } from "react-icons/io";
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import {
    checkForEmptyKeys,
    checkEmail,
} from "../src/services/InputsNullChecker";
import { FiPhoneCall } from 'react-icons/fi'

import { TbMapPinCode } from 'react-icons/tb'
import { FaAddressBook } from 'react-icons/fa'
import Table, { indexID } from "../src/components/table"; // new
import { MdRemoveRedEye, MdOutlineDelete } from 'react-icons/md'
import { BiMap } from 'react-icons/bi'
import moment from "moment";
import CheckCode from '../src/components/CheckCode';
import { FaRegEdit } from "react-icons/fa";
import Swal from "sweetalert2";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdLocalPhone } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdOutlineAddLocationAlt } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import SelectSearch from 'react-select-search';
import LocationDropdown from '../src/components/LocationDropdown';


function Customers(props) {
    const router = useRouter();
    const [user, setUser] = useState([]);
    const [mainuser, setMainUser] = useState([]);
    const [open, setOpen] = useState(false);
    const [postCodeopen, setPostCodeopen] = useState(false);
    const [fullDetails, setFullDetails] = useState(false);
    const [action, setAction] = useState('');
    const [organizationOpen, setOrganizationOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [userDetail, setUserDetail] = useState({
        email: "",
        // password: "",
        name: "",
        phoneNumber: "",
        address: "",
        pincode: "",
        gender: 'male'
    });
    const [fullUserDetail, setFullUserDetail] = useState({});

    const [location, setLocation] = useState([])

    const handleClose = () => {
        setOpen(false);
        setOrganizationOpen(false);
        setAction('new')
        setFullUserDetail({})
    };

    const handleClose1 = () => {
        setFullDetails(false);
        setOrganizationOpen(false);
        setFullUserDetail({})
    };

    const postCodePopupClose = () => {
        setPostCodeopen(false);
        setOrganizationOpen(false);
    };

    useEffect(() => {
        getUsers();

    }, []);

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
                                getUsers()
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

    const columns = useMemo(
        () => [
            {
                Header: "PROFILE",
                Cell: charAt,
            },
            {
                Header: "NAME",
                Cell: name
            },
            {
                Header: "EMAIL",
                Cell: email,
            },
            {
                Header: "ACTION",
                Cell: Action,
            },
        ],
        []
    );

    function name({ row }) {

        return (
            < div >
                <p className='text-black text-xl font-semibold font-nunito cursor-pointer'>{row?.original?.fullName}</p>
            </div >
        )
    }

    function email({ row }) {

        return (
            < div >
                <p className='text-custom-gray text-sm font-normal font-nunito cursor-pointer'>{row?.original?.email}</p>
            </div >
        )
    }

    function charAt({ row }) {
        console.log(row?.original?.fullName)
        return (
            < div >
                {!row?.original?.profile && <p className='bg-custom-blue rounded-full h-10 w-10 text-white text-lg font-normal font-nunito flex justify-center items-center cursor-pointer '>{row?.original?.fullName?.charAt(0).toUpperCase()}</p>}
                {row?.original?.profile && <img className='rounded-full h-10 w-10 font-nunito' src={row?.original?.profile} onError={imageOnError} />}
            </div >
        )
    }

    function Action({ row }) {
        console.log(row?.original)
        return (
            < div className='flex gap-3'>
                <button onClick={() => { setFullDetails(true); setFullUserDetail(row?.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><MdRemoveRedEye className='h-5 w-5 text-white' /></button>
                <button onClick={() => {
                    setFullDetails(false); setOpen(true);
                    setAction('edit')
                    setUserDetail({
                        email: row?.original?.email,
                        name: row?.original?.fullName,
                        phoneNumber: row?.original?.phone,
                        address: row?.original?.address,
                        pincode: row?.original?.pincode,
                        gender: row?.original?.gender
                    });
                    setLocation(row?.original?.location?.coordinates || [])
                    setFullUserDetail(row?.original)
                }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><FaRegEdit className='h-5 w-5 text-white' /></button>
                <button onClick={() => { Alert(row?.original?._id); }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded font-nunito'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
            </div >
        )
    }

    const submit = () => {
        let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }

        if (userDetail.address && location.length === 0) {
            props.toaster({ type: "error", message: 'Plesae select address from list' });
            return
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
            type: "USER",
            userType: "ADN",
            location,
        };
        Api("post", "signUp", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    getUsers()
                    setOpen(false);
                    setUserDetail({
                        email: "",
                        // password: "",
                        name: "",
                        phoneNumber: "",
                        address: "",
                        pincode: "",
                        gender: 'male'
                    });
                    setLocation([])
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

    const updateUser = () => {
        delete userDetail.password
        let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        if (userDetail.address && location.length === 0) {
            props.toaster({ type: "error", message: 'Plesae select address from list' });
            return
        }
        props.loader(true);
        const data = {
            id: fullUserDetail._id,
            profile: {
                email: userDetail.email.toLowerCase(),
                fullName: userDetail.name,
                username: userDetail.name,
                phone: userDetail.phoneNumber,
                address: userDetail.address,
                pincode: userDetail.pincode,
                gender: userDetail.gender,
                type: "USER",
                userType: "ADN",
                location,
            }

        };
        Api("post", "updateprofile", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setFullUserDetail({})
                    getUsers()
                    setOpen(false);
                    setUserDetail({
                        email: "",
                        // password: "",
                        name: "",
                        phoneNumber: "",
                        address: "",
                        pincode: "",
                        gender: 'male'
                    });
                    setLocation([])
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


    const getUsers = () => {
        props.loader(true);
        Api("get", "get-users", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setUser(res?.data);
                    setMainUser(res?.data);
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

    const Searchfilter = (s) => {
        if (s) {
            const newData = mainuser.filter((f) => f.fullName.toLowerCase().includes(s.toLowerCase()) || f.email.toLowerCase().includes(s.toLowerCase()))
            setUser(newData)
        } else {
            setUser(mainuser)
        }
    }


    const imageOnError = (event) => {
        event.currentTarget.src = '/images.png';
        // event.currentTarget.className = "error";
    };

    const getLocationVaue = (lat, add) => {
        console.log(lat)
        setLocation([lat.lng, lat.lat])
        setUserDetail({ ...userDetail, address: add })
    };

    return (
        <div className="px-5 pb-5 overflow-x-auto md:pt-5 pt-20 bg-white">
            <div className='flex justify-center items-center mb-5'>
                <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
                    Customers
                </p>
            </div>
            <div className='flex justify-end items-end'>
                <button onClick={() => setOpen(true)} className='text-white text-xl bg-custom-blue font-semibold font-nunito w-48 h-12 rounded-[8px] ml-3'>Add Customers</button>
            </div>

            <div className="flex flex-col rounded-lg border-custom-orange border-2 p-5 mt-5">
                <div className='flex flex-row justify-between mb-5 flex-wrap'>
                    <div className='relative md:w-[60%] w-full md:mb-0 mb-5'>
                        <input className='text-black bg-custom-lightgray py-2 pr-2 pl-10 outline-none rounded w-[100%] font-nunito' type='text' placeholder='Search customers...' onChange={(text) => Searchfilter(text.target.value)} />
                        <AiOutlineSearch className='absolute h-5 w-5 text-custom-gray top-[10px] left-[5px]' />
                    </div>
                    <p className='text-black text-lg font-normal font-nunito md:ml-5 flex justify-center items-center'>{user.length} customers</p>
                </div>

                <div>
                    <Table columns={columns} data={user} />
                </div>
            </div>

            <div className="p-5">
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="draggable-dialog-title"
                >
                    <div className='md:w-[400px] w-[330px]'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='w-full relative'>
                                <div className='flex justify-center items-center'>
                                    <p className='text-black font-nunito flex justify-center items-center'>{action === 'edit' ? 'Edit Customer' : 'New Customer'}</p>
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
                                        <input className='text-black font-nunito' type='radio' id='madam' value='female' checked={userDetail.gender === 'female'}
                                            onChange={(text) => {
                                                setUserDetail({ ...userDetail, gender: text.target.value });
                                            }} />
                                        <label className='ml-5 font-nunito' htmlFor="madam">Madam</label>
                                    </div>
                                    <div className='flex justify-start border p-2 rounded-lg'>
                                        <input className='text-black font-nunito' type='radio' id='sir' value='male' checked={userDetail.gender === 'male'}
                                            onChange={(text) => {
                                                setUserDetail({ ...userDetail, gender: text.target.value });
                                            }} />
                                        <label className='ml-5 font-nunito' htmlFor="sir">Sir</label>
                                    </div>
                                </div>

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange ">
                                    <IoIosContact className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Name"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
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
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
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
                                        placeholder="Post Code"
                                        type="text"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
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
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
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
                                    <LocationDropdown
                                        color="#000000"
                                        value={userDetail.address}
                                        getLocationVaue={getLocationVaue}
                                        setJobInfo={setUserDetail}
                                        classes="w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
                                    />
                                    {/* <input
                                        placeholder="Address"
                                        type="text"
                                        className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
                                        value={userDetail.address}
                                        onChange={(text) => {
                                            setUserDetail({ ...userDetail, address: text.target.value });
                                        }}
                                    /> */}
                                </div>
                                {submitted && userDetail.address === "" && (
                                    <p className="text-red-700 mt-1">Address is required</p>
                                )}

                                {/* {action !== 'edit' && <div>
                                    <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                        <AiFillLock className=" text-custom-gray h-5 w-5 ml-2" />
                                        <input
                                            placeholder="Password"
                                            type="password"
                                            autoComplete="new-password"
                                            className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
                                            value={userDetail.password}
                                            onChange={(text) => {
                                                setUserDetail({ ...userDetail, password: text.target.value });
                                            }}
                                        />
                                    </div>
                                    {submitted && userDetail.password === "" && (
                                        <p className="text-red-700 mt-1">Password is required</p>
                                    )}
                                </div>} */}

                            </div>
                        </DialogContent>
                        <DialogActions className='!p-0 !flex !justify-center !items-center'>
                            <div className='!flex !justify-center !items-center px-[24px] pb-[24px] w-full gap-3'>
                                {action !== 'edit' && <button onClick={submit} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]'>Save Customer</button>}
                                {action === 'edit' && <button onClick={updateUser} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]'>Save Changes</button>}
                                <button onClick={handleClose} className='text-black text-base bg-none font-semibold font-nunito w-full h-10 rounded-[8px] border-custom-blue border'>Cancel</button>
                            </div>
                        </DialogActions>
                    </div>

                </Dialog>
            </div>

            <div className="p-5">
                <Dialog
                    open={fullDetails}
                    onClose={handleClose1}
                    aria-labelledby="draggable-dialog-title"
                >
                    <div className='md:w-[600px] w-[350px] rounded bg-dark-blue'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='flex-row relative mt-5 md:mr-5'>
                                {/* mb-5  */}
                                <div className='flex justify-center items-center'>
                                    <p className='text-4xl	text-white font-bold underline underline-offset-1 font-nunito'>Customer</p>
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
                                <div className="border border-white p-5 rounded-xl bg-[#ffffff12]">
                                    <div className="mb-3 block flex-col md:flex w-full justify-start">
                                        <div className='flex flex-col justify-center items-center mb-5'>
                                            {!fullUserDetail?.profile && <p className='bg-[#2A2862] rounded-full h-20 w-20 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer'>{fullUserDetail?.fullName?.charAt(0).toUpperCase()} </p>}
                                            {fullUserDetail?.profile && <img className='bg-[#2A2862] rounded-full h-20 w-20 text-white text-3xl font-normal font-nunito flex justify-center items-center cursor-pointer' src={fullUserDetail?.profile} onError={imageOnError} />}
                                            <p className='text-white text-base font-semibold font-nunito mt-2'>{fullUserDetail?.fullName}</p>
                                        </div>

                                        <div className='w-full'>
                                            <div className='flex justify-start items-center mb-5'>
                                                <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                    <MdLocalPhone className='h-5 w-5 text-dark-blue' />
                                                </div>
                                                <p className='text-white text-base font-semibold font-nunito ml-2'>Phone No. - {fullUserDetail?.phone}</p>
                                            </div>
                                            <div className='flex justify-start items-center mb-5'>
                                                <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                    <MdOutlineAddLocationAlt className='h-5 w-5 text-dark-blue' />
                                                </div>
                                                <p className='text-white text-base font-semibold font-nunito ml-2'>Post code - {fullUserDetail?.pincode}</p>
                                            </div>
                                            <div className='flex justify-start items-center mb-5'>
                                                <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                    <MdOutlineMail className='h-5 w-5 text-dark-blue' />
                                                </div>
                                                <p className='text-white text-base font-semibold font-nunito ml-2'>Email - {fullUserDetail?.email}</p>
                                            </div>
                                            <div className='flex justify-start items-center mb-5'>
                                                <div className='bg-white h-8 w-8 flex justify-center items-center rounded-full'>
                                                    <MdLocationOn className='h-5 w-5 text-dark-blue' />
                                                </div>
                                                <p className='text-white text-base font-semibold font-nunito ml-2'>Address - {fullUserDetail?.address}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </DialogContent>
                    </div>
                </Dialog>
            </div>

            <div className='p-5'>
                <Dialog
                    open={postCodeopen}
                    onClose={postCodePopupClose}
                    aria-labelledby="draggable-dialog-title">
                    <DialogContent>
                        <div className='flex justify-end'>
                            <MdCancel onClick={() => postCodePopupClose()} className='h-8 w-8' />
                        </div>
                        <CheckCode value={fullUserDetail?.pincode} id={fullUserDetail?._id} {...props} setOpen={postCodePopupClose} />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}

export default Customers