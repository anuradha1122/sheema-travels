<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingFinancialDocument;
use App\Models\TourBooking;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class BookingFinancialDocumentController extends Controller
{
    public function generateInvoice(Request $request, TourBooking $tourBooking): RedirectResponse
    {
        abort_unless($request->user()->can('generate booking financial documents'), 403);

        $tourBooking->load([
            'tourPackage:id,title',
            'offer:id,title,promo_code',
        ]);

        $document = DB::transaction(function () use ($request, $tourBooking) {
            $payload = $this->buildDocumentPayload(
                tourBooking: $tourBooking,
                documentType: BookingFinancialDocument::TYPE_INVOICE,
                bookingPaymentId: null,
                createdBy: $request->user()->id
            );

            $document = BookingFinancialDocument::create($payload);

            $this->generatePdf($document);

            return $document;
        });

        return back()->with('success', "Invoice {$document->document_number} generated successfully.");
    }

    public function generateReceipt(Request $request, TourBooking $tourBooking): RedirectResponse
    {
        abort_unless($request->user()->can('generate booking financial documents'), 403);

        $validated = $request->validate([
            'booking_payment_id' => ['nullable', 'integer', 'exists:booking_payments,id'],
        ]);

        $tourBooking->load([
            'tourPackage:id,title',
            'offer:id,title,promo_code',
        ]);

        $bookingPayment = null;

        if (! empty($validated['booking_payment_id']) && Schema::hasTable('booking_payments')) {
            $bookingPayment = DB::table('booking_payments')
                ->where('id', $validated['booking_payment_id'])
                ->first();
        }

        $document = DB::transaction(function () use ($request, $tourBooking, $bookingPayment) {
            $payload = $this->buildDocumentPayload(
                tourBooking: $tourBooking,
                documentType: BookingFinancialDocument::TYPE_RECEIPT,
                bookingPaymentId: $bookingPayment?->id,
                createdBy: $request->user()->id,
                bookingPayment: $bookingPayment
            );

            $document = BookingFinancialDocument::create($payload);

            $this->generatePdf($document);

            return $document;
        });

        return back()->with('success', "Receipt {$document->document_number} generated successfully.");
    }

    public function download(Request $request, BookingFinancialDocument $bookingFinancialDocument): BinaryFileResponse|RedirectResponse
    {
        abort_unless($request->user()->can('view booking financial documents'), 403);

        if (
            empty($bookingFinancialDocument->generated_file_path)
            || ! Storage::disk('local')->exists($bookingFinancialDocument->generated_file_path)
        ) {
            return back()->with(
                'error',
                'PDF file was not found. Please regenerate this invoice or receipt.'
            );
        }

        return response()->download(
            Storage::disk('local')->path($bookingFinancialDocument->generated_file_path),
            "{$bookingFinancialDocument->document_number}.pdf"
        );
    }

    public function destroy(Request $request, BookingFinancialDocument $bookingFinancialDocument): RedirectResponse
    {
        abort_unless($request->user()->can('delete booking financial documents'), 403);

        if ($bookingFinancialDocument->generated_file_path) {
            Storage::disk('local')->delete($bookingFinancialDocument->generated_file_path);
        }

        $bookingFinancialDocument->delete();

        return back()->with('success', 'Financial document deleted successfully.');
    }

    private function buildDocumentPayload(
        TourBooking $tourBooking,
        string $documentType,
        ?int $bookingPaymentId,
        ?int $createdBy,
        mixed $bookingPayment = null
    ): array {
        $currency = $this->bookingValue($tourBooking, [
            'currency',
        ], 'USD');

        $originalAmount = (float) $this->bookingValue($tourBooking, [
            'original_price',
            'estimated_total',
            'final_price',
            'total_price',
        ], 0);

        $discountAmount = (float) $this->bookingValue($tourBooking, [
            'promo_discount_amount',
            'discount_amount',
        ], 0);

        $finalAmount = (float) $this->bookingValue($tourBooking, [
            'final_price_after_discount',
            'estimated_total',
            'final_price',
            'total_price',
        ], max($originalAmount - $discountAmount, 0));

        $paidAmount = $documentType === BookingFinancialDocument::TYPE_RECEIPT
            ? $this->paymentAmount($bookingPayment)
            : $this->paidAmountFromBooking($tourBooking);

        $balanceAmount = max($finalAmount - $paidAmount, 0);

        return [
            'tour_booking_id' => $tourBooking->id,
            'booking_payment_id' => $bookingPaymentId,
            'document_type' => $documentType,
            'status' => BookingFinancialDocument::STATUS_GENERATED,
            'document_number' => $this->nextDocumentNumber($documentType),
            'issue_date' => now()->toDateString(),
            'due_date' => $documentType === BookingFinancialDocument::TYPE_INVOICE
                ? now()->addDays(7)->toDateString()
                : null,
            'customer_name' => $this->bookingValue($tourBooking, [
                'customer_name',
                'guest_name',
                'name',
            ]),
            'customer_email' => $this->bookingValue($tourBooking, [
                'email',
                'customer_email',
                'guest_email',
                'contact_email',
            ]),
            'customer_phone' => $this->bookingValue($tourBooking, [
                'phone',
                'customer_phone',
                'guest_phone',
                'contact_phone',
            ]),
            'currency' => $currency,
            'original_amount' => $originalAmount,
            'discount_amount' => $discountAmount,
            'final_amount' => $finalAmount,
            'paid_amount' => $paidAmount,
            'balance_amount' => $balanceAmount,
            'promo_code' => $tourBooking->promo_code,
            'customer_visible' => true,
            'customer_visible_note' => $documentType === BookingFinancialDocument::TYPE_INVOICE
                ? 'Invoice generated for your booking.'
                : 'Receipt generated for your payment.',
            'generated_at' => now(),
            'created_by' => $createdBy,
            'updated_by' => $createdBy,
        ];
    }

    private function generatePdf(BookingFinancialDocument $document): void
    {
        $document->load([
            'tourBooking.tourPackage:id,title',
            'tourBooking.offer:id,title,promo_code',
        ]);

        $view = $document->isInvoice()
            ? 'pdf.booking-financial-documents.invoice'
            : 'pdf.booking-financial-documents.receipt';

        $pdf = Pdf::loadView($view, [
            'document' => $document,
            'booking' => $document->tourBooking,
            'package' => $document->tourBooking?->tourPackage,
            'offer' => $document->tourBooking?->offer,
        ])->setPaper('a4');

        $folder = 'booking-financial-documents/' . now()->format('Y/m');
        $filename = Str::slug($document->document_number) . '.pdf';
        $path = "{$folder}/{$filename}";

        Storage::disk('local')->makeDirectory($folder);

        $saved = Storage::disk('local')->put($path, $pdf->output());

        if (! $saved || ! Storage::disk('local')->exists($path)) {
            throw new \RuntimeException("Failed to generate PDF file: {$path}");
        }

        $document->update([
            'generated_file_path' => $path,
            'generated_at' => now(),
        ]);
    }

    private function nextDocumentNumber(string $documentType): string
    {
        $prefix = $documentType === BookingFinancialDocument::TYPE_INVOICE
            ? 'CEY-INV'
            : 'CEY-RCP';

        $year = now()->format('Y');

        $lastId = BookingFinancialDocument::withTrashed()
            ->where('document_type', $documentType)
            ->whereYear('created_at', now()->year)
            ->max('id');

        $sequence = str_pad((string) (($lastId ?? 0) + 1), 6, '0', STR_PAD_LEFT);

        return "{$prefix}-{$year}-{$sequence}";
    }

    private function bookingValue(TourBooking $tourBooking, array $fields, mixed $default = null): mixed
    {
        foreach ($fields as $field) {
            if (isset($tourBooking->{$field}) && filled($tourBooking->{$field})) {
                return $tourBooking->{$field};
            }
        }

        return $default;
    }

    private function paidAmountFromBooking(TourBooking $tourBooking): float
    {
        foreach (['paid_amount', 'deposit_amount', 'amount_paid'] as $field) {
            if (isset($tourBooking->{$field}) && is_numeric($tourBooking->{$field})) {
                return (float) $tourBooking->{$field};
            }
        }

        if (! Schema::hasTable('booking_payments')) {
            return 0;
        }

        $amountColumn = $this->firstExistingColumn('booking_payments', [
            'amount',
            'paid_amount',
            'payment_amount',
            'total_amount',
        ]);

        if (! $amountColumn) {
            return 0;
        }

        $statusColumn = $this->firstExistingColumn('booking_payments', [
            'status',
            'payment_status',
        ]);

        $query = DB::table('booking_payments')
            ->where('tour_booking_id', $tourBooking->id);

        if ($statusColumn) {
            $query->whereIn($statusColumn, [
                'paid',
                'completed',
                'confirmed',
                'received',
                'success',
            ]);
        }

        return (float) $query->sum($amountColumn);
    }

    private function paymentAmount(mixed $bookingPayment): float
    {
        if (! $bookingPayment) {
            return 0;
        }

        foreach (['amount', 'paid_amount', 'payment_amount', 'total_amount'] as $field) {
            if (isset($bookingPayment->{$field}) && is_numeric($bookingPayment->{$field})) {
                return (float) $bookingPayment->{$field};
            }
        }

        return 0;
    }

    private function firstExistingColumn(string $table, array $columns): ?string
    {
        if (! Schema::hasTable($table)) {
            return null;
        }

        foreach ($columns as $column) {
            if (Schema::hasColumn($table, $column)) {
                return $column;
            }
        }

        return null;
    }
}
