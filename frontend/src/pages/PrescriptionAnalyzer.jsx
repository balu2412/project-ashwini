import React, { useState } from 'react';
import { Pill, Zap, AlertTriangle, Info, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import DragDropUpload from '../components/DragDropUpload';
import LoadingSpinner from '../components/LoadingSpinner';
import CriticalityBadge, { CriticalityCard } from '../components/CriticalityBadge';
import { analyzePrescription } from '../utils/api';

const MedicineCard = ({ med, index }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`ashwini-card transition-all ${
      med.riskLevel === 'High' ? 'border-red-500/30' :
      med.riskLevel === 'Medium' ? 'border-amber-500/30' : ''
    }`}>
      <div
        className="flex items-start justify-between cursor-pointer"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-ashwini-primary/10 border border-ashwini-primary/20
                          flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-ashwini-primary">
            {index + 1}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-ashwini-text">{med.name}</p>
              <CriticalityBadge level={med.riskLevel} />
            </div>
            <p className="text-sm text-ashwini-muted mt-0.5">
              {med.dosage} · {med.frequency}
              {med.duration && ` · ${med.duration}`}
            </p>
          </div>
        </div>
        {expanded ? <ChevronUp size={16} className="text-ashwini-subtle shrink-0" /> :
                    <ChevronDown size={16} className="text-ashwini-subtle shrink-0" />}
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-ashwini-border space-y-4 animate-fade-in">
          {med.instructions && (
            <div>
              <p className="text-xs text-ashwini-subtle font-semibold uppercase tracking-wider mb-1">Instructions</p>
              <p className="text-sm text-ashwini-muted">{med.instructions}</p>
            </div>
          )}
          {med.warnings?.length > 0 && (
            <div>
              <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1">
                <AlertTriangle size={11} /> Warnings
              </p>
              {med.warnings.map((w, i) => (
                <p key={i} className="text-sm text-red-300 flex items-start gap-1.5">
                  <span className="shrink-0 mt-0.5">•</span>{w}
                </p>
              ))}
            </div>
          )}
          {med.alternatives?.length > 0 && (
            <div>
              <p className="text-xs text-ashwini-subtle font-semibold uppercase tracking-wider mb-2 flex items-center gap-1">
                <RefreshCw size={11} /> Common Alternatives
              </p>
              <div className="flex flex-wrap gap-2">
                {med.alternatives.map((alt, i) => (
                  <span key={i} className="px-2.5 py-1 bg-ashwini-bg border border-ashwini-border
                                           rounded-full text-xs text-ashwini-muted">
                    {alt}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const PrescriptionAnalyzer = () => {
  const [inputMode, setInputMode] = useState('image');
  const [imageFile, setImageFile] = useState(null);
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (inputMode === 'image' && !imageFile) {
      setError('Please upload a prescription image.');
      return;
    }
    if (inputMode === 'text' && !textContent.trim()) {
      setError('Please enter prescription text.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      if (inputMode === 'image' && imageFile) {
        formData.append('prescriptionImage', imageFile);
      } else {
        formData.append('textContent', textContent);
      }
      const response = await analyzePrescription(formData);
      setResult(response.data);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const hasContent = inputMode === 'image' ? !!imageFile : !!textContent.trim();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Config */}
        <div className="ashwini-card space-y-5">
          <h3 className="font-display font-semibold text-ashwini-text flex items-center gap-2">
            <Pill size={18} className="text-ashwini-primary" /> Configure
          </h3>

          <div>
            <label className="section-label">Input Method</label>
            <div className="flex bg-ashwini-bg rounded-lg p-1 border border-ashwini-border">
              {['image', 'text'].map((m) => (
                <button
                  key={m}
                  onClick={() => setInputMode(m)}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                    inputMode === m
                      ? 'bg-ashwini-primary text-ashwini-bg'
                      : 'text-ashwini-muted hover:text-ashwini-text'
                  }`}
                >
                  {m === 'image' ? '📷 Image Upload' : '✍️ Text Input'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 p-3 bg-ashwini-bg border border-ashwini-border/50 rounded-lg">
            <Info size={14} className="text-ashwini-primary shrink-0 mt-0.5" />
            <p className="text-xs text-ashwini-muted">
              Upload a photo of your prescription or type it out. The AI will extract all medicines,
              dosages, and flag any potential risks or unusually high doses.
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!hasContent || loading}
            className="btn-primary w-full justify-center"
          >
            <Zap size={16} />
            {loading ? 'Analyzing…' : 'Analyze Prescription'}
          </button>

          {error && (
            <p className="text-sm text-red-400 flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </p>
          )}
        </div>

        {/* Upload */}
        <div className="ashwini-card space-y-4">
          <h3 className="font-display font-semibold text-ashwini-text">
            {inputMode === 'image' ? 'Upload Prescription' : 'Enter Prescription Text'}
          </h3>
          {inputMode === 'image' ? (
            <DragDropUpload onFile={setImageFile} label="Upload Prescription Image" />
          ) : (
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="ashwini-textarea h-64"
              placeholder={`Paste prescription text here…\n\nExample:\nDr. Priya Sharma\nDate: 12/06/2025\n\n1. Amoxicillin 500mg - 1 tab TDS x 7 days\n2. Paracetamol 650mg - SOS for fever\n3. Pantoprazole 40mg - 1 tab OD before breakfast`}
            />
          )}
        </div>
      </div>

      {loading && (
        <div className="ashwini-card">
          <LoadingSpinner message="Extracting prescription details…" />
        </div>
      )}

      {result && !loading && (
        <div className="space-y-4 animate-slide-up">
          <CriticalityCard level={result.overallRisk} reason="Based on the medicines and dosages in this prescription." />

          {/* Prescription header */}
          <div className="ashwini-card">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="section-label">Doctor</p>
                <p className="text-ashwini-text font-medium">{result.doctorName || 'Not specified'}</p>
              </div>
              <div>
                <p className="section-label">Date</p>
                <p className="text-ashwini-text font-medium">{result.date || 'Not specified'}</p>
              </div>
              <div>
                <p className="section-label">Total Medicines</p>
                <p className="text-ashwini-text font-medium">{result.medicines?.length || 0}</p>
              </div>
            </div>
            {result.summary && (
              <>
                <div className="divider" />
                <p className="text-ashwini-muted text-sm">{result.summary}</p>
              </>
            )}
          </div>

          {/* Medicines */}
          {result.medicines?.length > 0 && (
            <div>
              <p className="section-label">Medicines ({result.medicines.length})</p>
              <div className="space-y-3">
                {result.medicines.map((med, i) => (
                  <MedicineCard key={i} med={med} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* General instructions */}
          {result.generalInstructions?.length > 0 && (
            <div className="ashwini-card">
              <h3 className="font-display font-semibold text-ashwini-text mb-3">General Instructions</h3>
              <ul className="space-y-2">
                {result.generalInstructions.map((inst, i) => (
                  <li key={i} className="text-sm text-ashwini-muted flex items-start gap-2">
                    <span className="text-ashwini-primary shrink-0">→</span> {inst}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PrescriptionAnalyzer;
