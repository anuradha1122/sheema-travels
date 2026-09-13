<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\BookingFinancialDocument;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class BookingFinancialDocumentController extends Controller
{
    public function download(Request $request, BookingFinancialDocument $bookingFinancialDocument): BinaryFileResponse
    {
        abort_unless($request->hasValidSignature(), 403);

        abort_unless($bookingFinancialDocument->customer_visible, 403);

        abort_if(
            empty($bookingFinancialDocument->generated_file_path)
            || ! Storage::disk('local')->exists($bookingFinancialDocument->generated_file_path),
            404,
            'Generated PDF file not found.'
        );

        return response()->download(
            storage_path('app/' . $bookingFinancialDocument->generated_file_path),
            "{$bookingFinancialDocument->document_number}.pdf"
        );
    }
}
