import React from "react";

export default function DashboardPage() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Dashboard</h4>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Welcome</h6>
              <p className="card-text">
                This is a small React SPA skeleton for your iSUM admin.
                Plug in your own APIs and pages.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Next steps</h6>
              <ul className="small mb-0">
                <li>Configure API URLs in <code>core/apiClient.js</code>.</li>
                <li>Map your login response in <code>api/authApi.js</code>.</li>
                <li>Adjust Customers API in <code>api/customersApi.js</code>.</li>
                <li>Add more pages in <code>src/pages</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
