<?php

namespace App\Http\Controllers;

use App\Models\AgeGroup;
use App\Models\Household;
use App\Models\Member;
use App\Models\MembershipStatus;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(): Response
    {
        $totalMembers = Member::count();
        $totalHouseholds = Household::count();
        $totalRepresentatives = Household::whereNotNull('representative_id')->count();

        $membersByStatus = MembershipStatus::withCount('members')
            ->where('is_active', true)
            ->get()
            ->map(function ($status) {
                return [
                    'name' => $status->name,
                    'count' => $status->members_count,
                ];
            });

        $membersByAgeGroup = AgeGroup::where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(function ($group) {
                $count = Member::all()->filter(function ($member) use ($group) {
                    return $group->matchesAge($member->age);
                })->count();

                return [
                    'name' => $group->name,
                    'count' => $count,
                ];
            });

        $recentMembers = Member::with(['household', 'membershipStatus'])
            ->latest()
            ->limit(10)
            ->get()
            ->map(function ($member) {
                $ageGroup = $member->getAgeGroup();
                $member->age_group = $ageGroup ? $ageGroup->name : null;

                return $member;
            });

        // Get members with birthdays in the current month
        $currentMonth = now()->month;
        $birthdayMembers = Member::with(['household', 'membershipStatus'])
            ->whereNotNull('date_of_birth')
            ->whereMonth('date_of_birth', $currentMonth)
            ->orderByRaw('DAY(date_of_birth)')
            ->get()
            ->map(function ($member) {
                $ageGroup = $member->getAgeGroup();
                $member->age_group = $ageGroup ? $ageGroup->name : null;

                if ($member->date_of_birth) {
                    $member->birthday_day = $member->date_of_birth->day;
                    $member->turning_age = $member->date_of_birth->age + 1; // Age they're turning
                }

                return $member;
            });

        return Inertia::render('Dashboard/Index', [
            'stats' => [
                'total_members' => $totalMembers,
                'total_households' => $totalHouseholds,
                'total_representatives' => $totalRepresentatives,
            ],
            'membersByStatus' => $membersByStatus,
            'membersByAgeGroup' => $membersByAgeGroup,
            'recentMembers' => $recentMembers,
            'birthdayMembers' => $birthdayMembers,
            'currentMonth' => now()->format('F Y'),
        ]);
    }
}
