// // InteractiveWeatherMap.jsx
// import React, { useState } from "react";
// import { MapContainer, TileLayer, useMapEvents, Popup, Marker } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// function InteractiveWeatherMap() {
//   const [weatherData, setWeatherData] = useState(null);
//   const [position, setPosition] = useState(null);
//   function MapClickHandler(){
//     useMapEvents({
//       click: async (e) => {
//         const { lat, lng } = e.latlng;
//         setPosition([lat, lng]);

//         try {
//           const response = await fetch(
//             `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=cda0d710a4f48af910ffc633249d3ee2`
//           );
//           const data = await response.json();
//           setWeatherData({
//             city: data.name || "Unknown place",
//             temp: data.main.temp,
//             desc: data.weather[0].description,
//           });
//         } catch (error) {
//           console.error("Error in fetching data :", error);
//         }
//       },
//     });
//     return null;
//   };

//   return (
//     <MapContainer center={[20, 10]} zoom={2} style={{ height: "45vh", width: "100%" }}>
//       <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//       <MapClickHandler />
//       {position && weatherData && (
//         <Marker position={position}>
//           <Popup>
//             <div>
//               <h3>Location:{weatherData.city}</h3>
//               <p>Temp:{weatherData.temp}°C</p>
//               <p>Description: {weatherData.desc}</p>
//             </div>
//           </Popup>
//         </Marker>
//       )}
//     </MapContainer>
//   );
// };

// export default InteractiveWeatherMap;


import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMapEvents, Popup, Marker } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

function InteractiveWeatherMap() {
  const [weatherData, setWeatherData] = useState(null);
  const [position, setPosition] = useState(null);

  // Fetch weather data when position updates
  useEffect(() => {
    // if (!position) return; // Do nothing if no position is set

    async function fetchWeatherData(){
    // const fetchWeatherData = async () => {
      try {
        const { lat, lng } = position;
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=cda0d710a4f48af910ffc633249d3ee2`
        );
        const data = response.data;

        setWeatherData({
          city: data.name || "Unknown place",
          temp: data.main.temp,
          desc: data.weather[0].description,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchWeatherData();
  }, [position]); // Runs when `position` changes

  function MapClickHandler() {
    useMapEvents({
      click: (e) => {
        setPosition({ lat: e.latlng.lat, lng: e.latlng.lng });
      },
    });
    return null;
  }

  return (
    <MapContainer center={[20, 10]} zoom={2} style={{ height: "45vh", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapClickHandler />
      {position && weatherData && (
        <Marker position={[position.lat, position.lng]}>
          <Popup>
            <div>
              <h3>Location: {weatherData.city}</h3>
              <p>Temp: {weatherData.temp}°C</p>
              <p>Description: {weatherData.desc}</p>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}

export default InteractiveWeatherMap;
