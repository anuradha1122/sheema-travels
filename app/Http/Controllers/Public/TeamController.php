<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    public function index(): Response
    {
        $featuredMembers = TeamMember::query()
            ->active()
            ->featured()
            ->ordered()
            ->take(6)
            ->get();

        $teamMembers = TeamMember::query()
            ->active()
            ->ordered()
            ->get();

        return Inertia::render('Public/Team/Index', [
            'featuredMembers' => $featuredMembers,
            'teamMembers' => $teamMembers,
            'seo' => [
                'title' => 'Our Team - Friendly Tours',
                'description' => 'Meet the Friendly Tours team behind your Sri Lanka travel experiences, tour planning and customer support.',
            ],
        ]);
    }
}
