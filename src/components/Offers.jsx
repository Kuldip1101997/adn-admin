import { serviceContext } from '../../pages/_app'
import React, { useContext, useEffect, useState } from 'react'
const offers = [
    {
        id: 1,
        offer: 'Weekly',
        feature: [
            'Background-checked professionals',
            'Replacement of the cleaner if you are not happy',
            'Free rescheduling up to 24 hours prior the service',
            'Helpful customer service'
        ],
        charge: '17',
        cashback: '67'
    },
    {
        id: 2,
        offer: 'Monthly',
        feature: [
            'Background-checked professionals',
            'Replacement of the cleaner if you are not happy',
            'Free rescheduling up to 24 hours prior the service',
            'Helpful customer service'
        ],
        charge: '17',
        cashback: '67'
    },
    {
        id: 3,
        offer: 'Fortnightly',
        feature: [
            'Background-checked professionals',
            'Replacement of the cleaner if you are not happy',
            'Free rescheduling up to 24 hours prior the service',
            'Helpful customer service'
        ],
        charge: '17',
        cashback: '67'
    },
    {
        id: 4,
        offer: 'One - Off',
        feature: [
            'Background-checked professionals',
            'Replacement of the cleaner if you are not happy',
            'Free rescheduling up to 24 hours prior the service',
            'Helpful customer service'
        ],
        charge: '19',
        cashback: ''
    }
]

const subscription = [
    3, 6, 12
]
const Offers = (props) => {
    const [selected, setSelected] = useState(0)
    const [selectedSubscription, setSelectedSubscription] = useState('3 Months')
    const [packageDetails, setPackageDetails] = useState({
        package: offers[3].offer.toLowerCase(),
        subscription: '',
        studioProperty: 'no',
        endOfTenancy: 'no'
    })
    const [que, setQue] = useState('yes')


    const [serviceDetails, setServiceDetails] = useContext(serviceContext)

    useEffect(() => {
        const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
        setServiceDetails({ ...service })
        if (service?.packageDetails) {
            setPackageDetails(service.packageDetails)
        }

    }, [])
    useEffect(() => {
        if (packageDetails.package !== 'one - off') {
            setServiceDetails({
                ...serviceDetails, subcription: {
                    for: packageDetails.package,
                    plan: packageDetails.subscription,
                    type: true,
                    studioProperty: packageDetails.studioProperty
                }
            });
        } else {
            setServiceDetails({
                ...serviceDetails, subcription: {
                    for: packageDetails.package,
                    plan: packageDetails.subscription,
                    type: false,
                    studioProperty: packageDetails.studioProperty
                }
            });
        };
        // if (packageDetails.package.id === 4)
        //     setServiceDetails({ ...serviceDetails, packageDetails: { ...packageDetails, subscription: 0, } })
        // else
        //     setServiceDetails({ ...serviceDetails, packageDetails: { ...packageDetails } })

    }, [packageDetails])

    console.log(packageDetails)

    return (
        <div className='w-full pb-8'>
            {
                serviceDetails.value === "RegularCleaning" ?
                    <>
                        <p className='text-dark-blue text-2xl font-bold'>How often are we cleaning?</p>
                        <p className='text-custom-orange text-md'>You can always reschedule or save cleanings for later</p>
                        <div className='w-full text-black'>
                            <div className='w-full grid md:grid-cols-2 gap-6 mt-8'>
                                {
                                    offers?.map((item, idx) => (
                                        <div key={idx} className={`border-2 relative p-4 md:p-8 rounded-md w-auto cursor-pointer hover:border-custom-orange hover:bg-custom-lightBlue ${item.offer.toLowerCase() === packageDetails.package ? 'border-custom-orange bg-custom-lightBlue' : ' border-custom-light-blue bg-white'}`}
                                            onClick={() => setPackageDetails({ ...packageDetails, package: item.offer.toLowerCase(), endOfTenancy: 'no' })}
                                        >
                                            {/* {
                                                item.cashback &&
                                                <div className='absolute top-0 translate-y-[-50%] translate-x-[20%] px-2 '>
                                                    <div className='bg-dark-blue p-1 md:p-2 rounded-2xl w-44 flex justify-center items-center '>
                                                        <p className='text-white text-md md:text-md'>Cashback up to ${item.cashback}</p>
                                                    </div>
                                                </div>
                                            } */}
                                            <div className='font-bold text-xl md:text-2xl w-full flex items-center justify-between'>
                                                <p>{item.offer}</p>
                                                <p className='text-custom-orange text-xl md:text2xl'>${item.charge}/h</p>
                                            </div>
                                            <ul className=' list-disc text-md md:text-md py-4 px-6'>
                                                {
                                                    item?.feature?.map((i, idx) => (
                                                        <li key={idx}>{i}</li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                        {
                            (packageDetails.package !== 'one - off') &&
                            <div className='w-full text-black mt-8'>
                                <p className='text-dark-blue text-2xl font-bold'>How long do you want to subscribe with us?</p>
                                <div className='grid md:grid-cols-3 mt-4 max-w-4xl gap-8 md:gap-0'>
                                    {
                                        subscription.map((item, idx) => (
                                            <div key={idx} className={`border-2 relative p-4 md:p-6 rounded-md w-auto flex items-center justify-center cursor-pointer ${item === packageDetails.subscription ? ' border-3 border-dark-blue bg-custom-lightBlue' : ' border-custom-light-blue bg-white'}`}
                                                onClick={() => setPackageDetails({ ...packageDetails, subscription: item })}
                                            >
                                                <p className='font-bold text-xl md:text-2xl'>{item} Months</p>
                                                {/* <div className='absolute bottom-0 translate-y-[50%] translate-x-[-50%] left-[50%]'>
                                                    <div className='bg-dark-blue p-1 rounded-2xl w-40 flex justify-center items-center '>
                                                        <p className='text-white text-md md:text-sm'>Cashback $4</p>
                                                    </div>
                                                </div> */}
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        }
                        <div className='w-full text-black mt-16 flex gap-2 items-center '>
                            <div className='grid grid-cols-2  max-w-4xl border-2 border-custom-light-blue rounded-md'>
                                <div className={` ${packageDetails.studioProperty == 'yes' ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                                    onClick={() => setPackageDetails({ ...packageDetails, studioProperty: 'yes' })}
                                >
                                    <p>Yes</p>
                                </div>
                                <div className={` ${packageDetails.studioProperty == 'no' ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                                    onClick={() => setPackageDetails({ ...packageDetails, studioProperty: 'no' })}
                                >
                                    <p>No</p>
                                </div>
                            </div>
                            <div className='text-sm md:text-xl '>
                                <p className='font-bold'>Is the property a Studio?</p>
                                {/* <p>Usually 2 hour cleaning service with Cleaning products included</p> */}
                            </div>
                        </div>
                        {(packageDetails.package.id === 4) &&
                            <div className='w-full text-black mt-8 flex gap-2 items-center '>
                                <div className='grid grid-cols-2  max-w-4xl border-2 border-custom-light-blue rounded-md'>
                                    <div className={` ${packageDetails.endOfTenancy == 'yes' ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                                        onClick={() => setPackageDetails({ ...packageDetails, endOfTenancy: 'yes' })}
                                    >
                                        <p>Yes</p>
                                    </div>
                                    <div className={` ${packageDetails.endOfTenancy == 'no' ? 'border-2 border-dark-blue' : 'border-2 border-white'} cursor-pointer flex items-center justify-center text-sm md:text-xl font-bold md:py-4 py-2 px-4 md:px-6 rounded-md`}
                                        onClick={() => setPackageDetails({ ...packageDetails, endOfTenancy: 'no' })}
                                    >
                                        <p>No</p>
                                    </div>
                                </div>
                                <div className='text-sm md:text-xl '>
                                    <p className='font-bold'>Do you need End of Tenancy cleaning?</p>
                                    <p>Please check our Check-list here </p>
                                </div>
                            </div>
                        }
                    </>
                    :
                    <div className=' grid md:grid-cols-2 text-black '>

                    </div>
            }
        </div>
    )
}

export default Offers