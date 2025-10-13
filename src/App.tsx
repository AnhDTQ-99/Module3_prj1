import React, { useEffect, useState } from "react";
import { Input, Typography, Spin, message, Empty } from "antd";
import WeatherCard from "./components/WeatherCard";
import { type ForecastResponse, type WeatherEntry } from "./types";

const { Search } = Input;
const { Title, Text } = Typography;

const API_BASE = "https://api.openweathermap.org/data/2.5/forecast";

const App: React.FC = () => {
  const [city, setCity] = useState<string>("Hanoi"); // default city
  const [loading, setLoading] = useState<boolean>(false);
  const [forecast, setForecast] = useState<WeatherEntry[]>([]);
  const [cityHeader, setCityHeader] = useState<string>("");

  const apiKey = import.meta.env.VITE_OWM_KEY as string;

  // React lifecycle: run once on mount
  useEffect(() => {
    fetchForecast(city);
  }, []);

  const fetchForecast = async (cityName: string) => {
    if (!apiKey) {
      message.error("Missing OpenWeather API key");
      return;
    }
    try {
      setLoading(true);
      const url = `${API_BASE}?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("City not found");
      }
      const data: ForecastResponse = await res.json();

      setForecast(data.list);
      setCityHeader(`${data.city.name}, ${data.city.country}`);
    } catch (err: any) {
      console.error(err);
      message.error("City not found or API error.");
      setForecast([]);
      setCityHeader("");
    } finally {
      setLoading(false);
    }
  };

  const onSearch = (value: string) => {
    const v = value.trim();
    if (!v) return;
    setCity(v);
    fetchForecast(v);
  };

  return (
    <div className="bg-app">
      <div className="app-content min-h-screen p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <Title level={2} className="!text-white drop-shadow">
              🌤 Weather Forecast
            </Title>
            <Text className="!text-white/90">
              Nhập tên thành phố rồi nhấn <b>Enter</b> để xem thời tiết.
            </Text>
          </div>

          <div className="max-w-xl mx-auto mb-8">
            <Search
              placeholder="Ví dụ: Hanoi, Ho Chi Minh City, Tokyo..."
              enterButton="Search"
              size="large"
              onSearch={onSearch}
              allowClear
            />
          </div>

          {loading ? (
            <div className="flex justify-center mt-16">
              <Spin size="large" />
            </div>
          ) : forecast.length === 0 ? (
            <div className="mt-20">
              <Empty
                description={<span className="text-white">No data</span>}
              />
            </div>
          ) : (
            <>
              <div className="text-center mb-4">
                <Text className="!text-white/90 text-lg">{cityHeader}</Text>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {forecast.map((item) => (
                  <WeatherCard key={item.dt} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
