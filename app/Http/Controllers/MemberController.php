<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMemberRequest;
use App\Http\Requests\UpdateMemberRequest;
use App\Models\AgeGroup;
use App\Models\Household;
use App\Models\HousingUnit;
use App\Models\Member;
use App\Models\MembershipStatus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Member::class);

        $query = Member::with(['household', 'membershipStatus']);

        if ($request->filled('household_id')) {
            $query->where('household_id', $request->household_id);
        }

        if ($request->filled('membership_status_id')) {
            $query->where('membership_status_id', $request->membership_status_id);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('member_number', 'like', "%{$search}%");
            });
        }

        $members = $query->latest()->paginate(20)->withQueryString();

        $members->getCollection()->transform(function ($member) {
            $ageGroup = $member->getAgeGroup();
            $member->age_group = $ageGroup ? $ageGroup->name : null;

            return $member;
        });

        return Inertia::render('Members/Index', [
            'members' => $members,
            'households' => Household::orderBy('household_number')->get(['id', 'household_number']),
            'membershipStatuses' => MembershipStatus::where('is_active', true)->orderBy('sort_order')->get(['id', 'name']),
            'filters' => $request->only(['household_id', 'membership_status_id', 'search']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $this->authorize('create', Member::class);

        return Inertia::render('Members/Create', [
            'households' => Household::with('housingUnit')->orderBy('household_number')->get(['id', 'household_number', 'housing_unit_id']),
            'housingUnits' => HousingUnit::orderBy('house_number')->get(['id', 'house_number']),
            'membershipStatuses' => MembershipStatus::where('is_active', true)->orderBy('sort_order')->get(['id', 'name']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreMemberRequest $request): RedirectResponse
    {
        $member = Member::create($request->validated());

        return redirect()->route('members.show', $member)->with('success', 'Member created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Member $member): Response
    {
        $this->authorize('view', $member);

        $member->load(['household.housingUnit', 'household.members', 'membershipStatus']);
        $ageGroup = $member->getAgeGroup();

        return Inertia::render('Members/Show', [
            'member' => $member,
            'ageGroup' => $ageGroup,
            'profileCompleteness' => $member->profile_completeness,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Member $member): Response
    {
        $this->authorize('update', $member);

        return Inertia::render('Members/Edit', [
            'member' => $member,
            'households' => Household::with('housingUnit')->orderBy('household_number')->get(['id', 'household_number', 'housing_unit_id']),
            'housingUnits' => HousingUnit::orderBy('house_number')->get(['id', 'house_number']),
            'membershipStatuses' => MembershipStatus::where('is_active', true)->orderBy('sort_order')->get(['id', 'name']),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateMemberRequest $request, Member $member): RedirectResponse
    {
        $member->update($request->validated());

        return redirect()->route('members.show', $member)->with('success', 'Member updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Member $member): RedirectResponse
    {
        $this->authorize('delete', $member);

        $member->delete();

        return redirect()->route('members.index')->with('success', 'Member deleted successfully.');
    }
}
