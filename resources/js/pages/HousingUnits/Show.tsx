import { Form, Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';
import housingUnitsRoute from '@/routes/housing-units/index';
import householdsRoute from '@/routes/households/index';
import { type BreadcrumbItem, type SharedData } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Housing Units',
        href: housingUnitsRoute.index().url,
    },
];

interface Household {
    id: number;
    household_number: string;
    address: string | null;
    representative: {
        id: number;
        first_name: string;
        last_name: string;
    } | null;
    members_count: number;
}

interface AvailableHousehold {
    id: number;
    household_number: string;
    address: string | null;
}

interface HousingUnit {
    id: number;
    house_number: string;
    address: string | null;
    description: string | null;
    households: Household[];
}

interface Props {
    housingUnit: HousingUnit;
    availableHouseholds: AvailableHousehold[];
}

export default function HousingUnitsShow({ housingUnit, availableHouseholds }: Props) {
    const [selectedHouseholdIds, setSelectedHouseholdIds] = useState<number[]>([]);
    const { flash } = usePage<SharedData>().props;

    const handleAssignHouseholds = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(
            housingUnitsRoute.assignHouseholds(housingUnit.id).url,
            { household_ids: selectedHouseholdIds },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedHouseholdIds([]);
                },
            }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Housing Unit: ${housingUnit.house_number}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success && (
                    <div className="rounded-md bg-green-50 border border-green-200 p-4 text-sm text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200">
                        {flash.success}
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-sidebar-foreground">
                        {housingUnit.house_number}
                    </h1>
                    <Link
                        href={housingUnitsRoute.edit(housingUnit.id).url}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        Edit
                    </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Housing Unit Information
                        </h2>
                        <dl className="space-y-2">
                            <div>
                                <dt className="text-sm text-sidebar-foreground/70">House Number</dt>
                                <dd className="font-medium text-sidebar-foreground">
                                    {housingUnit.house_number}
                                </dd>
                            </div>
                            {housingUnit.address && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Address</dt>
                                    <dd className="text-sidebar-foreground">{housingUnit.address}</dd>
                                </div>
                            )}
                            {housingUnit.description && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Description</dt>
                                    <dd className="text-sidebar-foreground">
                                        {housingUnit.description}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Statistics
                        </h2>
                        <dl className="space-y-2">
                            <div>
                                <dt className="text-sm text-sidebar-foreground/70">Total Households</dt>
                                <dd className="text-2xl font-bold text-sidebar-foreground">
                                    {housingUnit.households.length}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-sm text-sidebar-foreground/70">Total Members</dt>
                                <dd className="text-2xl font-bold text-sidebar-foreground">
                                    {housingUnit.households.reduce(
                                        (sum, household) => sum + household.members_count,
                                        0
                                    )}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                {availableHouseholds.length > 0 && (
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-4 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Assign Households
                        </h2>
                        <form onSubmit={handleAssignHouseholds} className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="household_ids">Select Households to Assign</Label>
                                <select
                                    id="household_ids"
                                    multiple
                                    value={selectedHouseholdIds.map(String)}
                                    onChange={(e) => {
                                        const selected = Array.from(e.target.selectedOptions, (option) =>
                                            parseInt(option.value, 10)
                                        );
                                        setSelectedHouseholdIds(selected);
                                    }}
                                    className="min-h-[120px] w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                    size={5}
                                >
                                    {availableHouseholds.map((household) => (
                                        <option key={household.id} value={household.id}>
                                            {household.household_number}
                                            {household.address && ` - ${household.address}`}
                                        </option>
                                    ))}
                                </select>
                                <p className="text-xs text-sidebar-foreground/70">
                                    Hold Ctrl (Windows) or Cmd (Mac) to select multiple households
                                </p>
                            </div>
                            <Button
                                type="submit"
                                disabled={selectedHouseholdIds.length === 0}
                                className="w-full sm:w-auto"
                            >
                                Assign Selected Households
                            </Button>
                        </form>
                    </div>
                )}

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-sidebar-foreground">
                                Assigned Households
                            </h2>
                            {housingUnit.households.length > 0 && (
                                <span className="text-sm text-sidebar-foreground/70">
                                    {housingUnit.households.length} household
                                    {housingUnit.households.length !== 1 ? 's' : ''}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                        {housingUnit.households.length === 0 ? (
                            <div className="p-8 text-center text-sidebar-foreground/70">
                                No households assigned to this housing unit
                            </div>
                        ) : (
                            housingUnit.households.map((household) => (
                                <Link
                                    key={household.id}
                                    href={householdsRoute.show(household.id).url}
                                    className="block p-4 transition-colors hover:bg-sidebar-border/30"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-sidebar-foreground">
                                                {household.household_number}
                                            </p>
                                            {household.address && (
                                                <p className="text-sm text-sidebar-foreground/70">
                                                    {household.address}
                                                </p>
                                            )}
                                            {household.representative && (
                                                <p className="mt-1 text-sm text-sidebar-foreground/70">
                                                    Representative:{' '}
                                                    {household.representative.first_name}{' '}
                                                    {household.representative.last_name}
                                                </p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-sidebar-foreground">
                                                {household.members_count} Member
                                                {household.members_count !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
