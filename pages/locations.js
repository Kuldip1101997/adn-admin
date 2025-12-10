/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
import React, { useEffect, useRef, useState } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  LoadScript,
  DrawingManager,
  Polygon,
  DistanceMatrixService,
  Marker,
} from "@react-google-maps/api";
import axios from "axios";
// import { Map, TileLayer, Polygon } from "react-leaflet";
import { Country, State, City } from "country-state-city";
import { Api } from "../src/services/service";
import { useRouter } from "next/router";
import SelectSearch from 'react-select-search';
import 'react-select-search/style.css'

// import cities from "../src/components/cities";
// import csvToJson from "convert-csv-to-json";
import * as rdd from "react-device-detect";
const mImg = "http://maps.google.com/mapfiles/ms/icons/blue-dot.png";

const containerStyle = {
  width: rdd.isMobile ? "360px" : "500px",
  height: rdd.isMobile ? "360px" : "500px",
};
// 51.4499982 -0.083333
// const center = {
//   lat: 51.46716,
//   lng: -0.0606,
// };

const libraries = ["drawing"];
const options = {
  drawingControl: true,
  drawingControlOptions: {
    drawingMode: ["polygon"],
  },
  polygonOptions: {
    fillColor: "#000",
    strokeColor: "#2196f3",
    fillOpacity: 0.5,
    strokeWeight: 2,
    // clickable: true,
    editable: true,
    // draggable: true,
    zindex: 1,
  },
};

const locations = (props) => {
  const router = useRouter();
  const [zipCodes, setZipCodes] = useState([]);
  const [map, setMap] = React.useState(null);
  const [path, setPath] = React.useState([]);
  const polyRef = useRef(null);
  const listnerRef = useRef([]);
  const [jsonData, setJsonData] = useState([]);
  const [allCities, setAllCities] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [selectData, setSelectData] = useState([]);
  const [selectedCities, setSelectedCites] = useState([]);
  const [selectCity, setSelectCity] = useState();
  const [center, setCenter] = useState({
    lat: 51.46716,
    lng: -0.0606,
  });
  const [markerImg, setMarkerImg] = useState(mImg);
  const [cities, setCities] = useState([]);

  const downloadFile = ({ data, fileName, fileType }) => {
    const blob = new Blob([data], { type: fileType });

    const a = document.createElement("a");
    a.download = fileName;
    a.href = window.URL.createObjectURL(blob);
    const clickEvt = new MouseEvent("click", {
      view: window,
      bubbles: true,
      cancelable: true,
    });
    a.dispatchEvent(clickEvt);
    a.remove();
  };

  useEffect(() => {
    getlondonCity();
  }, []);

  const addFilterCitties = (cityData) => {
    let d = [];
    cityData.map((item) => {
      const data = d.find((f) => f.name === item.Ward);
      if (data) {
        data.data.push({
          postcode: item.Postcode,
          lat: item.Latitude,
          lng: item.Longitude,
          checked: true,
        });
      } else {
        d.push({
          name: item.Ward,
          title: item.Ward,
          //  JSON.parse(item.Ward),
          data: [
            {
              postcode: item.Postcode,
              lat: item.Latitude,
              lng: item.Longitude,
              checked: true,
            },
          ],
        });
      }
    });
    console.log(d);
    // setAllCities(d);
    addCities(d);
  };

  const convertCSVToJson = (csvData) => {
    const lines = csvData.split("\n");
    const headers = lines[0].split(",");
    const result = [];

    for (let i = 1; i < lines.length; i++) {
      const obj = {};
      const currentLine = lines[i].split(",");

      for (let j = 0; j < headers.length; j++) {
        obj[headers[j]?.trim()] = currentLine[j]?.trim();
      }

      result.push(obj);
    }

    return result;
  };
  const handleCSVInputChange = (event) => {
    const file = event.target.files[0];
    console.log(file);
    const reader = new FileReader();

    reader.onload = (e) => {
      const csvData = e.target.result;
      const jsonData = convertCSVToJson(csvData);
      console.log(jsonData);
      // addCities(jsonData);
      // downloadFile({
      //   data: JSON.stringify(jsonData),
      //   fileName: "cities.json",
      //   fileType: "text/json",
      // });
      const d = jsonData.filter(
        (f) => f.District?.includes("Southwark")
      );
      const dss = d.sort((a, b) => a.Latitude - b.Latitude);
      const ds = jsonData.filter((f) => f.Postcode === "SE22 8JJ");
      // && f["In Use?"] === "Yes"
      console.log(ds);
      console.log(dss);
      const result = jsonData.reduce(function (r, a) {
        r[a.District] = r[a.District] || [];
        r[a.District].push(a);
        return r;
      }, Object.create(null));

      const result2 = d.reduce(function (r, a) {
        r[a['Ward']] = r[a['Ward']] || [];
        r[a['Ward']].push(a);
        return r;
      }, Object.create(null));

      console.log('result======>', result);
      console.log('result======>', result2);
      // setJsonData(dss);
      setCities(dss)
      // addFilterCitties(jsonData)  for to add  poatcode in database
    };

    reader?.readAsText(file);
  };

  const getlondonCity = () => {
    props.loader(true);
    Api("get", "getcities", "", router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          console.log(res);
          const d = [];
          const p = [];
          const c = [];
          const s = []
          res.data.map((f) => {
            s.push({ name: f.data.name, value: f.data.name })
            f.data._id = f._id;
            f.value = f.name;
            d.push(f.data);
            f.data.data.map((l) => {
              if (l.checked) {
                if (!c.find((e) => e.name === f.data.title)) {
                  c.push({
                    name: f.data.title,
                  });
                }
                p.push({
                  lat: Number(l.lat),
                  lng: Number(l.lng),
                  postcode: l.postcode,
                });
              }
            });
          });
          setSelectData(s)
          setCenter(p[0]);
          console.log(c);
          setSelectedCites(c);
          console.log("path&&&&&&&&&&&&", p);
          setPath(p);
          setAllCities(d);
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };

  const addCities = (cities) => {
    props.loader(true);
    cities.map((item) => {
      Api("post", "add-cities", { data: item }, router).then(
        async (res) => {
          props.loader(false);
          if (res?.status) {
            // getlondonCity();
          } else {
            props.toaster({ type: "success", message: res?.message });
          }
        },
        (err) => {
          console.log(err);
          props.loader(false);
          props.toaster({ type: "error", message: err?.message });
          console.log(err);
        }
      );
    });
  };

  const updateCities = () => {
    props.loader(true);

    Api(
      "post",
      "updatecities",
      { data: jsonData, _id: jsonData._id },
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          // getlondonCity();
        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
        console.log(err);
      }
    );
  };



  const polygonCompleted = React.useCallback(function poligoncomplited(poly) {
    console.log(poly);
    const polyArray = poly.getPath().getArray();
    let paths = [];
    polyArray.forEach((element) => {
      paths.push({ lat: element.lat(), lng: element.lng() });
    });
    console.log(paths);
    setPath(paths);
    handleGetZipCodes(paths);
  });



  const onEdit = React.useCallback(
    function callback() {
      if (polyRef?.current) {
        const nextpath = polyRef?.current
          .getPath()
          .getArray()
          .map((latlng) => {
            console.log("latok;", latlng?.lat());
            return { lat: latlng?.lat(), lng: latlng?.lng() };
          });
        setPath(nextpath);
        handleGetZipCodes(nextpath);
        console.log(nextpath);
      }
    },
    [setPath]
  );

  const onLoad = React.useCallback(
    function callback(polygon) {
      polyRef.current = polygon;
      const path = polygon.getPath();
      listnerRef.current.push(
        path.addListener("set_at", onEdit),
        path.addListener("insert_at", onEdit),
        path.addListener("remove_at", onEdit)
      );
    },
    [onEdit]
  );



  const onUnmount = React.useCallback(function callback() {
    listnerRef.current.forEach((f) => f.remove());
    polyRef.current = null;
  }, []);

  const singlehandleGetZipCodes = async (newCord) => {
    // debugger;
    console.log(newCord);
    try {
      const apiKey = process.env.NEXT_PUBLIC_MAP_KEY;
      let d = [];
      const l = newCord.length;
      console.log(l / 99);
      let load = 99;
      let loaddata = [];

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${newCord.latitude},${newCord.longitude}&key=${apiKey}`
      );

      // d.push({
      //   lat: Number(coord?.lat || coord?.latitude),
      //   lng: Number(coord?.lng || coord?.longitude),
      // });

      const addressComponents = response.data.results[0].address_components;
      console.log(response.data.results);
      const zipCode = addressComponents.find((component) =>
        component.types.includes("postal_code")
      );
      // return zipCode;
      console.log(zipCode);
      loaddata.push(await Promise.all(zipCode));

      // if (newCord[0]?.latitude) {
      //   console.log(d);
      //   setPath(d);
      // }

      // const resolvedZipCodes = await Promise.all(loaddata);

      // alert(JSON.stringify(resolvedZipCodes));
      setZipCodes(loaddata);
    } catch (error) {
      console.error("Error fetching zip codes:", error);
    }
  };

  const handleGetZipCodes = async (newCord) => {
    // debugger;
    console.log(newCord);
    try {
      const apiKey = "AIzaSyDkAmiEffMR4r0r9zziv66pyEGNJSSnGN0";
      let d = [];
      const l = newCord.length;
      console.log(l / 99);
      let load = 99;
      let loaddata = [];
      for (let i = 0; i < Number(l / 99); i++) {
        console.log(i);
        const promises = newCord
          .slice(load * i, load * (i + 1))
          .map(async (coord) => {
            const response = await axios.get(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${coord?.lat || coord?.latitude
              },${coord?.lng || coord?.longitude}&key=${apiKey}`
            );

            d.push({
              lat: Number(coord?.lat || coord?.latitude),
              lng: Number(coord?.lng || coord?.longitude),
            });

            const addressComponents =
              response.data.results[0].address_components;
            console.log(response.data.results);
            const zipCode = addressComponents.find((component) =>
              component.types.includes("postal_code")
            );
            return zipCode;
          });
        loaddata.push(await Promise.all(promises));
      }

      // if (newCord[0]?.latitude) {
      //   console.log(d);
      //   setPath(d);
      // }

      // const resolvedZipCodes = await Promise.all(loaddata);
      console.log(loaddata);
      // alert(JSON.stringify(resolvedZipCodes));
      setZipCodes(loaddata);
    } catch (error) {
      console.error("Error fetching zip codes:", error);
    }
  };
  return (
    <div className="px-5 pb-5 overflow-x-auto md:pt-5 pt-20">
      <div className="flex justify-center items-center">
        <p className="text-custom-blue md:text-3xl text-2xl font-extrabold font-nunito md:mb-10">
          Locations
        </p>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 justify-center md:items-start items-center md:w-auto w-full ">
        {/* <input type="file" accept=".csv" onChange={handleCSVInputChange} /> */}

        <div className="md:p-5 p-2 flex mt-510 flex-col items-center relative">
          <div className=" md:fixed md:w-auto w-full md:block flex flex-col justify-center items-center">
            <p className=" text-lg font-bold w-full text-start">
              Selected Cities
            </p>
            <div className="md:w-full grid md:grid-cols-4 grid-cols-3 mb-5 justify-center ">
              {selectedCities.map((item, i) => (
                <div
                  onClick={() => {
                    const d = allCities.find((f) => f.title === item.name);
                    const ds = d.data.find((f) => !f.checked);
                    setSelectAll(ds ? false : true);
                    setJsonData(d);
                    setSelectCity(d.title);
                  }}
                  className={` py-1   ${item ? "flex" : "hidden"} flex-col`}
                  key={i}
                >
                  {item && (
                    <p className="text-black text-center cursor-pointer">
                      {i + 1}. {item.name}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <LoadScript
              id="script-loader"
              googleMapsApiKey="AIzaSyDkAmiEffMR4r0r9zziv66pyEGNJSSnGN0"
              language="en"
              region="us"
              libraries={libraries}
              loadingElement
            >
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={13.5}
              >
                {path?.map((item, i) => (
                  <Marker
                    key={i}
                    position={item}
                    options={options.polygonOptions}
                    // icon={() => "A"}
                    title={item.postcode}
                    icon={markerImg}
                  ></Marker>
                ))}
                {/* {path.length === 0 || path.length === 1 || path.length === 2 ? (
              <DrawingManager
                // drawingMode={options?.drawingControlOptions?.drawingMode}
                options={options}
                editable
                draggable
                onPolygonComplete={polygonCompleted}
              ></DrawingManager>
            ) : (
              <Polygon
                ref={polyRef}
                options={options.polygonOptions}
                path={path}
                onMouseUp={onEdit}
                onDragEnd={onEdit}
                editable={true}
                onPolygonComplete={polygonCompleted}
                onUnmount={onUnmount}
                onLoad={onLoad}
              />
            )} */}
              </GoogleMap>
            </LoadScript>
          </div>
        </div>
        <div className="p-5 relative">
          <div className="md:flex justify-start items-start  bg-white  ">
            {/* <select
              className="outline-none border-2 border-custom-blue rounded-md h-10 my-5"
              value={selectCity}
              onChange={(text) => {
                console.log(text.target.value);
                const selectCity = allCities.find(
                  (f) => f.title === text.target.value
                );
                const d = selectCity.data.find((f) => !f.checked);
                setSelectCity(text.target.value);
                setSelectAll(d ? false : true);
                setCenter(selectCity.data[0]);
                if (text.target.value) {
                  setJsonData(selectCity);
                }
              }}
            >
              <option className="text-black" value="">
                select
              </option>
              {allCities.map((item, i) => (
                <option key={i} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select> */}
            <SelectSearch options={selectData} value={selectCity} search={true} name="Select" placeholder="Select" onChange={(text) => {
              console.log(text);
              const selectCity = allCities.find(
                (f) => f.title === text
              );
              const d = selectCity.data.find((f) => !f.checked);
              setSelectCity(text);
              setSelectAll(d ? false : true);
              setCenter(selectCity.data[0]);
              if (text) {
                setJsonData(selectCity);
              }
            }} />
            <div className="flex">
              {jsonData?.data?.length > 0 && (
                <div className="flex justify-center items-center ml-5">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={(e) => {
                      if (e.target.checked) {
                        jsonData?.data?.forEach((item) => {
                          item.checked = true;
                          path.push({
                            lat: Number(item.lat),
                            lng: Number(item.lng),
                            postcode: item.postcode,
                          });
                          setCenter(path[0]);
                          setPath([...path]);
                        });
                        setJsonData({ ...jsonData, data: [...jsonData?.data] });
                      } else {
                        const d = path.filter(
                          (f) =>
                            !jsonData?.data?.find(
                              (j) => j.postcode === f.postcode
                            )
                        );
                        jsonData?.data?.forEach((item) => {
                          item.checked = false;
                        });
                        setJsonData({ ...jsonData, data: [...jsonData?.data] });
                        console.log(d);
                        setPath([...d]);
                      }
                      setSelectAll(e.target.checked);
                      console.log(path);
                    }}
                  />
                  <p className="text-black ml-2">Select All</p>
                </div>
              )}
              {jsonData?.data?.length > 0 && (
                <button
                  className="bg-custom-blue rounded-md  ml-5 text-white px-5 h-10"
                  onClick={updateCities}
                >
                  Save
                </button>
              )}
            </div>
          </div>
          <div className="grid md:grid-cols-5 grid-cols-3 ">
            {jsonData?.data?.map((item, i) => (
              <div key={i} className="flex">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => {
                    // setJsonData
                    if (e.target.checked) {
                      path.push({
                        lat: Number(item.lat),
                        lng: Number(item.lng),
                        postcode: item.postcode,
                      });
                      // setMarkerImg("");
                      // setTimeout(() => {
                      //   setMarkerImg(mImg);
                      // }, 2000);
                      setCenter({
                        lat: Number(item.lat),
                        lng: Number(item.lng),
                        postcode: item.postcode,
                      });
                      setPath([...path]);
                    } else {
                      const d = path.filter((f) => f.postcode !== item.postcode);
                      console.log(d);
                      setPath([...d]);
                    }
                    item.checked = e.target.checked;
                    setJsonData({ ...jsonData, data: [...jsonData?.data] });
                    console.log(path);
                  }}
                />
                <p className="text-black ml-2"> {item.postcode}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(locations);
