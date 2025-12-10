/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react/no-unknown-property */
import { useState, useEffect } from "react";
import { Api } from "../../src/services/service";
import { checkForEmptyKeys } from "../../src/services/InputsNullChecker";
import LocationDropdown from "../../src/components/LocationDropdown";

const options = [];

const Register = (props) => {
  console.log(props);
  const { clienID } = props;
  const [submitted, setSubmitted] = useState(false);
  const [clientObj, setClientObj] = useState({
    fullName: "",
    billingName: "",
    rate: "",
    vat: "",
    address: "",
    billingAddress: "",
    email: "",
    phoneNumber: "",
    clientRef: "",
  });

  useEffect(() => {
    const getClientList = () => {
      props.loader(true);
      Api("get", `provider/client/${clienID}`, "", props.router).then(
        async (res) => {
          props.loader(false);
          if (res?.status) {
            console.log(clienID);
            const client = res.data.clients.find((c) => c._id === clienID);
            console.log(client);
            setClientObj({
              fullName: client.fullName,
              billingName: client.billingName,
              rate: client.rate,
              vat: client.vat,
              address: client.address,
              billingAddress: client.billingAddress,
              email: client.email,
              phoneNumber: client.phoneNumber,
              clientRef: client.clientRef,
            });
          } else {
            props.toaster({ type: "success", message: res?.message });
          }
        },
        (err) => {
          props.loader(false);
          props.toaster({ type: "error", message: err.message });
          console.log(err);
        }
      );
    };
    if (!!clienID) {
      getClientList();
    }
  }, [clienID, props]);

  const submit = () => {
    console.log("update===>", clientObj);
    const user = localStorage.getItem("userDetail");
    console.log(user);

    let { anyEmptyInputs } = checkForEmptyKeys(clientObj);
    console.log(anyEmptyInputs);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }

    console.log("data1--->", clientObj);

    Api("post", "provider/regClient", clientObj, props.router).then((res) => {
      console.log("res================>", res);
      props.loader(false);
      props.setShowForm(false);
      props.getClientList();
      if (res.status) {
        setClientObj({
          fullName: "",
          billingName: "",
          rate: "",
          vat: "",
          address: "",
          billingAddress: "",
          email: "",
          phoneNumber: "",
          clientRef: "",
        });
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  const Update = () => {
    console.log("update===>", clientObj);
    const user = localStorage.getItem("userDetail");
    console.log(user);

    let { anyEmptyInputs } = checkForEmptyKeys(clientObj);
    console.log(anyEmptyInputs);
    if (anyEmptyInputs.length > 0) {
      if (anyEmptyInputs.includes("VAT")) {
      } else {
        setSubmitted(true);
        return;
      }
    }

    console.log("data1--->", clientObj);

    Api("put", `provider/client/${clienID}`, clientObj, props.router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);
        props.setShowForm(false);
        props.getClientList();
        if (res.status) {
          setClientObj({
            fullName: "",
            billingName: "",
            rate: "",
            vat: "",
            address: "",
            billingAddress: "",
            email: "",
            phoneNumber: "",
            clientRef: "",
          });
        } else {
          props.toaster({ type: "error", message: res.message });
        }
      }
    );
  };

  const getLocationVaue = (lat, add) => {
    console.log("lat=======>", lat);
    setClientObj({
      ...clientObj,
      //   latitude: lat.lat.toString(),
      //   longitude: lat.lng.toString(),
      address: add,
    });
  };

  const getLocationVaue2 = (lat, add) => {
    console.log("lat=======>", lat);
    setClientObj({
      ...clientObj,
      //   latitude: lat.lat.toString(),
      //   longitude: lat.lng.toString(),
      billingAddress: add,
    });
  };

  return (
    <div className=" bg-black md:-mt-16 overflow-x-auto">
      <div className="pt-20 pb-5 px-2">
        <div className="grid grid-cols-2 bg-stone-900 md:px-5 p-3 rounded-sm  border-t-4 border-red-700 ">
          <div>
            <p className="text-white font-bold md:text-3xl text-lg">
              {!!clienID ? "Update Client" : "Register new client"}
            </p>
          </div>
        </div>

        <div className=" border-2 border-red-700 rounded-sm p-5">
          <div className="grid md:grid-cols-2 grid-cols-1 items-start">
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-white text-lg font-semibold">Full Name</p>
              <input
                value={clientObj.fullName}
                onChange={(text) => {
                  setClientObj({ ...clientObj, fullName: text.target.value });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.fullName === "" && (
                <p className="text-red-700 mt-1">Full Name is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 ">
              <p className="text-white text-lg font-semibold">Billing Name</p>
              <input
                value={clientObj.billingName}
                onChange={(text) => {
                  setClientObj({
                    ...clientObj,
                    billingName: text.target.value,
                  });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.billingName === "" && (
                <p className="text-red-700 mt-1">Billing Name is required</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 mt-3 items-start">
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-white text-lg font-semibold">Rate per hour</p>
              <input
                value={clientObj.rate}
                type="number"
                onChange={(text) => {
                  setClientObj({ ...clientObj, rate: text.target.value });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.rate === "" && (
                <p className="text-red-700 mt-1">Rate is required</p>
              )}
            </div>

            <div className="grid grid-cols-1 ">
              <p className="text-white text-lg font-semibold">Vat (%)</p>
              <input
                value={clientObj.vat}
                type="number"
                onChange={(text) => {
                  setClientObj({ ...clientObj, vat: text.target.value });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.vat === "" && (
                <p className="text-red-700 mt-1">Vat is required</p>
              )}
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 mt-3 items-start">
            <div className="grid grid-cols-1  items-start md:mr-2">
              <LocationDropdown
                value={clientObj.address}
                getLocationVaue={getLocationVaue}
                setClientObj={setClientObj}
                title="Work Location"
              />
              {submitted && clientObj.address === "" && (
                <p className="text-red-700 mt-1">Address is required</p>
              )}
            </div>
            <div className="grid grid-cols-1  items-start ">
              <LocationDropdown
                value={clientObj.billingAddress}
                getLocationVaue={getLocationVaue2}
                setClientObj={setClientObj}
                title="Billing Address"
              />
              {submitted && clientObj.billingAddress === "" && (
                <p className="text-red-700 mt-1">Billing Address is required</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 grid-cols-1 items-start mt-3 ">
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-white text-lg font-semibold">Email</p>
              <input
                value={clientObj.email}
                onChange={(text) => {
                  setClientObj({ ...clientObj, email: text.target.value });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.email === "" && (
                <p className="text-red-700 mt-1">Email is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-white text-lg font-semibold">Phone Number</p>
              <input
                value={clientObj.phoneNumber}
                onChange={(text) => {
                  setClientObj({
                    ...clientObj,
                    phoneNumber: text.target.value,
                  });
                }}
                type="number"
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.phoneNumber === "" && (
                <p className="text-red-700 mt-1">Phone Number is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 ">
              <p className="text-white text-lg font-semibold">Client Ref</p>
              <input
                value={clientObj.clientRef}
                onChange={(text) => {
                  setClientObj({ ...clientObj, clientRef: text.target.value });
                }}
                className="rounded-md border-2 border-red-900 mt-1 outline-none text-neutral-500 bg-black p-2 icncolor"
              />
              {submitted && clientObj.clientRef === "" && (
                <p className="text-red-700 mt-1">Client Ref is required</p>
              )}
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <button
              className="text-white bg-red-700 rounded-sm  text-md py-21 w-40 h-10"
              //   onClick={props.repeat === "Update Task" ? updateJob : submit}
              onClick={!!clienID ? Update : submit}
            >
              {!!clienID ? "Update client" : "Register new client"}
            </button>
            <button
              className="text-white bg-red-700 rounded-sm  text-md py-21 w-36 h-10"
              onClick={() => {
                props.setShowForm(false);
                setClientObj({
                  startDate: new Date(),
                  endDate: new Date(),
                  title: "",
                  location: "",
                  latitude: "",
                  longitude: "",
                  description: "",
                  jobtype: "event",
                  amount: "",
                  jobPerson: "",
                });
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
