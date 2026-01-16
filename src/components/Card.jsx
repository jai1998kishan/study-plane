import { useState } from "react";

export default function Card({ data }) {
  const [selectedPriority, setSelectedPriority] = useState("All");

  const priorityColor = {
    Low: "badge-success",
    Medium: "badge-warning",
    High: "badge-error",
  };

  const filteredData =
    selectedPriority === "All"
      ? data
      : data.filter((item) => item.priority === selectedPriority);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Study Plan</h1>

      <div className="mb-6 mx-10">
        <select
          className="select select-bordered w-full max-w-xs"
          value={selectedPriority}
          onChange={(e) => setSelectedPriority(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-10">
        {filteredData.map((item, index) => (
          <div key={index} className="card bg-base-100 shadow-sm">
            <figure>
              <img src="images/p1.avif" alt={item.title} />
            </figure>

            <div className="card-body">
              <h2 className="card-title flex flex-wrap gap-2">
                {item.title}

                {item.duration && (
                  <span className="badge badge-secondary">{item.duration}</span>
                )}

                {item.priority && (
                  <span className={`badge ${priorityColor[item.priority]}`}>
                    {item.priority.toUpperCase()}
                  </span>
                )}
              </h2>

              <p>{item.subject}</p>

              {item.progress !== undefined && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <progress
                    className="progress progress-primary w-full"
                    value={item.progress}
                    max="100"
                  ></progress>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
