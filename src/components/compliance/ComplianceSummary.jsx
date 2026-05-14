import React, { useEffect, useState } from 'react';
import * as complianceApi from "../../api/complianceApi";
import {Loader} from "../../core/registry";
const ComplianceSummary = () => {
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const data = await complianceApi.getSummary();
      setSummary(data || {});
    } catch (err) {
      console.error('Error fetching compliance summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  if (loading) {
    return <Loader message="Loading Summary..." />;
  }

  return (
   <div className="row mb-4 g-3">
  <div className="col-sm-3">
    {/* py-2 reduces the vertical height significantly */}
    <div className="card py-2 px-3 shadow-sm border-0 h-100">
      <h6 className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>All</h6>
      <h4 className="fw-bold mb-0">{summary.All ?? 0}</h4>
    </div>
  </div>

  <div className="col-sm-3">
    <div className="card py-2 px-3 shadow-sm border-0 h-100">
      <h6 className="text-warning mb-0" style={{ fontSize: '0.8rem' }}>Pending</h6>
      <h4 className="fw-bold mb-0">{summary.PENDING ?? 0}</h4>
    </div>
  </div>

  <div className="col-sm-3">
    <div className="card py-2 px-3 shadow-sm border-0 h-100">
      <h6 className="text-info mb-0" style={{ fontSize: '0.8rem' }}>In Progress</h6>
      <h4 className="fw-bold mb-0">{summary.IN_PROGRESS ?? 0}</h4>
    </div>
  </div>

  <div className="col-sm-3">
    <div className="card py-2 px-3 shadow-sm border-0 h-100">
      <h6 className="text-success mb-0" style={{ fontSize: '0.8rem' }}>Completed</h6>
      <h4 className="fw-bold mb-0">{summary.COMPLETED ?? 0}</h4>
    </div>
  </div>
</div>
  );
};

export default ComplianceSummary;