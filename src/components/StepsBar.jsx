import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { TiTick } from 'react-icons/ti'

const StepsBar = () => {
    const router = useRouter()
    const [step, setStep] = useState(1)
    useEffect(() => {
        if (router?.query?.step) {
            setStep(router?.query?.step)
        }
    }, [router])
    console.log(step)
    return (
        // <div className="flex justify-center items-center pt-10 pb-3 md:py-3  ">
        //     <div className="flex justify-center items-center ">
        //         <div className={`h-8 w-8 rounded-full bg-custom-orange flex justify-center items-center`}>
        //             <p className="text-white font-nunito">01</p>
        //         </div>
        //         <p className="text-custom-orange font-bold text-6 text-xl px-2 font-nunito">
        //             Services
        //         </p>
        //         <IoIosArrowRoundForward className={`text-4xl md:block hidden ${step >= 2 ? 'text-custom-orange' :'text-custom-baby-blue '}`} />
        //     </div>

        //     <div className=" justify-center items-center md:flex hidden">
        //         <div className={`h-8 w-8 rounded-full  flex justify-center items-center ${step >= 2 ? 'bg-custom-orange':'bg-custom-baby-blue'}`}>
        //             <p className="text-white font-nunito">02</p>
        //         </div>
        //         <p className={` font-bold text-6 text-xl px-2 font-nunito ${step >= 2 ? 'text-custom-orange' :'text-custom-baby-blue '}`}>
        //             Schedule
        //         </p>
        //         <IoIosArrowRoundForward className={` text-4xl md:block hidden ${step >= 3 ? 'text-custom-orange' :'text-custom-baby-blue '}`} />
        //     </div>

        //     <div className=" justify-center items-center md:flex hidden">
        //         <div className={`h-8 w-8 rounded-full flex justify-center items-center ${step >= 3 ? 'bg-custom-orange':'bg-custom-baby-blue'}`}>
        //             <p className="text-white font-nunito">03</p>
        //         </div>
        //         <p className={` font-bold text-6 text-xl px-2 font-nunito ${step >= 3 ? 'text-custom-orange' :'text-custom-baby-blue '}`}>
        //             Service Details
        //         </p>
        //         <IoIosArrowRoundForward className={`t text-4xl md:block hidden ${step >= 4 ? 'text-custom-orange' :'text-custom-baby-blue '}`} />
        //     </div>

        //     <div className=" justify-center items-center md:flex hidden">
        //         <div className={`h-8 w-8 rounded-full flex justify-center items-center ${step >= 4 ? 'bg-custom-orange':'bg-custom-baby-blue'}`}>
        //             <p className="text-white font-nunito">04</p>
        //         </div>
        //         <p className={`font-bold text-6 text-xl px-2 font-nunito ${step >= 4? 'text-custom-orange' :'text-custom-baby-blue '}`}>
        //             Contact Information
        //         </p>
        //     </div>
        // </div>
        <>
            <header className=' w-full h-auto px-4  hidden md:grid grid-cols-5 border-b-[3px] border-custom-baby-blue absolute top-0 left-0 bg-dark-blue '>
                <div className='col-span-1 flex items-center justify-center'>
                    <img src="/logo.png" alt="" className="md:w-24 w-16 object-cover cursor-pointer" onClick={() => router.push('/')} />
                </div>
                {
                    step == 1 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className='border-t-0 border-[1px] border-custom-baby-blue  py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>1</p>
                            </div>
                        </div>
                        <div className=' py-5  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 2 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>1</p>
                            </div>
                        </div>
                        <div className=' py-5  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 3 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 4 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>2</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue  flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }

                <div className='cols-span-1'>

                </div>
            </header>
            <header className=' w-full h-auto px-0 md:hidden border-b-[3px] border-custom-baby-blue absolute top-0 left-0 bg-dark-blue '>
                {
                    step == 1 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue  py-3 flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>When to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className=' rounded-full h-4 w-4 flex items-center justify-center text-sm text-black'>1</p>
                            </div>
                        </div>
                        <div className=' py-3  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className=' rounded-full h-4 w-4 flex items-center justify-center text-sm text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-3 flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className=' rounded-full h-4 w-4 flex items-center justify-center text-sm text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 2 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-2 py-3 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>When to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue p-3 rounded-full h-4 w-4 flex items-center justify-center text-black'>1</p>
                            </div>
                        </div>
                        <div className=' py-3  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='h-4 w-4 flex items-center justify-center text-sm text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-3 flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className=' h-4 w-4 flex items-center justify-center text-sm text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 3 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-2 py-3 border-b-light-blue flex items-center justify-center relative text-sm'>
                            <p className='text-sm font-semibold mb-2'>When to Clean</p>
                            <div className='text-white text-sm  font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-6 w-10 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' py-3  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue p-3 rounded-full h-4 w-4 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-3 flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className=' h-4 w-4 flex items-center justify-center text-sm text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 4 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-2 py-3 border-b-light-blue flex items-center justify-center relative text-sm'>
                            <p className='text-sm font-semibold mb-2'>When to Clean</p>
                            <div className='text-white text-sm  font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-6 w-10 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' py-3  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>What to Clean</p>
                            <div className='text-white text-sm  font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-6 w-10 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>2</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-3 flex items-center justify-center relative'>
                            <p className='text-sm font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-8 w-8 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue p-3 rounded-full h-4 w-4 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {/* {
                    step == 2 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>1</p>
                            </div>
                        </div>
                        <div className=' py-5  border-t-0 border-[1px] border-custom-baby-blue   flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 3 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>2</p>
                            </div>
                        </div>
                        <div className='  border-t-0 border-[1px] border-custom-baby-blue py-5 flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-10 w-10 border-2 border-gray-200 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                }
                {
                    step == 4 &&
                    <div className='col-span-3 grid grid-cols-3 text-white'>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>When to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>1</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>What to Clean</p>
                            <div className='text-white font-bold flex justify-center items-center gap-1 rounded-full bg-light-blue h-8 w-16 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p>2</p>
                                <TiTick />
                            </div>
                        </div>
                        <div className=' border-b-4 py-5 border-b-light-blue  flex items-center justify-center relative'>
                            <p className='text-xl font-semibold mb-2'>Additional info</p>
                            <div className='font-bold flex justify-center items-center gap-1 rounded-full bg-white h-12 w-12 absolute bottom-0 left-[50%] translate-y-[50%] translate-x-[-50%]'>
                                <p className='border-2 border-light-blue  p-1 rounded-full h-8 w-8 flex items-center justify-center text-black'>3</p>
                            </div>
                        </div>
                    </div>
                } */}

                <div className='cols-span-1'>

                </div>
            </header>

        </>
    )
}

export default StepsBar