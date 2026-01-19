<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreHouseholdRequest;
use App\Http\Requests\UpdateHouseholdRequest;
use App\Models\AuditLog;
use App\Models\Household;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HouseholdController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Household::class);

        $query = Household::with(['householdHead', 'representative', 'members', 'housingUnit'])->withCount('members');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('household_number', 'like', "%{$search}%")
                    ->orWhere('address', 'like', "%{$search}%");
            });
        }

        $households = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Households/Index', [
            'households' => $households,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $this->authorize('create', Household::class);

        return Inertia::render('Households/Create', [
            'members' => \App\Models\Member::orderBy('last_name')->orderBy('first_name')->get(['id', 'first_name', 'last_name', 'member_number']),
            'housingUnits' => \App\Models\HousingUnit::orderBy('house_number')->get(['id', 'house_number', 'address']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreHouseholdRequest $request): RedirectResponse
    {
        $household = Household::create($request->validated());

        return redirect()->route('households.show', $household)->with('success', 'Household created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Household $household): Response
    {
        $this->authorize('view', $household);

        $household->load(['members.membershipStatus', 'householdHead', 'representative', 'housingUnit']);

        $household->members->transform(function ($member) {
            $ageGroup = $member->getAgeGroup();
            $member->age_group = $ageGroup ? $ageGroup->name : null;

            return $member;
        });

        return Inertia::render('Households/Show', [
            'household' => $household,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Household $household): Response
    {
        $this->authorize('update', $household);

        $household->load('members', 'housingUnit');

        return Inertia::render('Households/Edit', [
            'household' => $household,
            'housingUnits' => \App\Models\HousingUnit::orderBy('house_number')->get(['id', 'house_number', 'address']),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateHouseholdRequest $request, Household $household): RedirectResponse
    {
        $oldHouseholdHeadId = $household->household_head_id;
        $oldRepresentativeId = $household->representative_id;

        $household->update($request->validated());

        if ($oldHouseholdHeadId !== $household->household_head_id) {
            AuditLog::create([
                'model_type' => Household::class,
                'model_id' => $household->id,
                'event_type' => 'household_head_change',
                'field_name' => 'household_head_id',
                'old_value' => (string) $oldHouseholdHeadId,
                'new_value' => (string) $household->household_head_id,
                'user_id' => auth()->id(),
                'description' => 'Household head changed',
            ]);
        }

        if ($oldRepresentativeId !== $household->representative_id) {
            AuditLog::create([
                'model_type' => Household::class,
                'model_id' => $household->id,
                'event_type' => 'representative_change',
                'field_name' => 'representative_id',
                'old_value' => (string) $oldRepresentativeId,
                'new_value' => (string) $household->representative_id,
                'user_id' => auth()->id(),
                'description' => 'Household representative changed',
            ]);
        }

        return redirect()->route('households.show', $household)->with('success', 'Household updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Household $household): RedirectResponse
    {
        $this->authorize('delete', $household);

        $household->delete();

        return redirect()->route('households.index')->with('success', 'Household deleted successfully.');
    }
}
