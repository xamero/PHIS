<?php

namespace App\Policies;

use App\Models\HousingUnit;
use App\Models\User;

class HousingUnitPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, HousingUnit $housingUnit): bool
    {
        return true;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->canManage();
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, HousingUnit $housingUnit): bool
    {
        return $user->canManage();
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, HousingUnit $housingUnit): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, HousingUnit $housingUnit): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, HousingUnit $housingUnit): bool
    {
        return $user->isAdmin();
    }
}
