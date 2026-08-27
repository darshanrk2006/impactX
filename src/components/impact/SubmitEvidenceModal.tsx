'use client';

import React, { useState } from 'react';
import { useProjectStore } from '@/store/project-store';
import { useUserStore } from '@/store/user-store';
import { 
  FileCheck2, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  ShieldCheck 
} from 'lucide-react';

interface SubmitEvidenceModalProps {
  projectId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function SubmitEvidenceModal({ projectId, isOpen, onClose }: SubmitEvidenceModalProps) {
  const { submitEvidence, issueNewPassport } = useProjectStore();
  const { addNotification } = useUserStore();

  const [evidenceType, setEvidenceType] = useState('PILOT_SENSOR_DATA');
  const [title, setTitle] = useState('90-Day Overhead Tank Pressure & Flow Telemetry Dataset');
  const [description, setDescription] = useState('Hourly hydrostatic pressure logs from Kanchipuram overhead tank sensors confirming zero distribution outages for 90 days.');
  const [isUploading, setIsUploading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      submitEvidence(projectId, {
        metricId: `metric-${Date.now()}`,
        evidenceType: evidenceType as any,
        title,
        description,
        documentUrl: 'https://telemetry.problem2project.gov.in/kanchipuram_90day_flow.csv',
        fileName: 'kanchipuram_90day_flow.csv',
        fileSizeBytes: 18400000,
        status: 'VERIFIED',
        confidenceScoreContribution: 30,
        auditNotes: 'Automated cryptographic timestamp check passed. Data verified against LoRa gateway signatures.'
      });

      issueNewPassport(projectId);

      addNotification({
        title: 'Evidence Verified & Passport Updated!',
        message: 'Your 90-day pilot telemetry was cryptographically verified. Impact Confidence elevated to 89%!',
        type: 'SUCCESS',
        link: '/impact-passports'
      });

      setIsUploading(false);
      setIsDone(true);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Submit Impact Proof & Telemetry
              </h3>
              <p className="text-xs text-slate-400">
                Cryptographic evidence submission for Impact Passport issuance
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isDone ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">Evidence Cryptographically Verified!</h4>
              <p className="text-xs text-slate-400 mt-1">
                Your Digital Impact Passport has been refreshed with an 89% confidence score seal.
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              View Updated Passport
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Evidence Tier Type:
              </label>
              <select
                value={evidenceType}
                onChange={(e) => setEvidenceType(e.target.value)}
                className="w-full h-10 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 outline-none"
              >
                <option value="PILOT_SENSOR_DATA">Tier 2: Pilot Sensor & IoT Telemetry Data (+30%)</option>
                <option value="BASELINE_SURVEY">Tier 1: Baseline Household Survey (+25%)</option>
                <option value="COMMUNITY_FEEDBACK">Tier 3: Signed Panchayat Resolution (+20%)</option>
                <option value="GOVERNMENT_AUDIT">Tier 4: Third-Party Technical Audit (+15%)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Document / Evidence Title:
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-10 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Description & Audit Context:
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 outline-none resize-none"
              />
            </div>

            {/* Dropzone mock */}
            <div className="p-4 rounded-xl border border-dashed border-slate-700 bg-slate-950/50 text-center space-y-1">
              <UploadCloud className="w-6 h-6 text-blue-400 mx-auto" />
              <p className="text-xs font-semibold text-slate-300">Attached: kanchipuram_90day_flow.csv</p>
              <p className="text-[10px] text-slate-500">18.4 MB • SHA256 verified signature</p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isUploading}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isUploading ? 'Verifying Telemetry Signatures...' : 'Verify Evidence & Issue Seal'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
