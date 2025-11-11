// import React, { useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const logData = {
//   "10:20:01:00000": "202.456",
//   "10:20:02:00000": "203.121",
//   "10:20:03:00000": "203.978",
//   "10:20:04:00000": "204.553",
//   "10:20:05:00000": "205.214",
//   "10:20:06:00000": "205.689",
//   "10:20:07:00000": "206.332",
//   "10:20:08:00000": "206.781",
//   "10:20:09:00000": "207.415",
//   "10:20:10:00000": "207.983",
//   "10:20:11:00000": "208.427",
//   "10:20:12:00000": "208.989",
//   "10:20:13:00000": "209.421",
//   "10:20:14:00000": "209.873",
//   "10:20:15:00000": "210.344",
//   "10:20:16:00000": "210.777",
//   "10:20:17:00000": "211.299",
//   "10:20:18:00000": "211.741",
//   "10:20:19:00000": "212.174",
//   "10:20:20:00000": "212.688",
//   "10:20:21:00000": "213.126",
//   "10:20:22:00000": "213.541",
//   "10:20:23:00000": "214.067",
//   "10:20:24:00000": "214.589",
//   "10:20:25:00000": "215.012",
//   "10:20:26:00000": "215.434",
//   "10:20:27:00000": "215.931",
//   "10:20:28:00000": "216.455",
//   "10:20:29:00000": "216.822",
//   "10:20:30:00000": "217.224",
//   "10:20:31:00000": "217.688",
//   "10:20:32:00000": "218.129",
//   "10:20:33:00000": "218.572",
//   "10:20:34:00000": "218.911",
//   "10:20:35:00000": "219.331",
//   "10:20:36:00000": "219.754",
//   "10:20:37:00000": "220.165",
//   "10:20:38:00000": "220.478",
//   "10:20:39:00000": "220.922",
//   "10:20:40:00000": "221.301",
//   "10:20:41:00000": "221.752",
//   "10:20:42:00000": "222.199",
//   "10:20:43:00000": "222.625",
//   "10:20:44:00000": "222.974",
//   "10:20:45:00000": "223.415",
//   "10:20:46:00000": "223.851",
//   "10:20:47:00000": "224.196",
//   "10:20:48:00000": "224.543",
//   "10:20:49:00000": "224.897",
//   "10:20:50:00000": "225.321"
// };

// function App() {
//   const [showGraph, setShowGraph] = useState(false);

//   // Convert logData object → array (Recharts requires an array)
//   const dataArray = Object.keys(logData).map((time) => ({
//     time,
//     value: parseFloat(logData[time]),
//   }));

//   return (
//     <div style={{ textAlign: "center", padding: "30px" }}>
//       <h2>📊 Sensor Data Plot</h2>

//       <button
//         onClick={() => setShowGraph(true)}
//         style={{
//           backgroundColor: "#007bff",
//           color: "white",
//           border: "none",
//           borderRadius: "8px",
//           padding: "10px 20px",
//           cursor: "pointer",
//           fontSize: "16px",
//         }}
//       >
//         Plot Graph
//       </button>

//       {showGraph && (
//         <div style={{ width: "100%", height: 400, marginTop: "30px" }}>
//           <ResponsiveContainer>
//             <LineChart data={dataArray}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="time" angle={-45} textAnchor="end" height={70} />
//               <YAxis domain={["auto", "auto"]} />
//               <Tooltip />
//               <Line
//                 type="monotone"
//                 dataKey="value"
//                 stroke="#82ca9d"
//                 strokeWidth={2}
//                 dot={false}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

function App() {
  const [showGraph, setShowGraph] = useState(false);

  const logData = {
    "10:20:01:00000": "202.456",
    "10:20:02:00000": "203.121",
    "10:20:03:00000": "203.978",
    "10:20:04:00000": "204.553",
    "10:20:05:00000": "205.214",
    "10:20:06:00000": "205.689",
    "10:20:07:00000": "206.332",
    "10:20:08:00000": "206.781",
    "10:20:09:00000": "207.415",
    "10:20:10:00000": "207.983",
    "10:20:11:00000": "208.427",
    "10:20:12:00000": "208.989",
    "10:20:13:00000": "209.320",
    "10:20:14:00000": "209.654",
    "10:20:15:00000": "209.987",
    "10:20:16:00000": "210.301",
    "10:20:17:00000": "210.720",
    "10:20:18:00000": "210.994",
    "10:20:19:00000": "211.318",
    "10:20:20:00000": "211.721",
    "10:20:21:00000": "211.923",
    "10:20:22:00000": "212.234",
    "10:20:23:00000": "212.489",
    "10:20:24:00000": "212.823",
    "10:20:25:00000": "213.144",
    "10:20:26:00000": "213.514",
    "10:20:27:00000": "213.841",
    "10:20:28:00000": "214.102",
    "10:20:29:00000": "214.330",
    "10:20:30:00000": "214.690",
    "10:20:31:00000": "214.985",
    "10:20:32:00000": "215.242",
    "10:20:33:00000": "215.617",
    "10:20:34:00000": "215.943",
    "10:20:35:00000": "216.304",
    "10:20:36:00000": "216.519",

  };

  const data = Object.entries(logData).map(([time, value]) => ({
    time,
    value: parseFloat(value),
  }));

  return (
    <div className="container">
      <h1>📊 Sensor Data Visualization</h1>
      <button className="btn" onClick={() => setShowGraph(!showGraph)}>
        {showGraph ? "Hide Graph" : "Show Graph"}
      </button>

      {showGraph && (
        <div className="chart-box">
          <ResponsiveContainer width="80%" height={800}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f2e6e6ff" />
              <XAxis dataKey="time" tick={{ fontSize: 12 }} />
              {/* <YAxis domain={["auto", "auto"]} /> */}
             {/* <YAxis domain={[200, 250]} /> */}
             <YAxis domain={["auto", "auto"]} tickCount={10} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#d46d00ff"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default App;
