import { lazy } from "react";

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Dashboard from "./features/dashboard/Dashboard";

import "./App.css";

const CaseExplorer = lazy(
  () => import("./features/case-explorer/CaseExplorer"),
);

const CaseDetails = lazy(() => import("./features/case-details/CaseDetails"));

const Analytics = lazy(() => import("./features/analytics/Analytics"));

/** Определяет маршруты приложения. */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />

          <Route path="cases" element={<CaseExplorer />} />

          <Route path="cases/:caseId" element={<CaseDetails />} />

          <Route path="analytics" element={<Analytics />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
