import React from "react";
import "./App.css"
import Header from "./components/header";
import { PlanTable } from "./components/PlanTable";
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Header />
      <div style={{paddingTop: "30px"}}></div>
      <div className="container">
        <Routes>
          <Route path="/" element={<PlanTable />} />
       </Routes>
      </div>
    </>
  )
}

export default App;
