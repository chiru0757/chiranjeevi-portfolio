import { ArrowUpRight, Download, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import { ResumeSheet } from './ResumeViewer';
import Overlay from './Overlay';

export default function ResumeModal({ onClose }: { onClose: () => void }) {
  return (
    <Overlay title="Résumé" onClose={onClose}>
      <div className="resume-tools">
        <a className="pill frost" href={profile.resumePdf} target="_blank" rel="noreferrer">
          Open PDF <ArrowUpRight />
        </a>
        <a href={profile.resumePdf} download="Chiranjeevi_Resume.pdf" className="pill primary">
          <Download /> Download
        </a>
        <button type="button" onClick={onClose} aria-label="Close resume" className="icon-btn ml-auto">
          <X />
        </button>
      </div>
      <ResumeSheet />
    </Overlay>
  );
}
