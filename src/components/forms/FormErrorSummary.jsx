import { AlertCircle } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';

// Past one error, lists every error at the top with a link to each.
// Renders nothing for a single error: the field message already says it.
export default function FormErrorSummary({ errors, labels }) {
  const failed = Object.keys(labels).filter((field) => errors[field]);
  if (failed.length < 2) return null;

  return (
    <div
      role="alert"
      className="rise-in flex flex-col gap-3 rounded border border-danger bg-danger-surface p-4"
    >
      <p className="flex items-center gap-2 font-display text-sm font-bold text-danger">
        <AlertCircle size={iconSize.text} aria-hidden="true" />
        {failed.length} fields need fixing
      </p>
      <ul className="flex flex-col gap-2 text-sm">
        {failed.map((field) => (
          <li key={field}>
            <a href={`#${field}`} className="text-danger underline">
              {labels[field]}: {errors[field]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
