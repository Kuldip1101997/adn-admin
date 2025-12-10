import { RadioGroup, Radio } from "@mui/joy";
import { GoPlus } from "react-icons/go";
import { FaMinus, FaPlus } from "react-icons/fa";
import { useRouter } from "next/router";
import { Api } from "../services/service";
import { serviceContext } from "../../pages/_app";
import { useContext, useEffect, useState } from "react";
import { icon } from "../services/icons";
import Swal from "sweetalert2";
import moment from "moment";

const label = { inputProps: { "aria-label": "Checkbox demo" } };
// const minAmount = '51'
// rate = 17
const othetInfo = [
    {
        title: 'Can you check the job at the end?',
        value: false
    },
    {
        title: 'Do you have pets?',
        value: false
    },
    {
        title: 'Does a cleaner need to pick up a key?',
        value: false,
        des: ''
    }
]

const ServiceDetails = ({ props, setStep }) => {
    const router = useRouter();
    const [info, setInfo] = useState([]);
    const [selectedService, setSelectedService] = useState({});
    const [questions, setQuestions] = useState({});
    const [totalAmount, setToalAmount] = useState(0)
    const [packageDetails, setPackageDetails] = useState({
        studioProperty: 'yes',
        checkJob: 'no',
        pets: 'yes',
        pickupKey: 'yes',
        keyDescription: ""
    })
    const [serviceDetails, setServiceDetails] = useContext(serviceContext)
    const [selectedArray, setSelectedArray] = useState({})
    const [rate, setRate] = useState(17)
    const [minAmount, seMinAmount] = useState(rate * 3)
    const today = moment(new Date()).format("YYYY-MM-DD");
    const tommorow = moment(new Date(new Date().setDate(new Date().getDate() + 1))).format("YYYY-MM-DD");
    useEffect(() => {
        seMinAmount(rate * 3)
    }, [rate])
    // console.log(serviceDetails)
    useEffect(() => {
        if ([today, tommorow].includes(serviceDetails?.schedule?.date)) {
            setRate(19)
        }
        const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
        console.log(othetInfo)
        let otherInfos = localStorage.getItem('otherInfo');
        console.log('otherInfos===========================================>', otherInfos)
        if (otherInfos) {
            let other = JSON.parse(otherInfos).filter(f => f.title !== 'Is the property a Studio')
            if (other.length > 0) {
                setInfo(other)
            } else {
                setInfo(othetInfo)
            }
        } else {
            setInfo(othetInfo)
        }

        // let forUpdate = localStorage.getItem('for');
        setServiceDetails({ ...service })
        getQuestions(service.value)

        window.scrollTo(0, 0)
        // if (router?.query?.for) {
        //     props.toaster({
        //         type: "error",
        //         message: "You can only increase or decrease selected service details, you can not change the time slot and service type. contact customer service (020-8933-37-61) to change it",
        //     });
        // }
    }, [])

    useEffect(() => {
        setServiceDetails({
            ...serviceDetails,
            otherInfo: info
        })
    }, [info])

    const countTotal = () => {
        let total = 0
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

        return parseFloat(totalPrice.toFixed(1));
        serviceDetails?.questions?.forEach((que) => {
            que.options.forEach((opt) => {
                if (opt.quantity > 0 && opt.value > 0) {
                    total += opt.quantity * opt.value
                }
            })

            console.log(total)
        })
        return total;
    }

    useEffect(() => {
        setToalAmount(countTotal())
        console.log(serviceDetails)
        console.log(info)
    }, [serviceDetails])

    console.log(serviceDetails)

    const getQuestions = (service) => {
        props.loader(true);
        Api("get", `service/questions/${service}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    console.log("hello ", res.data)
                    if (!serviceDetails.questions) {
                        console.log('yes')
                        setServiceDetails({ ...serviceDetails, questions: res?.data?.service?.questions, price: res?.data?.service?.price });
                    }
                    // setInfo(othetInfo)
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

    console.log(serviceDetails)


    const calculateTotal = () => {
        console.log("service", parseInt(serviceDetails.price))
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
                que.options.forEach((opt) => {
                    if (opt.quantity > 0 && opt.value > 0) {
                        total += opt.quantity * opt.value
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

    const updateBooking = () => {
        let detail = {
            fullObj: JSON.stringify({ serviceDetails: { ...serviceDetails }, total: calculateTotal() }),
            service_id: serviceDetails.id,
            amount: calculateTotal() < (rate * 3) ? rate * 3 : calculateTotal(),
            otherInfo: serviceDetails.otherInfo,
            services: selectedServices(),
            id: localStorage.getItem('book-id'),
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
                    localStorage.removeItem('otherInfo');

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

    return (
        // <div className="">
        //     {
        //         questions?.questions &&
        //         <>
        //             <div className=" grid  grid-cols-1 gap-5 md:p-4 p-3  ">

        //                 {questions?.questions?.map((item, i) => (
        //                     <div key={i} className="md:grid lg:grid-cols-5 2xl:grid-cols-3 ">
        //                         {item?.type === "single" && (
        //                             <div className="mt-4 lg:col-span-4 2xl ">
        //                                 <p className="text-custom-orange font-bold  md:text-2xl text-xl font-nunito ">
        //                                     {item?.title}
        //                                 </p>
        //                                 <RadioGroup
        //                                     value={item?.selected || {}}
        //                                     name="radio-buttons-group"
        //                                     onChange={(event, value) => {
        //                                         console.log(event?.target?.value);
        //                                         item.selected = event?.target?.value;
        //                                         setQuestions({
        //                                             ...questions,
        //                                             questions: [...questions?.questions],
        //                                         });
        //                                         setServiceDetails({ ...serviceDetails, ...questions, })
        //                                     }}
        //                                 >
        //                                     <div className="  grid lg:grid-cols-2 2xl:grid-cols-3 gap-2 md:gap-4 w-auto">
        //                                         {item?.options?.map((opt, i) => (
        //                                             <div className={`mt-2  flex gap-2 justify-between font-semibold  md:text-xl text-lg font-nunito border-2 border-gray-500 p-2 rounded-md`}>
        //                                                 <div className="flex gap-2 items-center">
        //                                                     {
        //                                                         icon(opt?.title) &&
        //                                                         < img src={icon(opt?.title)} alt="" className="w-8 h-8 my-auto" />
        //                                                     }
        //                                                     <div >
        //                                                         <p>{opt?.title}</p>
        //                                                         {
        //                                                             opt?.value > 0 &&
        //                                                             <p className="text-gray-700 md:text-[12px] text-[8px] 	font-nunito	leading-[20px]">
        //                                                                 $ {opt.value}
        //                                                             </p>
        //                                                         }
        //                                                     </div>
        //                                                 </div>
        //                                                 <Radio
        //                                                     key={i}
        //                                                     value={JSON.stringify(opt)}
        //                                                     variant="outlined"
        //                                                     size="sm"
        //                                                     sx={{
        //                                                         color: "black",
        //                                                         '&.Mui-checked': {
        //                                                             color: 'red',
        //                                                         },
        //                                                         gap: 1,
        //                                                         alignItems: "center",
        //                                                     }}
        //                                                 />
        //                                             </div>

        //                                         ))}
        //                                     </div>
        //                                 </RadioGroup>
        //                             </div>
        //                         )}

        //                         {item?.type === "multi" && (
        //                             <div className="mt-10 col-span-4">
        //                                 <p className="text-custom-orange font-bold  md:text-2xl text-xl font-nunito mb-4">
        //                                     {item?.title}
        //                                 </p>
        //                                 <div className="grid md:grid-cols-2 gap-2 md:gap-4 mx-auto md:mx-0 ">
        //                                     {item?.options?.map((opt, i) => (
        //                                         <div
        //                                             key={i}
        //                                             className="flex flex-row justify-between 	items-center	border-2 border-gray-500 p-2 rounded-md"
        //                                         >

        //                                             <div className="flex  justify-start	items-center gap-2">
        //                                                 {/* <div className="flex justify-start items-start p-5">
        //                                                                <img className="w-12 h-12" src="/image.png" />
        //                                                            </div> */}
        //                                                 {
        //                                                     icon(opt?.title) &&
        //                                                     < img src={icon(opt?.title)} alt="" className="w-8 h-8 my-auto" />
        //                                                 }
        //                                                 <div className="flex flex-col ">
        //                                                     <p className="text-black md:text-xl text-lg		font-semibold	 font-nunito	leading-[20px]">
        //                                                         {opt?.title}
        //                                                     </p>
        //                                                     {
        //                                                         opt?.value > 0 &&
        //                                                         <p className="text-gray-700 md:text-[12px] text-[8px] 	font-nunito	leading-[20px]">
        //                                                             $  {`${opt?.value} `}
        //                                                         </p>
        //                                                     }

        //                                                     {/* <p className="text-custom-gray md:text-lg text-sm	font-semibold	font-nunito leading-[25px] md:w-80 w-48">
        //                                                                £7-£14 depending on the total hours
        //                                                            </p> */}
        //                                                 </div>
        //                                             </div>
        //                                             <div>
        //                                                 <Checkbox
        //                                                     className=""
        //                                                     {...label}
        //                                                     value={JSON.stringify(opt) || ""}
        //                                                     checked={
        //                                                         item?.selected?.includes(JSON.stringify(opt)) || false
        //                                                     }
        //                                                     disabled={
        //                                                         i !== 0 &&
        //                                                         item?.selected?.includes(
        //                                                             JSON.stringify(item?.options[0])
        //                                                         )
        //                                                     }
        //                                                     sx={{ "& .MuiSvgIcon-root": { fontSize: 20 } }}
        //                                                     onChange={(value) => {
        //                                                         console.log(value?.target?.value);
        //                                                         if (value?.target?.checked && i === 0) {
        //                                                             item.selected = [];
        //                                                         }
        //                                                         if (item?.selected?.length > 0) {
        //                                                             if (
        //                                                                 item?.selected?.includes(value?.target?.value)
        //                                                             ) {
        //                                                                 item.selected = item?.selected.filter(
        //                                                                     (f) => f !== value?.target?.value
        //                                                                 );
        //                                                             } else {
        //                                                                 item.selected.push(value?.target?.value);
        //                                                             }
        //                                                         } else {
        //                                                             item.selected = [value?.target?.value];
        //                                                         }
        //                                                         setQuestions({
        //                                                             ...questions,
        //                                                             questions: [...questions?.questions],
        //                                                         });
        //                                                         setServiceDetails({
        //                                                             ...serviceDetails,
        //                                                             ...questions,
        //                                                             questions: [...questions?.questions],
        //                                                             total: countTotal()
        //                                                         })
        //                                                     }}
        //                                                 />

        //                                             </div>
        //                                         </div>
        //                                     ))}
        //                                 </div>
        //                             </div>
        //                         )}

        //                         {item?.type === "quantity" && (
        //                             <div className="mt-10  col-span-4 ">
        //                                 <p className="text-custom-orange font-bold  md:text-2xl text-xl font-nunito mb-4">
        //                                     {item?.title}
        //                                 </p>
        //                                 <div className="grid md:grid-cols-2 md:gap-4 gap-2 mx-auto md:mx-0">
        //                                     {item?.options?.map((que) => (
        //                                         <div
        //                                             className="flex justify-between items-center border-custum-gray border-2 border-gray-500 p-3 rounded-md"
        //                                             key={que?.title}
        //                                         >
        //                                             <div className="flex items-center gap-2">
        //                                                 {
        //                                                     icon(que?.title) &&
        //                                                     < img src={icon(que?.title)} alt="" className="w-8 h-8 my-auto" />
        //                                                 }

        //                                                 <p className=" font-semibold  md:text-xl text-sm font-nunito text-black flex flex-col">
        //                                                     {que?.title}
        //                                                     {
        //                                                         que?.value > 0 &&
        //                                                         <span className="text-gray-700 md:text-[12px] text-[8px] 	font-nunito	leading-[20px]">
        //                                                             $  {`${que?.value} `}
        //                                                         </span>
        //                                                     }
        //                                                 </p>
        //                                             </div>

        //                                             {que?.value === 0 && (
        //                                                 <div>
        //                                                     <Checkbox
        //                                                         className="pl-5"
        //                                                         {...label}
        //                                                         // value={que?.isChecked}
        //                                                         checked={que?.isChecked || false}
        //                                                         sx={{ "& .MuiSvgIcon-root": { fontSize: 20 } }}
        //                                                         onChange={(value) => {
        //                                                             console.log(value?.target?.checked);
        //                                                             if (value?.target?.checked && i === 0) {
        //                                                                 item.selected = [];
        //                                                                 que.quantity = 1;
        //                                                             }
        //                                                             item?.options.forEach((ele, ind) => {
        //                                                                 if (ind !== 0) {
        //                                                                     ele.quantity = 0;
        //                                                                 }
        //                                                             });
        //                                                             que.isChecked = value?.target?.checked;

        //                                                             setQuestions({
        //                                                                 ...questions,
        //                                                                 questions: [...questions?.questions],
        //                                                             });
        //                                                             setServiceDetails({
        //                                                                 ...serviceDetails, ...questions,
        //                                                                 questions: [...questions?.questions],
        //                                                                 total: countTotal()
        //                                                             })
        //                                                             questions?.questions?.forEach((element) => {
        //                                                                 if (element.type === "quantity") {
        //                                                                     element.selected = [];
        //                                                                     const data = element.options.filter(
        //                                                                         (f) => f.quantity > 0 || f.isChecked
        //                                                                     );
        //                                                                     data.forEach((ele) => {
        //                                                                         element.selected.push(JSON.stringify(ele));
        //                                                                     });
        //                                                                     console.log("selected =================12", element.selected);
        //                                                                 }
        //                                                             })
        //                                                         }}
        //                                                     />
        //                                                 </div>
        //                                             )}
        //                                             {que?.value !== 0 && !item?.options[0].isChecked && (
        //                                                 <div className="flex justify-between md:min-w-[100px] min-w-[60px] items-center">
        //                                                     <FaMinus
        //                                                         className="text-custom-orange md:text-xl text-sm"
        //                                                         onClick={() => {
        //                                                             if (
        //                                                                 que.quantity !== undefined &&
        //                                                                 que.quantity !== 0
        //                                                             ) {
        //                                                                 que.quantity = que.quantity - 1;
        //                                                                 setQuestions({
        //                                                                     ...questions,
        //                                                                     questions: [...questions?.questions],
        //                                                                 });
        //                                                                 setServiceDetails({
        //                                                                     ...serviceDetails, ...questions,
        //                                                                     questions: [...questions?.questions],
        //                                                                     total: countTotal()
        //                                                                 })
        //                                                                 questions?.questions?.forEach((element) => {
        //                                                                     if (element.type === "quantity") {
        //                                                                         element.selected = [];
        //                                                                         const data = element.options.filter(
        //                                                                             (f) => f.quantity > 0 || f.isChecked
        //                                                                         );
        //                                                                         data.forEach((ele) => {
        //                                                                             element.selected.push(JSON.stringify(ele));
        //                                                                         });
        //                                                                         console.log("selected =================12", element.selected);
        //                                                                     }
        //                                                                 })

        //                                                             }
        //                                                         }}
        //                                                     />
        //                                                     <p className=" font-semibold  md:text-xl text-sm font-nunito text-black">
        //                                                         {que.quantity || 0}
        //                                                     </p>

        //                                                     <GoPlus
        //                                                         className="text-custom-orange md:text-xl text-sm"
        //                                                         onClick={() => {
        //                                                             que.quantity = que.quantity
        //                                                                 ? que.quantity + 1
        //                                                                 : 1;
        //                                                             setQuestions({
        //                                                                 ...questions,
        //                                                                 questions: [...questions?.questions],
        //                                                             });
        //                                                             setServiceDetails({
        //                                                                 ...serviceDetails, ...questions,
        //                                                                 questions: [...questions?.questions],
        //                                                                 total: countTotal()
        //                                                             })
        //                                                             questions?.questions?.forEach((element) => {
        //                                                                 if (element.type === "quantity") {
        //                                                                     element.selected = [];
        //                                                                     const data = element.options.filter(
        //                                                                         (f) => f.quantity > 0 || f.isChecked
        //                                                                     );
        //                                                                     data.forEach((ele) => {
        //                                                                         element.selected.push(JSON.stringify(ele));
        //                                                                     });
        //                                                                     console.log("selected =================12", element.selected);
        //                                                                 }
        //                                                             })
        //                                                         }}
        //                                                     />
        //                                                 </div>
        //                                             )}
        //                                         </div>
        //                                     ))}
        //                                 </div>
        //                             </div>
        //                         )}

        //                         {item?.type === "text" && (
        //                             <div className="w-full mx-auto max-w-6xl md:py-5 py-3 md:p-0 p-3">
        //                                 <p className="text-custom-orange md:text-3xl text-xl font-bold font-nunito md:leading-[41px] leading-[25px] mb-5">
        //                                     Please list your cleaning priorities in the comment box below
        //                                     to make the best use of your booked time.
        //                                 </p>

        //                                 <textarea
        //                                     rows={5}
        //                                     placeholder=" e.g. Focus on bathroom, kitchen and dusting."
        //                                     className="text-custom-graytext-lg	font-normal	font-nunito leading-[25px]  bg-custom-lightBlue h-28 w-full rounded-xl p-5 outline-none"
        //                                 ></textarea>
        //                             </div>
        //                         )}
        //                     </div>
        //                 ))}

        //             </div>
        //             <div className="w-full mx-auto md:py-0 py-3 md:p-0 p-0">
        //                 <div className="flex justify-center items-center mt-4">
        //                     {
        //                         !router?.query?.for &&
        //                         <button
        //                             onClick={() => {
        //                                 router.push(`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/booking/service-detail?&step=2`)
        //                             }}
        //                             type="button"
        //                             className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
        //                         >
        //                             Back
        //                         </button>
        //                     }
        //                     <button

        //                         onClick={() => {
        //                             console.log(questions?.questions);
        //                             let isvalid = true;
        //                             let detail = [];
        //                             questions?.questions?.forEach((element) => {
        //                                 if (element.type === "quantity") {
        //                                     element.selected = [];
        //                                     const data = element.options.filter(
        //                                         (f) => f.quantity > 0 || f.isChecked
        //                                     );
        //                                     data.forEach((ele) => {
        //                                         element.selected.push(JSON.stringify(ele));
        //                                     });
        //                                     console.log("selected =================12", element.selected);
        //                                 }
        //                                 if (!element?.selected || element?.selected?.length === 0) {
        //                                     props.toaster({
        //                                         type: "error",
        //                                         message: "Please fill all information ",
        //                                     });
        //                                     isvalid = false;
        //                                 }
        //                                 detail.push(element?.selected);
        //                             });
        //                             if (isvalid) {
        //                                 localStorage.setItem(
        //                                     "service-detail",
        //                                     JSON.stringify({ ...serviceDetails, total: countTotal() })
        //                                 );
        //                                 router.push(`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}${router?.query?.for ? '&for=update' : ''}`)
        //                             }
        //                         }}
        //                         type="button"
        //                         className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5 right-5"
        //                     >
        //                         Next
        //                     </button>
        //                 </div>

        //             </div>
        //         </>
        //     }
        // </div>
        <section className="w-full md:p-4 ">
            {serviceDetails?.questions?.map((que, idx) => (
                <div className="flex gap-3 " key={idx}>
                    <div className=" flex-col items-center hidden md:flex">
                        <div className="w-10 h-10 p-2 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                            <p>{idx + 1}</p>
                        </div>
                        {
                            !(serviceDetails.questions?.length === idx + 1) &&
                            <div className="h-full border-dashed border-l-2 border-dark-blue"> </div>
                        }
                    </div>
                    <div className="w-full text-dark-blue pb-4 md:pb-8">
                        <div className="w-full grid grid-cols-6">
                            <div className="col-span-6">
                                <p className="text-2xl font-bold">{que.title}</p>
                                <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 2xl:gap-3 mt-6">
                                    {

                                        que?.options?.map((opt, i) => (
                                            <div key={i} className="grid grid-cols-7 text-left items-center gap-2 md:gap-2 lg:gap-4 py-2 px-2 md:px-4 justify-between rounded-xl border-2 border-dark-blue">

                                                {
                                                    icon(opt.title) &&
                                                    <div className="col-span-1 ">
                                                        <img src={icon(opt.title)} alt="" className=" lg:w-12 lg:h-12 object-contain" />
                                                    </div>
                                                }
                                                <div className={` ${que.type === 'one' ? 'col-span-5 ' : 'lg:col-span-3 col-span-4 '} `}>
                                                    <p className="text-xl">{opt.title}</p>

                                                </div>
                                                {
                                                    que.type === 'one' ?
                                                        <div className="flex justify-end items-center col-span-1 lg:col-span-1">
                                                            <input id="default-radio-1" type="radio" value="" name="default-radio" className="w-6 h-6 cursor-pointer " checked={opt.value}
                                                                onClick={() => {
                                                                    opt.value = true;
                                                                    que?.options?.forEach((option) => {
                                                                        if (option.title !== opt.title) {
                                                                            option.value = false
                                                                        }
                                                                    })
                                                                    setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                                }}
                                                            />
                                                        </div>
                                                        :
                                                        <div className="flex gap-2 lg:gap-1 md:gap-2 text-xl font-semibold col-span-2 lg:col-span-3 2xl:col-span-3 justify-end">
                                                            <div className="flex items-center rounded-full cursor-pointer justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue"
                                                                onClick={() => {
                                                                    if (!opt.quantity || opt.quantity === 0) {
                                                                        return
                                                                    } else {
                                                                        opt.quantity = opt.quantity - 1
                                                                    }
                                                                    setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                                }} >
                                                                <FaMinus />
                                                            </div>
                                                            <p>{opt.quantity || 0}</p>
                                                            <div className="flex items-center rounded-full cursor-pointer justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue"
                                                                onClick={() => {
                                                                    if (opt.quantity) {
                                                                        opt.quantity++
                                                                    } else {
                                                                        opt.quantity = 1
                                                                    }
                                                                    setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                                }} >
                                                                <FaPlus />
                                                            </div>
                                                        </div>
                                                }
                                            </div>
                                        ))

                                    }
                                    {/* <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                        <img src="/bedroom.png" alt="" />
                                        <p className="text-xl font-semibold">Bedroom</p>
                                        <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                            <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                                <FaMinus />
                                            </div>
                                            <p>1</p>
                                            <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                                <FaPlus />
                                            </div>
                                        </div>
                                    </div> */}
                                    {/* <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            {/* <div className="flex gap-3 ">
                <div className=" flex-col items-center hidden md:flex">
                    <div className="w-10 h-10 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                        <p>2</p>
                    </div>
                     <div className="h-full border-dashed border-l-2 border-dark-blue"> </div> 
                </div>
                <div className="w-full text-dark-blue">
                    <div className="w-full grid grid-cols-6">
                        <div className="col-span-6">
                            <p className="text-2xl font-bold">Please choose the rooms to clean to get an estimated price</p>
                            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 mt-6">
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center xs:gap-4 md:gap-2 lg:gap-4 py-2 px-4 justify-between rounded-xl border-2 border-dark-blue">
                                    <img src="/bedroom.png" alt="" />
                                    <p className="text-xl font-semibold">Bedroom</p>
                                    <div className="flex xs:gap-3 lg:gap-3 md:gap-2 text-xl font-semibold">
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaMinus />
                                        </div>
                                        <p>1</p>
                                        <div className="flex items-center rounded-full justify-center p-2 w-8 h-8 bg-white border-2 border-dark-blue">
                                            <FaPlus />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            <div className="md:pl-[52px]">
                {info.map((item, i) => (<div key={i} className='w-full text-black mt-5 flex gap-2 md:items-center items-start md:justify-center justify-start'>
                    <div className='grid grid-cols-2  max-w-4xl border-2 border-custom-light-blue rounded-md md:w-[27%]'>
                        <div className={` ${item.value ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                            onClick={() => { item.value = true; setInfo([...info]) }}
                        >
                            <p>Yes</p>
                        </div>
                        <div className={` ${!item.value ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                            onClick={() => { item.value = false; setInfo([...info]) }}
                        >
                            <p>No</p>
                        </div>
                    </div>
                    <div className='text-sm md:text-xl md:w-full'>
                        <p className='font-bold'>
                            {item.title}</p>
                    </div>

                </div>))}

                {info.length > 0 && info[2].value && <div className="pt-5">
                    <textarea
                        placeholder="Let us know where keys are stored"
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                        value={info[2].des}
                        onChange={(text) => {
                            info[2].des = text.target.value; setInfo([...info])
                        }}
                    ></textarea>
                </div>}
            </div>
            <div className="w-full mx-auto md:py-0 py-3 md:p-0 p-0">
                <div className="flex justify-center items-center mt-4">
                    {
                        !router?.query?.for &&
                        <button
                            onClick={() => {
                                router.replace(`/booking/service-detail?&step=2`)
                            }}
                            type="button"
                            className="text-custom-orange bg-white font-bold md:text-2xl border-2 font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5"
                        >
                            Back
                        </button>
                    }
                    {!router?.query?.for && <button
                        onClick={() => {
                            let flag = false
                            serviceDetails?.questions?.forEach((que) => {
                                if (que.type === 'one') {
                                    que.options.forEach((opt) => {
                                        if (opt.value) {
                                            flag = true
                                        }
                                    })
                                }
                            })
                            if (!flag && serviceDetails.value !== "OvenCleaning") {
                                props.toaster({
                                    type: "error",
                                    message: "Please Select Property Type ",
                                });
                                return
                            }
                            if (calculateTotal() <= 0) {
                                props.toaster({
                                    type: "error",
                                    message: "Please Select  something ",
                                });
                                return
                            }
                            if (info[2].value && info[2].des === '') {
                                props.toaster({
                                    type: "error",
                                    message: "Please let us kow where keys are stored",
                                });
                                return
                            }

                            if (calculateTotal() < 51) {
                                Swal.fire({
                                    position: "center",
                                    title: `The minimum Amount we are  charging is £${minAmount}.`,
                                    showConfirmButton: true,
                                    showCancelButton: true,
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        setInfo([])

                                        router.replace(`/booking/service-detail?&step=4${router?.query?.for ? '&for=update' : ''}`)
                                    }
                                });
                                return;
                            }
                            // console.log(calculateTotal())
                            // return
                            setInfo([])
                            localStorage.setItem(
                                "service-detail",
                                JSON.stringify({ ...serviceDetails })
                            );
                            // router.replace(`/booking/booking-details?&step=4${router?.query?.for ? '&for=update' : ''}`)
                            router.replace(`/booking/service-detail?&step=4${router?.query?.for ? '&for=update' : ''}`)

                        }}
                        type="button"
                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-28 rounded-full	mb-5 right-5"
                    >
                        Next
                    </button>}

                    {router?.query?.for && <button
                        onClick={() => {
                            let flag = false
                            serviceDetails?.questions?.forEach((que) => {
                                if (que.type === 'one') {
                                    que.options.forEach((opt) => {
                                        if (opt.value) {
                                            flag = true
                                        }
                                    })
                                }
                            })
                            if (!flag && serviceDetails.value !== "OvenCleaning") {
                                props.toaster({
                                    type: "error",
                                    message: "Please Select Property Type ",
                                });
                                return
                            }
                            if (calculateTotal() <= 0) {
                                props.toaster({
                                    type: "error",
                                    message: "Please Select  something ",
                                });
                                return
                            }
                            if (info[2].value && info[2].des === '') {
                                props.toaster({
                                    type: "error",
                                    message: "Please let us kow where keys are stored",
                                });
                                return
                            }
                            console.log(countTotal())
                            if (countTotal() < minAmount) {
                                Swal.fire({
                                    position: "center",
                                    title: `The minimum Amount we are charging is £${minAmount}.`,
                                    showConfirmButton: true,
                                    showCancelButton: true,
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        setInfo([])
                                        updateBooking()
                                    }
                                });
                                return;
                            }
                            setInfo([])
                            localStorage.setItem(
                                "service-detail",
                                JSON.stringify({ ...serviceDetails })
                            );
                            updateBooking()

                        }}
                        type="button"
                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2  mx-5  font-nunito border-custom-orange text-md text-center md:h-14 h-10	w-56 rounded-full	mb-5 right-5">Update Services
                    </button>}
                </div>
            </div>
        </section>
    )
}

export default ServiceDetails