<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class StaticPageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('Public/StaticPages/About');
    }

    public function terms(): Response
    {
        return Inertia::render('Public/StaticPages/Terms');
    }

    public function privacy(): Response
    {
        return Inertia::render('Public/StaticPages/Privacy');
    }

    public function cancellation(): Response
    {
        return Inertia::render('Public/StaticPages/Cancellation');
    }
}
