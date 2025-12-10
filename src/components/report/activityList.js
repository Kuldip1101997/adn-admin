import { timeSince } from "../../services/service";
const ActivityList = (props) => {
  return (
    <div className="mt-2">
      <p className="text-green-700 ml-2 text-md text-semibold mb-1">
        {/* 4 hours ago */}
        {timeSince(props?.data?.createdAt)}
      </p>
      <div className="bg-stone-900 md:px-5 p-3 rounded-xl border-t-8 border-2 border-red-900">
        <p className="text-white font-semibold md:text-lg text-xs">
          {props.data.message}
          {/* Admin(Jeffrey M. Lopez) accepted{" "}
          <span className="text-red-700">{"Ronald P. Shawver's"}</span> task at
          25-05-2022 */}
        </p>
      </div>
    </div>
  );
};

export default ActivityList;
