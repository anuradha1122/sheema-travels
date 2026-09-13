<?php

namespace App\Http\Requests\Admin;

use App\Models\BlogPost;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBlogPostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit blogs') ?? false;
    }

    public function rules(): array
    {
        $blogPost = $this->route('blogPost');

        return [
            'tour_package_id' => [
                'nullable',
                'integer',
                Rule::exists('tour_packages', 'id')->whereNull('deleted_at'),
            ],
            'title' => [
                'required',
                'string',
                'max:255',
            ],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('blog_posts', 'slug')
                    ->ignore($blogPost?->id)
                    ->whereNull('deleted_at'),
            ],
            'excerpt' => [
                'nullable',
                'string',
                'max:1000',
            ],
            'content' => [
                'required',
                'string',
            ],
            'featured_image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:4096',
            ],
            'remove_featured_image' => [
                'nullable',
                'boolean',
            ],
            'category' => [
                'nullable',
                'string',
                'max:100',
            ],
            'tags' => [
                'nullable',
                'string',
                'max:500',
            ],
            'author_name' => [
                'nullable',
                'string',
                'max:150',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(BlogPost::statusOptions())),
            ],
            'is_featured' => [
                'nullable',
                'boolean',
            ],
            'published_at' => [
                'nullable',
                'date',
            ],
            'sort_order' => [
                'nullable',
                'integer',
                'min:0',
                'max:999999',
            ],
            'meta_title' => [
                'nullable',
                'string',
                'max:255',
            ],
            'meta_description' => [
                'nullable',
                'string',
                'max:500',
            ],
        ];
    }

    public function attributes(): array
    {
        return [
            'tour_package_id' => 'related package',
            'featured_image' => 'featured image',
            'remove_featured_image' => 'remove featured image',
            'author_name' => 'author',
            'published_at' => 'published date',
            'sort_order' => 'sort order',
            'meta_title' => 'SEO title',
            'meta_description' => 'SEO description',
        ];
    }
}
