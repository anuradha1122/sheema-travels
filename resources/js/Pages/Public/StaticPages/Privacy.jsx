import StaticPageLayout, {
    BulletList,
    PageSection,
} from '@/Components/Public/StaticPageLayout';

export default function Privacy() {
    return (
        <StaticPageLayout
            title="Privacy Policy"
            subtitle="How Friendly Tours collects, uses, stores and protects personal information."
        >
            <PageSection title="Our Privacy Commitment">
                <p>
                    Friendly Tours (Pvt) Ltd is committed to protecting your
                    privacy. We do not sell, rent or trade customer information.
                </p>

                <p>
                    Information may be shared only where required to provide
                    requested services, process payments, support our business
                    operations or comply with legal, immigration, customs,
                    security and regulatory requirements.
                </p>
            </PageSection>

            <PageSection title="Information We May Collect">
                <BulletList
                    items={[
                        'Full name, age and gender',
                        'Postal address',
                        'Telephone or mobile number',
                        'Email address',
                        'Passport and nationality details where required',
                        'Emergency contact details',
                        'Business or company information',
                        'Travel preferences',
                        'Booking and payment information',
                        'Inquiry details',
                        'Records of communications with Friendly Tours',
                    ]}
                />
            </PageSection>

            <PageSection title="Payment Information">
                <p>
                    Customers should never send full credit or debit card
                    details by email, WhatsApp, social media or another
                    unsecured communication method.
                </p>

                <p>
                    Payment information should be submitted only through
                    official and secure payment methods provided or approved
                    by Friendly Tours.
                </p>
            </PageSection>

            <PageSection title="Communications Monitoring">
                <p>
                    Telephone calls and electronic communications may be
                    monitored or recorded for security, staff training,
                    service improvement and quality assurance.
                </p>
            </PageSection>

            <PageSection title="Cookies">
                <p>
                    Our website may use cookies and similar technologies to
                    recognize returning visitors, analyze traffic and improve
                    website functionality.
                </p>

                <p>
                    You may disable cookies through your browser settings,
                    although some website features may not function correctly.
                </p>
            </PageSection>

            <PageSection title="Disclosure of Information">
                <p>
                    We may disclose personal information where necessary to:
                </p>

                <BulletList
                    items={[
                        'Comply with legal and regulatory obligations',
                        'Respond to lawful requests from public authorities',
                        'Protect customers, employees and the public',
                        'Enforce our Terms and Conditions',
                        'Prevent fraud or unauthorized transactions',
                        'Respond to public-health or safety emergencies',
                    ]}
                />
            </PageSection>

            <PageSection title="Data Security">
                <p>
                    Friendly Tours applies appropriate administrative,
                    technical and physical safeguards to protect personal
                    information from unauthorized access, disclosure,
                    alteration or destruction.
                </p>

                <p>
                    No electronic transmission or storage method is completely
                    secure, and absolute security cannot be guaranteed.
                </p>
            </PageSection>

            <PageSection title="Third-Party Websites">
                <p>
                    Our website may contain links to external websites.
                    Friendly Tours is not responsible for their content,
                    security practices or privacy policies.
                </p>
            </PageSection>

            <PageSection title="Policy Updates">
                <p>
                    This Privacy Policy may be updated periodically to reflect
                    changes in business practices, technology or legal
                    requirements. Updated versions become effective when
                    published on the website.
                </p>
            </PageSection>
        </StaticPageLayout>
    );
}
