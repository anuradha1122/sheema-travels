<?php

namespace App\Http\Requests\Admin;

use App\Models\Review;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateReviewRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit reviews') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => [
                'nullable',
                'integer',
                Rule::exists('tour_packages', 'id')->whereNull('deleted_at'),
            ],
            'customer_name' => [
                'required',
                'string',
                'max:255',
            ],
            'country' => [
                'nullable',
                'string',
                'max:100',
            ],
            'rating' => [
                'required',
                'integer',
                'min:1',
                'max:5',
            ],
            'review_text' => [
                'required',
                'string',
                'max:5000',
            ],
            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:2048',
            ],
            'remove_image' => [
                'nullable',
                'boolean',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(Review::statusOptions())),
            ],
            'is_featured' => [
                'nullable',
                'boolean',
            ],
            'sort_order' => [
                'nullable',
                'integer',
                'min:0',
                'max:999999',
            ],
        ];
    }

    public function attributes(): array
    {
        return [
            'tour_package_id' => 'tour package',
            'customer_name' => 'customer name',
            'country' => 'country',
            'rating' => 'rating',
            'review_text' => 'review text',
            'image' => 'image',
            'remove_image' => 'remove image',
            'status' => 'status',
            'is_featured' => 'featured',
            'sort_order' => 'sort order',
        ];
    }
}
