import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export function LineChart(props) {
  console.log(props);
  const [opt, setOpt] = useState({});
  const [labels, setLables] = useState([]);
  useEffect(() => {
    setLables([]);
    setOpt({});
    const rate = [];
    const wage = [];
    const lables = [];
    props?.data?.stats.forEach((element) => {
      rate.push(element["Net Income"] || 0);
      // wage.push(element?.wages || 0);
      lables.push(element._id);
    });
    // console.log(user);
    // console.log(client);
    // console.log(staff);
    console.log(lables);
    setLables(lables);
    setOpt({
      rate,
      wage,
    });
  }, [props]);

  const options = {
    responsive: true,
    plugins: {
      // legend: {
      //   position: "top",
      // },
      title: {
        display: true,
        text: props?.data?.message,
      },
    },
  };

  const data = {
    labels,
    //   data: labels.map(() => faker.datatype.number({ min: 0, max: 2000 })),
    datasets: [
      {
        label: "Net Income",
        // data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
        data: opt?.rate,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "white",
      },
      // {
      //   label: "Wage",
      //   // data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
      //   data: opt?.wage,
      //   borderColor: "rgb(75, 192, 192)",
      //   backgroundColor: "white",
      // },
    ],
  };

  return <Line options={options} data={data} className="max-h-80 max-w-full" />;
}
