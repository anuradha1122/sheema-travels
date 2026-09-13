<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreQuoteRequestRequest;
use App\Mail\AdminQuoteRequestReceivedMail;
use App\Mail\PublicQuoteRequestReceivedMail;
use App\Models\QuoteRequest;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class QuoteRequestController extends Controller
{
    public function store(StoreQuoteRequestRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $quoteRequest = QuoteRequest::create([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'] ?? null,
            'customer_phone' => $validated['customer_phone'],
            'customer_country' => $validated['customer_country'] ?? null,
            'travel_date' => $validated['travel_date'] ?? null,
            'adults' => $validated['adults'],
            'children' => $validated['children'] ?? 0,
            'message' => $validated['message'] ?? null,
            'status' => QuoteRequest::STATUS_NEW,
        ]);

        $this->sendQuoteRequestEmails($quoteRequest);

        return back()->with(
            'success',
            'Your quote request has been submitted successfully.'
        );
    }

    private function sendQuoteRequestEmails(
        QuoteRequest $quoteRequest
    ): void {
        $this->sendCustomerQuoteRequestEmail($quoteRequest);

        $this->sendAdminQuoteRequestEmail($quoteRequest);
    }

    private function sendCustomerQuoteRequestEmail(
        QuoteRequest $quoteRequest
    ): void {
        $customerEmail = $quoteRequest->customer_email;

        if (empty($customerEmail)) {
            return;
        }

        try {
            Mail::to($customerEmail)->send(
                new PublicQuoteRequestReceivedMail($quoteRequest)
            );
        } catch (\Throwable $exception) {
            Log::error('Customer quote request email failed.', [
                'quote_request_id' => $quoteRequest->id,
                'quote_request_uuid' => $quoteRequest->uuid,
                'customer_email' => $customerEmail,
                'error' => $exception->getMessage(),
            ]);
        }
    }

    private function sendAdminQuoteRequestEmail(
        QuoteRequest $quoteRequest
    ): void {
        $adminEmail = SiteSetting::current()->email;

        if (empty($adminEmail)) {
            Log::warning(
                'Admin quote request email was not sent because Site Settings email is empty.',
                [
                    'quote_request_id' => $quoteRequest->id,
                    'quote_request_uuid' => $quoteRequest->uuid,
                ]
            );

            return;
        }

        try {
            Mail::to($adminEmail)->send(
                new AdminQuoteRequestReceivedMail($quoteRequest)
            );
        } catch (\Throwable $exception) {
            Log::error('Admin quote request email failed.', [
                'quote_request_id' => $quoteRequest->id,
                'quote_request_uuid' => $quoteRequest->uuid,
                'admin_email' => $adminEmail,
                'error' => $exception->getMessage(),
            ]);
        }
    }
}
