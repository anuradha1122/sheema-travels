import StaticPageLayout, {
    BulletList,
    PageSection,
} from '@/Components/Public/StaticPageLayout';

export default function About() {
    const services = [
        'Customized Sri Lanka holiday packages',
        'Private round tours',
        'Family and honeymoon holidays',
        'Luxury and budget travel packages',
        'Wildlife safari and cultural heritage tours',
        'Beach, adventure, Ayurveda and wellness tours',
        'Ramayana tours and cruise passenger excursions',
        'Corporate and incentive travel',
        'Airport and hotel transfers',
        'Chauffeur-driven car, van and coach hire',
    ];

    const commitments = [
        'Competitive and transparent prices',
        'No hidden charges',
        'Comfortable and regularly maintained vehicles',
        'Professional and experienced chauffeurs',
        'Flexible tour planning',
        'Secure booking processes',
        '24/7 customer support',
        'Safe and reliable transportation',
        'Personalized holiday experiences',
    ];

    const credentials = [
        {
            label: 'Friendly Tours (Pvt) Ltd',
            value: 'PV 00355802',
        },
        {
            label: 'Sheema Travels (Pvt) Ltd',
            value: 'PV 00238750',
        },
        {
            label: 'SLTDA Certificate of Provisional Registration',
            value: '2026/SLTDA/SQA/PRO/TA/01170/1953',
        },
        {
            label: 'SLTDA Licence to Carry on Business as a Travel Agent',
            value: 'TA/2026/0440',
        },
        {
            label: 'SLTDA Certificate of Registration as a Travel Agent',
            value: 'SLTDA/SQA/TA/02519',
        },
    ];

    return (
        <StaticPageLayout
            title="About Friendly Tours"
            subtitle="Discover the experience, credentials and commitment behind Friendly Tours (Pvt) Ltd."
        >
            <PageSection title="Who We Are">
                <p>
                    Friendly Tours (Pvt) Ltd is a Sri Lankan travel company
                    specializing in tailor-made holiday packages, private
                    tours, airport transfers, chauffeur-driven vehicles and
                    luxury transportation services.
                </p>

                <p>
                    Friendly Tours (Pvt) Ltd operates as a subsidiary of
                    Sheema Travels (Pvt) Ltd. Our parent company, Sheema
                    Travels, has served Sri Lanka&apos;s tourism industry since
                    2015 and is registered with the Sri Lanka Tourism
                    Development Authority (SLTDA).
                </p>

                <p>
                    Through the experience and operational strength of Sheema
                    Travels, Friendly Tours provides reliable travel planning,
                    transportation and personalized holiday experiences for
                    visitors exploring Sri Lanka.
                </p>
            </PageSection>

            <PageSection title="Our Parent Company">
                <p>
                    Sheema Travels (Pvt) Ltd is an established Sri Lankan
                    inbound travel company providing tourism services,
                    chauffeur-driven transportation, airport transfers,
                    customized holidays, safari experiences and corporate
                    travel services.
                </p>

                <p>
                    Since 2015, Sheema Travels has supported travellers
                    visiting Sri Lanka with professional travel planning and
                    transportation services. Friendly Tours benefits from this
                    experience, established operating network and industry
                    knowledge.
                </p>
            </PageSection>

            <PageSection title="Company Registration & Tourism Credentials">
                <p>
                    Friendly Tours and its parent company operate within the
                    Sri Lankan travel and tourism sector with the following
                    company and tourism registration credentials.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {credentials.map((credential) => (
                        <div
                            key={credential.label}
                            className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                        >
                            <p className="text-sm font-bold text-slate-900">
                                {credential.label}
                            </p>

                            <p className="mt-2 break-words text-sm font-semibold text-teal-800">
                                {credential.value}
                            </p>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageSection title="Tourism Industry Associations">
                <p>
                    Our travel services are presented in connection with
                    recognized tourism-sector standards and organizations.
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div className="flex min-h-[180px] items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                        <img
                            src="/images/partners/sltda-logo.jpeg"
                            alt="Sri Lanka Tourism Development Authority"
                            className="max-h-24 max-w-full object-contain"
                        />
                    </div>

                    <div className="flex min-h-[180px] items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                        <img
                            src="/images/partners/wttc-logo.jpeg"
                            alt="World Travel and Tourism Council"
                            className="max-h-24 max-w-full object-contain"
                        />
                    </div>
                </div>
            </PageSection>

            <PageSection title="Why We Started">
                <p>
                    Friendly Tours was established with a simple mission:
                    to make travelling around Sri Lanka easy, affordable,
                    safe and unforgettable.
                </p>

                <p>
                    The business developed from professional transportation
                    and airport transfer services into complete holiday
                    planning, hotel reservations, safari experiences,
                    chauffeur-driven tours and fully customized travel
                    packages.
                </p>
            </PageSection>

            <PageSection title="Our Services">
                <BulletList items={services} />
            </PageSection>

            <PageSection title="Private Chauffeur Tours">
                <p>
                    Our English-speaking professional chauffeurs combine
                    local knowledge with courteous service. They assist
                    couples, families, solo travellers, business travellers
                    and groups travelling throughout Sri Lanka.
                </p>

                <p>
                    Our chauffeur-driven tours are designed to provide
                    flexibility, privacy and comfort while allowing travellers
                    to experience Sri Lanka at their own pace.
                </p>
            </PageSection>

            <PageSection title="Airport Transfers">
                <p>
                    We provide private airport transfers to and from
                    Bandaranaike International Airport, including transfers
                    to Colombo, Kandy, Sigiriya, Ella, Nuwara Eliya, Yala,
                    Bentota, Galle, Mirissa, Trincomalee, Arugam Bay, Jaffna
                    and destinations throughout Sri Lanka.
                </p>

                <BulletList
                    items={[
                        'Meet and greet service',
                        'Flight monitoring',
                        'Fixed prices',
                        'No hidden charges',
                        'Private air-conditioned vehicles',
                        '24/7 customer support',
                        'Professional drivers',
                    ]}
                />
            </PageSection>

            <PageSection title="Our Vehicle Fleet">
                <p>
                    Friendly Tours works with a range of well-maintained
                    vehicles suitable for individual travellers, couples,
                    families, corporate travellers and larger groups.
                </p>

                <BulletList
                    items={[
                        'Economy and standard cars',
                        'Luxury and hybrid vehicles',
                        'SUVs and MPVs',
                        'Toyota KDH vans and luxury vans',
                        'Mercedes-Benz Vito vehicles',
                        'Mini buses and luxury coaches',
                    ]}
                />
            </PageSection>

            <PageSection title="Our Commitment">
                <BulletList items={commitments} />
            </PageSection>

            <PageSection title="Our Vision">
                <p>
                    To become one of Sri Lanka&apos;s most trusted and preferred
                    travel companies by delivering world-class tourism
                    services, innovative holiday experiences and exceptional
                    customer satisfaction.
                </p>
            </PageSection>

            <PageSection title="Our Mission">
                <p>
                    Our mission is to create unforgettable Sri Lankan holidays
                    through professional travel planning, reliable
                    transportation, quality accommodation, personalized
                    service and carefully designed travel experiences.
                </p>
            </PageSection>
        </StaticPageLayout>
    );
}
