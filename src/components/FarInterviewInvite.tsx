import { Mail } from 'lucide-react';
import { track } from '../lib/analytics';

// Opt-in invitation to a 20-minute buyer interview, on the FAR pages only.
// Spec: Mojo interview-plan-far-change-course-2026-12-11.md. Take it down when the interviews close.

const EMAIL = 'info@honestecho.com';
const SUBJECT = 'FAR overhaul interview';
const BODY = ['Hi Aaron,', '', 'I can do a 20-minute call.', '', 'My role:', 'Times that work for me:', ''].join('\r\n');
const HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;

export default function FarInterviewInvite({ placement }: { placement: string }) {
  return (
    <div className="bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-5 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
      <div className="max-w-3xl">
        <h2 className="font-headline font-bold text-white text-xl md:text-2xl tracking-tight">Do you write proposals or manage contracts?</h2>
        <p className="mt-2 text-[#a0b2c8] text-base leading-6 font-body">
          I&rsquo;m looking for five people at firms that bid federal work to tell me how the FAR overhaul is affecting their team. It&rsquo;s a 20-minute call, and nearly all of it is my questions. At the end I&rsquo;ll ask what you think of a FAR training idea.
        </p>
        <p className="mt-2 text-[#c9d5e3] text-base leading-6 font-body">Aaron, Honest Echo</p>
      </div>
      <div className="shrink-0">
        <a
          href={HREF}
          onClick={() => track('far_interview_clicked', { placement })}
          className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#00c3ff]/60 text-white font-bold rounded-lg hover:bg-[#152033] transition-colors font-headline"
        >
          <Mail className="w-4 h-4" aria-hidden="true" /> Email me a time
        </a>
        <p className="mt-2 text-sm text-[#a0b2c8] font-body">{EMAIL}</p>
      </div>
    </div>
  );
}
