import React from "react";
import Process1 from "./process1";
import Process2 from "./process2";

function Process() {
  return (
    <>
      <Process1 />
      <Process2 />
    </>
  );
}
export default Process;




// import React, { useState } from "react";
// import stage1 from "../assets/videos/stage1.mp4";

// function Process() {
//   const [error, setError] = useState("");

//   return (
//     <div style={{ padding: "100px 30px", textAlign: "center" }}>
//       <h1>Welcome to Process Page</h1>

//       <p style={{ wordBreak: "break-all" }}>Video URL: {stage1}</p>

//       <video
//         src={stage1}
//         controls
//         autoPlay
//         loop
//         muted
//         playsInline
//         style={{ width: "100%", maxWidth: 800, background: "#000", borderRadius: 12 }}
//         onError={(e) => {
//           const code = e.currentTarget.error?.code;
//           setError(
//             code === 4
//               ? "File not found or format not supported (code 4)"
//               : `Video error code: ${code}`
//           );
//         }}
//       />

//       {error && <p style={{ color: "red", marginTop: 16 }}>{error}</p>}
//     </div>
//   );
// }

// export default Process;






// function Process() {
 
//   return (
//     <div>
//       <h1>Welcome to Process Page</h1>
//     </div>
//   );
// }


// export default Process;






