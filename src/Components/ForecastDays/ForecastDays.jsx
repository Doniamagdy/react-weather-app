import React, { useEffect, useState } from "react";

import axios from "axios";
import { ScaleLoader } from "react-spinners";

function ForecastDays() {
  const [weather, setWeather] = useState([]);
  const [city, setCity] = useState("Cairo");

  function handleChange(event) {
    setCity(event.target.value);
  }

  useEffect(() => {
    async function getData() {

      try {
        const response = await axios.get(
          `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/next3days?unitGroup=metric&include=days&key=RMVSBPV3PEWQQGTKJV2HJEZYC`
        );
        setWeather(response.data.days);// return array
      } 

      catch (error) {
        console.error("Error fetching forecast data:", error);
      }

    }
    getData();
  }, [city]); // we use city here to ensure that every time we search on a city ,
  //  the new data will be fetched, Without city in the dependency array, the effect would only run once on mount, 
  // and it wouldn’t fetch new data when the user searches for a different city.

  ///////////////////////////////////////////////////////////////////
  return (
    <>
      <div className="input-group mt-[60px]">
        <input
          type="text"
          className="form-control"
          placeholder="Enter city name"
          value={city}
          onChange={handleChange}
        />
      </div>

      <div className="p-3 text-center">
        <h3 className="text-center">{city}</h3>

        {weather.length > 0 ? ( // Weather is an array, as the returned data is returned as array
          weather.map((item, index) => (
            <div key={index}>
              <div className="card shadow p-4 my-3 bg-body rounded text-center">
                <h3>{item.datetime}</h3>
                <h6>Min: {item.tempmax}°C</h6>
                <h6>Max: {item.tempmin}°C</h6>
                <p>{item.temp}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="d-flex justify-center">
            <ScaleLoader color="#36d7b7" size={50} />
          </div>
        )}
      </div>
    </>
  );
}

export default ForecastDays;
