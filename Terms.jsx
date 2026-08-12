import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';

export default function Terms() {
  const sections = [
    { title: 'Acceptance of Terms', body: 'By engaging Nexora Labs for software development services, you agree to these terms. If you do not agree, please do not submit a project request or use our services.' },
    { title: 'Services', body: 'We provide custom software development, design, consulting, and related services as described in individual statements of work (SOWs). Each SOW governs the specific scope, timeline, and pricing of a project.' },
    { title: 'Intellectual Property', body: 'Upon full payment, all custom source code, designs, and deliverables created for you become your exclusive property. We retain rights to pre-existing tools, libraries, and frameworks used in the project under their respective licenses.' },
    { title: 'Confidentiality', body: 'Both parties agree to maintain confidentiality of sensitive information shared during the engagement. This is reinforced by mutual NDAs signed before any work begins.' },
    { title: 'Payment Terms', body: 'Projects are billed per the SOW — typically milestone-based or monthly retainer. Invoices are due within 15 days of issue. Late payments may pause ongoing work.' },
    { title: 'Warranties', body: 'We warrant that deliverables will conform to the SOW for 30 days post-delivery. We fix defects at no cost during this period. This warranty does not cover issues caused by third-party changes, misuse, or environmental factors.' },
    { title: 'Limitation of Liability', body: 'Our total liability is limited to the amount paid for the specific project in the preceding 6 months. We are not liable for indirect, incidental, or consequential damages.' },
    { title: 'Termination', body: 'Either party may terminate with 30 days written notice. You pay for work completed up to termination. Upon termination, all deliverables completed to date are released to you.' },
    { title: 'Governing Law', body: 'These terms are governed by the laws of the State of California, USA. Any disputes will be resolved through binding arbitration in San Francisco.' },
  ];
  return (
    <>
      <PageHeader label="Legal" title="Terms of Service" subtitle="Last updated January 2025. The terms governing our engagement with you." />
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