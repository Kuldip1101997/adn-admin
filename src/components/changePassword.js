import React, { useState } from 'react'
import { useRouter } from "next/router";
import { AiFillLock } from "react-icons/ai";
import { Api } from '../services/service';

function ChangePassword(props) {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const Submit = () => {
        if (password === "") {
            props.toaster({ type: "error", message: "New Password is required" });
            return;
        }
        if (confirmPassword === "") {
            props.toaster({ type: "error", message: "Confirm Password is required" });
            return;
        }

        if (confirmPassword !== password) {
            props.toaster({
                type: "error",
                message: "Your password is not matched with confirm password",
            });
            return;
        }

        const data = {
            password,
        };
        Api("post", "profile/changePassword", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);
                if (res?.status) {
                    setPassword('')
                    setConfirmPassword('')
                    props.toaster({ type: "success", message: res?.data?.message });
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
        <div className="w-full md:min-h-screen  px-2 md:px-0  flex items-center justify-center pt-16 md:pt-0">
            <div className="h-full w-full flex flex-col justify-center items-end">
                <div className="w-full mx-auto max-w-2xl h-full">
                    <div className="flex w-full items-center justify-center h-full">
                        <div className="flex w-full  px-3 flex-col justify-center items-center md:px-7  md:border rounded-xl md:shadow-xl">
                            <p className="text-custom-orange text-3xl	font-bold my-5">
                                {" "}
                                Change Password
                            </p>
                            <div className="md:px-20 px-5 py-5 block flex-col md:flex w-full justify-start ">
                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange ">
                                    <AiFillLock className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="New Password"
                                        type="password"
                                        className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                        value={password}
                                        onChange={(text) => {
                                            setPassword(text.target.value);
                                        }}
                                    />
                                </div>

                                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                                    <AiFillLock className=" text-custom-gray h-5 w-5 ml-2" />
                                    <input
                                        placeholder="Confirm Password"
                                        type="password"
                                        className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                        value={confirmPassword}
                                        onChange={(text) => {
                                            setConfirmPassword(text.target.value);
                                        }}
                                    />
                                </div>

                                <div className="flex flex-col justify-center w-full items-center sm:my-5 my-5">
                                    <button
                                        onClick={Submit}
                                        type="button"
                                        className="text-white bg-gradient-to-l from-dark-blue to-custom-orange   font-nunito   text-center md:h-14 h-10 w-full rounded-2xl"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChangePassword