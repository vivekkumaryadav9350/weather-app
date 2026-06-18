import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [wDetails, setWdetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getData = async (event) => {
    event.preventDefault();

    if (!city.trim()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `https://wttr.in/${city}?format=j1`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const finalRes = await response.json();

      setWdetails(finalRes);
    } catch (error) {
      console.log(error);
      setWdetails(null);
    } finally {
      setIsLoading(false);
    }

    setCity("");
  };

  return (
    <div className="w-full min-h-screen bg-[#4aacb1]">
      <div className="max-w-[1320px] mx-auto text-center px-4">
        <h1 className="text-[40px] font-bold py-[50px] text-white">
          Weather Forecaster
        </h1>

        <form onSubmit={getData}>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter City Name"
              className="w-[300px] h-[45px] px-4 border-2 border-black rounded-xl outline-none bg-white shadow-lg"
            />

            <button
              type="submit"
              className="bg-white text-[#4aacb1] font-semibold px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition duration-300"
            >
              GET
            </button>
          </div>
        </form>

        <div className="w-[400px] max-w-full mx-auto bg-white rounded-2xl shadow-lg mt-[40px] p-[25px]">
          {isLoading ? (
            <div className="flex justify-center">
              <img
                src="https://cdn.pixabay.com/animation/2023/10/08/03/19/03-19-26-213_512.gif"
                alt="Loading"
                width="80"
              />
            </div>
          ) : wDetails?.current_condition?.[0] ? (
            <>
              <h2 className="text-[45px] font-bold text-gray-800">
                {wDetails.current_condition[0].temp_C}°C
              </h2>

              <img
                src={
                  wDetails.current_condition[0].weatherIconUrl?.[0]?.value
                }
                alt="Weather Icon"
                className="mx-auto my-4"
              />

              <h3 className="text-2xl font-semibold">
                {wDetails.current_condition[0].weatherDesc?.[0]?.value}
              </h3>

              <p className="mt-3 text-lg">
                🌡 Feels Like:{" "}
                {wDetails.current_condition[0].FeelsLikeC}°C
              </p>

              <p className="mt-2 text-lg">
                💧 Humidity:{" "}
                {wDetails.current_condition[0].humidity}%
              </p>

              <p className="mt-2 text-lg">
                🌬 Wind Speed:{" "}
                {wDetails.current_condition[0].windspeedKmph} km/h
              </p>

              <p className="mt-2 text-lg">
                ☁ Cloud Cover:{" "}
                {wDetails.current_condition[0].cloudcover}%
              </p>

              <p className="mt-2 text-lg">
                👀 Visibility:{" "}
                {wDetails.current_condition[0].visibility} km
              </p>
            </>
          ) : (
            <h2 className="text-gray-500 text-xl">
              Search a city to see weather
            </h2>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;