import FormField from './FormField';

// The same four fields, order and autocomplete hints on every request form.
// Visitors are often on a phone at a stopped plant, so every field the browser can fill matters.
const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
];

export default function ContactFields({ contact, errors, onChange, onBlur }) {
  return (
    <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <FormField
          key={field.name}
          id={field.name}
          label={field.label}
          type={field.type || 'text'}
          autoComplete={field.autoComplete}
          required={field.required}
          error={errors[field.name]}
          value={contact[field.name]}
          onChange={(event) => onChange(field.name, event.target.value)}
          onBlur={() => onBlur(field.name)}
        />
      ))}
    </div>
  );
}
