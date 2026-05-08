import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Record = (props) => (
  <tr className="transition hover:bg-slate-50">
    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
      {props.record.name}
    </td>
    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
      {props.record.position}
    </td>
    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
      {props.record.level}
    </td>
    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
      <div className="flex flex-wrap gap-2">
        <Link
          className="inline-flex items-center rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          to={`/edit/${props.record._id}`}
        >
          Edit
        </Link>
        <button
          className="inline-flex items-center rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          type="button"
          onClick={() => {
            props.deleteRecord(props.record._id);
          }}
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
);

export default function RecordList() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    async function getRecords() {
      const response = await fetch(`http://localhost:5050/record/`);
      if (!response.ok) {
        console.error(`An error occurred: ${response.statusText}`);
        return;
      }
      const records = await response.json();
      setRecords(records);
    }
    getRecords();
  }, []);

  async function deleteRecord(id) {
    await fetch(`http://localhost:5050/record/${id}`, {
      method: "DELETE",
    });
    const newRecords = records.filter((el) => el._id !== id);
    setRecords(newRecords);
  }

  // This method will map out the records on the table
  function recordList() {
    return records.map((record) => {
      return (
        <Record
          record={record}
          deleteRecord={() => deleteRecord(record._id)}
          key={record._id}
        />
      );
    });
  }

  return (
    <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
      <div className="border-b border-slate-200 px-6 py-6">
        <h3 className="text-3xl font-semibold tracking-tight text-slate-900">Employee Records</h3>
      </div>
      <div className="overflow-x-auto px-6 pb-6 pt-4">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-[0.12em]">Name</th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-[0.12em]">Position</th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-[0.12em]">Level</th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-[0.12em]">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {recordList()}
          </tbody>
        </table>
      </div>
      {records.length === 0 && (
        <div className="border-t border-slate-200 px-6 py-8 text-center text-slate-500">
          No employee records yet. <Link to="/create" className="font-semibold text-slate-900 hover:text-slate-700">Create one now</Link>.
        </div>
      )}
    </div>
  );
}