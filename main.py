import asyncio
import random
import time
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------
# Traffic State
# ---------------------------
traffic_data = {
    "north": 50,
    "south": 50,
    "east": 50,
    "west": 50,
    "ns_signal": "GREEN",
    "ew_signal": "RED",
    "ns_timer": 20,
    "ew_timer": 20,
}

# Signal configuration
SIGNAL_DURATION = 20  # seconds
UPDATE_INTERVAL = 2   # seconds

# Track signal timing
current_cycle_start = time.time()
ns_green = True


# ---------------------------
# Traffic Update Logic
# ---------------------------
def gradual_variation(value: int) -> int:
    """
    Adjust traffic gradually by small increments.
    Keeps value between 0 and 120.
    """
    change = random.randint(-8, 8)  # small step change
    new_value = value + change
    return max(0, min(120, new_value))


async def traffic_simulation_loop():
    global current_cycle_start, ns_green

    while True:
        # 1️⃣ Update traffic values gradually
        traffic_data["north"] = gradual_variation(traffic_data["north"])
        traffic_data["south"] = gradual_variation(traffic_data["south"])
        traffic_data["east"] = gradual_variation(traffic_data["east"])
        traffic_data["west"] = gradual_variation(traffic_data["west"])

        # 2️⃣ Handle signal switching
        elapsed = int(time.time() - current_cycle_start)

        if elapsed >= SIGNAL_DURATION:
            ns_green = not ns_green
            current_cycle_start = time.time()
            elapsed = 0

        remaining = SIGNAL_DURATION - elapsed

        if ns_green:
            traffic_data["ns_signal"] = "GREEN"
            traffic_data["ew_signal"] = "RED"
            traffic_data["ns_timer"] = remaining
            traffic_data["ew_timer"] = remaining
        else:
            traffic_data["ns_signal"] = "RED"
            traffic_data["ew_signal"] = "GREEN"
            traffic_data["ns_timer"] = remaining
            traffic_data["ew_timer"] = remaining

        await asyncio.sleep(UPDATE_INTERVAL)


# ---------------------------
# Startup Event
# ---------------------------
@app.on_event("startup")
async def startup_event():
    asyncio.create_task(traffic_simulation_loop())


# ---------------------------
# API Endpoint
# ---------------------------
@app.get("/traffic")
async def get_traffic():
    return traffic_data


# ---------------------------
# Run Server
# ---------------------------
# Run with:
# uvicorn main:app --host 0.0.0.0 --port 8000 --reload