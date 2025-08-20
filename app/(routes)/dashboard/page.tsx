import React from "react";
import HistoryList from "./_components/HistoryList";
import DoctorAgentList from "./_components/DoctorAgentList";
import AddSessionDialog from "./_components/AddSessionDialog";

function Dashboard() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-2xl">My Dashboard</h2>
        <AddSessionDialog />
      </div>
      <HistoryList />
      <DoctorAgentList />
    </div>
  );
}

export default Dashboard;
