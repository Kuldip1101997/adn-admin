import React, { useState } from 'react'
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';

const qna = [
    {
        question: 'What is included in cleaning service?',
        answer: 'Our standards include everything to make a house clean. Here you can find details of what is exactly included in the service room by room.'
    },
    {
        question: 'What is Cancellation Policy?',
        answer: 'Time is valuable for both clients and cleaners. If a customer cancels a job 12 hours before the start time or at the last minute, cleaners lose their income and it messes with their schedule. Clients cancellation fees cover cleaners time and the eMop platform costs.'
    },
    {
        question: 'When will my booking be confirmed? When will my booking be confirmed?',
        answer: 'It can take a few minutes or up to a few days depending on the type of booking. As soon as a cleaner accepts your job, you will get a notification about that.'
    },
    {
        question: 'What is included in cleaning service?',
        answer: 'Our standards include everything to make a house clean. Here you can find details of what is exactly included in the service room by room.'
    },
    {
        question: 'What is Cancellation Policy?',
        answer: 'Time is valuable for both clients and cleaners. If a customer cancels a job 12 hours before the start time or at the last minute, cleaners lose their income and it messes with their schedule. Clients cancellation fees cover cleaners time and the eMop platform costs.'
    },
    {
        question: 'When will my booking be confirmed? When will my booking be confirmed?',
        answer: 'It can take a few minutes or up to a few days depending on the type of booking. As soon as a cleaner accepts your job, you will get a notification about that.'
    },
    {
        question: 'What is included in cleaning service?',
        answer: 'Our standards include everything to make a house clean. Here you can find details of what is exactly included in the service room by room.'
    },
    {
        question: 'What is Cancellation Policy?',
        answer: 'Time is valuable for both clients and cleaners. If a customer cancels a job 12 hours before the start time or at the last minute, cleaners lose their income and it messes with their schedule. Clients cancellation fees cover cleaners time and the eMop platform costs.'
    },
    {
        question: 'When will my booking be confirmed?',
        answer: 'It can take a few minutes or up to a few days depending on the type of booking. As soon as a cleaner accepts your job, you will get a notification about that.'
    },

]

const QnA = () => {
    const [open, setOpen] = useState(0);
    return (
        <div className="w-full h-auto pl-2  rounded-xl sticky top-0">
            <div className=" p-4">
                <p className="text-2xl font-semibold text-center">Questions?</p>
            </div>
            <div className="w-full text-md flex flex-col items-center  gap-2  ">
                {
                    qna &&
                    qna?.map((item, idx) => (
                        <div className='flex gap-4 w-full ' key={idx}>
                            <div className='w-[5%] h-8 flex items-center justify-center'>
                                {
                                    idx + 1 === open ?
                                        <FaArrowUp className='font-bold text-8 cursor-pointer' onClick={() => setOpen(0)} />
                                        :
                                        <FaArrowDown className='font-bold text-8 cursor-pointer' onClick={() => setOpen(idx + 1)} />
                                }
                            </div>
                            <div className='w-[95%]'>
                                <div onClick={() => {
                                    if (idx + 1 === open) {
                                        setOpen(0)
                                        return
                                    }
                                    setOpen(idx + 1)
                                }} className=' cursor-pointer'>
                                    <p className=' font-normal text-md md:text-xl'>
                                        {item.question}
                                    </p>
                                </div>
                                {
                                    idx + 1 === open &&
                                    <div>
                                        <p>
                                            {item.answer}
                                        </p>
                                    </div>
                                }
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default QnA