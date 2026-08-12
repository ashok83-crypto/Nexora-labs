import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';

export default function Privacy() {
  const sections = [
    { title: 'Information We Collect', body: 'We collect information you provide directly — such as your name, email, company details, and project specifications when you submit a request. We also collect usage data through cookies and analytics to improve our services.' },
    { title: 'How We Use Your Information', body: 'Your data is used to process project requests, communicate about engagements, provide support, and improve our platform. We never sell your personal information to third parties.' },
    { title: 'Data Security', body: 'We employ enterprise-grade security measures including encryption in transit and at rest, role-based access controls, and regular security audits. All client data is protected under mutual NDAs.' },
    { title: 'Code & IP Ownership', body: 'All source code, design assets, and intellectual property created during an engagement are transferred to you upon project completion. We retain no ownership of your custom work.' },
    { title: 'Data Retention', body: 'We retain project data for the duration of our engagement plus 90 days, unless you request earlier deletion. Support tickets are retained for 2 years for quality purposes.' },
    { title: 'Your Rights', body: 'You have the right to access, correct, export, or delete your personal data at any time. Contact us at privacy@nexoralabs.studio to exercise these rights.' },
    { title: 'Cookies', body: 'We use essential cookies for authentication and optional analytics cookies to understand usage. You can control cookie preferences in your browser settings.' },
    { title: 'Changes to This Policy', body: 'We may update this policy periodically. We will notify you of significant changes via email or in-app notification at least 30 days before they take effect.' },
  ];
  return (
    <>
      <PageHeader label="Legal" title="Privacy Policy" subtitle="Last updated January 2025. We take your privacy and data security seriously." />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl space-y-8 px-6 lg:px-10">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div>
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}