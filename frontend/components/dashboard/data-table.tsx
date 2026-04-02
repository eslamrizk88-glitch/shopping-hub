'use client';

import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

export function DataTable({ rows }: { rows: Record<string, string | number>[] }) {
  const columnDefs = Object.keys(rows[0] || {}).map((field) => ({ field, sortable: true, filter: true, floatingFilter: true }));
  return (
    <section className="glass rounded-2xl p-4">
      <h3 className="mb-4 text-lg font-semibold">Detailed Analytical Table</h3>
      <div className="ag-theme-quartz dark:ag-theme-quartz-dark" style={{ height: 420 }}>
        <AgGridReact rowData={rows} columnDefs={columnDefs} pagination paginationPageSize={25} />
      </div>
    </section>
  );
}
