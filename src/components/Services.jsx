import React, { useContext, useEffect, useState } from "react";
import { FiCheck } from 'react-icons/fi';
import { useRouter } from "next/router";
import { Api } from "../services/service";
import { serviceContext } from "../../pages/_app";



const label = { inputProps: { "aria-label": "Checkbox demo" } };

function Services({ props, setStep }) {
    const router = useRouter();
    const [selectedService, setSelectedService] = useState({});
    const [services, setServices] = useState([]);
    const [serviceDetails, setServiceDetails] = useContext(serviceContext)

    useEffect(() => {
        const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
        setServiceDetails({ ...service })
        console.log(service)
        if (service.label) {
            console.log('yyyyy')
            setSelectedService({ label: service.label, value: service.value })
        }
        if (router?.query?.step == 3) {
            setStep({ label: 'details', step: 3 })
        }
        if (router?.query?.step == 4) {
            console.log('hello')
            setStep({ label: 'info', step: 4 })
        }
        console.log(serviceDetails)
        window.scrollTo(0, 0)
    }, [])

    useEffect(() => {
        getServices();
    }, []);

    console.log(selectedService)
    const getServices = () => {
        props.loader(true);
        Api("get", `service/allservices`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setServices(res?.data?.services);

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
        <div className="w-full h-auto  grid md:grid-cols-7 grid-cols-1 p-4 gap-2  relative">
            <div className="col-span-5 md:p-8 p-6 bg-white">
                <div className="flex gap-4">
                    <div className="flex items-center justify-center border-2 border-dark-blue p-1 w-8 h-8 rounded-full">
                        <p className="text-dark-blue">1</p>
                    </div>
                    <p className="font-bold text-lg md:text-2xl text-dark-blue">Choose a type of cleaning</p>
                </div>
                <div className="grid grid-cols-1 gap-4  mt-4 md:mt-8 md:ml-10">
                    <div className="w-full grid md:grid-cols-2 gap-2 md:gap-4">
                        {
                            services?.length > 0 &&
                            services?.map((service) => (
                                <div
                                    key={service?.id}
                                    className={` flex items-center gap-1 py-3 px-2 cursor-pointer border-2 hover:border-custom-orange hover:text-custom-orange  rounded-md ${service.value === selectedService?.value ? 'border-custom-orange text-custom-orange' : 'border-gray-500 text-gray-500 '}`}
                                    onClick={() => {
                                        setSelectedService(service)
                                        //  getQuestions(service.value)
                                        // setServiceDetails({ ...serviceDetails, name: service.label, value: service.value })
                                        // localStorage.setItem(
                                        //     "service-detail",
                                        //     JSON.stringify({ ...serviceDetails, name: service.label, value: service.value })
                                        // );
                                    }}
                                >
                                    <FiCheck className=" font-bold text-xl" />
                                    <p className="text-md md:text-xl font-bold  ">{service.label}</p>
                                </div>
                            ))
                        }
                    </div>
                    {!router?.query?.for && <button
                        onClick={() => {
                            if (!selectedService.value) {
                                props.toaster({ type: "error", message: "Select Service" });
                                return
                            }
                            if (selectedService.value === serviceDetails.value) {
                                localStorage.setItem(
                                    "service-detail",
                                    JSON.stringify({ ...serviceDetails, label: selectedService.label, value: selectedService.value })
                                );
                            } else {
                                setServiceDetails({ ...selectedService })
                                localStorage.setItem(
                                    "service-detail",
                                    JSON.stringify({ ...selectedService })
                                );
                            }
                            // if (router?.query?.for) {
                            //     router.replace(`/booking/service-detail?&step=2&for=update`)
                            //     return
                            // }
                            router.replace(`/booking/service-detail?&step=2`)
                            // ${process.env.NEXT_PUBLIC_STRIPE_API_PORT}
                        }
                        }
                        type="button"
                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2   font-nunito border-custom-orange text-md text-center md:h-14 h-10	md:w-[400px] rounded-full	mb-5 right-5"
                    >
                        Next
                    </button>}

                    {router?.query?.for && <button
                        onClick={() => {
                            router.push('/booking/service-detail?&step=3&for=update')
                        }
                        }
                        type="button"
                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  font-bold md:text-2xl border-2   font-nunito border-custom-orange text-md text-center md:h-14 h-10	md:w-[400px] rounded-full	mb-5 right-5"
                    >
                        Next
                    </button>}
                </div>
            </div>
        </div>
    )
}

export default Services