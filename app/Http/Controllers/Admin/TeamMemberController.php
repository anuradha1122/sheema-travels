<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreTeamMemberRequest;
use App\Http\Requests\Admin\UpdateTeamMemberRequest;
use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class TeamMemberController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view team members'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'is_featured' => $request->input('is_featured'),
        ];

        $teamMembers = TeamMember::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('designation', 'like', "%{$search}%")
                        ->orWhere('bio', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['is_featured'] !== null && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->ordered()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/TeamMembers/Index', [
            'teamMembers' => $teamMembers,
            'filters' => $filters,
            'statusOptions' => TeamMember::statusOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create team members'), 403);

        return Inertia::render('Admin/TeamMembers/Create', [
            'statusOptions' => TeamMember::statusOptions(),
            'defaults' => [
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreTeamMemberRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create team members'), 403);

        $validated = $request->validated();

        $photoPath = null;

        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('team-members', 'public');
        }

        TeamMember::query()->create([
            'name' => $validated['name'],
            'designation' => $validated['designation'] ?? null,
            'bio' => $validated['bio'] ?? null,
            'photo' => $photoPath,
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'facebook_url' => $validated['facebook_url'] ?? null,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'linkedin_url' => $validated['linkedin_url'] ?? null,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'created_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.team-members.index')
            ->with('success', 'Team member created successfully.');
    }

    public function show(Request $request, TeamMember $teamMember): RedirectResponse
    {
        abort_unless($request->user()->can('view team members'), 403);

        return redirect()->route('admin.team-members.edit', $teamMember);
    }

    public function edit(Request $request, TeamMember $teamMember): Response
    {
        abort_unless($request->user()->can('edit team members'), 403);

        $teamMember->load([
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/TeamMembers/Edit', [
            'teamMember' => $teamMember,
            'statusOptions' => TeamMember::statusOptions(),
        ]);
    }

    public function update(UpdateTeamMemberRequest $request, TeamMember $teamMember): RedirectResponse
    {
        abort_unless($request->user()->can('edit team members'), 403);

        $validated = $request->validated();

        $photoPath = $teamMember->photo;

        if ($request->boolean('remove_photo') && $photoPath) {
            Storage::disk('public')->delete($photoPath);
            $photoPath = null;
        }

        if ($request->hasFile('photo')) {
            if ($photoPath) {
                Storage::disk('public')->delete($photoPath);
            }

            $photoPath = $request->file('photo')->store('team-members', 'public');
        }

        $teamMember->update([
            'name' => $validated['name'],
            'designation' => $validated['designation'] ?? null,
            'bio' => $validated['bio'] ?? null,
            'photo' => $photoPath,
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'facebook_url' => $validated['facebook_url'] ?? null,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'linkedin_url' => $validated['linkedin_url'] ?? null,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'updated_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.team-members.index')
            ->with('success', 'Team member updated successfully.');
    }

    public function destroy(Request $request, TeamMember $teamMember): RedirectResponse
    {
        abort_unless($request->user()->can('delete team members'), 403);

        $teamMember->delete();

        return redirect()
            ->route('admin.team-members.index')
            ->with('success', 'Team member deleted successfully.');
    }
}
