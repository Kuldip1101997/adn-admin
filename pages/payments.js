import React, { useMemo, useState, useEffect } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import Table, { indexID } from "../src/components/table"; // new
import { Api } from '../src/services/service';
import { useRouter } from "next/router";
import moment from "moment/moment";
import { GoLinkExternal } from "react-icons/go";


function Payments(props) {
    const router = useRouter();
    const [user, setUser] = useState([]);
    const [allJobs, setAlljobs] = useState([]);
    const [mainuser, setMainUser] = useState([]);
    const [filterType, setFilterType] = useState("today");
    const [dateObj, setDateObj] = useState({
        startDate: moment(new Date()).format('YYYY-MM-DD'),
        today: moment(new Date()).format('YYYY-MM-DD'),
        endDate: moment(new Date().setDate(new Date().getDate() + 1)).format('YYYY-MM-DD'),
    });
    const [value, setValue] = useState('today')
    const [status, setStatus] = useState('')
    const columns = useMemo(
        () => [
            {
                Header: "Payments",
                Cell: paymentsDta,
            },
            // {
            //     Header: "1 transaction • $210.00",
            //     accessor: "total",
            // },
        ],
        []
    );

    useEffect(() => {
        getAllPayments(`user/getAllPayments?startDate=${dateObj.startDate}&endDate=${dateObj.endDate}`);
    }, []);

    useEffect(() => {
        console.log(dateObj)
        // console.log(value[0].$d)
        if (dateObj?.startDate && dateObj?.endDate && value === 'custom') {
            // const startDate = moment(value[0]?.$d).format('YYYY/MM/DD')
            // const endDate = moment(value[1]?.$d).format('YYYY/MM/DD')
            getAllPayments(`user/getAllPayments?startDate=${dateObj.startDate}&endDate=${dateObj.endDate}`)
        }
        if (dateObj?.today && value === 'today') {
            const newDate = new Date(dateObj?.today)
            const nextDay = moment(newDate.setDate(newDate.getDate() + 1)).format('YYYY-MM-DD')
            getAllPayments(`user/getAllPayments?startDate=${dateObj.today}&endDate=${nextDay}`)
        }
    }, [dateObj])

    useEffect(() => {
        if (status) {
            getAllPayments(`user/getAllPayments?status=${status}`)
        }
    }, [status])

    const getAllPayments = (url) => {
        props.loader(true);
        Api("get", url, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setAlljobs(res?.data);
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

    const capturePayment = (id, index) => {
        props.loader(true);
        Api("get", `payment/capture/${id}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    const newData = allJobs[index]
                    newData.paymentStatus = 'SUCCESS'
                    setAlljobs([...allJobs])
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

    function paymentsDta({ row }) {
        console.log(row)
        console.log(row?.original?.data)
        return (
            <div className='pr-2'>
                <div className='bg-custom-blue h-16 w-full justify-start items-center  grid md:grid-cols-2 grid-cols-1 rounded'>
                    <div className='flex justify-start items-center md:pl-10 pl-5'>
                        <p className='text-white text-lg font-normal font-nunito cursor-pointer'>{moment(new Date(row?.original?.slot?.date)).format("dddd,MMM DD")}</p>
                    </div>
                    <div className='flex justify-end items-center md:pr-10 pr-5'>
                        <p className='text-white text-lg font-normal font-nunito cursor-pointer'>1 transaction • £{row?.original?.amount}</p>
                        <GoLinkExternal className='text-white w-8 h-8 ml-5' onClick={() => { router.push(`/jobs-details?id=${row?.original?._id}`) }} />
                    </div>
                </div >
                <div className='bg-white h-16 w-full justify-start items-center  grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex justify-center items-center md:mt-0 mt-2'>
                        <div className='flex justify-start items-center'>
                            <img className='md:h-10 h-5 md:w-10 w-5' src='/stripe_logo.png' />
                        </div>
                        <div className='flex  flex-col justify-start md:pl-10 pl-5'>
                            <div className='flex justify-start items-center'>
                                <p className='text-black md:text-lg text-[10px] font-normal  font-nunito cursor-pointer uppercase'>{row?.original?.booking_for?.fullName}</p>
                                <p className='text-black md:text-lg text-[10px] font-normal font-nunito cursor-pointer pl-2'>{row?.original?.booking_for?.username}</p>
                            </div>
                            <div className='flex' >
                                <p className='text-black md:text-lg text-[10px] font-normal font-nunito cursor-pointer'>Payment for JOB {row?.original?.booking_for?._id}</p>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-end md:pr-10 pr-5'>
                        <p className='text-black md:text-lg text-[10px] font-normal font-nunito cursor-pointer'>£{row?.original?.amount}</p>
                        {row?.original.paymentStatus === 'PENDING' && <buttom className=' md:text-lg text-[10px] font-normal font-nunito cursor-pointer bg-dark-blue text-white rounded-md p-2' onClick={() => { capturePayment(row?.original._id, row?.index) }}>Capture Payment</buttom>}
                        {row?.original.paymentStatus === 'SUCCESS' && <buttom disabled={true} className=' md:text-lg text-[10px] font-normal font-nunito cursor-pointer bg-[#19163790] text-white rounded-md p-2' >Captured</buttom>}
                    </div>
                </div >
            </div >
        )
    }

    const Searchfilter = (s) => {
        console.log(s)
        console.log(mainuser)
        if (s) {
            const newData = mainuser.filter((f) => f.booking_for?.fullName.toLowerCase().includes(s.toLowerCase()) || f.booking_for?.username.toLowerCase().includes(s.toLowerCase()))
            setAlljobs(newData)
        } else {
            setAlljobs(mainuser)
        }
    }

    const submitHeader = (type) => {
        console.log(type)
        setFilterType(type)
        if (type === 'today') {
            getAllPayments(`user/getAllPayments`);
        } else {
            if (type === 'custom') {
                return
            }
            getAllPayments(`user/getAllPayments?type=${type}`);
        }
    }

    return (
        <div className=" bg-white px-5 pb-5 overflow-x-auto md:pt-5 pt-20">
            <div className='flex justify-center items-center mb-5'>
                <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
                    Payments
                </p>
            </div>
            <div className='flex flex-row justify-between p-5 rounded-lg border-custom-orange border-2 flex-wrap'>
                <div className='relative md:w-[30%] w-full'>
                    <input className='text-black border-custom-orange border py-2 pr-2 pl-10 outline-none rounded-lg w-[100%]' type='text' placeholder='Search customers...' onChange={(text) => Searchfilter(text.target.value)} />
                    <AiOutlineSearch className='absolute h-5 w-5 text-custom-gray top-[10px] left-[5px]' />

                </div>
                {/* <div>
                    <p className='text-black text-base font-medium'>Successful charges</p>
                    <p className='text-black text-base font-medium'>1</p>
                </div>
                <div>
                    <p className='text-black text-base font-medium'>Recorded payments</p>
                    <p className='text-black text-base font-medium'>0</p>
                </div>
                <div>
                    <p className='text-black text-base font-medium'>Gross revenue</p>
                    <p className='text-black text-base font-medium'>£210.00</p>
                </div> */}
            </div>

            <div className='flex justify-between  px-5 py-2  rounded-lg border-custom-orange border-2'>
                <div className='flex flex-row items-center flex-wrap'>
                    <select onChange={(newValue) => { setValue(newValue.target.value); console.log(newValue.target.value) }} value={value} className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold md:mb-0 mb-2' placeholder='Last 7 days'>
                        {/* <option className='	p-5'>Last 7 days</option>
                        <option className='	p-5'>Last 4 weeks</option>
                        <option className='	p-5'>Last 3 months</option>
                        <option className='	p-5'>Last 12 months</option>
                        <option className='	p-5'>Months to date</option>
                        <option className='	p-5'>Year to date</option>
                        <option className='	p-5'>All time</option> */}
                        <option value='today' className={`${filterType === 'today' ? 'text-custom-blue font-black' : 'text-black font-bold '} p-5`} onClick={() => submitHeader('today')}>Today</option>
                        <option value='custom' className={`${filterType === 'custom' ? 'text-custom-blue font-black' : 'text-black font-bold '}p-5`} onClick={() => submitHeader('custom')}>Custom Date Range</option>
                    </select>

                    {value === 'custom' && <div className='flex justify-center items-center flex-wrap'>

                        <input className='outline-none p-2 rounded text-black md:ml-2 bg-custom-lightgray md:mb-0 mb-2' type='date' value={dateObj.startDate} onChange={(text) => {
                            console.log(text.target.value);
                            setDateObj({ ...dateObj, startDate: text.target.value });
                        }} />
                        <input className='outline-none p-2 rounded text-black md:ml-2 bg-custom-lightgray md:mb-0 mb-2' type='date' value={dateObj.endDate} onChange={(text) => {
                            setDateObj({ ...dateObj, endDate: text.target.value });
                        }} />
                    </div>}

                    {value === 'today' && <input className='outline-none p-2 rounded text-black md:ml-2 bg-custom-lightgray md:mb-0 mb-2' type='date' value={dateObj.today} onChange={(text) => {
                        setDateObj({ ...dateObj, today: text.target.value });
                    }} />}

                    <select onChange={(newValue) => { setStatus(newValue.target.value); console.log(newValue.target.value) }} value={status} className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold md:ml-2' placeholder='Any Status'>
                        <option value='' className='p-5'>Any Status</option>
                        <option value='SUCCESS' className='p-5'>Succeeded</option>
                        <option value='FAILED' className='p-5'>Failed</option>
                        <option value='PENDING' className='p-5'>Processing</option>
                        {/* <option className='p-5'>Any Tarnsaction Status</option> */}
                        {/* <option className='p-5'>Voided</option> */}
                    </select>
                    {/* <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='All Payments Methods'>
                        <option className='p-5'>All Payments Methods</option>
                        <option className='p-5'>Card(via Stripe)</option>
                        <option className='p-5'>Card(Manually Recorded)</option>
                        <option className='p-5'>Check</option>
                        <option className='p-5'>Cash</option>
                        <option className='p-5'>Other</option>
                    </select>
                    <select className='bg-custom-lightgray p-2 rounded-lg outline-none text-black text-base	font-bold ml-2' placeholder='All Territories'>
                        <option className='p-5'>All Territories</option>
                        <option className='p-5'>London</option>
                    </select> */}
                </div>
            </div>

            <div>
                <Table columns={columns} data={allJobs} />
            </div>
        </div>
    )
}

export default Payments