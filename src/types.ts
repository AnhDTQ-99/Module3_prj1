export interface WeatherEntry {
    dt: number;
    dt_txt: string;
    main: { temp: number };
    weather: { description: string; icon: string }[];
}

export interface ForecastResponse {
    cod: string;
    message: number;
    cnt: number;
    list: WeatherEntry[];
    city: {
        id: number;
        name: string;
        country: string;
        timezone: number;
    };
}
