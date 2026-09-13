import { Link, router } from '@inertiajs/react';
import {
    Download,
    Eye,
    FileDown,
    Loader2,
} from 'lucide-react';
import { useState } from 'react';

export default function BookingDocumentPdfActions({
    document,
    canGenerate = false,
    canView = true,
    size = 'sm',
}) {
    const [processing, setProcessing] = useState(false);

    const generatePdf = () => {
        if (!document?.generate_pdf_url) {
            return;
        }

        setProcessing(true);

        router.post(document.generate_pdf_url, {}, {
            preserveScroll: true,
            onFinish: () => setProcessing(false),
        });
    };

    const buttonSize = size === 'xs'
        ? 'px-2.5 py-1.5 text-xs'
        : 'px-3 py-2 text-sm';

    return (
        <div className="flex flex-wrap items-center gap-2">
            {canGenerate && (
                <button
                    type="button"
                    onClick={generatePdf}
                    disabled={processing}
                    className={`inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-60 ${buttonSize}`}
                >
                    {processing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <FileDown className="h-4 w-4" />
                    )}
                    Generate PDF
                </button>
            )}

            {canView && document?.preview_pdf_url && (
                <a
                    href={document.preview_pdf_url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 ${buttonSize}`}
                >
                    <Eye className="h-4 w-4" />
                    Preview
                </a>
            )}

            {canView && document?.download_pdf_url && (
                <a
                    href={document.download_pdf_url}
                    className={`inline-flex items-center gap-1.5 rounded-lg bg-gray-900 font-semibold text-white shadow-sm transition hover:bg-gray-700 ${buttonSize}`}
                >
                    <Download className="h-4 w-4" />
                    Download
                </a>
            )}

            {document?.generated_file_url && (
                <Link
                    href={document.generated_file_url}
                    className="text-xs font-medium text-emerald-700 hover:text-emerald-900"
                >
                    PDF ready
                </Link>
            )}
        </div>
    );
}
