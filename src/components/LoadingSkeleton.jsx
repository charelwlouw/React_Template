export function TableSkeleton({ rows = 5, columns = 5 }) {
  return (
    <div className="table-responsive">
      <table className="table table-sm table-striped">
        <thead className="table-light">
          <tr>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i}>
                <div className="skeleton skeleton-text" style={{ width: "80%" }}></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex}>
                  <div className="skeleton skeleton-text"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="skeleton skeleton-text mb-2" style={{ width: "60%" }}></div>
        <div className="skeleton skeleton-text mb-2"></div>
        <div className="skeleton skeleton-text" style={{ width: "80%" }}></div>
      </div>
    </div>
  );
}
