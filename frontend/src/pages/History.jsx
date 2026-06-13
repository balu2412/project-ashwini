import React, { useState, useEffect, useCallback } from 'react';
import { Trash2, RefreshCw, FileText, Pill, Search, Filter, AlertTriangle, Clock } from 'lucide-react';
import CriticalityBadge from '../components/CriticalityBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { getHistory, deleteAnalysis, clearAllHistory } from '../utils/api';

const HistoryItem = ({ item, onDelete }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteAnalysis(item._id);
      onDelete(item._id);
    } catch {
      setDeleting(false);
    }
  };

  const REPORT_ICONS = { report: FileText, prescription: Pill };
  const Icon = REPORT_ICONS[item.analysisType] || FileText;

  return (
    <div className="ashwini-card flex items-start gap-4 hover:border-ashwini-primary/30 transition-colors">
      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        item.analysisType === 'report'
          ? 'bg-ashwini-secondary/10 text-ashwini-secondary'
          : 'bg-purple-500/10 text-purple-400'
      }`}>
        <Icon size={18} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-medium text-ashwini-text truncate">{item.filename}</p>
            <p className="text-xs text-ashwini-subtle mt-0.5 flex items-center gap-1.5">
              <span className="capitalize">{item.analysisType}</span>
              {item.reportType && item.reportType !== 'Other' && (
                <><span>·</span><span>{item.reportType}</span></>
              )}
              <span>·</span>
              <Clock size={10} />
              <span>{new Date(item.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'short', year: 'numeric'
              })}</span>
            </p>
          </div>
          <CriticalityBadge level={item.criticality || 'Low'} />
        </div>
        {item.summary && (
          <p className="text-sm text-ashwini-muted mt-2 line-clamp-2 leading-relaxed">
            {item.summary}
          </p>
        )}
      </div>

      {/* Delete */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="btn-danger shrink-0 px-2.5 py-2"
        title="Delete this analysis"
      >
        <Trash2 size={14} className={deleting ? 'animate-spin' : ''} />
      </button>
    </div>
  );
};

const History = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [clearing, setClearing] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  const fetchHistory = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 20 };
      if (filter !== 'all') params.type = filter;
      const res = await getHistory(params);
      setItems(res.data || []);
      setPagination(res.pagination || {});
    } catch (err) {
      setError(err.message || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchHistory(1); }, [fetchHistory]);

  const handleDelete = (id) => setItems((prev) => prev.filter((i) => i._id !== id));

  const handleClearAll = async () => {
    if (!window.confirm('Clear ALL analysis history? This cannot be undone.')) return;
    setClearing(true);
    try {
      await clearAllHistory();
      setItems([]);
      setPagination({ total: 0, page: 1, pages: 1 });
    } catch (err) {
      setError(err.message);
    } finally {
      setClearing(false);
    }
  };

  const filtered = items.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.filename?.toLowerCase().includes(q) ||
      item.summary?.toLowerCase().includes(q) ||
      item.reportType?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ashwini-subtle" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename or summary…"
            className="ashwini-input pl-8 py-2 text-sm"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-1 bg-ashwini-surface border border-ashwini-border rounded-lg p-1">
          <Filter size={12} className="text-ashwini-subtle ml-1.5" />
          {['all', 'report', 'prescription'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
                filter === f
                  ? 'bg-ashwini-primary text-ashwini-bg'
                  : 'text-ashwini-muted hover:text-ashwini-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Refresh */}
        <button onClick={() => fetchHistory(1)} className="btn-secondary py-2 px-3" title="Refresh">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>

        {/* Clear all */}
        {items.length > 0 && (
          <button onClick={handleClearAll} disabled={clearing} className="btn-danger py-2 px-3">
            <Trash2 size={14} />
            {clearing ? 'Clearing…' : 'Clear All'}
          </button>
        )}
      </div>

      {/* Stats row */}
      <div className="flex gap-4 text-sm text-ashwini-subtle">
        <span><span className="font-semibold text-ashwini-text">{pagination.total || 0}</span> total analyses</span>
        <span><span className="font-semibold text-ashwini-text">{filtered.length}</span> shown</span>
        {search && <span>· filtered by "{search}"</span>}
      </div>

      {/* Error */}
      {error && (
        <div className="alert-medium flex items-center gap-2 text-amber-300 text-sm">
          <AlertTriangle size={14} /> {error}
        </div>
      )}

      {/* List */}
      {loading ? (
        <LoadingSpinner message="Loading history…" />
      ) : filtered.length === 0 ? (
        <div className="ashwini-card flex flex-col items-center justify-center py-16 gap-3 text-center">
          <Clock size={40} className="text-ashwini-subtle" />
          <h3 className="font-display font-semibold text-ashwini-text">
            {search ? 'No matching results' : 'No history yet'}
          </h3>
          <p className="text-ashwini-muted text-sm max-w-xs">
            {search
              ? 'Try a different search term or clear the filter.'
              : 'Analyze a medical report or prescription to get started.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <HistoryItem key={item._id} item={item} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 pt-2">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => fetchHistory(p)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                p === pagination.page
                  ? 'bg-ashwini-primary text-ashwini-bg'
                  : 'bg-ashwini-surface border border-ashwini-border text-ashwini-muted hover:border-ashwini-primary'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
