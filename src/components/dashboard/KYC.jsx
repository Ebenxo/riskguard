import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck, ShieldAlert, Clock, Upload, CheckCircle2,
  XCircle, AlertCircle, FileText, Camera, Home, ChevronRight,
  Info, RefreshCw,
} from 'lucide-react'

const STATUS_CONFIG = {
  not_uploaded: { label: 'Not uploaded',  color: 'text-ink-muted',    bg: 'bg-bg-surface',       icon: Upload       },
  uploaded:     { label: 'Under review',  color: 'text-risk-warning', bg: 'bg-risk-warning/8',   icon: Clock        },
  verified:     { label: 'Verified',      color: 'text-risk-safe',    bg: 'bg-risk-safe/8',      icon: CheckCircle2 },
  rejected:     { label: 'Rejected',      color: 'text-risk-danger',  bg: 'bg-risk-danger/8',    icon: XCircle      },
}

const INITIAL_DOCS = [
  {
    id:       'gov_id',
    title:    'Government ID',
    subtitle: "Passport, national ID card, or driver's license",
    icon:     FileText,
    hints:    ['Must be valid and not expired', 'All 4 corners must be visible', 'Front side required (back too if applicable)', 'File size max 10 MB'],
    accepts:  'JPG, PNG, PDF',
    status:   'not_uploaded',
    file:     null,
  },
  {
    id:       'selfie',
    title:    'Selfie / Liveness Check',
    subtitle: 'Clear photo of your face holding your ID document',
    icon:     Camera,
    hints:    ['Good lighting, no sunglasses or hats', 'Face and ID clearly visible', 'No blurry or cropped images', 'File size max 10 MB'],
    accepts:  'JPG, PNG',
    status:   'not_uploaded',
    file:     null,
  },
  {
    id:       'address',
    title:    'Proof of Address',
    subtitle: 'Bank statement or utility bill from the last 90 days',
    icon:     Home,
    hints:    ['Full name and current address must be visible', 'Document must be dated within 90 days', 'Accepted issuers: banks, utilities, government', 'File size max 10 MB'],
    accepts:  'JPG, PNG, PDF',
    status:   'not_uploaded',
    file:     null,
  },
]

function UploadZone({ doc, onFileSelect }) {
  const inputRef = useRef()
  const [dragging, setDragging] = useState(false)
  const cfg = STATUS_CONFIG[doc.status]
  const StatusIcon = cfg.icon
  const DocIcon = doc.icon

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) onFileSelect(doc.id, file)
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => doc.status === 'not_uploaded' && inputRef.current?.click()}
      className={`relative border-2 border-dashed rounded-xl p-5 transition-all duration-200 ${
        doc.status === 'not_uploaded'
          ? dragging
            ? 'border-accent-blue bg-accent-blue/6 cursor-copy'
            : 'border-border-default hover:border-accent-blue/50 hover:bg-bg-surface cursor-pointer'
          : `border-transparent ${cfg.bg}`
      }`}
    >
      <input ref={inputRef} type="file" className="hidden"
        accept={doc.accepts.includes('PDF') ? 'image/*,.pdf' : 'image/*'}
        onChange={e => { const f = e.target.files?.[0]; if (f) onFileSelect(doc.id, f) }} />

      <div className="flex items-start gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
          doc.status === 'not_uploaded' ? 'bg-bg-surface text-ink-muted' : `${cfg.bg} ${cfg.color}`
        }`}>
          <DocIcon size={20} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <p className="text-sm font-bold text-ink-primary">{doc.title}</p>
            <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
              <StatusIcon size={10} />
              {cfg.label}
            </span>
          </div>
          <p className="text-xs text-ink-tertiary mb-3">{doc.subtitle}</p>

          {doc.status === 'not_uploaded' && (
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <Upload size={12} />
              <span>Drop file here or <span className="text-accent-blue font-semibold">click to browse</span> · {doc.accepts}</span>
            </div>
          )}

          {doc.status === 'uploaded' && doc.file && (
            <div className="flex items-center gap-2 text-xs text-risk-warning">
              <Clock size={12} />
              <span className="font-medium">{doc.file.name} — review takes up to 24h</span>
            </div>
          )}

          {doc.status === 'verified' && (
            <div className="flex items-center gap-2 text-xs text-risk-safe font-medium">
              <CheckCircle2 size={12} />
              <span>Document accepted</span>
            </div>
          )}

          {doc.status === 'rejected' && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-risk-danger font-medium">
                <XCircle size={12} />
                <span>Document rejected — please re-upload</span>
              </div>
              <button onClick={e => { e.stopPropagation(); inputRef.current?.click() }}
                className="ml-auto text-[10px] font-bold text-accent-blue hover:underline flex items-center gap-1">
                <RefreshCw size={10} /> Re-upload
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function KYC() {
  const [docs, setDocs] = useState(INITIAL_DOCS)
  const [showTip, setShowTip] = useState(null)

  const handleFileSelect = (id, file) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, file, status: 'uploaded' } : d))
  }

  const verified  = docs.filter(d => d.status === 'verified').length
  const uploaded  = docs.filter(d => d.status === 'uploaded').length
  const rejected  = docs.filter(d => d.status === 'rejected').length
  const total     = docs.length
  const progress  = Math.round(((verified + uploaded * 0.5) / total) * 100)
  const allDone   = verified === total

  const overallStatus = allDone ? 'verified'
    : rejected > 0            ? 'issues'
    : uploaded > 0            ? 'pending'
    :                           'not_started'

  const BANNER = {
    verified:    { bg: 'bg-risk-safe/10 border-risk-safe/25',   icon: ShieldCheck,  color: 'text-risk-safe',    title: 'Identity Verified',            body: 'Your account is fully verified. You have access to all funded account features.' },
    issues:      { bg: 'bg-risk-danger/8 border-risk-danger/20',icon: ShieldAlert,  color: 'text-risk-danger',  title: 'Action Required',              body: 'One or more documents were rejected. Please re-upload to continue.' },
    pending:     { bg: 'bg-risk-warning/8 border-risk-warning/20',icon: Clock,      color: 'text-risk-warning', title: 'Verification In Progress',     body: 'Your documents are being reviewed. This usually takes up to 24 hours.' },
    not_started: { bg: 'bg-accent-blue/8 border-accent-blue/20',icon: ShieldAlert,  color: 'text-accent-blue',  title: 'Verification Required',        body: 'Upload your documents to unlock payouts and increase your account limits.' },
  }[overallStatus]

  const BannerIcon = BANNER.icon

  return (
    <div className="p-7 space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-ink-primary">KYC Verification</h1>
        <p className="text-sm text-ink-tertiary mt-1">Verify your identity to unlock all platform features.</p>
      </div>

      {/* Status banner */}
      <div className={`rounded-2xl border p-5 flex items-start gap-4 ${BANNER.bg}`}>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${BANNER.color} bg-white/10`}>
          <BannerIcon size={22} />
        </div>
        <div className="flex-1">
          <p className={`font-bold text-sm ${BANNER.color}`}>{BANNER.title}</p>
          <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">{BANNER.body}</p>

          {/* Progress bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1.5 text-[10px] font-semibold text-ink-muted uppercase tracking-wide">
              <span>Verification progress</span>
              <span className={BANNER.color}>{progress}%</span>
            </div>
            <div className="h-1.5 bg-bg-base rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full ${allDone ? 'bg-risk-safe' : 'bg-accent-gradient'}`}
              />
            </div>
            <p className="text-[10px] text-ink-muted mt-1.5">
              {verified} of {total} documents verified · {uploaded} under review
            </p>
          </div>
        </div>
      </div>

      {/* Document steps */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-ink-tertiary uppercase tracking-widest">Required Documents</p>

        {docs.map((doc, i) => (
          <div key={doc.id} className="bg-bg-elevated border border-border-default rounded-2xl overflow-hidden">
            {/* Step indicator */}
            <div className="px-5 pt-4 pb-1 flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                doc.status === 'verified' ? 'bg-risk-safe text-white'
                : doc.status === 'rejected' ? 'bg-risk-danger text-white'
                : doc.status === 'uploaded' ? 'bg-risk-warning text-white'
                : 'bg-bg-surface text-ink-muted border border-border-default'
              }`}>{doc.status === 'verified' ? '✓' : i + 1}</div>
              <span className="text-[10px] font-bold text-ink-muted uppercase tracking-widest">Step {i + 1} of {total}</span>

              {/* Tip toggle */}
              <button
                onClick={() => setShowTip(showTip === doc.id ? null : doc.id)}
                className="ml-auto text-ink-muted hover:text-accent-blue transition-colors">
                <Info size={13} />
              </button>
            </div>

            <AnimatePresence>
              {showTip === doc.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                  className="overflow-hidden">
                  <div className="mx-5 mb-3 p-3 bg-accent-blue/6 border border-accent-blue/15 rounded-xl">
                    <p className="text-[10px] font-bold text-accent-blue uppercase tracking-wide mb-2">Requirements</p>
                    <ul className="space-y-1">
                      {doc.hints.map(h => (
                        <li key={h} className="flex items-start gap-1.5 text-xs text-ink-secondary">
                          <ChevronRight size={11} className="text-accent-blue mt-0.5 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="px-5 pb-5">
              <UploadZone doc={doc} onFileSelect={handleFileSelect} />
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="flex items-start gap-3 p-4 bg-bg-elevated border border-border-subtle rounded-xl">
        <AlertCircle size={15} className="text-ink-muted shrink-0 mt-0.5" />
        <p className="text-xs text-ink-tertiary leading-relaxed">
          All documents are encrypted and stored securely. Your data is only used for identity verification and is never shared with third parties. Review typically completes within <span className="font-semibold text-ink-secondary">24 hours</span>.
        </p>
      </div>
    </div>
  )
}
