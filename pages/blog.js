/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import Autocomplete from "@mui/joy/Autocomplete";
import BlogCard from "../src/components/BlogCard";
import { useRouter } from "next/router";
import { Api } from "../src/services/service";
import moment from "moment/moment";
import CreateBlog from "../src/components/createBlog";

function Blog(props) {
  console.log(props);
  const router = useRouter();

  const [BlogData, setBlogData] = useState([]);
  const [blogCategoryData, setblogCategoryData] = useState([]);
  const [webtiteCategory, setWebsiteCategory] = useState('ALL')
  const [blogId, setBlogId] = useState("");
  const [showBlog, setShowBlog] = useState(false);
  const [singleBlog, setSingleBlog] = useState({});
  const [selectedCategory, setSelectedCategory] = useState({
    id: 0,
    label: "All Blogs",
  });
  const [deleteData, setDeleteData] = useState({
    _id: "",
  });

  useEffect(() => {
    getBlog();
    getBlogCategory();
  }, []);

  const forUpdate = (id) => {
    console.log(id);
    setBlogId(id);
    const d = BlogData.find((f) => f._id === id);
    setSingleBlog(d);
    setShowBlog(true);
  };

  const DeleteBlog = (_id) => {
    const data = {
      _id,
    };

    props.loader(true);
    Api("delete", "delete-blog", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setInitialBlog();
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

  const getBlog = (val = "ALL") => {
    props.loader(true);
    Api("get", `get-blog?website=${val}`, "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setBlogData(res?.data);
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

  const getBlogbyCategory = (cat_id) => {
    props.loader(true);
    Api("post", "getBlogByCategory", { cat_id }, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setBlogData(res?.data);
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

  const getBlogCategory = () => {
    props.loader(true);
    Api("get", "getblogcategory", "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setblogCategoryData(res?.data);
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

  const setInitialBlog = () => {
    setSelectedCategory({ id: 0, label: "All Blogs" });
    getBlogbyCategory(0);
  };

  return (
    <div className="w-full mx-auto max-w-6xl px-5 pb-5 overflow-x-auto bg-white md:pt-0 pt-20 ">
      <div className="flex justify-center items-center w-full md:pt-5">
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito">
          Blogs
        </p>
      </div>
      {showBlog && (
        <div className="p-5">
          <CreateBlog
            webtiteCategory={webtiteCategory}
            getBlog={getBlog}
            singleBlog={singleBlog}
            setSingleBlog={setSingleBlog}
            setShowBlog={setShowBlog}
            blogCategoryData={blogCategoryData}
            {...props}
            setInitialBlog={setInitialBlog}
          />
        </div>
      )}

      <div className="p-5 flex justify-end">
        {!showBlog && (
          <button
            onClick={() => setShowBlog(true)}
            className="bg-custom-blue text-white p-2 rounded-sm w-40 "
          >
            Create Blog
          </button>
        )}
      </div>

      {/* <div className="mx-auto max-w-6xl w-full flex flex-col justify-center items-center">
        <p className="text-custom-orange text-lg font-bold	font-nunito leading-[25px] uppercase md:mt-10 mt-5 md:mb-2">
          LATEST NEWS
        </p>
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold	font-nunito leading-[44px] md:mb-10">
          READ OUR LATEST BLOG
        </p>
      </div> */}
      <div className="grid md:grid-cols-2 mb-10 px-5">
        <div className="flex items-center">
          <div className="flex">
            {/* <div className="self-center mr-2">
              <img className="" src="/assets/Rectangle205.svg" alt="" />
            </div> */}
            <p className="text-custom-orange text-lg	font-bold	font-nunito leading-[24px]">
              CLEANING <span className="text-custom-blue">BLOG</span>
            </p>
          </div>
        </div>
        <div className="flex md:justify-end justify-center md:mt-0 mt-5 items-end">
          <Autocomplete
            placeholder="All Blog"
            options={['ALL', 'OVEN', 'ADN', 'COMMERCIAL', 'REMOVAL']}
            value={webtiteCategory}
            isOptionEqualToValue={(option, value) =>
              option.label === value.label
            }
            onChange={(event, value) => {
              console.log(value);
              if (value === null) {
                setInitialBlog();
              } else {
                setWebsiteCategory(value);
                getBlog(value);
                // setSelectedCategory(value);
                // getBlogbyCategory(value?.id);
              }
            }}
            sx={{ width: 200 }}
            className="bg-custum-lightBlue rounded-full "
          />
        </div>
      </div>
      <div className="grid md:grid-cols-4 grid-cols-1  justify-center items-center gap-5 ">
        {/* px-5 */}
        {/* {blogData.map((item, i) => (
          <div onClick={() => router.push("/blogView")} key={i}>
            <BlogCard {...item} />
          </div>
        ))} */}

        {BlogData.map((item, i) => (
          <div key={i}>
            <BlogCard
              forUpdate={forUpdate}
              DeleteBlog={DeleteBlog}
              img={item?.blog_image}
              date={moment(item?.createdAt).format("DD MMM")}
              profile=""
              name={item?.posted_by?.username}
              service=""
              title={item?.blog_title}
              dec={item?.blog_content}
              id={item?._id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
