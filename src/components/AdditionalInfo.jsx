import { serviceContext, userContext } from '../../pages/_app';
import { Api } from '../services/service';
import { validateEmailAddress, validateMobileNumber } from '../services/validator';
import moment from 'moment';
import { useRouter } from 'next/router';
import React, { useContext, useEffect, useReducer, useState } from 'react'
import { FaMapMarkerAlt } from 'react-icons/fa'
import { IoLocationSharp } from "react-icons/io5";
import LocationDropdown from '../components/LocationDropdown';
import Stripe from './Stripe';

const initialState = {
    name: '',
    number: '',
    email: '',
    surname: '',
    address: '',
    comment: '',
}
const reducer = (state, action) => {
    switch (action.type) {
        case 'HANDLE INPUT':
            return { ...state, [action.field]: action.payload };
        case 'RETRIEVE':
            return { ...action.payload }
        default: return state
    }
}

const AdditionalInfo = ({ props, setStep }) => {
    const router = useRouter();
    const [state, dispatch] = useReducer(reducer, initialState)
    const [serviceDetails, setServiceDetails] = useContext(serviceContext)
    const [user, setUser] = useContext(userContext);
    const [bookUser, setBookUser] = useState({});
    const [location, setLocation] = useState([])
    const [rate, setRate] = useState(17)
    const [minAmount, seMinAmount] = useState(rate * 3)
    const [code, setCode] = useState(props?.value || '');
    const [userDatalis, setUserDatalis] = useState(initialState)
    const [card, setCard] = useState(false)
    const [stripe, setStripe] = useState(false)

    const today = moment(new Date()).format("YYYY-MM-DD");
    const tommorow = moment(new Date(new Date().setDate(new Date().getDate() + 1))).format("YYYY-MM-DD");

    useEffect(() => {
        seMinAmount(rate * 3)
    }, [rate])

    useEffect(() => {
        const postCode = localStorage.getItem('code');
        if (postCode) {
            setCode(postCode)
        }

        console.log(postCode)
    }, [])

    useEffect(() => {
        // dispatch({
        //     type: 'RETRIEVE',
        //     payload: initialState
        // })
        if ([today, tommorow].includes(serviceDetails?.schedule?.date)) {
            setRate(19)
        }
        let contIfo = localStorage.getItem('contIfo');
        console.log(contIfo)
        let service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
        const formDetails = localStorage.getItem('booking_for')
        const loca = localStorage.getItem('location');
        if (formDetails) {
            const users = JSON.parse(formDetails)
            console.log(users)
            if (contIfo) {
                setUserDatalis(JSON.parse(contIfo))
                // dispatch({
                //     type: 'RETRIEVE',
                //     payload: JSON.parse(contIfo)
                // })
            }
            else {
                setUserDatalis({
                    name: users?.fullName || '',
                    number: users?.phone || "",
                    email: users?.email || '',
                    surname: users?.surname || '',
                    address: users?.address || '',
                    comment: '',
                })
                // dispatch({
                //     type: 'RETRIEVE',
                //     payload: {
                //         name: users?.fullName || '',
                //         number: users?.phone || "",
                //         email: users?.email || '',
                //         surname: users?.surname || '',
                //         address: users?.address || '',
                //         comment: '',
                //     }
                // })
            }
            if (loca) {
                setLocation(loca?.coordinates || [])
            } else {
                setLocation(users?.location?.coordinates || [])
            }
            setBookUser(users)
        } else {
            if (contIfo) {
                setUserDatalis(JSON.parse(contIfo))
                // dispatch({
                //     type: 'RETRIEVE',
                //     payload: JSON.parse(contIfo)
                // })
            }
            if (loca) {
                setLocation(loca?.coordinates || [])
            }
        }
        if (!localStorage.getItem("service-detail")) {
            router.replace('/')
        }
        setStripe(false)
        if (user?.token === undefined || user.token === '' || !(localStorage.getItem('token'))) {
            router.push("/auth/signIn?from=booking");
            return;
        }

        setServiceDetails({ ...service })

        if (service.contactInfo) {
            dispatch({
                type: 'RETRIEVE',
                payload: service.contactInfo
            })
        }
        console.log(serviceDetails)
        window.scrollTo(0, 0)

        if (router?.query?.step == 4 || router?.query?.payment) {
            console.log('hello')
            setStep({ label: 'info', step: 4 })
        }
        if (router?.query?.payment && localStorage.getItem("service-detail")) {
            console.log(router?.query?.payment)
            booking()
        }

    }, [])

    // const handleForm = (e) => {
    //     dispatch({
    //         type: 'HANDLE INPUT',
    //         field: e.target.name,
    //         payload: e.target.value
    //     })

    // }

    useEffect(() => {
        localStorage.setItem('contIfo', JSON.stringify(userDatalis));
    }, [userDatalis])


    const handleForm = (e) => {
        setUserDatalis({ ...userDatalis, [e.target.name]: e.target.value })

        // dispatch({
        //     type: 'HANDLE INPUT',
        //     field: e.target.name,
        //     payload: e.target.value
        // })
    }

    const calculateTotal = () => {
        // console.log("service", parseInt(serviceDetails.price))
        let total = 0
        if (serviceDetails.value === 'RegularCleaning') {
            serviceDetails?.questions?.forEach((que) => {
                que.options.forEach((opt) => {
                    if (opt.quantity > 0 && opt.value > 0) {
                        total += opt.quantity * opt.value
                    }
                })
            })
            console.log('mins', total)
            const hours = total / 60;
            let totalPrice = hours * rate;
            console.log("total", totalPrice)
            if (serviceDetails.price) {
                let final = totalPrice + parseInt(serviceDetails.price) || 0
                return parseFloat(final.toFixed(1));
            }
            if (totalPrice < minAmount) {
                totalPrice = minAmount
            }
            return parseFloat(totalPrice.toFixed(1));
        } else {
            serviceDetails?.questions?.forEach((que) => {
                // que.options.forEach((opt) => {
                //     if (opt.quantity > 0 && opt.value > 0) {
                //         total += opt.quantity * opt.value
                //     }
                // })

                que.options.forEach((opt) => {
                    // if (opt.quantity > 0 && opt.value > 0) {
                    //     total += opt.quantity * opt.value
                    // }

                    if (opt.quantity > 0 && opt.value > 0 && typeof opt.value === 'number') {
                        total += opt.quantity * opt.value
                    } else {
                        if (opt.isSelected && opt.value > 0 && typeof opt.value === 'number') {
                            total = opt.value + total
                        }

                    }
                })

                console.log(total)
            })
            if (total < minAmount) {
                total = minAmount
            }
            return total;
        }
    }

    const selectedServices = () => {
        let services = []
        serviceDetails?.questions?.forEach((que) => {
            if (que.type === 'one') {
                que.options.forEach((opt) => {
                    if (opt.value) {
                        services.push(opt)
                    }
                })
            } else {
                que.options.forEach((opt) => {
                    // if (opt.quantity > 0 && opt.value > 0) {
                    //     services.push(opt)
                    // }
                    if (opt.quantity > 0 && opt.value > 0) {
                        services.push(opt)
                    } else {
                        if (opt.isSelected && opt.value > 0) {
                            services.push(opt)
                        }

                    }
                })
            }
        })
        return services
    }

    // const selectedServices = () => {
    //     let services = []
    //     serviceDetails?.questions?.forEach((que) => {
    //         if (que.type === 'one') {
    //             que.options.forEach((opt) => {
    //                 if (opt.value) {
    //                     services.push(opt)
    //                 }
    //             })
    //         } else {
    //             que.options.forEach((opt) => {
    //                 if (opt.quantity > 0 && opt.value > 0) {
    //                     services.push(opt)
    //                 }
    //             })
    //         }
    //     })
    //     return services
    // }

    const booking = () => {
        let services = []
        let payment_intent = ''
        let payment_intent_client_secret = ''
        if (!router?.query.for) {
            payment_intent = router?.query?.payment_intent;
            payment_intent_client_secret = router?.query?.payment_intent_client_secret;
        }
        let loc = localStorage.getItem('location')
        let start = `${serviceDetails?.schedule?.date}, ${serviceDetails?.schedule?.time.split("to")[0]
            }`;
        let end = `${serviceDetails?.schedule?.date}, ${serviceDetails?.schedule?.time.split("to")[1]
            }`;
        let detail = {
            name: serviceDetails?.label,
            booking_for: bookUser._id,
            slot: {
                ...serviceDetails?.schedule,
                start_date: moment(start, "YYYY-MM-DD, h:mm A").format(),
                end_date: moment(end, "YYYY-MM-DD, h:mm A").format(),
            },
            services: selectedServices(),
            fullObj: JSON.stringify({ serviceDetails: { ...serviceDetails }, total: calculateTotal() }),
            service_id: serviceDetails.id,
            amount: calculateTotal(),
            location: loc ? JSON.parse(loc) : [],
            contactInfo: userDatalis,
            subcription: serviceDetails.subcription,
            offset: 0,
            userType: "ADN",
            payment_intent,
            payment_intent_client_secret,
            paymentId: payment_intent,
            payment_date: moment(new Date()).format(),
            paymentStatus: 'PENDING',
            postcode: localStorage.getItem("code") || "",
            otherInfo: serviceDetails.otherInfo || []
        };
        console.log('updated', serviceDetails)
        console.log('updated', detail)
        console.log('state', state)
        console.log('updated', JSON.parse(detail.fullObj))
        let url = 'service/booking'
        let forUpdate = localStorage.getItem('for');
        if (forUpdate) {
            detail.id = localStorage.getItem('book-id');
            url = "user/booking-update";
        }


        props.loader(true)
        setTimeout(() => {
            props.loader(true)
        }, 3000);
        Api("post", url, { ...detail }, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    localStorage.removeItem("service-detail");
                    setServiceDetails({})
                    console.log(res.data)
                    props.toaster({ type: "success", message: res?.data?.message });
                    localStorage.removeItem('service-detail');
                    localStorage.removeItem('for');
                    localStorage.removeItem('contIfo');
                    localStorage.removeItem('location');
                    localStorage.removeItem('booking_for');
                    localStorage.removeItem('code');
                    setUserDatalis(initialState)
                    // dispatch({
                    //     type: 'RETRIEVE',
                    //     payload: {
                    //         name: '',
                    //         number: "",
                    //         email: '',
                    //         surname: '',
                    //         address: '',
                    //         comment: '',
                    //     }
                    // })
                    if (forUpdate) {
                        router.push(`/jobs-details?id=${localStorage.getItem('book-id')}`);
                        localStorage.removeItem('book-id');
                    } else {
                        router.push("/tasks/task");
                    }
                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "success", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );

        // stripe branch
    }

    const updateBooking = () => {
        let detail = {
            fullObj: JSON.stringify({ serviceDetails: { ...serviceDetails }, total: calculateTotal() }),
            location: location,
            contactInfo: userDatalis,
            id: localStorage.getItem('book-id'),
            postcode: localStorage.getItem("code") || "",
        };
        props.loader(true)
        Api("post", 'user/booking-update', { ...detail }, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    localStorage.removeItem("service-detail");
                    setServiceDetails({})
                    console.log(res.data)
                    props.toaster({ type: "success", message: res?.data?.message });
                    localStorage.removeItem('service-detail');
                    localStorage.removeItem('for');
                    localStorage.removeItem('contIfo');
                    localStorage.removeItem('location');
                    localStorage.removeItem('booking_for');
                    localStorage.removeItem('code');
                    setUserDatalis(initialState)

                    // dispatch({
                    //     type: 'RETRIEVE',
                    //     payload: {
                    //         name: '',
                    //         number: "",
                    //         email: '',
                    //         surname: '',
                    //         address: '',
                    //         comment: '',
                    //     }
                    // })

                    router.replace(`/jobs-details?id=${localStorage.getItem('book-id')}`);
                    localStorage.removeItem('book-id');

                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "success", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );

        // stripe branch
    }
    const handleSubmit = () => {
        // booking()
        // setStripe(true)
        // return
        // console.log(selectedServices())
        // return
        if (calculateTotal() <= 0) {
            props.toaster({ type: "error", message: "Please Select Some Services" });
            return
        }
        if (!(userDatalis.name && userDatalis.number && userDatalis.email && userDatalis.surname && userDatalis.address && userDatalis.comment)) {
            props.toaster({ type: "error", message: "All Fields Are Required" });
            return
        }
        if (!(validateMobileNumber(userDatalis.number, props.toaster) && (validateEmailAddress(userDatalis.email, props.toaster)))) {
            return
        }
        setServiceDetails({ ...serviceDetails, contactInfo: userDatalis })
        localStorage.setItem('service-detail', JSON.stringify({ ...serviceDetails, contactInfo: userDatalis, total: calculateTotal() }))
        if (router?.query?.for) {
            checkCode()

        } else {
            const item = (localStorage.getItem("service-detail"))
            const event = JSON.parse(item)
            if (event?.subcription && event?.subcription?.type) {
                let jobs = 0
                let total = 0
                let endDate = new Date(new Date(event.schedule.date).setMonth(new Date(event.schedule.date).getMonth() + event.subcription.plan));
                let startDate = new Date(event.schedule.date);

                console.log('asdsadsfdsfsdfdf', startDate, endDate)
                if (event.subcription.for === 'weekly') {
                    for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 7)) {
                        jobs = jobs + 1
                        console.log('jobsweekly------------------>', jobs)
                    }
                }
                if (event.subcription.for === 'fortnightly') {
                    for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 15)) {
                        jobs = jobs + 1
                        console.log('jobsfortnightly------------------>', jobs)
                    }
                }

                if (event.subcription.for === 'monthly') {
                    for (let d = startDate; d <= endDate; d.setMonth(d.getMonth() + 1)) {
                        jobs = jobs + 1
                        console.log('jobsfortmonthly------------------>', jobs)
                    }

                }
                total = event.total * jobs
                console.log(total)
                event.newTotal = total
                localStorage.setItem("service-detail", JSON.stringify(event))

            }
            if (card) {
                setStripe(true)
            } else {
                booking()
            }


        }

    }

    const getLocationVaue = (lat, add) => {
        console.log(lat)
        setLocation([lat.lng, lat.lat])
        localStorage.setItem('location', JSON.stringify([lat.lng, lat.lat]))

        // dispatch({ ...state, address: add })
        setUserDatalis({ ...userDatalis, address: add })
        // dispatch({
        //     type: 'HANDLE INPUT',
        //     field: 'address',
        //     payload: add
        // },

        // )
    };

    const checkCode = () => {
        props.loader(true);
        Api("get", `service/available/${code}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status && res?.data?.available) {
                    props.toaster({ type: "success", message: res?.data?.message });
                    localStorage.setItem("code", code);
                    updateBooking()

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

    return (
        <div className=" w-full ">
            <div className=''>
                <form className='w-full '>
                    {router?.query?.for && <div className="flex items-center justify-between border-[2px] border-custom-light-blue rounded-md mb-4 bg-custom-lightBlue">
                        {/* px-2 border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue */}
                        <input
                            type="text"
                            placeholder="Enter Your Post Code"
                            className="py-2  pl-5 outline-none rounded-2xl  marker:border w-full bg-custom-lightBlue"
                            value={code}
                            onChange={(e) => setCode(e?.target?.value, console.log(e))}
                        />
                        <div className=" right-2 rounded-3xl top-8 py-2 px-4">
                            <IoLocationSharp className="text-custom-orange text-lg" />
                        </div>
                    </div>}
                    <div className="w-full flex gap-4">
                        <div className=" flex-col items-center hidden md:flex">
                            <div className="w-10 h-10 p-2 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                                <p>1</p>
                            </div>
                            <div className="h-full border-dashed border-l-2 border-dark-blue">
                            </div>
                        </div>
                        <div className='md:grid md:grid-cols-3 grid-cols-1 w-full pb-8'>
                            <div className='text-black md:col-span-2 col-span-1  w-auto '>
                                <p className='text-2xl font-bold text-custom-orange'>Contact Details</p>
                                <div className='grid md:grid-cols-2 gap-3 mt-8  w-full'>
                                    <div className='md:w-auto'>
                                        <p>Email:</p>
                                        <div className='px-2 border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <input type="email" name='email' placeholder='Demo@domain.com' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={userDatalis?.email || ''} />
                                        </div>
                                    </div>
                                    <div className='w-auto'>
                                        <p>Phone number:</p>
                                        <div className='px-2 flex gap-2 items-center border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <p>+44</p>
                                            <input type="number" name='number' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={userDatalis?.number || ''} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex gap-4">
                        <div className=" flex-col items-center hidden md:flex">
                            <div className="w-10 h-10 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                                <p>2</p>
                            </div>

                        </div>
                        <div className='md:grid md:grid-cols-3 grid-cols-1 w-full'>
                            <div className='text-black md:col-span-2 col-span-1 w-auto '>
                                <p className='text-2xl font-bold text-custom-orange'>Additional info</p>
                                <div className=' md:grid md:grid-cols-2 gap-3 mt-8 w-full'>
                                    <div className='w-auto'>
                                        <p>Name:</p>
                                        <div className='px-2 border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <input type="text" name='name' placeholder='Donald' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={userDatalis?.name || ''} />
                                        </div>
                                    </div>
                                    <div className='w-auto'>
                                        <p>Surname</p>
                                        <div className='px-2 flex gap-2 items-center border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <input type="text" placeholder='Thomas' name='surname' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={userDatalis?.surname || ''} />
                                        </div>
                                    </div>
                                    <div className='w-auto col-span-2'>
                                        <p>Address</p>
                                        <div className='px-2 flex gap-2 items-center border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <FaMapMarkerAlt className='text-xl text-custom-orange' />
                                            <LocationDropdown
                                                color="#000000"
                                                value={userDatalis.address}
                                                getLocationVaue={getLocationVaue}
                                                setJobInfo={setUserDatalis}
                                                classes="h-full w-full bg-transparent p-3 outline-none"
                                            />
                                            {/* <LocationDropdown
                                                color="#000000"
                                                focus={true}
                                                value={userDatalis?.address}
                                                getLocationVaue={getLocationVaue}
                                                setJobInfo={userDatalis}
                                                classes="h-full w-full bg-transparent p-3 outline-none"
                                            /> */}
                                            {/* <input type="text" placeholder='New York' name='address' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={state?.address || ''} /> */}
                                        </div>
                                    </div>
                                    <div className='w-auto col-span-2'>
                                        <p>Comments</p>
                                        <div className='px-2 flex gap-2 items-center border-[2px] border-custom-light-blue rounded-md bg-custom-lightBlue'>
                                            <textarea rows={3} type="text" placeholder='Comment' name='comment' className='h-full w-full bg-transparent p-3 outline-none' onChange={handleForm} value={userDatalis?.comment || ''} />
                                        </div>
                                    </div>
                                    {!router?.query?.for && <div className='flex'>
                                        <input type='checkbox' checked={card} onChange={(text) => setCard(text.target.checked)}></input>
                                        <p className='text-custom-orange ml-2 font-bold'>Pay with Card</p>
                                    </div>}



                                </div>
                            </div>
                        </div>

                    </div>

                    {stripe &&
                        <div className="w-full flex gap-4">
                            <div className=" flex-col items-center hidden md:flex">
                                <div className="w-10 h-10 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                                    <p>3</p>
                                </div>

                            </div>
                            <div className='md:grid md:grid-cols-3 grid-cols-1 w-full'>
                                <div className='text-black md:col-span-2 col-span-1 w-auto '>
                                    <p className='text-2xl font-bold text-custom-orange'>Payment info</p>
                                    <div className=' md:grid md:grid-cols-2 gap-3 mt-8 w-full'>
                                        <Stripe serviceDetails={serviceDetails} props={props} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    }


                    <div className="md:grid md:grid-cols-3 grid-cols-1  mx-auto md:py-0 py-3 md:p-0 p-0  md:pl-12">
                        <div className="flex justify-center gap-2 items-center mt-4 md:col-span-2 ">
                            {!router?.query?.for && <button
                                onClick={() => {
                                    localStorage.setItem(
                                        "service-detail",
                                        JSON.stringify({ ...serviceDetails })
                                    );
                                    router.replace(`/booking/service-detail?&step=3${router?.query?.for ? '&for=update' : ''}`)
                                }}
                                type="button"
                                className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
                            >
                                Back
                            </button>}
                            <button
                                onClick={handleSubmit}
                                type="button"
                                className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-60 rounded-full	mb-5 right-5"
                            >
                                {
                                    router?.query?.for ? 'Update Booking' : ' Confirm Booking'
                                }
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default AdditionalInfo