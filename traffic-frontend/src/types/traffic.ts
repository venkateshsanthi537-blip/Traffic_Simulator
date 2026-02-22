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