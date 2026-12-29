import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Dashboard from "./features/dashboard/Dashboard";
import CaseExplorer from "./features/case-explorer/CaseExplorer";
import CaseDetails from "./features/case-details/CaseDetails";
import Analytics from "./features/analytics/Analytics";

import "./App.css";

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
