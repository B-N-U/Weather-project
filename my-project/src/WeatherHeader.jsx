import React from "react";
export default function WeatherHeader({ cityName, date }) {
    return (
        <div className="flex items-end justify-start gap-5 border-b border-white/20 pb-4 mb-6">
            <h1 className="text-5xl font-bold">{cityName}</h1>
            <h2 className="text-xl opacity-80">{date}</h2>
        </div>
    );
}