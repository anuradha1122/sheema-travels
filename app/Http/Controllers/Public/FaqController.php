<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use Inertia\Inertia;
use Inertia\Response;

class FaqController extends Controller
{
    public function index(): Response
    {
        $faqs = Faq::query()
            ->active()
            ->ordered()
            ->get()
            ->groupBy(fn (Faq $faq) => $faq->category ?: 'General');

        $featuredFaqs = Faq::query()
            ->active()
            ->featured()
            ->ordered()
            ->take(6)
            ->get();

        return Inertia::render('Public/Faqs/Index', [
            'faqs' => $faqs,
            'featuredFaqs' => $featuredFaqs,
            'seo' => [
                'title' => 'Frequently Asked Questions - Friendly Tours',
                'description' => 'Find answers to common questions about Sri Lanka tours, travel planning, payments, visas, weather and custom itineraries.',
            ],
        ]);
    }
}
