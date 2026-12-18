'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FileX2, RefreshCw } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';

export interface CollectionColumn {
  label: string;
  key: string;
  format?: 'date' | 'currency' | 'status' | 'time';
}

interface CollectionPageProps {
  nav: any[];
  title: string;
  description: string;
  endpoint: string;
  dataKey: string;
  columns: CollectionColumn[];
  emptyMessage?: string;
}

const getValue = (record: any, path: string) =>
  path.split('.').reduce((value, key) => value?.[key], record);

const formatValue = (value: any, format?: CollectionColumn['format']) => {
  if (value === undefined || value === null || value === '') return '—';
  if (format === 'date') return new Date(value).toLocaleDateString();
  if (format === 'time') return new Date(value).toLocaleTimeString();
  if (format === 'currency') return `₹${Number(value).toLocaleString('en-IN')}`;
  if (format === 'status') {
    const normalized = String(value).toLowerCase();
    const color = ['active', 'present', 'successful', 'paid', 'published', 'answered', 'resolved', 'evaluated'].includes(normalized)
      ? 'badge-green'
      : ['pending', 'initiated', 'scheduled'].includes(normalized)
        ? 'badge-yellow'
        : 'badge-red';
    return <span className={color}>{String(value)}</span>;
  }
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
};

export default function CollectionPage({
  nav,
  title,
  description,
  endpoint,
  dataKey,
  columns,
  emptyMessage = 'No records found.',
}: CollectionPageProps) {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await api.get(endpoint);
      setRecords(response.data[dataKey] || []);
    } catch {
      setError(true);
      toast.error(`Unable to load ${title.toLowerCase()}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [endpoint]);

  return (
    <DashboardShell nav={nav} title={title}>
      <div className="mb-6">
        <h2 className="text-xl font-black text-slate-950">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      {loading ? (
        <div className="card">
          <div className="animate-pulse space-y-4">
            <div className="h-5 w-48 rounded bg-slate-200" />
            {[1, 2, 3, 4].map((item) => <div key={item} className="h-10 rounded-xl bg-slate-100" />)}
          </div>
        </div>
      ) : error ? (
        <div className="card text-center">
          <p className="text-sm text-slate-600">The data could not be loaded.</p>
          <button type="button" onClick={load} className="btn-secondary mt-4"><RefreshCw className="h-4 w-4" /> Try again</button>
        </div>
      ) : records.length === 0 ? (
        <div className="card py-14 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><FileX2 className="h-6 w-6" /></span>
          <h3 className="mt-4 font-black text-slate-900">Nothing here yet</h3>
          <p className="mt-2 text-sm text-slate-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
            <tbody>
              {records.map((record, index) => (
                <tr key={record._id || index}>
                  {columns.map((column) => <td key={column.key}>{formatValue(getValue(record, column.key), column.format)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}
