import React, { useEffect, useMemo, useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import Table, { indexID } from "../src/components/table"; // new
import moment from 'moment';
import { Api } from '../src/services/service';
import { useRouter } from "next/router";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { MdCancel } from 'react-icons/md'
import CheckCode from '../src/components/CheckCode';
import SelectSearch from 'react-select-search';
import CreateJob from '../src/components/createJob';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
// import { SingleInputDateRangeField } from '@mui/x-date-pickers-pro/SingleInputDateRangeField';
// import { DemoContainer } from '@mui/x-date-pickers/internals/demo';

function Jobs(props) {
    const router = useRouter();
    const [jobs, setJobs] = useState([]);
    const [filterType, setFilterType] = useState("alljobs");
    const [dateObj, setDateObj] = useState({
        startDate: "",
        endDate: "",
    });
    const [adminjobList, setAdminjobList] = useState([]);
    const [allJobs, setAlljobs] = useState([]);
    // const [value, setValue] = React.useState < DateRange < Dayjs >> ([
    //     dayjs('2022-04-17'),
    //     dayjs('2022-04-21'),
    // ]);
    const [value, setValue] = useState([
    ]);
    const [user, setUser] = useState([]);
    const [mainuser, setMainUser] = useState([]);
    const [open, setOpen] = useState(false);
    const [userModel, setUserModel] = useState(false);
    const [organizationOpen, setOrganizationOpen] = useState(false);

    const handleClose = () => {
        setOpen(false);
        setOrganizationOpen(false);
        setUserModel(false)
    };


    useEffect(() => {
        getAllJobs('admin/bookingswithfilter');
    }, []);

    const columns = useMemo(
        () => [
            // {
            //     Header: "ID",
            //     Cell: indexID,
            // },
            {
                Header: "DATE",
                Cell: dataFormet,
            },
            {
                Header: "JOB",
                accessor: "name",
            },
            {
                Header: "CUSTOMER",
                Cell: customer,
            },
            {
                Header: "NUMBER",
                Cell: number,
            },
            {
                Header: "ASSIGNEE(S)",
                Cell: assignee,
            },
            {
                Header: "JOB STATUS",
                accessor: 'active',
                Cell: jobStatus,
            },
            {
                Header: "TOTAL",
                Cell: total,
            },
        ],
        []
    );

    function total({ row }) {
        console.log(row?.original?.amount)
        return (
            < div >
                <p className='text-black font-nunito'>£{row?.original?.amount}</p>
            </div >
        )
    }

    function number({ row }) {
        console.log(row?.original?.booking_for?.username)
        return (
            < div >
                <a href={`tel:${row?.original?.contactInfo?.number}`} className='text-black font-nunito cursor-pointer'>{row?.original?.contactInfo?.number}</a>
            </div >
        )
    }

    function customer({ row }) {
        console.log(row?.original?.booking_for?.username)
        return (
            < div >
                <p className='text-black font-nunito'>{row?.original?.booking_for?.username}</p>
            </div >
        )
    }

    function dataFormet({ row }) {
        console.log(row?.original)
        return (
            <div className='cursor-pointer' onClick={() => router.push(`/jobs-details?id=${row?.original?._id}`)}>
                <p className='text-custom-blue font-bold font-nunito'>{moment(row?.original?.slot?.date).format('ddd - MMM DD,YYYY')}</p>
                <p className='text-black font-nunito'>{row?.original?.slot?.time}</p>
            </div>
            //  moment(velue).format("DD/MM/YYYY")
        )
    }

    function assignee({ row }) {
        console.log(row?.original)
        return (
            <div className='flex flex-row'>
                <p className='h-5 w-5 mr-2 rounded-full bg-custom-blue text-white text-[10px] font-normal flex justify-center items-center font-nunito'>J</p>
                <p className='text-black font-nunito'>{row?.original?.applicant?.length}/{row?.original?.applicant?.length} assigned</p>
            </div>
        )
    }

    function jobStatus({ row, value }) {
        console.log(row?.original)
        return (
            <div className='flex flex-row'>
                {/* <p className='h-5 w-5 mr-2 rounded-full bg-custom-blue text-white text-[10px] font-normal flex justify-center items-center'>J</p> */}
                {/* <p className='text-black font-nunito'>{row?.original?.invites?.[0].job_status}</p> */}
                <p className='text-black font-nunito'>{value ? 'Active' : "Canceled"}</p>
                {/* /{row?.original?.applicant?.length} assigned */}
            </div>
        )
    }

    useEffect(() => {
        console.log(dateObj)
        // console.log(value[0].$d)
        if (dateObj?.startDate && dateObj?.endDate) {
            // const startDate = moment(value[0]?.$d).format('YYYY/MM/DD')
            // const endDate = moment(value[1]?.$d).format('YYYY/MM/DD')
            getAllJobs(`admin/bookingswithfilter?startDate=${dateObj.startDate}&endDate=${dateObj.endDate}`)
        }
    }, [dateObj])

    const getAllJobs = (url) => {
        // setUser({
        //   ...user,
        //   startDate,
        //   endDate,
        // });

        // console.log("jbjnnjnj==>", dateObj);
        // let data = {
        //   startDate,
        //   endDate,
        //   // org_id:
        // };

        // if (props?.organization?._id) {
        //   data = {
        //     ...data,
        //     org_id: props?.organization?._id,
        //   };
        // }

        props.loader(true);
        // setJobID("");
        const startDate = moment('21/10/2022', 'DD/MM/YYYY').format('YYYY/MM/DD')
        const endDate = moment('21/10/2023', 'DD/MM/YYYY').format('YYYY/MM/DD')
        // admin/bookingswithfilter?startDate=${startDate}&endDate=${endDate}
        Api(
            "get",
            url,
            "",
            router
        ).then(
            async (res) => {
                console.log(res)
                props.loader(false);
                if (res?.status) {
                    // setDateObj({ startDate, endDate });
                    // setJobList(res.data.jobs);
                    setAdminjobList(res.data.bookings);
                    setAlljobs(res.data.bookings);
                    setMainUser(res.data.bookings)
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

    const submitHeader = (type) => {
        setFilterType(type)
        if (type === 'alljobs') {
            getAllJobs(`admin/bookingswithfilter`);
        } else {
            if (type === 'datarange') {
                return
            }
            getAllJobs(`admin/bookingswithfilter?type=${type}`);
        }

    }

    const Searchfilter = (s) => {
        console.log(s)
        if (s) {
            const newData = mainuser.filter((f) => f.name.toLowerCase().includes(s.toLowerCase()) || f.booking_for?.username.toLowerCase().includes(s.toLowerCase()))
            setAlljobs(newData)
        } else {
            setAlljobs(mainuser)
        }
        // console.log(newData)
    }

    return (
        <div className=' relative'>
            <div className="px-5 pb-5 overflow-x-auto md:pt-5 pt-20 bg-white">
                {/* <div className="flex justify-between items-center"> */}
                <div className='flex justify-center items-center mb-5'>
                    <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
                        Jobs
                    </p>
                </div>
                <div className='flex justify-end items-end'>
                    <button onClick={() => {
                        localStorage.removeItem('service-detail');
                        localStorage.removeItem('for');
                        localStorage.removeItem('contIfo');
                        localStorage.removeItem('location');
                        localStorage.removeItem('booking_for');
                        localStorage.removeItem('code');
                        localStorage.removeItem('slot');
                        localStorage.removeItem('book-id');
                        localStorage.removeItem('otherInfo');
                        setUserModel(true)
                    }} className='text-white text-xl bg-custom-blue font-semibold font-nunito w-48 h-12 rounded-[8px] ml-3'>Create Job</button>
                </div>
                {/* </div> */}

                <div className="flex flex-col mt-5">
                    <div className='md:flex md:justify-between  px-5 py-2  rounded-lg border-custom-orange border-2'>
                        <div className='flex flex-row items-center md:gap-5 gap-2 flex-wrap	'>
                            <p className={`${filterType === 'alljobs' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer `} onClick={() => submitHeader('alljobs')}>
                                All Jobs
                            </p>
                            <p className={`${filterType === 'upcoming' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('upcoming')}>
                                Upcoming
                            </p>
                            <p className={`${filterType === 'past' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('past')}>
                                Past
                            </p>
                            <p className={`${filterType === 'complete' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('complete')}>
                                Complete
                            </p>
                            <p className={`${filterType === 'incomplete' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('incomplete')}>
                                Incomplete
                            </p>
                            <p className={`${filterType === 'canceled' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('canceled')}>
                                Canceled
                            </p>
                            <p className={`${filterType === 'datarange' ? 'text-custom-blue font-black' : 'text-black font-bold '} md:text-lg text-base font-nunito cursor-pointer`} onClick={() => submitHeader('datarange')}>
                                Data Range
                            </p>
                        </div>
                        {filterType === 'datarange' && <div className='fle justify-center items-center flex-wrap'>
                            <input className='outline-none border-2 border-black md:p-2 p-1 rounded text-black md:mb-0 mb-2' type='date' value={dateObj.startDate} onChange={(text) => {
                                setDateObj({ ...dateObj, startDate: text.target.value });
                            }} />
                            <input className='outline-none border-2 border-black md:p-2 p-1 rounded md:ml-5 text-black' type='date' value={dateObj.endDate} onChange={(text) => {
                                setDateObj({ ...dateObj, endDate: text.target.value });
                            }} />
                            {/* {filterType === 'datarange' && <LocalizationProvider dateAdapter={AdapterDayjs} >
                            <DemoContainer components={['SingleInputDateRangeField']}>
                                <DateRangePicker onChange={(newValue) => setValue(newValue)} slots={{ field: SingleInputDateRangeField }} />
                            </DemoContainer>
                        </LocalizationProvider>} */}
                        </div>}
                    </div>
                    <div className='flex flex-row justify-between p-5 rounded-lg border-custom-orange border-2'>
                        <div className='relative md:w-[30%] w-full'>
                            <input className='text-black border-custom-orange border py-2 pr-2 pl-10 outline-none rounded-lg w-[100%]' type='text' placeholder='Search customers...' onChange={(text) => Searchfilter(text.target.value)} />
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
                        <Table columns={columns} data={allJobs} />
                    </div>
                    {/* <Dialog
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="draggable-dialog-title">
                        <DialogContent>
                            <div className='flex justify-end'>
                                <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                            </div>
                            <CheckCode {...props} setOpen={handleClose} />
                        </DialogContent>
                    </Dialog> */}

                    {open &&
                        <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                            <div className="relative w-auto my-6 mx-auto max-w-2xl">
                                {/*content*/}
                                <div className="border-0 rounded-md shadow-2xl relative flex flex-col w-full bg-white outline-none focus:outline-none p-5">
                                    <div className='flex justify-end'>
                                        <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                                    </div>
                                    <CheckCode {...props} setOpen={handleClose} />
                                </div>
                            </div>
                        </div>}

                    {userModel &&
                        <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                            <div className="relative w-auto my-6 mx-auto max-w-2xl">
                                {/*content*/}
                                <div className="border-0 rounded-md shadow-2xl relative flex flex-col w-full bg-white outline-none focus:outline-none">
                                    <div className='flex justify-end absolute top-5 right-5'>
                                        <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                                    </div>
                                    <CreateJob {...props} setUserModel={setUserModel} setOpen={setOpen} />
                                </div>
                            </div>
                        </div>}


                    {/* <Dialog
                        open={userModel}
                        onClose={handleClose}
                        aria-labelledby="draggable-dialog-title">
                        <DialogContent>
                            <div className='flex justify-end'>
                                <MdCancel onClick={() => handleClose()} className='h-8 w-8' />
                            </div>
                            <CreateJob {...props} setUserModel={setUserModel} setOpen={setOpen} />
                        </DialogContent>
                    </Dialog> */}
                </div>
            </div>


            {/* <div className="p-5">
                <div className="flex flex-col rounded-lg border-custom-orange border-2 justify-center items-center">
                    <div className='bg-custom-orange h-12 w-full py-1 px-5 flex flex-row'>
                        <div className='flex justify-center items-center'>
                            <p className='bg-white rounded-full h-6 w-6 text-black text-lg font-normal font-nunito flex justify-center items-center mr-5'>1</p>
                        </div>
                        <p className="text-white text-xl font-extrabold font-nunito flex justify-center items-center">Customers</p>
                    </div>
                    <div className='flex flex-col p-5 max-w-3xl w-full'>
                        <div>
                            <p className="text-black md:text-xl font-bold font-nunito cursor-pointer">Find or create a customer</p>
                            <p className="text-black md:text-base font-normal font-nunito cursor-pointer">{`Which customer would you like to create this job for? If they've booked you before, you can search them by name, email, or phone.`}</p>

                            <div className='mt-5 w-full'>
                                <SelectSearch search={true}
                                    options={user} name="language"
                                    placeholder="Search customers"
                                    renderValue={(valueProps) =>
                                        <input value={user[0]} className='text-black border-custom-orange border p-2 outline-none rounded-lg w-full'
                                            {...valueProps} />}
                                    onChange={(value) => {
                                        console.log(value)
                                        userData(value)
                                    }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default Jobs