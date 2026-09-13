import StaticPageLayout, {
    BulletList,
    PageSection,
} from '@/Components/Public/StaticPageLayout';

export default function Terms() {
    return (
        <StaticPageLayout
            title="Terms & Conditions"
            subtitle="The terms governing use of the Friendly Tours website, travel services, bookings, payments and customer responsibilities."
        >
            <PageSection title="Acceptance of These Terms">
                <p>
                    By accessing the Friendly Tours website or using our
                    services, you agree to be bound by these Terms and
                    Conditions.
                </p>

                <p>
                    “Friendly Tours”, “we”, “us” and “our” refer to Friendly
                    Tours (Pvt) Ltd. “You” and “your” refer to the website user,
                    customer or traveller.
                </p>
            </PageSection>

            <PageSection title="Our Services">
                <p>
                    Friendly Tours acts as an intermediary when arranging
                    travel-related products and services supplied by airlines,
                    hotels, transport providers, activity providers and other
                    third parties.
                </p>

                <p>
                    Third-party products remain subject to the applicable
                    provider&apos;s own terms, cancellation rules, liability
                    limitations and refund conditions.
                </p>
            </PageSection>

            <PageSection title="Website Use">
                <BulletList
                    items={[
                        'Use the website only for lawful purposes',
                        'Do not copy or distribute website content without permission',
                        'Do not permit unauthorized third-party access',
                        'Do not sell or commercially exploit website content',
                        'Do not interfere with website security or operation',
                    ]}
                />
            </PageSection>

            <PageSection title="Accuracy and Modifications">
                <p>
                    We make reasonable efforts to keep website information
                    accurate and current, but we cannot guarantee that all
                    information will always be complete, current or free from
                    errors.
                </p>

                <p>
                    Friendly Tours may update these Terms and Conditions.
                    Revised terms become effective once published on the
                    website.
                </p>
            </PageSection>

            <PageSection title="Health and Vaccinations">
                <p>
                    Travellers are responsible for obtaining appropriate
                    medical advice, vaccinations and health documentation
                    before travelling.
                </p>

                <p>
                    We recommend consulting a qualified medical professional
                    approximately 6 to 12 weeks before departure where
                    vaccinations or medical precautions may be required.
                </p>
            </PageSection>

            <PageSection title="Travel Documentation">
                <BulletList
                    items={[
                        'Verify that names match passports and official identification',
                        'Check all travel dates, times and booking details',
                        'Report document errors within 48 hours',
                        'Carry required passports, visas and travel documents',
                        'Keep travel documents secure during the journey',
                    ]}
                />
            </PageSection>

            <PageSection title="Prices and Fares">
                <p>
                    Prices are subject to availability and may change before
                    full payment due to exchange-rate movements, taxes,
                    supplier changes, fuel surcharges and other costs outside
                    our control.
                </p>

                <p>
                    Current pricing will be confirmed before the final booking
                    is completed.
                </p>
            </PageSection>

            <PageSection title="Payments and Deposits">
                <p>
                    Certain travel services require immediate full payment.
                    Where full payment is not required, a 10% deposit may be
                    required to secure the booking.
                </p>

                <p>
                    Unless otherwise stated, the booking deposit is
                    non-refundable. A deposit secures availability but may not
                    guarantee the final price until payment is completed.
                </p>
            </PageSection>

            <PageSection title="Cancellations, Changes and Refunds">
                <p>
                    Cancellation and change fees may be charged by Friendly
                    Tours and the relevant service providers. Combined fees
                    may, in some circumstances, equal the full booking value.
                </p>

                <p>
                    Refunds are subject to supplier rules and can only be
                    issued after Friendly Tours receives the relevant funds
                    from the provider.
                </p>
            </PageSection>

            <PageSection title="Special Requirements">
                <p>
                    Disability access, dietary requirements, preferred
                    seating and other special requests should be provided when
                    making the reservation. Requests made later may not be
                    available.
                </p>
            </PageSection>

            <PageSection title="Customer Responsibilities">
                <BulletList
                    items={[
                        'Be at least 18 years old when making a booking',
                        'Provide accurate customer and traveller information',
                        'Review travel-provider terms and conditions',
                        'Verify travel documents within 48 hours',
                        'Confirm transport arrangements before departure',
                        'Research destination entry and travel requirements',
                        'Obtain valid passports, visas and travel insurance',
                    ]}
                />
            </PageSection>

            <PageSection title="Intellectual Property">
                <p>
                    Website text, graphics, photographs, videos, logos,
                    software, databases and other content are owned by or
                    licensed to Friendly Tours.
                </p>

                <p>
                    Content may not be copied, republished, modified,
                    distributed or commercially exploited without prior
                    written permission.
                </p>
            </PageSection>

            <PageSection title="External Websites">
                <p>
                    Third-party links are provided for convenience. Friendly
                    Tours does not control and is not responsible for external
                    website content, availability, security or privacy
                    practices.
                </p>
            </PageSection>

            <PageSection title="Limitation of Liability">
                <p>
                    To the maximum extent permitted by law, Friendly Tours is
                    not responsible for losses caused by third-party service
                    providers, events beyond reasonable control or
                    circumstances that could not reasonably have been
                    prevented.
                </p>

                <p>
                    Nothing in these Terms removes consumer rights that cannot
                    legally be excluded.
                </p>
            </PageSection>

            <PageSection title="Privacy and Confidentiality">
                <p>
                    Personal information supplied through the website or our
                    services is managed according to the Friendly Tours
                    Privacy Policy.
                </p>

                <p>
                    Although reasonable security measures are applied,
                    internet communications cannot be guaranteed to be
                    completely secure.
                </p>
            </PageSection>
        </StaticPageLayout>
    );
}
