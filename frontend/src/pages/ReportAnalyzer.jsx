import React, { useState } from 'react';
import { FileText, Zap, BookOpen, AlertTriangle, CheckCircle2, Activity, Droplets } from 'lucide-react';
import DragDropUpload from '../components/DragDropUpload';
import LoadingSpinner from '../components/LoadingSpinner';
import CriticalityBadge, { CriticalityCard } from '../components/CriticalityBadge';
import { analyzeReport } from '../utils/api';

const REPORT_TYPES = ['Lab Report', 'ECG', 'Kidney Report', 'Imaging', 'Other'];

const StatusDot = ({ status }) => {
  const colors = {
    normal: 'bg-emerald-400',
    abnormal: 'bg-red-400',
    borderline: 'bg-amber-400',
    unknown: 'bg-ashwini-subtle',
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[status] || colors.unknown}`} />;
};

const FindingRow = ({ finding }) => (
  <div className="flex items-start gap-3 py-3 border-b border-ashwini-border last:border-0">
    <StatusDot status={finding.status} />
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-semibold text-ashwini-text">{finding.term}</span>
        {finding.value && (
          <span className="font-mono text-xs bg-ashwini-bg px-2 py-0.5 rounded text-ashwini-muted border border-ashwini-border">
            {finding.value}
          </span>
        )}
        <span className={`text-xs capitalize font-medium ${
          finding.status === 'abnormal' ? 'text-red-400' :
          finding.status === 'borderline' ? 'text-amber-400' :
          finding.status === 'normal' ? 'text-emerald-400' : 'text-ashwini-subtle'
        }`}>{finding.status}</span>
      </div>
      {finding.explanation && (
        <p className="text-xs text-ashwini-muted mt-1 leading-relaxed">{finding.explanation}</p>
      )}
    </div>
  </div>
);

const TermCard = ({ term, definition }) => (
  <div className="p-3 rounded-lg bg-ashwini-bg border border-ashwini-border">
    <p className="text-xs font-semibold text-ashwini-primary font-mono">{term}</p>
    <p className="text-xs text-ashwini-muted mt-1 leading-relaxed">{definition}</p>
  </div>
);

const ReportAnalyzer = () => {
  const [reportType, setReportType] = useState('Lab Report');
  const [inputMode, setInputMode] = useState('image'); // 'image' | 'text'
  const [imageFile, setImageFile] = useState(null);
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (inputMode === 'image' && !imageFile) {
      setError('Please upload a report image first.');
      return;
    }
    if (inputMode === 'text' && !textContent.trim()) {
      setError('Please enter report text first.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('reportType', reportType);
      if (inputMode === 'image' && imageFile) {
        formData.append('reportImage', imageFile);
      } else {
        formData.append('textContent', textContent);
      }

      const response = await analyzeReport(formData);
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
      {/* Input panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration */}
        <div className="ashwini-card space-y-5">
          <h3 className="font-display font-semibold text-ashwini-text flex items-center gap-2">
            <FileText size={18} className="text-ashwini-primary" />
            Configure Analysis
          </h3>

          {/* Report type selector */}
          <div>
            <label className="section-label">Report Type</label>
            <div className="grid grid-cols-2 gap-2">
              {REPORT_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    reportType === type
                      ? 'bg-ashwini-primary text-ashwini-bg'
                      : 'bg-ashwini-surface border border-ashwini-border text-ashwini-muted hover:border-ashwini-primary/40'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Input mode toggle */}
          <div>
            <label className="section-label">Input Method</label>
            <div className="flex bg-ashwini-bg rounded-lg p-1 border border-ashwini-border">
              {['image', 'text'].map((m) => (
                <button
                  key={m}
                  onClick={() => setInputMode(m)}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-all capitalize ${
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

          {/* ECG / Kidney info callout */}
          {reportType === 'ECG' && (
            <div className="flex gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-300">
              <Activity size={14} className="shrink-0 mt-0.5" />
              ECG mode will detect potential heart attack indicators, arrhythmias, and ST-segment changes.
            </div>
          )}
          {reportType === 'Kidney Report' && (
            <div className="flex gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-300">
              <Droplets size={14} className="shrink-0 mt-0.5" />
              Kidney mode will extract stone size, location, and renal function details.
            </div>
          )}

          {/* Action button */}
          <button
            onClick={handleAnalyze}
            disabled={!hasContent || loading}
            className="btn-primary w-full justify-center"
          >
            <Zap size={16} />
            {loading ? 'Analyzing…' : 'Analyze Report'}
          </button>

          {error && (
            <p className="text-sm text-red-400 flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </p>
          )}
        </div>

        {/* Upload / text input */}
        <div className="ashwini-card space-y-4">
          <h3 className="font-display font-semibold text-ashwini-text">
            {inputMode === 'image' ? 'Upload Report Image' : 'Enter Report Text'}
          </h3>
          {inputMode === 'image' ? (
            <DragDropUpload onFile={setImageFile} label="Upload Medical Report" />
          ) : (
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="ashwini-textarea h-64"
              placeholder={`Paste your ${reportType} content here…\n\nExample:\nHemoglobin: 10.2 g/dL (Low)\nWBC: 11,500/μL (Slightly elevated)\nPlatelets: 180,000/μL (Normal)\n...`}
            />
          )}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="ashwini-card">
          <LoadingSpinner message={`Analyzing ${reportType} with AI…`} />
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-4 animate-slide-up">
          {/* Criticality alert */}
          <CriticalityCard level={result.criticality} reason={result.criticalityReason} />

          {/* Summary */}
          <div className="ashwini-card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-ashwini-text">Summary</h3>
              <CriticalityBadge level={result.criticality} />
            </div>
            <p className="text-ashwini-muted leading-relaxed">{result.summary}</p>
          </div>

          {/* Urgent concerns */}
          {result.urgentConcerns?.length > 0 && (
            <div className="alert-high space-y-2">
              <p className="font-semibold text-red-400 flex items-center gap-2">
                <AlertTriangle size={16} /> Urgent Concerns
              </p>
              {result.urgentConcerns.map((c, i) => (
                <p key={i} className="text-sm text-red-200">• {c}</p>
              ))}
            </div>
          )}

          {/* ECG Findings */}
          {result.ecgFindings && (
            <div className="ashwini-card border-l-4 border-l-red-500">
              <h3 className="font-display font-semibold text-ashwini-text mb-3 flex items-center gap-2">
                <Activity size={16} className="text-red-400" /> ECG Analysis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-ashwini-bg p-3 rounded-lg">
                  <p className="text-ashwini-subtle text-xs">Rhythm</p>
                  <p className="text-ashwini-text font-medium mt-1">{result.ecgFindings.rhythm}</p>
                </div>
                <div className="bg-ashwini-bg p-3 rounded-lg">
                  <p className="text-ashwini-subtle text-xs">QT Interval</p>
                  <p className="text-ashwini-text font-medium mt-1">{result.ecgFindings.qtInterval || 'N/A'}</p>
                </div>
                {result.ecgFindings.stSegmentChanges && (
                  <div className="bg-ashwini-bg p-3 rounded-lg col-span-full">
                    <p className="text-ashwini-subtle text-xs">ST Segment</p>
                    <p className="text-ashwini-text mt-1">{result.ecgFindings.stSegmentChanges}</p>
                  </div>
                )}
                {result.ecgFindings.possibleHeartAttackIndicators?.length > 0 && (
                  <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg col-span-full">
                    <p className="text-red-400 text-xs font-semibold mb-1">⚠️ Potential Heart Attack Indicators</p>
                    {result.ecgFindings.possibleHeartAttackIndicators.map((ind, i) => (
                      <p key={i} className="text-red-200 text-xs">• {ind}</p>
                    ))}
                  </div>
                )}
                <div className="bg-ashwini-bg p-3 rounded-lg col-span-full">
                  <p className="text-ashwini-subtle text-xs">Conclusion</p>
                  <p className="text-ashwini-text mt-1">{result.ecgFindings.conclusion}</p>
                </div>
              </div>
            </div>
          )}

          {/* Kidney Findings */}
          {result.kidneyFindings && (
            <div className="ashwini-card border-l-4 border-l-blue-500">
              <h3 className="font-display font-semibold text-ashwini-text mb-3 flex items-center gap-2">
                <Droplets size={16} className="text-blue-400" /> Kidney Findings
              </h3>
              {result.kidneyFindings.stones?.length > 0 && (
                <div className="space-y-2 mb-3">
                  <p className="text-xs text-ashwini-subtle font-semibold uppercase tracking-wider">Detected Stones</p>
                  {result.kidneyFindings.stones.map((stone, i) => (
                    <div key={i} className="flex gap-4 p-3 bg-ashwini-bg rounded-lg text-sm">
                      <div><span className="text-ashwini-subtle text-xs">Size</span><p className="text-ashwini-text font-mono font-medium">{stone.size}</p></div>
                      <div><span className="text-ashwini-subtle text-xs">Location</span><p className="text-ashwini-text">{stone.location}</p></div>
                      {stone.composition && <div><span className="text-ashwini-subtle text-xs">Type</span><p className="text-ashwini-text">{stone.composition}</p></div>}
                    </div>
                  ))}
                </div>
              )}
              <p className="text-sm text-ashwini-muted">{result.kidneyFindings.renalFunction}</p>
            </div>
          )}

          {/* Findings table */}
          {result.findings?.length > 0 && (
            <div className="ashwini-card">
              <h3 className="font-display font-semibold text-ashwini-text mb-1">Detailed Findings</h3>
              <p className="text-xs text-ashwini-subtle mb-4">
                <span className="inline-flex items-center gap-1"><span className="w-2 h-2 bg-emerald-400 rounded-full inline-block" /> Normal </span>
                <span className="inline-flex items-center gap-1 ml-3"><span className="w-2 h-2 bg-amber-400 rounded-full inline-block" /> Borderline </span>
                <span className="inline-flex items-center gap-1 ml-3"><span className="w-2 h-2 bg-red-400 rounded-full inline-block" /> Abnormal</span>
              </p>
              {result.findings.map((f, i) => <FindingRow key={i} finding={f} />)}
            </div>
          )}

          {/* Recommendations */}
          {result.recommendations?.length > 0 && (
            <div className="ashwini-card">
              <h3 className="font-display font-semibold text-ashwini-text mb-3 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-ashwini-primary" /> Recommendations
              </h3>
              <ul className="space-y-2">
                {result.recommendations.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ashwini-muted">
                    <span className="text-ashwini-primary shrink-0 mt-0.5">→</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Medical dictionary */}
          {result.termDictionary?.length > 0 && (
            <div className="ashwini-card">
              <h3 className="font-display font-semibold text-ashwini-text mb-3 flex items-center gap-2">
                <BookOpen size={16} className="text-ashwini-secondary" /> Medical Term Dictionary
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.termDictionary.map((t, i) => (
                  <TermCard key={i} term={t.term} definition={t.definition} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReportAnalyzer;
