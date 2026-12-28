import { X } from 'lucide-react';
import { SUPPORT_CONTENT } from '../data/products';
import { SupportTopic } from '../types';

interface InfoModalProps {
  topic: SupportTopic | null;
  onClose: () => void;
}

export function InfoModal({ topic, onClose }: InfoModalProps) {
  if (!topic) return null;
  const content = SUPPORT_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        className="fixed inset-0 bg-neutral-900/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white p-6 shadow-xl sm:p-8 animate-fade-in-up">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="info-modal-title" className="font-display text-2xl font-semibold text-neutral-900">
              {content.title}
            </h2>
            <p className="mt-1 text-sm text-neutral-500">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5 border-t border-neutral-100 pt-5">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-sm font-semibold text-neutral-900">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
