<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreHousingUnitRequest;
use App\Http\Requests\UpdateHousingUnitRequest;
use App\Models\Household;
use App\Models\HousingUnit;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HousingUnitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', HousingUnit::class);

        $query = HousingUnit::withCount('households');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('house_number', 'like', "%{$search}%")
                    ->orWhere('address', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $housingUnits = $query->orderBy('house_number')->paginate(20)->withQueryString();

        return Inertia::render('HousingUnits/Index', [
            'housingUnits' => $housingUnits,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $this->authorize('create', HousingUnit::class);

        return Inertia::render('HousingUnits/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreHousingUnitRequest $request): RedirectResponse
    {
        $housingUnit = HousingUnit::create($request->validated());

        return redirect()->route('housing-units.show', $housingUnit)->with('success', 'Housing unit created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(HousingUnit $housingUnit): Response
    {
        $this->authorize('view', $housingUnit);

        $housingUnit->load(['households.representative', 'households.members']);

        $housingUnit->households->transform(function ($household) {
            $household->members_count = $household->members->count();

            return $household;
        });

        // Get households not assigned to this housing unit
        $availableHouseholds = Household::where(function ($query) use ($housingUnit) {
            $query->whereNull('housing_unit_id')
                ->orWhere('housing_unit_id', '!=', $housingUnit->id);
        })
            ->orderBy('household_number')
            ->get(['id', 'household_number', 'address']);

        return Inertia::render('HousingUnits/Show', [
            'housingUnit' => $housingUnit,
            'availableHouseholds' => $availableHouseholds,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(HousingUnit $housingUnit): Response
    {
        $this->authorize('update', $housingUnit);

        return Inertia::render('HousingUnits/Edit', [
            'housingUnit' => $housingUnit,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateHousingUnitRequest $request, HousingUnit $housingUnit): RedirectResponse
    {
        $housingUnit->update($request->validated());

        return redirect()->route('housing-units.show', $housingUnit)->with('success', 'Housing unit updated successfully.');
    }

    /**
     * Assign households to this housing unit.
     */
    public function assignHouseholds(Request $request, HousingUnit $housingUnit): RedirectResponse
    {
        $this->authorize('update', $housingUnit);

        $request->validate([
            'household_ids' => ['required', 'array'],
            'household_ids.*' => ['exists:households,id'],
        ]);

        Household::whereIn('id', $request->household_ids)
            ->update(['housing_unit_id' => $housingUnit->id]);

        return redirect()->route('housing-units.show', $housingUnit)
            ->with('success', 'Households assigned successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(HousingUnit $housingUnit): RedirectResponse
    {
        $this->authorize('delete', $housingUnit);

        $housingUnit->delete();

        return redirect()->route('housing-units.index')->with('success', 'Housing unit deleted successfully.');
    }
}
