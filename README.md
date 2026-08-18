# Smart Passenger Journey Assistant (SIH Hackathon - Review 1)

An intelligent multimodal passenger journey planning system that helps commuters make better travel decisions when disruptions occur.

---

## 🚀 Core Novelty & Architecture

Instead of only finding a route, the system evaluates possible journeys using travel time, disruption information, historical delay risk, cost, transfers, and passenger preferences, and recommends the route with the best overall travel outcome.

### Key Technical Pipeline

```
USER INPUT (Origin, Destination, Deadline, Priority)
   ↓
TRANSPORT DATASET (Trains, Buses, Metro schedules & costs)
   ↓
DISRUPTION SIMULATOR (Live delay injection: Train +40 min)
   ↓
RISK ESTIMATION ENGINE (Historical probability + current delay + deadline risk)
   ↓
ROUTE GENERATION (Multimodal candidate options)
   ↓
RISK-AWARE ROUTE RANKING (Utility score weighted by user priority)
   ↓
PERSONALISED RECOMMENDATION & EXPLANATION
   ↓
MAP VISUALIZATION (Leaflet + OpenStreetMap)
```

---

## 🛠️ Tech Stack

- **Frontend Framework**: React + TypeScript + Vite
- **Styling**: Tailwind CSS (Modern dark mode, glassmorphism, responsive cards)
- **Icons**: Lucide React (`lucide-react`)
- **Interactive Map**: Leaflet + OpenStreetMap (`leaflet`, `react-leaflet`)
- **Data Engine**: Local JSON/TypeScript structured dataset (Chennai → Vellore Corridor)

---

## 🌟 Key Features

1. **Journey Planner**: Configure origin, destination, arrival deadline, and travel priority (*Fastest, Cheapest, Least Walking, Fewest Transfers, Most Reliable*).
2. **Interactive Leaflet Map**: Displays origin, destination, intermediate stations, route polylines (emerald for recommended, cyan for alternatives), and pulsing red alert pins for disrupted segments.
3. **Dynamic Disruption Simulator**: Inject train delays (`+40m`, `+60m`) or signal failures to witness real-time algorithmic recalculation and recommendation switching to highway bus bypasses.
4. **Transparent Risk Score**: Explains historical failure probability, active delays, and deadline risks (`LOW`, `MEDIUM`, `HIGH`).
5. **AI Assistant**: Context-aware chatbot answering questions like *"Why did the recommendation change?"* or *"What is the cheapest route?"* using live engine metrics.
6. **Review-1 10-Step Demo Wizard**: Interactive top bar for smooth hackathon judge demonstrations.

---

## 💻 Local Development Setup

1. **Clone Repository**:
   ```bash
   git clone https://github.com/Rohith181106/SIH_HACKATHON_93.git
   cd SIH_HACKATHON_93
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 🎓 Review-1 Demonstration Scenario

1. Select **Chennai → Vellore**, **Arrive by 10:00 AM**, **Priority: Fastest**.
2. Click **Find My Journey**. System recommends **Brindavan Express Train (T101)**.
3. Click **[ Simulate Train Delay (+40 min) ]**.
4. System automatically detects deadline breach, elevates train risk to `HIGH`, updates map, and switches top pick to **TNSTC Deluxe Bus (B201)**!
5. Open **AI Assistant** and ask *"Why did the recommendation change?"*.
6. Switch priority to **Cheapest** to observe instant re-ranking to economy shuttle options.
