import { Api } from '@/services/service';
import React, { useState } from 'react'
import Swal from "sweetalert2";
import { useRouter } from "next/router";
const locations = require('../data/cities.json')

function CityList(props) {
    console.log(locations)
    const router = useRouter();
    const [seeMoreList, setSeeMoreList] = useState(false);

    const goToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const checkCode = (c, fromCities) => {
        props.loader(true);
        Api("get", `service/available/${c}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status && res?.data?.available) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: res?.data?.message,
                        showConfirmButton: true,
                    });
                    //props.toaster({ type: "success", message: res?.data?.message });
                    localStorage.setItem("code", c);
                    router.push("booking/service-detail?step=1");
                } else {
                    //  console.log(res?.data?.message);
                    if (!fromCities)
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
        <div>
            <section className="md:py-10 py-5 px-5">
                <p className="md:text-[50px] text-header font-bold text-black text-center font-nunito md:leading-[41px] leading-[30px] md:my-0 my-5  md:mb-10 mb-5">
                    Domestic Cleaners <br className="md:hidden block" />{" "}
                    <span className="text-custom-orange">Near Me</span>
                </p>
                <div className="flex flex-wrap mx-auto max-w-7xl md:px-10 w-full py-5 md:gap-4 justify-center">
                    {locations?.cities
                        ?.slice(0, seeMoreList ? locations.lenght : 18)
                        ?.map((item, i) => (
                            <button
                                // onClick={() => router.push("booking/service-detail")}
                                onClick={() => {
                                    // props.setCode(item.code);
                                    // checkCode(item.code, true);
                                    goToTop()
                                    props.setCity(item.city)
                                }}
                                key={i}
                                className="border border-custom-gray text-custom-gray md:text-2xl  rounded-md p-2 my-1 mr-5 font-nunito hover:border-custom-orange hover:text-custom-orange"
                            >
                                {item?.city}
                            </button>
                        ))}
                </div>
                <div className="flex justify-center items-center md:py-0 py-5 mt-5">
                    <button
                        onClick={() => {
                            setSeeMoreList(!seeMoreList);
                        }}
                        type="button"
                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange  flex justify-center items-center font-bold md:text-[26px]  font-nunito text-md text-center md:h-14 h-10	w-48 rounded-full	md:mb-5"
                    >
                        See {seeMoreList ? "less" : "more"}
                        <img
                            className={`ml-2 ${seeMoreList && "rotate-180"}`}
                            src="/Vector-4.png"
                            alt="weekly cleaning"
                        />
                    </button>
                    {/* onClick={() => router.push("/blog")} */}
                </div>
            </section>
        </div>
    )
}

export default CityList