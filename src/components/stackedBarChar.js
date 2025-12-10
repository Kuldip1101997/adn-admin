/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
// import faker from 'faker';
import { faker } from "@faker-js/faker";
import moment from "moment";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export function StockBarChart(props) {
  console.log(props);
  const [opt, setOpt] = useState({});
  const [labels, setLables] = useState([]);
  useEffect(() => {
    setLables([]);
    setOpt({});
    const income = [];
    const profit = [];
    const vat = [];
    const wage = [];
    const lables = [];
    props?.stockBar?.stats.forEach((element) => {
      income.push(element["Net Income"] || 0);
      profit.push(element?.Profit || 0);
      vat.push(element?.Vat || 0);
      wage.push(element?.Wage || 0);
      lables.push(element._id);
    });
    // console.log(user);
    // console.log(client);
    // console.log(staff);
    console.log(lables);
    setLables(lables);
    setOpt({
      income,
      profit,
      vat,
      wage,
    });
  }, [props]);

  const options = {
    plugins: {
      title: {
        display: true,
        text: props?.stockBar?.message,
      },
    },
    responsive: true,
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
  };

  const data = {
    labels,
    datasets: [
      {
        label: "Net Income",
        data: opt?.income,
        backgroundColor: "rgb(255, 99, 132)",
      },
      {
        label: "Profit",
        data: opt?.profit,
        backgroundColor: "rgb(75, 192, 192)",
      },
      {
        label: "Vat",
        data: opt?.vat,
        backgroundColor: "rgb(53, 162, 235)",
      },
      {
        label: "Wage",
        data: opt?.wage,
        backgroundColor: "rgba(153, 102, 255, 1)",
      },
    ],
  };
  return <Bar options={options} data={data} className="max-h-80 max-w-full" />;
}
