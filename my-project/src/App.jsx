import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import WeatherCard from "./WeatherCard";
import LanguageSwitcher from "./LanguageSwitcher";
import axios from 'axios';

function App() {
  const [temp, setTemp] = useState(null);
  const [tempMin, setTempMin] = useState(null);
  const [tempMax, setTempMax] = useState(null);
  const [des, setDes] = useState('');
  useEffect(() => {
    axios.get('https://api.openweathermap.org/data/2.5/weather?lat=30.03&lon=31.23&appid=504d3f487c7614a62adf080ede7f651e')
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        setTemp(responseTemp);
        const responseTempMin = Math.round(response.data.main.temp_min - 272.15);
        setTempMin(responseTempMin);
        const responseTempMax = Math.round(response.data.main.temp_max - 272.15);
        setTempMax(responseTempMax);
        const responseDes = response.data.weather[0].description;
        setDes(responseDes);
      })
      .catch(function (error) {

        console.log(error);
      })
  }, [])
  const [lang, setLang] = useState("ar");
  function toggleLanguage() {
    setLang(lang === "ar" ? "en" : "ar");
  }

  return (

    <div
      className="min-h-screen w-full bg-[#0052d0] flex flex-col items-center justify-center p-4"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <WeatherCard lang={lang} temp={temp} tempMin={tempMin} tempMax={tempMax} des={des} />
      <div className="w-full max-w-md">
        <LanguageSwitcher lang={lang} onToggle={toggleLanguage} />
      </div>
    </div>
  );
}

export default App
