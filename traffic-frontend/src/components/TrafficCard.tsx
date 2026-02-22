interface Props {
  direction: string;
  value: number;
}

const TrafficCard = ({ direction, value }: Props) => {
  return (
    <div className="bg-gray-800 px-4 py-2 rounded-lg shadow-md text-center">
      <p className="text-sm text-gray-400">{direction}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
};

export default TrafficCard;