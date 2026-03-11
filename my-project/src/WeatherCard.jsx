import React from "react";
import WeatherHeader from "./WeatherHeader";
import WeatherDetails from "./WeatherDetails";

export default function WeatherCard({ lang, temp, tempMin, tempMax, des }) {
    return (
        <div className="w-full max-w-md bg-[#00339a] text-white p-8 rounded-[30px] shadow-2xl shadow-black/20" dir="rtl">
            <WeatherHeader cityName={lang === "ar" ? "القاهرة" : "Cairo"} date={lang === "ar" ? "الأربعاء 11 مارس" : "Wednesday 11 March"} />
            <WeatherDetails
                lang={lang}
                temp={temp}
                des={des}
                tempMin={tempMin}
                tempMax={tempMax}
            />
        </div>
    );
}