import React, { useState } from "react";
import "./App.css";

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <rect width="96" height="96" rx="22" fill="#0B3B6E" />
  <circle cx="48" cy="34" r="16" fill="#93C5FD" />
  <path d="M18 80c2-16 14-24 30-24s28 8 30 24" fill="#60A5FA" />
</svg>
`)}`;

function App() {
  const [showModal, setShowModal] = useState(false);

  const [data, setData] = useState({
    name: "Sales Data",
    records: "1000",
    metric: "85",
    owner: "Analytics Team",
    category: "Revenue",
    refreshInterval: "Daily",
    avatar: DEFAULT_AVATAR,
  });

  const [formData, setFormData] = useState({
    name: "",
    records: "",
    metric: "",
    owner: "",
    category: "",
    refreshInterval: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.records || !formData.metric || !formData.owner || !formData.category || !formData.refreshInterval) {
      alert("Fill required fields");
      return;
    }

    if (isNaN(formData.records) || isNaN(formData.metric)) {
      alert("Enter valid numbers");
      return;
    }

    setData({
      ...formData,
      avatar: DEFAULT_AVATAR,
    });

    setShowModal(false);

    setFormData({
      name: "",
      records: "",
      metric: "",
      owner: "",
      category: "",
      refreshInterval: "",
    });
  };

  return (
    <div className="app-shell">
      <div className="dataset-card">
        <div className="dataset-header">
          <img src={data.avatar} alt="Default avatar" />
          <div>
            <p className="eyebrow">Dataset Overview</p>
            <h2>{data.name}</h2>
          </div>
        </div>

        <div className="stats-grid">
          <div>
            <p>Total Records</p>
            <h3>{Number(data.records).toLocaleString()}</h3>
          </div>

          <div>
            <p>Key Metric</p>
            <h3>{data.metric}%</h3>
          </div>
        </div>

        <div className="meta-grid">
          <div>
            <span>Owner</span>
            <strong>{data.owner}</strong>
          </div>
          <div>
            <span>Category</span>
            <strong>{data.category}</strong>
          </div>
          <div>
            <span>Refresh</span>
            <strong>{data.refreshInterval}</strong>
          </div>
        </div>

        <button className="primary-btn" onClick={() => setShowModal(true)}>
          Update Dataset
        </button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-card">
            <h3>Dataset Info</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Dataset Name"
                value={formData.name}
                onChange={handleChange}
              />

              <input
                type="number"
                name="records"
                placeholder="Total Records"
                value={formData.records}
                onChange={handleChange}
              />

              <input
                type="number"
                name="metric"
                placeholder="Key Metric (%)"
                value={formData.metric}
                onChange={handleChange}
              />

              <input
                type="text"
                name="owner"
                placeholder="Dataset Owner"
                value={formData.owner}
                onChange={handleChange}
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
              />

              <select
                name="refreshInterval"
                value={formData.refreshInterval}
                onChange={handleChange}
              >
                <option value="">Refresh Interval</option>
                <option value="Hourly">Hourly</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>

              <div className="actions">
                <button className="primary-btn" type="submit">Save</button>
                <button className="ghost-btn" type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;