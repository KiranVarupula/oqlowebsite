
import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import Main1 from "./components/main1";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Process from "./pages/Process";
import Contact from "./pages/Contact";
import Blogs from "./pages/Blogs";

import Basic from "./pages/Services/Basic";
import Pro from "./pages/Services/Pro";
import Custom from "./pages/Services/Custom";

import Construction from "./pages/Sectors/Construction";
import Agriculture from "./pages/Sectors/Agriculture";
import Mining from "./pages/Sectors/Mining";
import UrbanPlanning from "./pages/Sectors/UrbanPlanning";
import Infrastructure from "./pages/Sectors/Infrastructure";
import CorridorMapping from "./pages/Sectors/CorridorMapping";

import About from "./pages/About/About";
import Employees from "./pages/About/Employees";

import "./App.css";

function WebsiteLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>

      {/* Future development purpose */}
      {/* <Route path="/" element={<Main1 />} /> */}

      <Route element={<WebsiteLayout />}>

        {/* Main pages */}

        <Route path="/" element={<Home />} />
        <Route path="/process" element={<Process />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />

        {/* Services */}

        <Route path="/services/basic" element={<Basic />} />
        <Route path="/services/pro" element={<Pro />} />
        <Route path="/services/custom" element={<Custom />} />

        {/* Sectors */}

        <Route
          path="/sectors/construction"
          element={<Construction />}
        />

        <Route
          path="/sectors/agriculture"
          element={<Agriculture />}
        />

        <Route
          path="/sectors/mining"
          element={<Mining />}
        />

        <Route
          path="/sectors/urban-planning"
          element={<UrbanPlanning />}
        />

        <Route
          path="/sectors/infrastructure"
          element={<Infrastructure />}
        />

        <Route
          path="/sectors/corridor-mapping"
          element={<CorridorMapping />}
        />

        {/* About */}

        <Route path="/about" element={<About />} />
        {/* <Route path="/about/employees" element={<Employees />} /> */}

        {/* 404 */}

        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />

      </Route>
    </Routes>
  );
}

export default App;



// import React from "react";
// import { Routes, Route, Outlet } from "react-router-dom";

// import Main1 from "./components/main1";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./pages/Home";
// import Process from "./pages/Process";
// import Contact from "./pages/Contact";
// import Blogs from "./pages/Blogs";

// import Basic from "./pages/Services/Basic";
// import Pro from "./pages/Services/Pro";
// import Custom from "./pages/Services/Custom";

// import Construction from "./pages/Sectors/Construction";
// import Agriculture from "./pages/Sectors/Agriculture";
// import Mining from "./pages/Sectors/Mining";
// import UrbanPlanning from "./pages/Sectors/UrbanPlanning";

// import About from "./pages/About/About";
// import Employees from "./pages/About/Employees";

// import "./App.css";

// function WebsiteLayout() {
//   return (
//     <>
//       <Navbar />

//       <main>
//         <Outlet />
//       </main>

//       <Footer />
//     </>
//   );
// }

// function App() {
//   return (
//     <Routes>
//       {/* <Route path="/" element={<Main1 />} />    this code is for future development purpose. if you need any development, use this .jsx file*/}

//       <Route element={<WebsiteLayout />}>
//         <Route path="/" element={<Home />} />

//         <Route path="/process" element={<Process />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/blogs" element={<Blogs />} />

//         <Route path="/services/basic" element={<Basic />} />
//         <Route path="/services/pro" element={<Pro />} />
//         <Route path="/services/custom" element={<Custom />} />

//         <Route path="/sectors/construction" element={<Construction />} />
//         <Route path="/sectors/agriculture" element={<Agriculture />} />
//         <Route path="/sectors/mining" element={<Mining />} />
//         <Route path="/sectors/urban-planning" element={<UrbanPlanning />} />

//         <Route path="/about" element={<About />} />
//         <Route path="/about/employees" element={<Employees />} />

//         <Route path="*" element={<h1>404 - Page Not Found</h1>} />
//       </Route>
//     </Routes>
//   );
// }

// export default App;
