import { useEffect, useState } from 'react'
import { certificates, type Certificate } from '../data/certificates'

export function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const handleCopyAndVerify = (certNo: string) => {
    navigator.clipboard?.writeText(certNo).catch(() => {})
    setCopiedId(certNo)
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === certNo ? null : prev))
    }, 2500)
  }

  const gridClass =
    certificates.length === 1
      ? 'max-w-xl mx-auto'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'

  return (
    <section id="certificates" className="section section-muted">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-kicker">05 — Certificates</p>
            <h2>
              Verified <em>credentials.</em>
            </h2>
          </div>
          <p>
            Courses and hands-on training programs completed alongside my BSc
            CSIT studies.
          </p>
        </div>

        <div className={gridClass}>
          {certificates.map((cert) => (
            <article
              key={cert.certificateNo}
              className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className="relative block w-full aspect-[1.42] overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer text-left"
                aria-label={`View ${cert.title} certificate`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900/80 text-white backdrop-blur-sm">
                  Click to Enlarge ↗
                </span>
              </button>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                  <span>{cert.issuer}</span>
                  <span>{cert.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {cert.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                  Training: {cert.period}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
                  Issued: {cert.issuedOn} · ID:{' '}
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                    {cert.certificateNo}
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-indigo-600 text-white hover:opacity-90 transition cursor-pointer"
                  >
                    View Certificate
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleCopyAndVerify(cert.certificateNo)}
                      className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500 transition"
                    >
                      {copiedId === cert.certificateNo
                        ? 'ID Copied! Paste on Site ↗'
                        : 'Verify Credential ↗'}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white m-0">
                  {selected.title} — {selected.issuer}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 m-0">
                  Certificate No: {selected.certificateNo} · Issued {selected.issuedOn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close preview"
              >
                ×
              </button>
            </div>

            <div className="p-3 bg-slate-100 dark:bg-slate-950 max-h-[80vh] overflow-auto">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}