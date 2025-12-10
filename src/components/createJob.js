import React, { useState, useEffect } from 'react'
import { AiOutlineSearch, AiOutlinePlus } from 'react-icons/ai'
import { useRouter } from "next/router";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import SelectSearch from 'react-select-search';
import 'react-select-search/style.css'
import { Api } from '../services/service';
import { useSelect } from 'react-select-search';
import { MdCancel } from 'react-icons/md'
import { IoIosContact } from "react-icons/io";
import { FiPhoneCall } from 'react-icons/fi'
import { TbMapPinCode } from 'react-icons/tb'
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import { FaAddressBook } from 'react-icons/fa'
import { checkForEmptyKeys } from '../services/InputsNullChecker';

function CreateJob(props) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState()
    const [organizationOpen, setOrganizationOpen] = useState(false);
    const [user, setUser] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [action, setAction] = useState('');
    const [usersData, setUsersData] = useState([])
    const [userSelected, setUserSelected] = useState('');
    const [userDetail, setUserDetail] = useState({
        email: "",
        password: "",
        name: "",
        phoneNumber: "",
        address: "",
        pincode: "",
        gender: 'male'
    });


    useEffect(() => {
        getUsers();
    }, []);

    const handleClose = () => {
        setOpen(false);
        setOrganizationOpen(false);
    };

    const options = [
        { name: '+ Create a new customer', value: '' },
        { name: 'Swedish', value: 'sv' },
        { name: 'English', value: 'en' },
        {
            type: 'group',
            name: 'Group name',
            items: [
                { name: 'Spanish', value: 'es' },
            ]
        },
    ];



    const getUsers = () => {
        props.loader(true);
        Api("get", "get-users", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setUsersData(res.data)
                    res.data.forEach(element => {
                        element.name = element.fullName,
                            element.value = element._id
                    });
                    if (props?.current) {
                        setUserSelected(props?.current);
                        const newData = res?.data.find(f => f._id === props?.current)
                        localStorage.setItem('booking_for', JSON.stringify(newData))
                    }

                    setUser([{ name: '+ Create a new customer', value: '' }, ...res?.data]);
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

    const userData = (e) => {
        console.log(e)
        if (e === null) {
            setOpen(true)
        }
        else {
            setOpen(false)
        }
    }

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
            type: "USER",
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
                    localStorage.setItem('booking_for', JSON.stringify(res.data))
                    getUsers()
                    setUserSelected(res.data._id)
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
                    // props?.setUserModel(false)
                    // props?.setOpen(true)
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

    return (
        <div className="p-5">
            {/* <div className="flex justify-between items-center">
                <div>
                    <p className="text-black md:text-3xl text-2xl font-extrabold font-nunito">Create a new job</p>
                </div>
                <div>
                    <button onClick={() => router.back()} className='text-black text-xl bg-none font-semibold font-nunito w-28 h-12 rounded-[8px] border-custom-blue ml-3 border'>Cancel</button>
                </div>
            </div> */}

            <div className="flex flex-col rounded-lg  justify-center items-center">
                {/* mt-10 */}
                {/* border-custom-orange border-2 */}
                {/* <div className='bg-custom-orange h-12 w-full py-1 px-5 flex flex-row'>
                    <div className='flex justify-center items-center'>
                        <p className='bg-white rounded-full h-6 w-6 text-black text-lg font-normal font-nunito flex justify-center items-center mr-5'>1</p>
                    </div>
                    <p className="text-white text-xl font-extrabold font-nunito flex justify-center items-center">Customers</p>
                </div> */}
                <div className='flex flex-col max-w-3xl w-full'>
                    <div>
                        <p className="text-black md:text-xl font-bold font-nunito cursor-pointer text-center pb-5">Find or create a customer</p>
                        <p className="text-black md:text-base font-normal font-nunito cursor-pointer text-center">{`Which customer would you like to create this job for? If they've booked you before, you can search them by name, email, or phone.`}</p>

                        {/* <div className='relative w-full mt-5'>
                            <input className='text-black border-custom-orange border p-2 outline-none rounded-lg w-full' type='text' placeholder='Search customers' />
                            <AiOutlineSearch className='absolute h-5 w-5 text-custom-gray top-[10px] right-[5px]' />
                        </div> */}

                        <div className='mt-5 w-full '>
                            <SelectSearch search={true}
                                value={userSelected}
                                options={user} name="language"
                                placeholder="Search customers"
                                renderValue={(valueProps) =>
                                    <input className='text-black border-custom-orange border p-2 outline-none rounded-lg w-full'
                                        {...valueProps} />}
                                onChange={(value, data) => {
                                    console.log(data)
                                    userData(value)
                                    setUserSelected(value)
                                    localStorage.setItem('booking_for', JSON.stringify(data))
                                }} />
                        </div>
                        <button onClick={() => { props?.setUserModel(false), props?.setOpen(true) }} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px] mt-5'>Next</button>
                    </div>

                    {/* <div>
                        <div className='flex justify-between'>
                            <div>
                                <p className='bg-custom-blue rounded-full h-10 w-10 text-white text-lg font-normal font-nunito flex justify-center items-center mr-5 mb-3'>1</p>

                            </div>
                            <div>
                                <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-20 h-10 rounded-[8px]'>Edit</button>
                                <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-48 h-10 rounded-[8px] ml-5'>Change Customer</button>
                            </div>
                        </div>
                        <div>
                            <p className="text-black text-xl font-extrabold font-nunito flex justify-start items-center mb-3">Customers</p>
                            <p className="text-black text-base font-normal font-nunito flex justify-start items-center mb-3">+44 9974509880</p>
                            <p className="text-black text-base font-normal font-nunito flex justify-start items-center mb-3">surya@yopmail.com</p>
                            <p className='className="text-black text-lg font-bold font-nunito flex justify-start items-center mb-3'>Notes and attachments</p>
                            <p className="text-black text-base font-normal font-nunito flex justify-start items-center mb-3">No internal notes or files attached to this customer</p>
                            <p className='className="text-black text-lg font-bold font-nunito flex justify-start items-center'>Add note</p>
                            <p className='border-b bordde-black mt-10'></p>
                            <div className='flex justify-end items-end'>
                                <button className='text-white text-xl bg-custom-blue font-semibold font-nunito w-36 h-10 rounded-[8px] mt-10'>Continue</button>

                            </div>
                        </div>
                    </div> */}

                    {/* <div className="p-5">
                        <Dialog
                            open={open}
                            onClose={handleClose}
                            aria-labelledby="draggable-dialog-title"
                        >
                            <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                                <div className='flex-row grid grid-cols-2'>
                                    <div className='flex justify-start items-start'>
                                        <p className='text-black font-nunito flex justify-center items-center'>Edit customer</p>
                                    </div>
                                    <div className='flex justify-end items-end'>
                                        <MdCancel onClick={handleClose} className='h-8 w-8' />
                                    </div>
                                </div>
                            </DialogTitle>
                            <DialogContent>
                                <div>
                                    <div>
                                        <p className='text-black text-base font-semibold font-nunito w-full'>Full Name</p>
                                        <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Full Name' />
                                    </div>
                                    <div className='mt-5'>
                                        <p className='text-black text-base font-semibold font-nunito w-full'>Phone Number</p>

                                        <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='number' placeholder='Phone Number' />
                                    </div>
                                    <div className='mt-5'>
                                        <p className='text-black text-base font-semibold font-nunito w-full'>Email</p>
                                        <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Email Address' />
                                    </div>
                                </div>
                            </DialogContent>
                            <DialogActions className='flex justify-start items-start p-[24px]'>
                                <div className='flex justify-start items-start'>
                                    <button className='text-white text-base bg-custom-blue font-semibold font-nunito w-40 h-10 rounded-[8px]'>Save Changes</button>
                                    <button onClick={handleClose} className='text-black text-base bg-none font-semibold font-nunito w-24 h-10 rounded-[8px] border-custom-blue ml-3 border'>Cancel</button>
                                </div>
                            </DialogActions>
                        </Dialog>
                    </div> */}
                </div>
            </div>

            {/* <div className='bg-white h-12 w-full py-1 px-5 flex flex-row mt-5 rounded-lg border-custom-orange border-2'>
                <div className='flex justify-center items-center'>
                    <p className='bg-custom-gray rounded-full h-6 w-6 text-white text-lg font-normal font-nunito flex justify-center items-center mr-5'>2</p>
                </div>
                <p className="text-black text-xl font-extrabold font-nunito flex justify-center items-center">Location</p>
            </div>
            <div className='bg-white h-12 w-full py-1 px-5 flex flex-row mt-5 rounded-lg border-custom-orange border-2'>
                <div className='flex justify-center items-center'>
                    <p className='bg-custom-gray rounded-full h-6 w-6 text-white text-lg font-normal font-nunito flex justify-center items-center mr-5'>3</p>
                </div>
                <p className="text-black text-xl font-extrabold font-nunito flex justify-center items-center">Service</p>
            </div>
            <div className='bg-white h-12 w-full py-1 px-5 flex flex-row mt-5 rounded-lg border-custom-orange border-2'>
                <div className='flex justify-center items-center'>
                    <p className='bg-custom-gray rounded-full h-6 w-6 text-white text-lg font-normal font-nunito flex justify-center items-center mr-5'>4</p>
                </div>
                <p className="text-black text-xl font-extrabold font-nunito flex justify-center items-center">Schedule</p>
            </div>
            <div className='bg-white h-12 w-full py-1 px-5 flex flex-row mt-5 rounded-lg border-custom-orange border-2'>
                <div className='flex justify-center items-center'>
                    <p className='bg-custom-gray rounded-full h-6 w-6 text-white text-lg font-normal font-nunito flex justify-center items-center mr-5'>5</p>
                </div>
                <p className="text-black text-xl font-extrabold font-nunito flex justify-center items-center">Review</p>
            </div> */}

            {/* <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="draggable-dialog-title"
            >
                <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                    <p className='text-black font-nunito'>New customer</p>
                </DialogTitle>
                <DialogContent>
                    <div>
                        <div>
                            <p className='text-black text-base font-semibold font-nunito w-full'>Full Name</p>
                            <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Full Name' />
                        </div>
                        <div className='mt-5'>
                            <p className='text-black text-base font-semibold font-nunito w-full'>Phone Number</p>
                            <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='number' placeholder='Phone Number' />
                        </div>
                        <div className='mt-5'>
                            <p className='text-black text-base font-semibold font-nunito w-full'>Email</p>
                            <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Email Address' />
                        </div>
                        <div className='mt-5 flex flex-row'>
                            <div className='pr-2 w-[75%]'>
                                <p className='text-black text-base font-semibold font-nunito w-full'>Primary Address</p>
                                <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Street Address' />
                            </div>
                            <div className='pl-2 w-[25%]'>
                                <p className='text-black text-base font-semibold font-nunito w-full'>Apt / Unit #</p>
                                <input className='text-black text-base font-semibold font-nunito p-2 outline-none border-custom-orange border rounded w-full' type='text' placeholder='Optional' />
                            </div>
                        </div>
                    </div>
                </DialogContent>
                <DialogActions className='flex justify-start items-start p-[24px]'>
                    <div className='flex justify-start items-start'>
                        <button className='text-white text-base bg-custom-blue font-semibold font-nunito w-40 h-10 rounded-[8px]' >Save Customer</button>
                        <button onClick={handleClose} className='text-black text-base bg-none font-semibold font-nunito w-24 h-10 rounded-[8px] border-custom-blue ml-3 border'>Cancel</button>
                    </div>
                </DialogActions>
            </Dialog> */}


            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="draggable-dialog-title"
            >
                <div className='md:w-[400px] w-[330px] overflow-auto'>
                    <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                        <div className='w-full relative'>
                            <div className='flex justify-center items-center'>
                                {/* <p className='text-black font-nunito flex justify-center items-center'>{action === 'edit' ? 'Edit Customer' : 'New Customer'}</p> */}
                                <p className='text-black font-nunito flex justify-center items-center'>New Customer</p>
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
                                <input
                                    placeholder="Address"
                                    type="text"
                                    className=" w-full pl-2  text-black  sm:text-base text-sm rounded-lg py-2 outline-none font-nunito"
                                    value={userDetail.address}
                                    onChange={(text) => {
                                        setUserDetail({ ...userDetail, address: text.target.value });
                                    }}
                                />
                            </div>
                            {submitted && userDetail.address === "" && (
                                <p className="text-red-700 mt-1">Address is required</p>
                            )}

                            {action !== 'edit' && <div>
                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-lg justify-start items-center border outline-custom-orange mt-4">
                                    <AiFillLock className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Password"
                                        type="password"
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
                            </div>}

                        </div>
                    </DialogContent>
                    <DialogActions className='!p-0 !flex !justify-center !items-center'>
                        <div className='!flex !justify-center !items-center px-[24px] pb-[24px] w-full gap-3'>
                            {/* {action !== 'edit' && <button onClick={submit} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]'>Save Customer</button>}
                            {action === 'edit' && <button onClick={updateUser} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]'>Save Changes</button>} */}
                            {/* {action !== 'edit' &&  */}
                            <button onClick={submit} className='text-white text-base bg-custom-blue font-semibold font-nunito w-full h-10 rounded-[8px]'>Save Customer</button>
                            {/* } */}
                            <button onClick={handleClose} className='text-black text-base bg-none font-semibold font-nunito w-full h-10 rounded-[8px] border-custom-blue border'>Cancel</button>
                        </div>
                    </DialogActions>
                </div>

            </Dialog>

        </div>
    )
}

export default CreateJob