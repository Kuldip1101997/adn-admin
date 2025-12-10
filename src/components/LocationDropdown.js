/* eslint-disable react-hooks/exhaustive-deps */
import Script from "next/script";
import React, { useState, useEffect, useRef } from "react";
import { setKey, fromAddress, setDefaults } from "react-geocode";
import geocode from "react-geocode";


// import Constants from "../services/constant";
// import axios from "axios";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";

const LocationDropdown = (props) => {
  const [showList, setShowList] = useState(false);
  const [prediction, setPredictions] = useState([]);
  const [address, setAddress] = useState({
    value: { description: "" },
  });
  const [focused, setFocused] = useState(props?.focus || false);
  const [location, setLocation] = useState({});
  const [value, setValue] = useState(null);
  const MAP_KEY = process.env.NEXT_PUBLIC_MAP_KEY
  console.log(MAP_KEY)

  useEffect(() => {
    setAddress({ value: { description: props.value }, label: props.value });
  }, [props.value]);
  const rgpa = useRef(null);
  useState(() => {
    // setDefaults({
    //   key: process.env.NEXT_PUBLIC_MAP_KEY, // Your API key here.
    //   language: "en", // Default language for responses.
    //   // region: "es", // Default region for responses.
    // });
  }, [])

  const checkLocation = async (add) => {
    try {
      geocode.setApiKey(process.env.NEXT_PUBLIC_MAP_KEY)
      if (add) {
        geocode.fromAddress(add).then(
          (response) => {
            const lat = response.results[0].geometry.location;
            setLocation(lat);
            props.getLocationVaue(lat, add);
          },
          (error) => {
            console.error(error);
          }
        );
      }
    } catch (error) {
      console.log(error);
    }
  };
  const refresh = () => {
    if (rgpa && rgpa.current) {
      rgpa.current.refreshSessionToken();
    }
  }

  useEffect(() => {
    if (!!address) {
      checkLocation(address.label);
    }
  }, [address]);

  return (
    <div className="relative w-full">


      <div className="grid grid-cols-1">
        {/* <Script src={`https://maps.googleapis.com/maps/api/js?key=${MAP_KEY}&callback=initAutocomplete&libraries=places&v=weekly`} /> */}
        <div>
          <div className="grid grid-cols-1">
            {/* <p className="text-black text-lg font-semibold ">{'Address'}</p> */}
            {focused && MAP_KEY ? <div>
              <GooglePlacesAutocomplete
                onLoadFailed={(e) => {
                  console.log(e)

                }}
                apiKey={MAP_KEY}
                selectProps={{
                  autoFocus: focused,
                  value: address,
                  onChange: setAddress,
                  onBlur: () => {
                    if (address?.value?.description === "") {
                      setFocused(false);
                    }
                  },
                  styles: {
                    input: (provided) => ({
                      ...provided,
                      color: 'black',
                      width: '100%',
                      borderRadius: '20px'
                    }),
                  }
                }}
              />
            </div>
              :
              <input
                placeholder="Address"
                className={props.classes}
                // onChange={(text) => {
                //   const searchBox = new google.maps.places.SearchBox(text.target.value);
                // }
                // }
                onFocus={() => { setFocused(true); }}
                defaultValue={address.value.description}
                onBlur={() => {
                  if (address?.value?.description === "") {
                    setFocused(false);
                  }
                }}
              ></input>
            }

          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDropdown;