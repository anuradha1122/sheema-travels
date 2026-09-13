<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(): Response
    {
        $featuredPosts = BlogPost::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->published()
            ->featured()
            ->ordered()
            ->take(3)
            ->get();

        $blogPosts = BlogPost::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->published()
            ->ordered()
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('Public/Blogs/Index', [
            'featuredPosts' => $featuredPosts,
            'blogPosts' => $blogPosts,
            'seo' => [
                'title' => 'Travel Blog - Friendly Tours',
                'description' => 'Read Sri Lanka travel guides, tips, destination stories and tour planning advice.',
            ],
        ]);
    }

    public function show(BlogPost $blogPost): Response
    {
        abort_unless(
            $blogPost->status === BlogPost::STATUS_PUBLISHED
            && (
                is_null($blogPost->published_at)
                || $blogPost->published_at->lte(now())
            ),
            404
        );

        $blogPost->load('tourPackage:id,uuid,title,slug,cover_image,banner_image,starting_price,currency');

        $relatedPosts = BlogPost::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->published()
            ->whereKeyNot($blogPost->id)
            ->when($blogPost->category, fn ($query) => $query->where('category', $blogPost->category))
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/Blogs/Show', [
            'blogPost' => $blogPost,
            'relatedPosts' => $relatedPosts,
            'seo' => [
                'title' => $blogPost->meta_title ?: $blogPost->title,
                'description' => $blogPost->meta_description
                    ?: $blogPost->excerpt
                    ?: 'Read Sri Lanka travel article from Friendly Tours.',
            ],
        ]);
    }
}
