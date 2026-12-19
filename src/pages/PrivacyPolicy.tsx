import { Helmet } from 'react-helmet-async';

const sections = [
  {
    title: 'Information you provide',
    content: (
      <>
        <p>
          If you contact Wixerp by email or phone, we may receive the information you choose to share, such as your name,
          contact details, project information, or (for career enquiries) your CV. We use it to respond to you and handle
          your enquiry.
        </p>
        <p>
          The website enquiry and careers forms currently verify reCAPTCHA but do not send or store the form fields.
          The reCAPTCHA response token is sent to our verification endpoint and Google for verification.
        </p>
      </>
    ),
  },
  {
    title: 'How we use and share information',
    content: (
      <p>
        We use information you send us to communicate with you, assess enquiries or applications, provide requested
        services, and protect the website from abuse. We do not sell personal information. We may share information with
        service providers where needed to handle your request, or where disclosure is required by law.
      </p>
    ),
  },
  {
    title: 'Third-party services',
    content: (
      <p>
        This website uses Google reCAPTCHA to help prevent spam. Google may process information in accordance with its
        own privacy policy and terms. Links to other websites are governed by those websites’ own policies.
      </p>
    ),
  },
  {
    title: 'Retention and your choices',
    content: (
      <p>
        We keep messages only as long as reasonably needed to respond, manage our relationship, or meet legal
        requirements. You may contact us to ask about information you have sent us or request its correction or deletion,
        subject to applicable legal requirements.
      </p>
    ),
  },
  {
    title: 'Contact us',
    content: (
      <p>
        For privacy questions, email <a className="text-brand underline" href="mailto:info@wixerp.com">info@wixerp.com</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Wixerp</title>
        <meta name="description" content="Learn how Wixerp handles information shared through our website and enquiries." />
      </Helmet>

      <section className="bg-[#f8fafc] py-16 md:py-24 border-b border-line">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-3">Legal</p>
          <h1 className="text-3xl md:text-5xl font-semibold text-ink mb-3">Privacy Policy</h1>
          <p className="text-sm text-slate-text mb-10">Last updated: December 17, 2026</p>
          <div className="bg-white border border-line rounded-2xl p-6 md:p-10 space-y-8 text-sm text-slate-text leading-relaxed">
            <p>
              This policy explains how Wixerp handles information when you visit this website or contact us. It applies
              to this website and enquiries made through our listed contact details.
            </p>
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
