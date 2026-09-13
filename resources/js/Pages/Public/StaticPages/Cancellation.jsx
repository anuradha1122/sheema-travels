import StaticPageLayout, {
    PageSection,
} from '@/Components/Public/StaticPageLayout';

function PolicyCard({
    title,
    children,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-lg font-black text-teal-950">
                {title}
            </h3>

            <div className="mt-2 text-slate-700">
                {children}
            </div>
        </div>
    );
}

export default function Cancellation() {
    return (
        <StaticPageLayout
            title="Cancellation Policy"
            subtitle="Important cancellation, deposit and refund conditions for Friendly Tours bookings."
        >
            <PageSection title="Cancellation and Refund Conditions">
                <div className="grid gap-5">
                    <PolicyCard title="More Than 7 Days Before Departure">
                        <p>
                            Bookings cancelled more than seven days before the
                            scheduled tour or service start date are eligible
                            for a full refund of amounts paid, excluding the
                            non-refundable deposit.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="Less Than 2 Days Before Departure">
                        <p>
                            Bookings cancelled less than two days before the
                            scheduled start date are not eligible for a refund.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="No-Show">
                        <p>
                            Reservations resulting in a no-show are
                            non-refundable.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="Booking Deposit">
                        <p>
                            A 10% deposit is required to confirm a booking.
                            The deposit is non-refundable. At the discretion
                            of Friendly Tours, it may be credited toward a
                            future booking.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="Refund Processing">
                        <p>
                            Once a cancellation and refund request has been
                            approved, please allow up to 14 business days for
                            the refund to be processed.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="Third-Party Expenses">
                        <p>
                            Airline tickets, visa charges, hotel payments,
                            travel insurance and other third-party costs may
                            be non-refundable through Friendly Tours.
                        </p>
                    </PolicyCard>

                    <PolicyCard title="Third-Party Bookings">
                        <p>
                            Reservations made through travel agents, online
                            travel agencies or other third parties are subject
                            to the cancellation and refund rules of the
                            relevant provider.
                        </p>
                    </PolicyCard>
                </div>
            </PageSection>

            <PageSection title="Contact Us Before Cancelling">
                <p>
                    Customers are encouraged to contact Friendly Tours before
                    cancelling a booking so that applicable supplier fees,
                    refund eligibility and alternative travel arrangements
                    can be reviewed.
                </p>
            </PageSection>
        </StaticPageLayout>
    );
}
