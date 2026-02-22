import { useEffect, useState } from "react";
import axios from "axios";

export interface TrafficData {
  north: number;
  south: number;
  east: number;
  west: number;
  ns_signal: "GREEN" | "RED";
  ew_signal: "GREEN" | "RED";
  ns_timer: number;
  ew_timer: number;
}

const API_URL = "http://localhost:8000/traffic";

export const useTraffic = () => {
  const [traffic, setTraffic] = useState<TrafficData | null>(null);

  useEffect(() => {
    const fetchTraffic = async () => {
      try {
        const response = await axios.get<TrafficData>(API_URL);
        setTraffic(response.data);
      } catch (error) {
        console.error("Error fetching traffic:", error);
      }
    };

    fetchTraffic();
    const interval = setInterval(fetchTraffic, 2000);

    return () => clearInterval(interval);
  }, []);

  return traffic;
};