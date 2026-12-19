import { Helmet } from 'react-helmet-async';

const sections = [
  {
    title: 'Using this website',
    content: (
      <p>
        You may use this website for lawful purposes and to learn about Wixerp’s services. Do not misuse the website,
        interfere with its operation, attempt unauthorized access, or use it to distribute malicious content.
      </p>
    ),
  },
  {
    title: 'Services and project agreements',
    content: (
      <p>
        Website content is general information, not an offer or guarantee that a particular service is available.
        Project scope, fees, delivery dates, support, and other service terms are agreed separately in writing before
        work begins. If a signed agreement conflicts with these website terms, the signed agreement applies to that
        project.
      </p>
    ),
  },
  {
    title: 'Website content and intellectual property',
    content: (
      <p>
        Unless stated otherwise, the website’s text, design, and materials belong to Wixerp or its licensors. You may
        view and use them for personal, non-commercial reference. Do not reproduce, republish, or commercially exploit
        them without permission. Third-party names and marks belong to their respective owners.
      </p>
    ),
  },
  {
    title: 'Third-party services and links',
    content: (
      <p>
        Our services may involve third-party platforms or this website may link to third-party sites. Those platforms
        and sites have their own terms and policies; Wixerp is not responsible for their content, availability, or
        practices.
      </p>
    ),
  },
  {
    title: 'Availability and liability',
    content: (
      <p>
        We aim to keep website information current, but it may be changed or unavailable without notice. To the extent
        permitted by applicable law, this website is provided without warranties, and Wixerp is not liable for losses
        arising from reliance on website information or temporary unavailability. These terms do not limit liability
        that cannot legally be excluded.
      </p>
    ),
  },
  {
    title: 'Changes and contact',
    content: (
      <p>
        We may update these terms by publishing a revised version on this page. For questions, contact{' '}
        <a className="text-brand underline" href="mailto:info@wixerp.com">info@wixerp.com</a>.
      </p>
    ),
  },
];

export default function TermsAndConditions() {
  return (
    <>
      <Helmet>
        <title>Terms &amp; Conditions | Wixerp</title>
        <meta name="description" content="Read the terms that apply when using the Wixerp website." />
      </Helmet>

      <section className="bg-[#f8fafc] py-16 md:py-24 border-b border-line">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-3">Legal</p>
          <h1 className="text-3xl md:text-5xl font-semibold text-ink mb-3">Terms &amp; Conditions</h1>
          <p className="text-sm text-slate-text mb-10">Last updated: December 17, 2026</p>
          <div className="bg-white border border-line rounded-2xl p-6 md:p-10 space-y-8 text-sm text-slate-text leading-relaxed">
            <p>By accessing or using this website, you agree to these terms. If you do not agree, please do not use the website.</p>
            {sections.map(({ title, content }) => (
              <section key={title}>
                <h2 className="text-lg font-semibold text-ink mb-2">{title}</h2>
                {content}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
