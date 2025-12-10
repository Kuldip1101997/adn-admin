import Table from "../../../src/components/table"; // new
import React, { useMemo } from "react";

const ActivityTable = (props) => {
  const columns = useMemo(
    () => [
      {
        Header: "Guard Name",
        accessor: "name",
      },
      // {
      //   Header: "SIA Batch",
      //   accessor: "sia",
      // },
      {
        Header: "Job ID",
        accessor: "job",
      },
      {
        Header: "Date & Time",
        accessor: "date",
      },
      {
        Header: "Issue",
        accessor: "title",
      },
    ],
    []
  );
  return <Table columns={columns} data={props.data} />;
};
export default ActivityTable;
