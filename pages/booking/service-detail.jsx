import React, { useContext, useEffect, useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import Autocomplete from "@mui/joy/Autocomplete";
import { RadioGroup, Radio } from "@mui/joy";
import { GoPlus } from "react-icons/go";
import { FaMinus } from "react-icons/fa";
import Checkbox from "@mui/material/Checkbox";
import { FiCheck } from 'react-icons/fi';
import { useRouter } from "next/router";
// import { Api } from "@/services/service";
import { Api } from '../../src/services/service';

import Summary from "../../src/components/Summary";
import Calender from "../../src/components/Calender";
import { Context, serviceContext } from "../_app";
import QnA from "../../src/components/QnA";
import Offers from "../../src/components/Offers";
import ServiceDetails from "../../src/components/ServiceDetails";
import AdditionalInfo from "../../src/components/AdditionalInfo";
import SummaryClient from "../../src/components/SummaryClient";
import ServiceDetailsClient from "../../src/components/ServiceDetailsClient";
import Services from "../../src/components/Services";
import StepsBar from "../../src/components/StepsBar";
import { BiSolidUser } from 'react-icons/bi'

import CheckCode from "../../src/components/CheckCode";
// import Stripe from "../../src/components/Stripe";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

function ServiceDetail(props) {

  const router = useRouter();
  console.log(router?.query)
  // console.log(router);
  // const [selectedService, setSelectedService] = useState({});
  // const [selectedDateTime, setSelectedDateTime] = useState({});
  // const [questions, setQuestions] = useState({});
  // const [services, setServices] = useState([]);
  const [serviceSelected, setServiceSelected] = useState(false)
  const [step, setStep] = useState({ label: 'service', step: 1 })
  const [serviceDetails, setServiceDetails] = useContext(serviceContext)
  const [stripe, setStripe] = useState(false)
  const [initial, setInitial] = useContext(Context)

  const [modalIsOpen, setIsOpen] = React.useState(false);
  const [endOfTenancy, setEndOfTenancy] = useState('no')

  useEffect(() => {
    if (router?.query?.step == 3) {
      setStep({ label: 'details', step: 3 })
    }
    if (router?.query?.step == 4 || router?.query?.payment) {
      console.log('hello')
      setStep({ label: 'info', step: 4 })
    }
    const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
    setServiceDetails({ ...service })
    //console.log(serviceDetails)
  }, [])


  useEffect(() => {
    if (router?.query?.step == 4 || router?.query?.payment) {
      console.log('4')
      setStep({ label: 'info', step: 4 })
    }
    if (router?.query?.step == 4 && router?.query?.for) {
      console.log('4')
      setStep({ label: 'info', step: 4 })
    }
    if (router?.query?.step == 3 && router?.query?.for) {
      console.log('3')
      setStep({ label: 'details', step: 3 })
    }
    if (router?.query?.step == 3) {
      console.log('3')
      setStep({ label: 'details', step: 3 })
    }
    if (router?.query?.step == 2) {
      console.log('2')
      setStep({ label: 'datetime', step: 2 })
    }
    if (router?.query?.step == 1) {
      console.log('1')
      setStep({ label: 'service', step: 1 })
    }
    // if (router?.query?.step == 3 && router?.query?.for) {
    //   const service = (JSON.parse(localStorage.getItem('service-detail'))) || {}
    //   setServiceDetails({ ...service })
    //   setStep({ label: 'details', step: 3 })
    // }
    let mainContainer = document.getElementById('main-container')
    mainContainer.scrollTop = 0
  }, [router.query])
  // console.log("services", serviceDetails)
  return (
    <section className='min-h-screen min-w-screen  max-w-screen bg-white relative  bg-[url(/bg.png)] bg-cover'>
      <div className="w-full h-full bg-[#71bbfc] opacity-20 absolute top-0 left-0">
      </div>
      {!router?.query?.for && <div className="max-w-full relative max-h-full z-20">
        <StepsBar step={step} />
      </div>}
      <div className={`${!router?.query?.for ? 'md:pt-28' : 'md:pt-0'} w-full max-h-full  relative overflow-auto z-10 pt-16`} id='main-container'>
        {
          step.label === 'service' &&
          <Services props={props} setStep={setStep} />
        }
        {
          step.label === 'datetime' &&
          <div className="md:p-4 p-3 grid md:grid-cols-7 grid-cols-1 gap-4 w-full mt-4 ">
            <div className=" md:col-span-5  py-8 px-3 md:px-8 bg-white  border-2 border-gray-300">
              {!router?.query?.for && <div className="w-full flex gap-4">
                {
                  (serviceDetails?.value === 'RegularCleaning') &&
                  <div className=" flex-col items-center hidden md:flex">
                    <div className="w-10 h-10 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                      <p>1</p>
                    </div>
                    <div className="h-full border-dashed border-l-2 border-dark-blue">
                    </div>
                  </div>
                }
                <Offers setIsOpen={setIsOpen} endOfTenancy={endOfTenancy} setEndOfTenancy={setEndOfTenancy} />
              </div>}
              <div className="w-full flex gap-2">
                <div className=" flex-col items-center hidden md:flex">
                  <div className="w-10 h-10 bg-white border-2 border-dark-blue rounded-full text-dark-blue font-bold flex justify-center items-center">
                    <p>{(serviceDetails?.value === 'RegularCleaning') ? !router?.query?.for ? '2' : '1' : '1'}</p>
                  </div>
                </div>
                <Calender props={props} setStep={setStep} />
              </div>
            </div>
            <div className=" md:col-span-2 text-custom-orange ">
              {!router?.query?.for && <QnA />}
            </div>
          </div>
        }
        {
          step.label === 'details' &&
          <div className="w-full h-auto  grid md:grid-cols-9 grid-cols-1 p-4 gap-4   relative">
            <div className="lg:col-span-6 md:col-span-5 bg-white p-4 border-2 border-gray-300">
              {serviceDetails?.value === 'RegularCleaning' && <ServiceDetails props={props} setStep={setStep} />}
              {serviceDetails?.value !== 'RegularCleaning' && <ServiceDetailsClient props={props} setStep={setStep} />}
            </div>
            {serviceDetails?.value === 'RegularCleaning' && <Summary />}
            {serviceDetails?.value !== 'RegularCleaning' && <SummaryClient />}
          </div>
        }
        {
          step.label === 'info' &&
          <div className={`${!router?.query?.for ? 'md:grid-cols-9' : 'md:grid-cols-1'} w-full h-auto  grid md:grid-cols-9 grid-cols-1 p-4 gap-4 relative`}>
            <div className="lg:col-span-6 md:col-span-5 bg-white p-4 border-2 border-gray-300">
              {/* lg:col-span-6 */}
              <AdditionalInfo props={props} setStep={setStep} setStripe={setStripe} />
            </div>
            {serviceDetails?.value === 'RegularCleaning' && !router?.query?.for && <Summary />}
            {serviceDetails?.value !== 'RegularCleaning' && !router?.query?.for && <SummaryClient />}
          </div>
        }
        {/* {
          stripe &&
          <Stripe serviceDetails={serviceDetails} props={props} />
        } */}
      </div>


    </section>
  );
}

export default ServiceDetail;
