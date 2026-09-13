<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBookingDocumentRequest;
use App\Http\Requests\Admin\UpdateBookingDocumentRequest;
use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\EmailTemplate;
use App\Models\TourBooking;
use App\Models\User;
use App\Services\BookingDocuments\BookingDocumentPdfService;
use App\Services\BookingEmails\BookingTemplateVariableService;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class BookingDocumentController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking documents'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'document_type' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:50'],
        ]);

        $documents = BookingDocument::query()
            ->with([
                'tourBooking',
                'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency,pickup_date,pickup_time,pickup_location,dropoff_location',
                'bookingPayment:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
                'issuedBy:id,name,email',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('document_number', 'like', "%{$search}%")
                        ->orWhereHas('tourBooking', function ($bookingQuery) use ($search) {
                            $this->applyTourBookingSearch($bookingQuery, $search);
                        })
                        ->orWhereHas('tourBooking.tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        });
                });
            })
            ->when($filters['document_type'] ?? null, function ($query, string $documentType) {
                $query->where('document_type', $documentType);
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (BookingDocument $document) => $this->formatBookingDocument($document));

        return Inertia::render('Admin/BookingDocuments/Index', [
            'documents' => $documents,
            'filters' => $filters,
            'documentTypes' => BookingDocument::documentTypes(),
            'statuses' => BookingDocument::statuses(),
            'can' => [
                'create' => $request->user()->can('create booking documents'),
                'edit' => $request->user()->can('edit booking documents'),
                'delete' => $request->user()->can('delete booking documents'),
                'view' => $request->user()->can('view booking documents'),
                'generate_pdf' => $request->user()->can('generate booking document PDFs'),
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create booking documents'), 403);

        return Inertia::render('Admin/BookingDocuments/Create', [
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'documentTypes' => BookingDocument::documentTypes(),
            'statuses' => BookingDocument::statuses(),
        ]);
    }

    public function store(StoreBookingDocumentRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $this->ensureRelatedRecordsBelongToBooking($validated);

        if (empty($validated['document_number'])) {
            $validated['document_number'] = $this->generateDocumentNumber();
        }

        if ($request->hasFile('document_file')) {
            $validated['generated_file_path'] = $request
                ->file('document_file')
                ->store('booking-documents/files', 'public');
        }

        unset($validated['document_file']);

        $validated = $this->applyStatusDefaults($request, $validated);

        if (Schema::hasColumn('booking_documents', 'created_by')) {
            $validated['created_by'] = $request->user()->id;
        }

        if (Schema::hasColumn('booking_documents', 'updated_by')) {
            $validated['updated_by'] = $request->user()->id;
        }

        BookingDocument::query()->create($validated);

        return redirect()
            ->route('admin.booking-documents.index')
            ->with('success', 'Booking document created successfully.');
    }

    public function edit(Request $request, BookingDocument $bookingDocument): Response
    {
        abort_unless($request->user()->can('edit booking documents'), 403);

        $bookingDocument->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
            'tourBooking.bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency,pickup_date,pickup_time,pickup_location,dropoff_location',
            'tourBooking.bookingPayments:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
            'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency,pickup_date,pickup_time,pickup_location,dropoff_location',
            'bookingPayment:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
            'issuedBy:id,name,email',
        ]);

        return Inertia::render('Admin/BookingDocuments/Edit', [
            'bookingDocument' => $this->formatBookingDocument($bookingDocument),
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'documentTypes' => BookingDocument::documentTypes(),
            'statuses' => BookingDocument::statuses(),
            'emailTemplates' => $this->emailTemplates(),
            'supportedEmailVariables' => app(BookingTemplateVariableService::class)->supportedVariables(),
            'can' => [
                'view' => $request->user()->can('view booking documents'),
                'generate_pdf' => $request->user()->can('generate booking document PDFs'),
                'send_email' => $request->user()->can('send booking emails'),
            ],
        ]);
    }

    public function update(UpdateBookingDocumentRequest $request, BookingDocument $bookingDocument): RedirectResponse
    {
        $validated = $request->validated();

        $this->ensureRelatedRecordsBelongToBooking($validated);

        if (empty($validated['document_number'])) {
            $validated['document_number'] = $bookingDocument->document_number ?: $this->generateDocumentNumber();
        }

        if ($request->boolean('remove_document_file') && $bookingDocument->generated_file_path) {
            Storage::disk('public')->delete($bookingDocument->generated_file_path);
            $validated['generated_file_path'] = null;
        }

        if ($request->hasFile('document_file')) {
            if ($bookingDocument->generated_file_path) {
                Storage::disk('public')->delete($bookingDocument->generated_file_path);
            }

            $validated['generated_file_path'] = $request
                ->file('document_file')
                ->store('booking-documents/files', 'public');
        }

        unset($validated['document_file'], $validated['remove_document_file']);

        $validated = $this->applyStatusDefaults($request, $validated);

        if (Schema::hasColumn('booking_documents', 'updated_by')) {
            $validated['updated_by'] = $request->user()->id;
        }

        $bookingDocument->update($validated);

        return redirect()
            ->route('admin.booking-documents.index')
            ->with('success', 'Booking document updated successfully.');
    }

    public function destroy(Request $request, BookingDocument $bookingDocument): RedirectResponse
    {
        abort_unless($request->user()->can('delete booking documents'), 403);

        $bookingDocument->delete();

        return redirect()
            ->route('admin.booking-documents.index')
            ->with('success', 'Booking document deleted successfully.');
    }

    public function generatePdf(
        Request $request,
        BookingDocument $bookingDocument,
        BookingDocumentPdfService $pdfService
    ): RedirectResponse {
        abort_unless($request->user()->can('generate booking document PDFs'), 403);

        $pdfService->generate($bookingDocument);

        $bookingDocument->refresh();

        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view booking documents',
            category: AdminNotificationService::CATEGORY_DOCUMENT,
            priority: AdminNotificationService::PRIORITY_NORMAL,
            title: 'Booking document PDF generated',
            message: $this->documentGeneratedNotificationMessage($bookingDocument),
            actionUrl: route('admin.booking-documents.edit', $bookingDocument->uuid),
            actionLabel: 'View Document',
            relatedType: BookingDocument::class,
            relatedId: $bookingDocument->id,
            relatedUuid: $bookingDocument->uuid,
        );

        return redirect()
            ->back()
            ->with('success', 'PDF generated successfully.');
    }

    public function previewPdf(
        Request $request,
        BookingDocument $bookingDocument,
        BookingDocumentPdfService $pdfService
    ): SymfonyResponse {
        abort_unless($request->user()->can('view booking documents'), 403);

        return $pdfService->stream($bookingDocument);
    }

    public function downloadPdf(
        Request $request,
        BookingDocument $bookingDocument,
        BookingDocumentPdfService $pdfService
    ): SymfonyResponse {
        abort_unless($request->user()->can('view booking documents'), 403);

        if (
            empty($bookingDocument->generated_file_path)
            || ! Storage::disk('public')->exists($bookingDocument->generated_file_path)
        ) {
            abort_unless($request->user()->can('generate booking document PDFs'), 403);

            $pdfService->generate($bookingDocument);
            $bookingDocument->refresh();
        }

        return Storage::disk('public')->download(
            $bookingDocument->generated_file_path,
            $pdfService->fileName($bookingDocument)
        );
    }

    private function bookings()
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency,pickup_date,pickup_time,pickup_location,dropoff_location',
                'bookingPayments:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
            ])
            ->latest()
            ->get()
            ->map(fn (TourBooking $booking) => $this->formatTourBooking($booking))
            ->values();
    }

    private function users()
    {
        return User::query()
            ->orderBy('name')
            ->get(['id', 'name', 'email']);
    }

    private function emailTemplates()
    {
        return EmailTemplate::query()
            ->when(Schema::hasColumn('email_templates', 'status'), function ($query) {
                $query->whereIn('status', ['active', 'published']);
            })
            ->orderBy('title')
            ->get()
            ->map(fn (EmailTemplate $template) => [
                'id' => $template->id,
                'uuid' => $template->uuid ?? null,
                'title' => $template->title,
                'subject' => $template->subject ?? $template->title,
                'body' => $template->body ?? $template->content ?? $template->message ?? '',
            ])
            ->values();
    }

    private function generateDocumentNumber(): string
    {
        $nextId = ((int) BookingDocument::query()->max('id')) + 1;

        return 'CEY-DOC-' . now()->format('Y') . '-' . str_pad((string) $nextId, 6, '0', STR_PAD_LEFT);
    }

    private function ensureRelatedRecordsBelongToBooking(array $validated): void
    {
        if (! empty($validated['booking_plan_id'])) {
            $planExists = BookingPlan::query()
                ->where('id', $validated['booking_plan_id'])
                ->where('tour_booking_id', $validated['tour_booking_id'])
                ->exists();

            abort_unless($planExists, 422, 'Selected booking plan does not belong to the selected booking.');
        }

        if (! empty($validated['booking_payment_id'])) {
            $paymentExists = BookingPayment::query()
                ->where('id', $validated['booking_payment_id'])
                ->where('tour_booking_id', $validated['tour_booking_id'])
                ->exists();

            abort_unless($paymentExists, 422, 'Selected booking payment does not belong to the selected booking.');
        }
    }

    private function applyStatusDefaults(Request $request, array $validated): array
    {
        if (
            isset($validated['status'])
            && in_array($validated['status'], ['issued', 'sent'], true)
        ) {
            if (Schema::hasColumn('booking_documents', 'issued_by')) {
                $validated['issued_by'] = $validated['issued_by'] ?? $request->user()->id;
            }

            if (Schema::hasColumn('booking_documents', 'issue_date')) {
                $validated['issue_date'] = $validated['issue_date'] ?? now()->toDateString();
            }
        }

        if (
            isset($validated['status'])
            && $validated['status'] === 'sent'
            && Schema::hasColumn('booking_documents', 'sent_at')
        ) {
            $validated['sent_at'] = $validated['sent_at'] ?? now();
        }

        if (
            isset($validated['status'])
            && $validated['status'] !== 'sent'
            && Schema::hasColumn('booking_documents', 'sent_at')
            && empty($validated['sent_at'])
        ) {
            $validated['sent_at'] = null;
        }

        return $validated;
    }

    private function formatBookingDocument(BookingDocument $document): array
    {
        return [
            'id' => $document->id,
            'uuid' => $document->uuid,

            'tour_booking_id' => $document->tour_booking_id,
            'booking_plan_id' => $document->booking_plan_id,
            'booking_payment_id' => $document->booking_payment_id,

            'document_type' => $document->document_type,
            'document_type_label' => BookingDocument::documentTypes()[$document->document_type] ?? $document->document_type,

            'status' => $document->status,
            'status_label' => BookingDocument::statuses()[$document->status] ?? $document->status,

            'title' => $document->title,
            'document_number' => $document->document_number,

            'issue_date' => $this->formatDate($document->issue_date),
            'valid_from' => $this->formatDate($document->valid_from),
            'valid_until' => $this->formatDate($document->valid_until),

            'document_content' => $document->document_content,
            'customer_visible_note' => $document->customer_visible_note,
            'internal_admin_note' => $document->internal_admin_note,

            'generated_file_path' => $document->generated_file_path,
            'generated_file_url' => $document->generated_file_path
                ? Storage::disk('public')->url($document->generated_file_path)
                : null,

            'sent_at' => $this->formatDateTime($document->sent_at),

            'issued_by' => $document->issued_by,
            'issued_by_user' => $document->issuedBy,
            'issued_by_name' => $document->issuedBy?->name,

            'tour_booking' => $document->tourBooking
                ? $this->formatTourBooking($document->tourBooking)
                : null,

            'booking_plan' => $document->bookingPlan
                ? $this->formatBookingPlan($document->bookingPlan)
                : ($document->tourBooking?->bookingPlan
                    ? $this->formatBookingPlan($document->tourBooking->bookingPlan)
                    : null),

            'booking_payment' => $document->bookingPayment
                ? $this->formatBookingPayment($document->bookingPayment)
                : null,

            'tour_package_title' => $document->tourBooking?->tourPackage?->title,

            'customer_name' => $document->tourBooking
                ? $this->bookingValue($document->tourBooking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ], 'Unknown Customer')
                : 'Unknown Customer',

            'created_at' => $this->formatDateTime($document->created_at),
            'updated_at' => $this->formatDateTime($document->updated_at),

            'edit_url' => route('admin.booking-documents.edit', $document->uuid),
            'generate_pdf_url' => route('admin.booking-documents.generate-pdf', $document->uuid),
            'preview_pdf_url' => route('admin.booking-documents.preview-pdf', $document->uuid),
            'download_pdf_url' => route('admin.booking-documents.download-pdf', $document->uuid),
        ];
    }

    private function formatTourBooking(TourBooking $booking): array
    {
        return [
            'id' => $booking->id,
            'uuid' => $booking->uuid,

            'tour_package_id' => $booking->tour_package_id ?? null,
            'tour_package' => $booking->tourPackage,
            'tour_package_title' => $booking->tourPackage?->title,

            'customer_name' => $this->bookingValue($booking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer'),

            'customer_email' => $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            'customer_phone' => $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),

            'customer_country' => $this->bookingValue($booking, [
                'customer_country',
                'country',
                'guest_country',
                'nationality',
            ]),

            'travel_date' => $this->bookingValue($booking, [
                'travel_date',
                'travel_start_date',
                'arrival_date',
                'start_date',
                'preferred_date',
            ]),

            'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
            'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),

            'message' => $this->bookingValue($booking, [
                'message',
                'special_requirements',
                'special_request',
                'notes',
            ]),

            'booking_plan' => $booking->bookingPlan
                ? $this->formatBookingPlan($booking->bookingPlan)
                : null,

            'booking_payments' => $booking->bookingPayments
                ? $booking->bookingPayments
                    ->map(fn (BookingPayment $payment) => $this->formatBookingPayment($payment))
                    ->values()
                : [],
        ];
    }

    private function formatBookingPlan(BookingPlan $plan): array
    {
        return [
            'id' => $plan->id,
            'uuid' => $plan->uuid,
            'tour_booking_id' => $plan->tour_booking_id,
            'status' => $plan->status,
            'pickup_date' => $this->formatDate($plan->pickup_date),
            'pickup_time' => $plan->pickup_time,
            'pickup_location' => $plan->pickup_location,
            'dropoff_location' => $plan->dropoff_location,
            'final_price' => round((float) $plan->final_price, 2),
            'deposit_amount' => round((float) $plan->deposit_amount, 2),
            'balance_amount' => round((float) $plan->balance_amount, 2),
            'currency' => $plan->currency,
        ];
    }

    private function formatBookingPayment(BookingPayment $payment): array
    {
        return [
            'id' => $payment->id,
            'uuid' => $payment->uuid,
            'tour_booking_id' => $payment->tour_booking_id,
            'booking_plan_id' => $payment->booking_plan_id,
            'payment_type' => $payment->payment_type,
            'status' => $payment->status,
            'amount' => round((float) $payment->amount, 2),
            'currency' => $payment->currency,
            'payment_date' => $this->formatDate($payment->payment_date),
            'payment_method' => $payment->payment_method,
            'transaction_reference' => $payment->transaction_reference,
        ];
    }

    private function documentGeneratedNotificationMessage(BookingDocument $bookingDocument): string
    {
        $bookingDocument->loadMissing([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        $customerName = $bookingDocument->tourBooking
            ? $this->bookingValue($bookingDocument->tourBooking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer')
            : 'Unknown Customer';

        $packageTitle = $bookingDocument->tourBooking?->tourPackage?->title;
        $documentTitle = $bookingDocument->title ?: $bookingDocument->document_number ?: 'booking document';

        return "PDF generated for {$documentTitle}"
            . ($customerName ? " of {$customerName}" : '')
            . ($packageTitle ? " - {$packageTitle}" : '')
            . '.';
    }

    private function applyTourBookingSearch($bookingQuery, string $search): void
    {
        $columns = [
            'customer_name',
            'name',
            'full_name',
            'guest_name',
            'contact_name',
            'customer_email',
            'email',
            'guest_email',
            'contact_email',
            'customer_phone',
            'phone',
            'mobile',
            'phone_number',
            'contact_number',
            'contact_phone',
            'customer_country',
            'country',
            'guest_country',
            'nationality',
        ];

        $availableColumns = array_values(array_filter($columns, function ($column) {
            return Schema::hasColumn('tour_bookings', $column);
        }));

        if (empty($availableColumns)) {
            return;
        }

        $bookingQuery->where(function ($query) use ($availableColumns, $search) {
            foreach ($availableColumns as $index => $column) {
                if ($index === 0) {
                    $query->where($column, 'like', "%{$search}%");
                } else {
                    $query->orWhere($column, 'like', "%{$search}%");
                }
            }
        });
    }

    private function bookingValue(TourBooking $booking, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (array_key_exists($column, $booking->getAttributes())) {
                return $booking->{$column};
            }
        }

        return $default;
    }

    private function formatDate(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d');
        } catch (\Throwable) {
            return null;
        }
    }

    private function formatDateTime(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d H:i');
        } catch (\Throwable) {
            return null;
        }
    }
}
