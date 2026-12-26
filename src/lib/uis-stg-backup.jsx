// uis-stg-backup.jsx — the "Backup" field of the settings page (Export / Import), the question asked before an
// import replaces what is there, and the file format both read and write. The twin is rust/stg_backup.rs.
//
// The file is JSON: { app, version, format: 1, data }. What `data` holds is the app's: `uisPack` wraps it,
// `uisUnpack` hands it back and refuses a file of another app ({ error: 'other' }) or anything that is not an
// export ({ error: 'bad' }). The control picks no file and writes none - the app does, then tells it what to show.
//
//   <UisStgBackup label={…} hint={…} btnExport={…} btnImport={…} askTitle={…} askText={…} btnCancel={…}
//     btnReplace={…} asking={!!pending} onExport={…} onImport={…} onReplace={…} onCancel={…} />
//
// Distributed into each app's src/lib/ by sync-shared — ⚠ SYNCED FILE, never edit the per-app copy; edit this
// canonical source and re-sync. Import: `import { UisStgBackup, uisPack, uisUnpack, uisFileName } from './lib/uis-stg-backup';`
import React from 'react';
import { Download, Upload, X } from 'lucide-react';

const FORMAT = 1;

export function uisPack(app, version, data) {
  return JSON.stringify({ app, version, format: FORMAT, data }, null, 2);
}

export function uisUnpack(app, text) {
  let file;
  try { file = JSON.parse(text.replace(/^\uFEFF/, '')); } catch { return { error: 'bad' }; }
  if (!file || typeof file.app !== 'string') return { error: 'bad' };
  if (file.app !== app) return { error: 'other' };
  const data = file.data;
  if (file.format !== FORMAT || !data || typeof data !== 'object' || Array.isArray(data)) return { error: 'bad' };
  return { data };
}

// The name proposed for an export: the app's name and today's local date, `Name 20261225.json`.
export function uisFileName(appName) {
  const d = new Date();
  return `${appName} ${d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()}.json`;
}

export function UisStgBackup({
  label, hint, btnExport, btnImport, message = '', failed = false, disabled = false, asking = false,
  askTitle, askText, btnCancel, btnReplace, onExport, onImport, onReplace, onCancel,
}) {
  return (
    <>
      <div className="uis-fld-labelled ruled">
        <label className="uis-fld-labelled-label">{label}</label>
        <div className="uis-cmp-row">
          <button type="button" className="uis-btn" disabled={disabled} onClick={onExport}><Upload />{btnExport}</button>
          <button type="button" className="uis-btn" disabled={disabled} onClick={onImport}><Download />{btnImport}</button>
        </div>
        <p className="uis-hnt">{hint}</p>
        {message && <p className={failed ? 'uis-hnt warn' : 'uis-hnt'} role="status">{message}</p>}
      </div>
      {asking && (
        <div className="uis-dl-backdrop" onMouseDown={onCancel}
          onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onCancel(); } }}>
          <div className="uis-dlg" onMouseDown={(e) => e.stopPropagation()}>
            <div className="uis-dlg-head">
              <span className="uis-dlg-title">{askTitle}</span>
              <button type="button" className="uis-dl-close" title={btnCancel} aria-label={btnCancel} onClick={onCancel}><X /></button>
            </div>
            <div className="uis-dlg-body">{askText}</div>
            <div className="uis-dlg-foot">
              <span className="uis-bar-spacer" />
              <button type="button" className="uis-btn subtle" autoFocus onClick={onCancel}>{btnCancel}</button>
              <button type="button" className="uis-btn primary" onClick={onReplace}>{btnReplace}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
