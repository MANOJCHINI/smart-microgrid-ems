import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = ({ children, activeTab, setActiveTab, pageTitle, subtitle, onRefresh, isRefreshing, onLogout, operatorUser }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Fixed Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={onLogout}
        operatorUser={operatorUser}
      />

      {/* Main Content Container */}
      <div className="flex-1 ml-64 flex flex-col min-w-0">
        <Navbar
          pageTitle={pageTitle}
          subtitle={subtitle}
          onRefresh={onRefresh}
          isRefreshing={isRefreshing}
          operatorUser={operatorUser}
        />

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
