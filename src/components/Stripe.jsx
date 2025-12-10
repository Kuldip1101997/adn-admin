import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import React, { useEffect, useState } from "react";

import axios from "axios";
import { useRouter } from "next/router";
import { Api } from "../services/service";
import CheckoutForm from "./Checkout/stripe";
// import Constants from "@/services/constant";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY);

export default function Stripe({ props, serviceDetails }) {
    const [clientSecret, setClientSecret] = useState("");
    const [amount, setAmount] = useState(89);
    const [item, setItem] = useState({});
    const router = useRouter();

    // async function postData(url, data) {
    //     const response = await axios({
    //         method: "post",
    //         url,
    //         data,
    //     })
    //         .then((res) => res.data)
    //         .catch((error) => {
    //             console.log(error.message);
    //             const errData = { success: false, err: error.message };
    //             return errData;
    //         });
    //     console.log(response)
    //     return response;
    // }
    // useEffect(() => {
    //     // const total = 34
    //     //console.log(total)
    //     async function getClientSecret() {
    //         // Api("post", "payment/intent", { amount: total * 100, currency: "usd" }, router).then(
    //         //     (res) => {
    //         //         //console.log("res================>", res);
    //         //         props.loader(false);
    //         //         console.log(res)
    //         //         const { clientSecret, price, } = res.data
    //         //         setClientSecret(res.data.clientSecret);
    //         //         setAmount(price);
    //         //     },
    //         //     (err) => {
    //         //         props.loader(false);
    //         //         console.log(err);
    //         //         props.toaster({ type: "error", message: err?.data?.message });
    //         //         props.toaster({ type: "error", message: err?.message });
    //         //     }
    //         // );

    //         try {

    //             const { clientSecret, price, error } = await postData(
    //                 `/api/checkout/stripe`,
    //                 { total: 23 * 100, currency: "usd" }
    //             );
    //             if (error) {
    //                 console.log(error);
    //             } else {
    //                 setClientSecret(clientSecret);
    //                 setAmount(price);

    //             }
    //         } catch (err) {
    //             console.log(err);
    //             console.log(err.message);
    //         }
    //     }
    //     getClientSecret();
    //     const item = router.query?.booking

    //     if (item) {
    //         const event = JSON.parse(item)
    //         console.log(event)
    //         setItem(event)
    //         const total = event.total
    //         console.log(total)

    //     }
    // },
    //     []);
    async function postData(url, data) {
        const response = await axios({
            method: "post",
            url,
            data,
        })
            .then((res) => res.data)
            .catch((error) => {
                console.log(error.message);
                const errData = { success: false, err: error.message };
                return errData;
            });
        console.log(response)
        return response;
    }
    useEffect(() => {
        // const total = 34
        //console.log(total)
        if (!localStorage.getItem("service-detail")) {
            router.replace('/')
        }
        const id = localStorage.getItem("booking_for")
        let userid = {}
        if (id) {
            userid = JSON.parse(id)
            console.log(userid)
        }
        console.log(id)
        const item = (localStorage.getItem("service-detail"))
        console.log(item)
        if (item) {
            const event = JSON.parse(item)
            console.log(event)
            setItem(event)
            const total = event?.newTotal || event.total
            console.log(total)
            async function getClientSecret() {
                Api("post", "payment/intent", { total: (total * 100).toFixed(2), currency: "gbp", userId: userid?._id }, router).then(
                    (res) => {
                        //console.log("res================>", res);
                        props.loader(false);
                        console.log(res)
                        const { clientSecret, price, } = res
                        setClientSecret(clientSecret);
                        console.log(clientSecret,)
                        setAmount(price);
                    },
                    (err) => {
                        props.loader(false);
                        console.log(err);
                        props.toaster({ type: "error", message: err?.data?.message });
                        props.toaster({ type: "error", message: err?.message });
                    }
                );


                // try {

                //     const { clientSecret, price, error } = await postData(
                //         `${Constants.ConstantsUrl}payment/intent`,
                //         { total: total * 100, currency: "usd" }
                //     );
                //     if (error) {
                //         console.log(error);
                //     } else {
                //         setClientSecret(clientSecret);
                //         setAmount(price);

                //     }
                // } catch (err) {
                //     console.log(err);
                //     console.log(err.message);
                // }
            }
            getClientSecret();
        }
        else {
            // ${process.env.NEXT_PUBLIC_STRIPE_API_PORT}
            props.toaster({ type: "error", message: "Somethimg Went wrong please try again" });
            router.replace(`/booking/service-detail?payment=true&step=4`)
        }
    }, [router.query]);

    const appearance = {
        theme: "stripe",
    };
    const options = {
        clientSecret,
        appearance,
    };
    console.log(clientSecret)
    return (
        <>
            {/* min-h-screen bg-transparent fixed top-20 */}
            <div className="w-full flex md:justify-start justify-center ">
                {/* key={clientSecret} */}
                {/* options={options}  */}
                <div className="">
                    {clientSecret && (
                        <Elements stripe={stripePromise} options={options} key={clientSecret}>
                            <CheckoutForm
                                price={amount}
                                loader={props.loader}
                                clientSecret={clientSecret}
                                total={item.total}
                            />
                        </Elements>
                    )}
                </div>
            </div>
        </>
    );
}

