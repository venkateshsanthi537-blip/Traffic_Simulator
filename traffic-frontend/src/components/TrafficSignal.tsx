interface Props {
  color: "GREEN" | "RED";
  timer: number;
}

const TrafficSignal = ({ color, timer }: Props) => {
  const isGreen = color === "GREEN";

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-12 h-12 rounded-full transition-all duration-500 ${
          isGreen
            ? "bg-green-500 shadow-[0_0_25px_#22c55e]"
            : "bg-red-500 shadow-[0_0_25px_#ef4444]"
        }`}
      />
      <span className="text-sm text-gray-300">{timer}s</span>
    </div>
  );
};

export default TrafficSignal;