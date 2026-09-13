import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

export default function GoogleAnalytics() {
    const { siteSetting } = usePage().props;
    const { url } = usePage();

    const measurementId =
        siteSetting?.google_analytics_id?.trim();

    useEffect(() => {
        if (
            !measurementId ||
            !measurementId.startsWith('G-')
        ) {
            return;
        }

        const scriptId = 'google-analytics-gtag';

        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');

            script.id = scriptId;
            script.async = true;
            script.src =
                `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;

            document.head.appendChild(script);
        }

        window.dataLayer = window.dataLayer || [];

        window.gtag =
            window.gtag ||
            function gtag() {
                window.dataLayer.push(arguments);
            };

        window.gtag('js', new Date());

        window.gtag('config', measurementId, {
            send_page_view: false,
        });
    }, [measurementId]);

    useEffect(() => {
        if (
            !measurementId ||
            !measurementId.startsWith('G-') ||
            typeof window.gtag !== 'function'
        ) {
            return;
        }

        window.gtag('event', 'page_view', {
            page_title: document.title,
            page_location: window.location.href,
            page_path:
                window.location.pathname +
                window.location.search,
        });
    }, [url, measurementId]);

    return null;
}
