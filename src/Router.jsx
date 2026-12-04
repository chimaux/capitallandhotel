
import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./screens/home/Home";
import Jobs from "./screens/jobs/Jobs";
import Layout from "./components/layout/Layout";

export const Router = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      <Route
        path="/jobs"
        element={
        
            <Jobs />
         
        }
      />
    </Routes>
  );
};

export default Router;
