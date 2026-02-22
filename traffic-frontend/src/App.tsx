import { useTraffic } from "./hooks/useTraffic";
import Intersection from "./components/Intersection";

function App() {
  const traffic = useTraffic();

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6 bg-gray-950 text-white">
      <h1 className="text-3xl font-bold text-green-400">
        Real-Time Traffic Intersection
      </h1>

      {traffic ? (
        <Intersection traffic={traffic} />
      ) : (
        <p className="text-gray-400">Loading traffic data...</p>
      )}
    </div>
  );
}

export default App;