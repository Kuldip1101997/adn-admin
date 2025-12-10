/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import Autocomplete from "@mui/joy/Autocomplete";
import { useRouter } from "next/router";
import { Api } from "../src/services/service";
import moment from "moment/moment";

const services = [{ label: "Deep clean" }, { label: "Pre Tenancy" }];

function BlogView(props) {
  const router = useRouter();
  console.log(router);

  const [BlogDetails, setBlogDetails] = useState({});

  useEffect(() => {
    if (router?.query?.blog_id) {
      getBlogView();
    }
  }, [router]);

  const getBlogView = () => {
    const data = {
      id: router?.query?.blog_id,
    };
    props.loader(true);
    Api("post", "getBlogById", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setBlogDetails(res?.data);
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
    <div className="w-full mx-auto max-w-6xl md:pt-10 pt-5  px-5 md:pb-0 pb-5">
      <div className="mx-auto max-w-6xl w-full flex flex-col justify-center items-center">
        <p className="text-custom-orange text-lg font-bold	font-nunito leading-[25px] uppercase md:mt-10 mt-5 md:mb-2">
          LATEST NEWS
        </p>
        <p className="text-black md:text-3xl text-2xl font-extrabold	font-nunito leading-[44px] md:mb-10">
          READ OUR LATEST BLOG
        </p>
      </div>
      <div className="grid md:grid-cols-2 mb-10">
        <div className="flex items-center">
          <div className="flex">
            <div className="self-center mr-2">
              <img className="" src="/assets/Rectangle205.svg" alt="" />
            </div>
            <p className="text-custom-orange text-lg	font-bold	font-nunito leading-[24px]">
              CLEANEX <span className="text-black">BLOG</span>
            </p>
          </div>
        </div>
        {/* <div className="flex md:justify-end justify-center md:mt-0 mt-5 items-end">
          <Autocomplete
            placeholder="All Blog"
            options={services}
            sx={{ width: 200 }}
            className="bg-custum-lightBlue rounded-full "
          />
        </div> */}
      </div>
      <div className="">
        <div className="flex justify-between items-center border-b border-gray-400	">
          <div className="flex	items-center ">
            {/* <div className="flex justify-start items-start py-5 pr-5">
              <img src="/Ellipse.png" />
            </div> */}
            <div className="flex justify-center items-center h-10 w-10 bg-custom-orange rounded-full mr-5">
              <p className="text-white">
                {BlogDetails?.posted_by?.username.charAt(0).toUpperCase()}
              </p>
            </div>
            <div className="flex flex-col">
              <p className="text-black text-lg	font-nunito font-normal	leading-[25px]">
                {BlogDetails?.posted_by?.username}
              </p>
              <p className="text-custom-gray text-base	font-normal	font-nunito leading-[22px]"></p>
            </div>
            <div className="flex flex-col justify-center items-center md:ml-20 ml-10 bg-custom-orange md:h-16 h-10 md:w-16 w-10 !rounded-md ">
              <p className="text-white  font-bold md:text-xl text-sm font-nunito flex-wrap text-md text-center ">
                {moment(BlogDetails?.createdAt).format("DD MMM")}
              </p>
            </div>
          </div>
          {/* <div>
            <img src="/Vector-6.png" />
          </div> */}
        </div>
        <div>
          <p className="md:text-3xl text-2xl font-bold font-nunito md:leading-[41px] leading-[30px] py-5 capitalize	">
            {BlogDetails?.blog_title}
          </p>
          <p className="text-custom-gray md:text-lg text-base font-semibold font-nunito leading-[25px] mb-5 capitalize	">
            {BlogDetails?.blog_content}
          </p>
        </div>
        {/* <div className="grid md:grid-cols-2 grid-cols-1 md:gap-10 gap-0 md:pb-10"> */}
        {/* <div>
            <img className="w-full" src="/image-6.png" />
          </div> */}
        {/* <div className="pt-5">
          <p className="text-black md:text-3xl text-2xl font-bold font-nunito md:leading-[41px] mb-5 capitalize">
            {BlogDetails?.blog_title} for :
          </p>
          {BlogDetails?.blog?.map((item, i) => (
            <div className="flex flex-row items-center mb-3" key={i}>
              <div className="md:h-2 h-3 md:w-2 w-3 bg-custom-gray rounded-full"></div>
              <p className="text-custom-gray md:text-lg text-sm	 font-semibold	font-nunito leading-[25px] ml-5">
                {item?.title}
              </p>
            </div>
          ))}
        </div> */}
        {/* </div> */}
      </div>

      {BlogDetails?.blog?.map((item, i) => (
        <div key={i}>
          <div className="py-5">
            <p className="text-custom-orange text-3xl	font-bold	capitalize">
              {item?.title}
            </p>
          </div>
          <div
            className={`grid ${
              item?.image === undefined || item?.services?.length === 0
                ? "md:grid-cols-1 grid-cols-1 md:gap-0 gap-0"
                : "md:grid-cols-2 grid-cols-1 md:gap-10 gap-0"
            }   md:pb-10 pb-5`}
          >
            <div>
              <img className="w-full rounded-[30px]" src={item?.image} />
            </div>
            {/* <div className="pt-5">
              <p className="text-black md:text-3xl text-2xl font-bold font-nunito md:leading-[41px] leading-[30px] mb-5 capitalize">
                {BlogDetails?.blog_title} for {item?.title}:
              </p>
              {item.services?.map((service, index) => (
                <div className="flex flex-row items-center mb-3" key={index}>
                  <div className="md:h-2 h-3 md:w-2 w-3 bg-custom-gray rounded-full"></div>
                  <p className="text-custom-gray md:text-lg text-sm	 font-semibold	font-nunito leading-[25px] ml-5 capitalize">
                    {service}
                  </p>
                </div>
              ))}
            </div> */}
          </div>
          <div className="md:pb-5">
            <p className="text-custom-gray md:text-lg text-base font-semibold font-nunito leading-[25px] capitalize"  dangerouslySetInnerHTML={{ __html:item?.content }}>
           
          
            </p>
          </div>
        </div>
      ))}

      <div className="pb-5">
        <div className="border-y border-blue-100">
          <p className="text-custom-gray font-semibold	md:text-lg text-base font-nunito leading-[25px] capitalize py-5">
            An end of tenancy cleaning deep clean could be challenging to
            complete if you require to a professional to help you or would like
            more guidance please get in touch.
          </p>
        </div>
        <div className="border-b border-blue-100">
          <p className="text-custom-orange text-lg	font-semibold	font-nunito py-5">
            <a>21 views </a>
            <a className="px-5 ">0 comments </a>
            <a>02 like</a>
          </p>
        </div>
        <p className="text-custom-orange font-bold	text-3xl font-nunito py-5">
          Comments
        </p>
        <textarea
          rows={5}
          placeholder="Write a comment..."
          className="text-custom-gray text-lg	font-normal	font-nunito leading-[25px]  bg-custom-lightBlue h-28 w-full rounded-xl p-5 outline-none"
        ></textarea>
      </div>
    </div>
  );
}

export default BlogView;
