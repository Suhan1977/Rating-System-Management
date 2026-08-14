import React from 'react';
import './DataTable.css';

const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No record data available.',
  onRowClick
}) => {
  return (
    <div className="data-table-container">
      <table className="custom-data-table">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th
                key={col.key || col.accessor || index}
                style={col.style}
                className={col.className || ''}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="table-state-cell">
                <div className="table-spinner-wrapper">
                  <span className="spinner"></span> Loading data...
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="table-state-cell">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row.id || row._id || rowIndex}
                onClick={() => onRowClick && onRowClick(row)}
                className={onRowClick ? 'clickable-row' : ''}
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={col.key || col.accessor || colIndex}
                    className={col.className || ''}
                  >
                    {col.render
                      ? col.render(row, rowIndex)
                      : col.accessor
                      ? row[col.accessor] ?? '—'
                      : null}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;