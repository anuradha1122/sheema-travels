import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

export default function MetaPixel() {
    const { siteSetting } = usePage().props;
    const { url } = usePage();

    const pixelId = siteSetting?.meta_pixel_id?.trim();

    useEffect(() => {
        if (!pixelId) {
            return;
        }

        if (typeof window.fbq !== 'function') {
            !function(f, b, e, v, n, t, s) {
                if (f.fbq) return;

                n = f.fbq = function() {
                    n.callMethod
                        ? n.callMethod.apply(n, arguments)
                        : n.queue.push(arguments);
                };

                if (!f._fbq) {
                    f._fbq = n;
                }

                n.push = n;
                n.loaded = true;
                n.version = '2.0';
                n.queue = [];

                t = b.createElement(e);
                t.async = true;
                t.src = v;

                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
            }(
                window,
                document,
                'script',
                'https://connect.facebook.net/en_US/fbevents.js'
            );
        }

        window.fbq('init', pixelId);
    }, [pixelId]);

    useEffect(() => {
        if (
            !pixelId ||
            typeof window.fbq !== 'function'
        ) {
            return;
        }

        window.fbq('track', 'PageView');
    }, [url, pixelId]);

    return null;
}
