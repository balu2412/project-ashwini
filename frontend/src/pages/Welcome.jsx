import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, FileText, Pill, UserCheck, HeartPulse, BookOpen, Sparkles } from 'lucide-react';

const Welcome = () => (
  <div className="min-h-screen bg-ashwini-bg text-ashwini-text px-4 py-10">
    <div className="mx-auto max-w-6xl space-y-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-ashwini-primary/30 bg-ashwini-primary/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ashwini-primary">
            <Sparkles size={14} /> About Ashwini
          </span>
          <h1 className="text-4xl font-display font-bold tracking-tight sm:text-5xl">
            Your AI health co-pilot for report analysis, prescriptions, and anatomy learning.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-ashwini-muted">
            Project Ashwini is designed to give patients and caregivers fast, easy-to-understand explanations of medical information.
            Upload lab reports, ECGs, kidney scans, and prescriptions to receive plain-language summaries, risk insights, and helpful next-step guidance.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              to="/report"
              className="btn-secondary"
            >
              Analyze a report
            </Link>
            <Link
              to="/assistant"
              className="btn-primary"
            >
              Ask the AI assistant
            </Link>
          </div>
        </div>

        <div className="rounded-[32px] border border-ashwini-border bg-ashwini-card p-8 shadow-card">
          <div className="grid gap-5">
            <div className="rounded-3xl border border-ashwini-primary/20 bg-ashwini-primary/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-ashwini-primary">Why this app exists</p>
              <p className="mt-3 text-sm text-ashwini-text leading-7">
                Ashwini turns complex medical jargon into plain language so users can better understand health documents and make more informed conversations with doctors.
              </p>
            </div>
            <div className="grid gap-4">
              <FeatureCard
                icon={FileText}
                title="Report Intelligence"
                description="Get summaries, criticality, findings, and visible recommendations from medical reports."
              />
              <FeatureCard
                icon={Pill}
                title="Prescription Decoder"
                description="Extract medicines, dosage, risk, and alternatives from prescriptions and handwritten notes."
              />
              <FeatureCard
                icon={BookOpen}
                title="Anatomy Learning"
                description="Explore organs and tests with the interactive anatomy module."
              />
              <FeatureCard
                icon={HeartPulse}
                title="Human-Friendly Chat"
                description="Ask health questions and receive compassionate, safe guidance in clear language."
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-ashwini-border bg-ashwini-surface p-8 shadow-card">
          <div className="flex items-center gap-3 text-ashwini-primary mb-4">
            <Activity size={18} />
            <h2 className="font-semibold">How it works</h2>
          </div>
          <ul className="space-y-4 text-sm text-ashwini-muted">
            <li className="space-y-2">
              <p className="font-semibold text-ashwini-text">Upload your data</p>
              <p>Send report text, prescription images, or medical files to Ashwini for processing.</p>
            </li>
            <li className="space-y-2">
              <p className="font-semibold text-ashwini-text">Receive a clear summary</p>
              <p>Get simple explanations, risk levels, and a glossary for medical terms.</p>
            </li>
            <li className="space-y-2">
              <p className="font-semibold text-ashwini-text">Ask questions safely</p>
              <p>Use the chat assistant for health education, not diagnosis.</p>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-ashwini-border bg-ashwini-card p-8 shadow-card">
          <div className="flex items-center gap-3 text-ashwini-secondary mb-4">
            <UserCheck size={18} />
            <h2 className="font-semibold">Best fit for</h2>
          </div>
          <div className="space-y-4 text-sm text-ashwini-muted">
            <p><span className="font-semibold text-ashwini-text">Patients</span> who want clearer report summaries before speaking with a doctor.</p>
            <p><span className="font-semibold text-ashwini-text">Caregivers</span> who need quick medical explanations in plain language.</p>
            <p><span className="font-semibold text-ashwini-text">Learners</span> who want to understand anatomy and medical reports better.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="rounded-3xl border border-ashwini-border bg-ashwini-surface p-5">
    <div className="flex items-center gap-3 text-ashwini-primary mb-3">
      <Icon size={18} />
      <span className="font-semibold text-ashwini-text">{title}</span>
    </div>
    <p className="text-sm text-ashwini-muted leading-6">{description}</p>
  </div>
);

export default Welcome;
