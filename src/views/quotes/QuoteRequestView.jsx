import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, PackageSearch, Trash2, Undo2 } from 'lucide-react';
import ContactFields from '../../components/forms/ContactFields';
import FormErrorSummary from '../../components/forms/FormErrorSummary';
import FormField from '../../components/forms/FormField';
import SentRequest from '../../components/forms/SentRequest';
import PageHeader from '../../components/page-bands/PageHeader';
import { company } from '../../constants/companies/CompanyConstants';
import { focusField, useContactForm } from '../../hooks/forms/useContactForm';
import { useQuote } from '../../hooks/quotes/useQuote';
import { buildQuoteRequest } from '../../utils/requests/RequestEmailUtility';
import { useSentRequest } from '../../hooks/requests/useSentRequest';
import { useSEO } from '../../hooks/seo/useSEO';
import { iconSize } from '../../constants/icons/IconSizeConstants';

export const metadata = {
  title: 'Your Parts Quote List',
  description:
    'Send your parts list to the Southbelt parts counter as one request, with the plant each part goes on and the yard you work from.',
  canonical: '/quote',
  openGraph: { type: 'website' },
};

export default function QuoteRequestView() {
  const { items, updateItem, removeItem, clear, restore } = useQuote();
  const [cleared, setCleared] = useState(null);
  const { contact, errors, change, blur, validate } = useContactForm();
  const [notes, setNotes] = useState('');
  const [yard, setYard] = useState('');
  const { sent, copied, send, copyRequest } = useSentRequest();

  useSEO(metadata);

  function handleSubmit(event) {
    event.preventDefault();
    const firstBad = validate();
    if (firstBad) {
      focusField(firstBad);
      return;
    }
    send(buildQuoteRequest({ contact, items, notes, yard }));
  }

  const clearedNote =
    cleared &&
    `${cleared.length} ${cleared.length === 1 ? 'part is' : 'parts are'} off the list. Put them back if that was not what you meant.`;
  const undoButton = cleared && (
    <button
      type="button"
      onClick={() => {
        restore(cleared);
        setCleared(null);
      }}
      className="btn btn-lg btn-action"
    >
      <Undo2 size={iconSize.text} aria-hidden="true" />
      Undo Clear
    </button>
  );

  return (
    <>
      <PageHeader
        eyebrow="Quote Request"
        title="Your quote list"
        intro="Every part you added, in one request to the parts counter. The more you can say about the plant each part goes on, the closer the first reply gets to a final price."
      />

      <div className="container-page py-14 lg:py-20">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-6 rounded-md border-2 border-dashed border-line-strong bg-surface-sunken p-10 text-center">
            <div className="flex flex-col items-center gap-3">
              <PackageSearch
                size={iconSize.feature}
                className="text-ink-faint"
                aria-hidden="true"
              />
              <h2 className="text-xl">{cleared ? 'List cleared' : 'Nothing on the list yet'}</h2>
              {cleared ? (
                <p className="max-w-md text-ink-muted">{clearedNote}</p>
              ) : (
                <p className="max-w-md text-ink-muted">
                  Add parts from the catalog and they&apos;ll collect here until you send them.
                </p>
              )}
            </div>
            {/* Undo rather than a confirm dialog: the action is one click to reverse. */}
            <div className="flex flex-col gap-3 sm:flex-row">
              {undoButton}
              <Link to="/parts" className="btn btn-lg btn-primary">
                Browse Parts
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <section aria-labelledby="items-heading" className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 id="items-heading" className="text-2xl">
                  Parts
                </h2>
                {/* Destruction hovers red; navy stays reserved for the send
                    action this page exists to produce. */}
                <button
                  type="button"
                  onClick={() => {
                    setCleared(items);
                    clear();
                  }}
                  className="font-display text-sm font-bold text-ink-faint transition-colors duration-fast hover:text-danger"
                >
                  Clear List
                </button>
              </div>

              {/* Another tab can add a part after a clear, so the way back stays with a filled list. */}
              {cleared && (
                <div className="flex flex-col items-start gap-3 rounded-md border border-line-strong bg-surface-sunken p-5">
                  <p className="text-sm text-ink-muted">{clearedNote}</p>
                  {undoButton}
                </div>
              )}

              <ul className="flex flex-col gap-6">
                {items.map((item) => (
                  <li key={item.slug} className="card flex flex-col gap-6 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-base">
                        <Link
                          to={`/parts/${item.slug}`}
                          className="transition-colors duration-fast hover:text-accent-text"
                        >
                          {item.name}
                        </Link>
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          removeItem(item.slug);
                          setCleared(null);
                        }}
                        className="icon-btn text-ink-faint hover:bg-danger-surface hover:text-danger"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={iconSize.text} aria-hidden="true" />
                      </button>
                    </div>

                    {/* The columns hold at every width: a full-width number input
                        for a two-digit value only makes phone rows taller. */}
                    <div className="grid grid-cols-[6.5rem_1fr] gap-4">
                      {/* Clamping waits for blur, so clearing the field to
                          retype does not snap it back to 1 mid-edit. */}
                      <FormField
                        id={`qty-${item.slug}`}
                        name="quantity"
                        label="Quantity"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        className="tabular-nums"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.slug, {
                            quantity:
                              event.target.value === ''
                                ? ''
                                : Math.max(1, Number(event.target.value) || 1),
                          })
                        }
                        onBlur={() => {
                          if (item.quantity === '') updateItem(item.slug, { quantity: 1 });
                        }}
                      />
                      <FormField
                        id={`details-${item.slug}`}
                        name="details"
                        label="Plant and Part Details"
                        as="textarea"
                        rows="2"
                        hint="Part number, brand, and the plant it goes on."
                        value={item.details}
                        onChange={(event) => updateItem(item.slug, { details: event.target.value })}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="contact-heading"
              className="flex flex-col gap-6 lg:sticky lg:top-28"
            >
              <h2 id="contact-heading" className="text-2xl">
                Where to Send the Quote
              </h2>
              {/* noValidate hands the messages to the form, so every field explains itself the
                 same way in every browser. */}
              <form onSubmit={handleSubmit} noValidate className="card flex flex-col gap-4 p-6">
                <FormErrorSummary errors={errors} labels={{ name: 'Name', email: 'Email' }} />
                <ContactFields contact={contact} errors={errors} onChange={change} onBlur={blur} />

                <FormField
                  id="yard"
                  label="Nearest Yard"
                  as="select"
                  value={yard}
                  onChange={(event) => setYard(event.target.value)}
                >
                  <option value="">Select a Yard</option>
                  {company.locations.map((location) => (
                    <option key={location.slug} value={location.name}>
                      {location.name}
                    </option>
                  ))}
                </FormField>

                <FormField
                  id="notes"
                  label="Anything Else"
                  as="textarea"
                  rows="3"
                  hint="Timing, pickup or delivery, purchase order requirements."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />

                <div className="flex flex-col gap-3">
                  <button type="submit" className="btn btn-lg btn-primary w-full">
                    <Mail size={iconSize.text} aria-hidden="true" />
                    Send Quote Request
                  </button>
                  {/* The address is longer than the button, so it is a caption below rather than
                     splitting the label over two lines. */}
                  <p className="text-center text-sm text-ink-muted">
                    Opens your mail program addressed to{' '}
                    <span className="whitespace-nowrap font-medium text-ink-body">
                      {company.email.sales}
                    </span>
                  </p>
                </div>
              </form>

              <SentRequest
                sent={sent}
                copied={copied}
                onCopy={copyRequest}
                recipient={company.email.sales}
                headingLevel={3}
              />
            </section>
          </div>
        )}
      </div>
    </>
  );
}
