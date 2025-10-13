import React from "react";
import { Card } from "antd";
import { type WeatherEntry } from "../types";

type Props = { item: WeatherEntry };

const WeatherCard: React.FC<Props> = ({ item }) => {
    const date = new Date(item.dt_txt);

    return (
        <Card
        className="bg-blue-900/70 text-white border-none shadow-md backdrop-blur-md"
        styles={{ body: { padding: "16px" } }}
        >
        <p className="text-xs opacity-80 mb-1">
            {date.toLocaleString()}
        </p>

        <div className="flex items-center justify-between">
            <div>
            <div className="text-2xl font-semibold">
                {item.main.temp.toFixed(2)}℃{/* metric */}
            </div>
            <div className="text-sm capitalize opacity-90">
                {item.weather[0]?.description}
            </div>
            </div>

            <img
            alt="icon"
            className="w-12 h-12"
            src={`https://openweathermap.org/img/wn/${item.weather[0]?.icon}@2x.png`}
            />
        </div>
        </Card>
    );
};

export default WeatherCard;
