import React from "react";
export default function WeatherDetails({ temp, tempMin, tempMax, lang ,des }) {
    return (
        <div className="flex justify-between items-center text-right">

            <div>
                <div className="flex items-start justify-start">
                    <span className="text-8xl font-bold">{temp}</span>
                    <span className="text-4xl mt-4">°</span>
                </div>
                <p className="text-2xl mt-2">{des}</p>
                <div className="flex gap-4 mt-4 text-lg opacity-90">
                    <span>{lang === "ar" ? "الصغرى" : "Min"}: {tempMin}°</span>
                    <span className="opacity-40">|</span>
                    <span>{lang === "ar" ? "الكبرى" : "Max"}: {tempMax}°</span>
                </div>
            </div>


            <div className="text-9xl">

                ☁️
            </div>
        </div>
    );
}