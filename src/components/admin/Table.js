export function Table({ head, children }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-100">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
          <tr>
            {head.map((h, i) => (
              <th key={i} className={`px-4 py-3 font-semibold ${i === head.length - 1 ? "text-right" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">{children}</tbody>
      </table>
    </div>
  );
}

export function Td({ children, className = "" }) {
  return <td className={`px-4 py-3 align-middle text-slate-700 ${className}`}>{children}</td>;
}

export function RowActions({ children }) {
  return <div className="flex justify-end gap-1">{children}</div>;
}

export function IconButton({ icon: Icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`rounded-lg p-2 transition ${danger ? "text-slate-400 hover:bg-red-50 hover:text-red-600" : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"}`}
    >
      <Icon size={16} />
    </button>
  );
}
