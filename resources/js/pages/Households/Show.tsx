import { Head, Link } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import households from '@/routes/households/index';
import members from '@/routes/members/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Households',
        href: households.index().url,
    },
];

interface Member {
    id: number;
    member_number: string;
    first_name: string;
    last_name: string;
    age: number | null;
    age_group: string | null;
    membership_status: {
        id: number;
        name: string;
    };
}

interface Household {
    id: number;
    household_number: string;
    address: string | null;
    notes: string | null;
    housing_unit: {
        id: number;
        house_number: string;
        address: string | null;
    } | null;
    household_head: {
        id: number;
        first_name: string;
        last_name: string;
        member_number: string;
    } | null;
    representative: {
        id: number;
        first_name: string;
        last_name: string;
        member_number: string;
    } | null;
    members: Member[];
}

interface Props {
    household: Household;
}

export default function HouseholdsShow({ household }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Household: ${household.household_number}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-sidebar-foreground">
                        {household.household_number}
                    </h1>
                    <Link
                        href={households.edit(household.id).url}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Edit
                    </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Household Information
                        </h2>
                        <dl className="space-y-2">
                            <div>
                                <dt className="text-sm text-sidebar-foreground/70">Household Number</dt>
                                <dd className="font-medium text-sidebar-foreground">
                                    {household.household_number}
                                </dd>
                            </div>
                            {household.housing_unit && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Housing Unit</dt>
                                    <dd className="font-medium text-sidebar-foreground">
                                        {household.housing_unit.house_number}
                                        {household.housing_unit.address && ` - ${household.housing_unit.address}`}
                                    </dd>
                                </div>
                            )}
                            {household.address && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Address</dt>
                                    <dd className="font-medium text-sidebar-foreground">{household.address}</dd>
                                </div>
                            )}
                            {household.household_head && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Household Head</dt>
                                    <dd className="font-medium text-sidebar-foreground">
                                        {household.household_head.first_name}{' '}
                                        {household.household_head.last_name} ({household.household_head.member_number})
                                    </dd>
                                </div>
                            )}
                            {household.representative && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Representative to Association</dt>
                                    <dd className="font-medium text-sidebar-foreground">
                                        {household.representative.first_name}{' '}
                                        {household.representative.last_name} ({household.representative.member_number})
                                        {household.household_head && household.representative.id === household.household_head.id && (
                                            <span className="ml-2 text-xs text-sidebar-foreground/70">(Same as household head)</span>
                                        )}
                                    </dd>
                                </div>
                            )}
                            {household.notes && (
                                <div>
                                    <dt className="text-sm text-sidebar-foreground/70">Notes</dt>
                                    <dd className="font-medium text-sidebar-foreground">{household.notes}</dd>
                                </div>
                            )}
                        </dl>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold text-sidebar-foreground">Members</h2>
                        <div className="space-y-2">
                            {household.members.length === 0 ? (
                                <p className="text-sm text-sidebar-foreground/70">No members</p>
                            ) : (
                                household.members.map((member) => (
                                    <Link
                                        key={member.id}
                                        href={members.show(member.id).url}
                                        className="block rounded-lg border border-sidebar-border/30 p-3 transition-colors hover:bg-sidebar-border/30"
                                    >
                                        <p className="font-medium text-sidebar-foreground">
                                            {member.first_name} {member.last_name}
                                        </p>
                                        <p className="text-xs text-sidebar-foreground/70">
                                            {member.member_number} • {member.membership_status.name}
                                            {member.age && ` • Age: ${member.age}`}
                                            {member.age_group && ` (${member.age_group})`}
                                        </p>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
