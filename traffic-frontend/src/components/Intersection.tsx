import TrafficSignal from "./TrafficSignal";
import TrafficCard from "./TrafficCard";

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

interface Props {
  traffic: TrafficData;
}

const Intersection = ({ traffic }: Props) => {
  return (
    <div className="relative w-[500px] h-[500px]">
      {/* Vertical Road */}
      <div className="absolute bg-gray-700 w-32 h-full left-1/2 -translate-x-1/2" />

      {/* Horizontal Road */}
      <div className="absolute bg-gray-700 h-32 w-full top-1/2 -translate-y-1/2" />

      {/* Signals */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <TrafficSignal color={traffic.ns_signal} timer={traffic.ns_timer} />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <TrafficSignal color={traffic.ns_signal} timer={traffic.ns_timer} />
      </div>

      <div className="absolute left-4 top-1/2 -translate-y-1/2">
        <TrafficSignal color={traffic.ew_signal} timer={traffic.ew_timer} />
      </div>

      <div className="absolute right-4 top-1/2 -translate-y-1/2">
        <TrafficSignal color={traffic.ew_signal} timer={traffic.ew_timer} />
      </div>

      {/* Traffic Values */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2">
        <TrafficCard direction="North" value={traffic.north} />
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
        <TrafficCard direction="South" value={traffic.south} />
      </div>

      <div className="absolute left-20 top-1/2 -translate-y-1/2">
        <TrafficCard direction="West" value={traffic.west} />
      </div>

      <div className="absolute right-20 top-1/2 -translate-y-1/2">
        <TrafficCard direction="East" value={traffic.east} />
      </div>
    </div>
  );
};

export default Intersection;