import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle } from 'lucide-react';

const Dashboard = ({ analyticsData, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="text-center p-4">
        <p className="text-gray-500">Loading analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger d-flex align-items-center gap-2 p-3">
        <AlertCircle size={20} />
        <span>{error}</span>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="text-center p-4">
        <p className="text-gray-500">No analytics data available</p>
      </div>
    );
  }

  return (
    <div className="analytics-dashboard p-4">
      <h2 className="mb-4">Analytics Dashboard</h2>
      
      {/* Display analytics summary */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Total Reports</h6>
              <h4>{analyticsData.totalReports || 0}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Generated Reports</h6>
              <h4>{analyticsData.generatedReports || 0}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Pending Reports</h6>
              <h4>{analyticsData.pendingReports || 0}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Archived Reports</h6>
              <h4>{analyticsData.archivedReports || 0}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Chart if data available */}
      {analyticsData.chartData && Array.isArray(analyticsData.chartData) && analyticsData.chartData.length > 0 && (
        <div className="card">
          <div className="card-body">
            <h6 className="card-title mb-3">Report Trends</h6>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
