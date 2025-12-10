/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { MdDelete } from "react-icons/md";
import { useRouter } from "next/router";
import { BiEdit } from "react-icons/bi";

function BlogCard(props) {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const router = useRouter();
  return (
    <div className="bg-white w-auto rounded-[30px] border border-[#007CFA33] md:mb-10 pb-5 relative">
      <img
        className="h-44 w-full rounded-t-[30px]"
        src={props?.img}
        onClick={() => router.push(`/blogView?blog_id=${props.id}`)}
      />
      <div className="absolute right-2 top-2 bg-custom-blue rounded-full p-1 cursor-pointer	">
        <MdDelete
          onClick={() => props.DeleteBlog(props.id)}
          className="text-white "
        />
      </div>
      <div className="absolute right-10 top-2 bg-custom-blue rounded-full p-1 cursor-pointer	">
        <BiEdit
          onClick={() => {
            props.forUpdate(props.id);
            goToTop();
          }}
          className="text-white "
        />
      </div>
      <div
        onClick={() => router.push(`/blogView?blog_id=${props.id}`)}
        className="flex justify-center items-center absolute right-5 top-36 bg-custom-blue h-16 w-16 !rounded-md "
      >
        <p className="text-white  font-bold  font-nunito flex-wrap	 text-md text-center ">
          <span className="md:text-xl"> {props?.date.split(" ")[0]}</span>
          <br />
          <span className="md:text-sm"> {props?.date.split(" ")[1]}</span>
        </p>
      </div>

      <div
        className="flex flex-row	items-center	"
        onClick={() => router.push(`/blogView?blog_id=${props.id}`)}
      >
        {props?.profile !== "" ? (
          <div className="flex justify-start items-start p-5">
            <img src={props?.profile} />
          </div>
        ) : (
          <div className="flex justify-center items-center h-8 w-8 bg-custom-blue rounded-full m-5">
            <p className="text-white">{props?.name?.charAt(0).toUpperCase()}</p>
          </div>
        )}
        <div className="flex flex-col">
          <p className="text-custom-blue text-md	font-nunito font-bold	leading-[19px]">
            {props?.name}
          </p>
          <p className="text-custom-gray text-xs	font-normal	font-nunito leading-[16px]">
            {props?.service}
          </p>
        </div>
      </div>
      <div onClick={() => router.push(`/blogView?blog_id=${props.id}`)}>
        <p className="text-lg text-custom-blue	font-bold	font-nunito leading-[25px] mx-3 line-clamp-2">
          {props?.title}
        </p>
        <p className="text-custom-gray mx-3 text-sm font-normal font-nunito leading-[20px] pb-5 text-ellipsis overflow-hidden h-20 line-clamp-4">
          {props?.dec}
        </p>
      </div>
    </div>
  );
}

export default BlogCard;
