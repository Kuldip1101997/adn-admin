import { serviceContext } from "../../pages/_app"
import moment from "moment"
import { useContext, useEffect, useState } from "react"
import QnA from "./QnA"
import { FaMinus, FaPlus, FaTimes } from "react-icons/fa";
import { useRouter } from "next/router";

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const Summary = () => {
    const [serviceDetails, setServiceDetails] = useContext(serviceContext)
    const [totalAmount, setToalAmount] = useState(0)
    const [visible, setVisible] = useState(false)
    const router = useRouter()
    const [rate, setRate] = useState(17)
    const [minAmount, seMinAmount] = useState(rate * 3)

    // const rate = 17;
    const today = moment(new Date()).format("YYYY-MM-DD");
    const tommorow = moment(new Date(new Date().setDate(new Date().getDate() + 1))).format("YYYY-MM-DD");
    console.log(today, tommorow)

    useEffect(() => {
        seMinAmount(rate * 3)
    }, [rate])

    useEffect(() => {
        if ([today, tommorow].includes(serviceDetails?.schedule?.date)) {
            setRate(19)
        }
        let service = (JSON.parse(localStorage.getItem('service-detail'))) || {}

        setServiceDetails({ ...service })

        // console.log(service)
        window.scrollTo(0, 0)
    }, [])

    useEffect(() => {
        console.log(serviceDetails?.questions)
        let total = 0
        serviceDetails?.questions?.forEach((que) => {
            que.options.forEach((opt) => {
                if (opt.quantity > 0 && opt.value > 0) {
                    total += opt.quantity * opt.value
                }
            })
            setToalAmount(total)
        })
    }, [serviceDetails])

    // useEffect(() => {


    // }, [serviceDetails])

    function convertMinutesToHoursAndMinutes(minutes) {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}m`
        // return { hours, minutes: remainingMinutes };
    }

    function calculateTotalPrice(minutes) {
        if (serviceDetails.value === 'RegularCleaning') {
            const hours = minutes / 60;
            let totalPrice = hours * rate;
            if (serviceDetails.price) {
                let final = totalPrice + parseInt(serviceDetails.price) || 0
                return final.toFixed(1)
            }
            return totalPrice.toFixed(1);
        } else {
            if (serviceDetails.price) {
                return minutes + parseInt(serviceDetails.price)
                console.log(parseInt(serviceDetails.price))
            }
            return minutes
        }
    }



    return (
        <div className="w-full md:col-span-4 lg:col-span-3 text-black max-h-full md:mb-[94px] overflow-auto sticky top-[10px]  hideScroll  mx-auto">
            <div className="w-full rounded-xl h-auto  ">
                <div style={{ background: 'rgb(138,181,222,0.4)' }}
                    className="w-full min-h-[600px]  h-auto py-2 ">
                    <div className="border-b-2 border-custom-orange p-4">
                        <p className="text-2xl font-medium">Booking Summary</p>
                    </div>
                    <div className="border-b-2 border-custom-orange px-2 py-4 ">
                        <div className="flex items-center justify-between w-full">
                            <p className="text-md md:text-lg"> Service Type</p>
                            <p className="text-md md:text-lg">{serviceDetails?.label}</p>
                        </div>
                        {
                            serviceDetails.value === 'RegularCleaning' &&
                            <div className="flex items-center justify-between w-full mt-2">
                                <p className="text-md md:text-lg">Rate</p>
                                <p className="text-md md:text-lg">£{rate}/H</p>
                            </div>
                        }
                    </div>
                    {
                        serviceDetails?.schedule &&
                        <div className="border-b-2 border-custom-orange py-4  ">
                            <div className="flex gap-1  px-2">
                                <p className="text-md md:text-lg"> {moment(serviceDetails?.schedule?.date, "YYYY-MM-DD").format("DD")}</p>
                                <p className="text-md md:text-lg"> {moment(serviceDetails?.schedule?.date, "YYYY-MM-DD").format("MMMM")}</p>
                                <p className="text-md md:text-lg"> {moment(serviceDetails?.schedule?.date, "YYYY-MM-DD").format("YYYY")},</p>
                                <p className="text-md md:text-lg">{(serviceDetails?.schedule?.time?.split('to'))[0]}</p>
                            </div>
                            <p className="text-md md:text-lg  px-2"> {dayNames[new Date(serviceDetails?.schedule?.date).getDay()]}</p>
                        </div>
                    }

                    {
                        serviceDetails?.questions &&
                        <div className={`border-b-2 border-custom-orange text-md gap-1 grid`} >
                            {

                                serviceDetails?.questions &&
                                serviceDetails?.questions?.map((item) => (

                                    item.type === 'one' ?
                                        item?.options?.map((i, inx) => (
                                            i.value &&
                                            <div key={inx} className="grid grid-cols-9 w-full my-2 md:gap-2 gap-1 px-2">
                                                <p className="text-md md:text-lg col-span-5 font-semibold">{i.title}</p>
                                                <div className="flex md:gap-2 gap-1 items-center justify-end text-[10px]  col-span-2">

                                                </div>
                                                <div className="flex gap-2 items-center justify-end  col-span-2">

                                                </div>
                                            </div>
                                        )
                                        )
                                        :
                                        item?.options?.map((i, iii) => (
                                            i.quantity > 0 &&
                                            <div key={iii} className="grid grid-cols-9 w-full my-1 md:gap-2 gap-1 px-2">
                                                <p className="text-md md:text-lg col-span-5">{i.title}</p>
                                                <div className="flex md:gap-2 gap-1 items-center justify-end text-[10px]  col-span-2">
                                                    {
                                                        i.quantity &&
                                                        <>
                                                            <div className="flex items-center rounded-full justify-center  w-5 h-5 md:w-6 md:h-6  border-[1px] md:border-2 border-dark-blue"
                                                                onClick={() => {
                                                                    if (!i.quantity || i.quantity === 0) {
                                                                        return
                                                                    } else {
                                                                        i.quantity = i.quantity - 1
                                                                    }

                                                                    setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                                }}>
                                                                <FaMinus className=" cursor-pointer" />
                                                            </div>
                                                            <p className="text-sm">{i.quantity}</p>
                                                            <div className="flex items-center rounded-full justify-center w-5 h-5 md:w-6 md:h-6  border-[1px] md:border-2 border-dark-blue"
                                                                onClick={() => {
                                                                    if (i.quantity) {
                                                                        i.quantity++
                                                                    } else {
                                                                        i.quantity = 1
                                                                    }
                                                                    setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                                }} >
                                                                <FaPlus className=" cursor-pointer" />
                                                            </div>
                                                        </>
                                                    }
                                                </div>
                                                <div className="flex gap-2 items-center justify-end  col-span-2">
                                                    {
                                                        i.quantity ? (
                                                            serviceDetails.value === 'RegularCleaning' ?
                                                                <p className="text-xs md:text-sm">{i.value} min</p>
                                                                :
                                                                <p className="text-xs md:text-sm">£{i.value * i.quantity}</p>
                                                        )
                                                            :
                                                            <p className="text-xs md:text-sm">{i.value} min</p>

                                                    }
                                                    <FaTimes className="text-red-700 cursor-pointer" onClick={() => {
                                                        i.quantity = 0
                                                        setServiceDetails({ ...serviceDetails, questions: [...serviceDetails.questions] })
                                                    }} />
                                                </div>
                                            </div>
                                        )
                                        )

                                ))
                            }

                        </div>
                    }
                    {
                        serviceDetails.price &&
                        <div className="border-b-2 border-custom-orange py-4   bg-light-blue">
                            <div className="flex items-center justify-between w-full  px-2">
                                <p className="text-md md:text-lg">{serviceDetails.label}</p>
                                <p className="text-md md:text-lg font-bold">£ {serviceDetails.price}</p>
                            </div>
                        </div>
                    }
                    {serviceDetails.value === 'RegularCleaning' &&
                        <div className="border-b-2 border-custom-orange py-4  ">
                            <div className="flex items-center justify-between w-full px-2">
                                <p className="text-md md:text-lg">Estimated Duration </p>
                                <p className="text-md md:text-lg font-bold">{convertMinutesToHoursAndMinutes(totalAmount)}</p>
                            </div>
                        </div>
                    }
                    <div className="border-b-2 border-custom-orange py-4   ">
                        <div className="flex items-center justify-between w-full  px-2">
                            <p className="text-md md:text-lg font-bold">Estimated Amount </p>
                            <p className="text-md md:text-lg font-bold">£{calculateTotalPrice(totalAmount)}</p>
                        </div>
                        {
                            calculateTotalPrice(totalAmount) < minAmount &&
                            <div className="flex items-center justify-between w-full  px-2">
                                <p className="text-sm md:text-md">Min price </p>
                                <p className="text-sm md:text-md">£{minAmount}</p>
                            </div>
                        }
                    </div>
                    {/* <div className="border-b-2 border-custom-orange p-4 text-md ">
                    <div className="flex items-center justify-between w-full">
                        <p className="text-xl">Estimated Amount</p>
                        <p className="text-xl">$45</p>
                    </div>
                </div> */}
                </div>

            </div>
        </div>
    )
}

export default Summary