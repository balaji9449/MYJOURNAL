import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import EntryEditor from "./pages/EntryEditor";
import MoodBoard from "./pages/MoodBoard";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import ViewEntry from "./pages/ViewEntry";
import MoodAnalytics from "./pages/MoodAnalytics";

const queryClient = new QueryClient();

export default function App() {
  const location = useLocation();
  const isAuthPage = ["/", "/signup"].includes(location.pathname);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen bg-[#0f111a]">
        {/* Sidebar only for authenticated pages */}
        {!isAuthPage && <Sidebar />}
        <main className={!isAuthPage ? "flex-1 ml-72 p-8" : "w-full"}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/analytics" element={<MoodAnalytics />} />
            <Route path="/editor" element={<EntryEditor />} />
            <Route path="/entry/:entry_id" element={<ViewEntry />} />
            <Route path="/moodboard" element={<MoodBoard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </QueryClientProvider>
  );
}
