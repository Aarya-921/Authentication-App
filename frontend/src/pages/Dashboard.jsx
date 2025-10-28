import React from "react";

const Dashboard = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-[1400px] flex flex-col items-center bg-white shadow-lg rounded-xl p-10">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Welcome, {currentUser?.username || "User"}!
        </h1>
        <p className="text-gray-700 text-lg text-center max-w-2xl">
          This is your dashboard. You can add your app content here. Use this
          space to manage your tasks, view statistics, or explore features.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
