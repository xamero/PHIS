import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '@/layouts/app-layout';
import membersRoute from '@/routes/members/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Members',
        href: membersRoute.index().url,
    },
];

interface Household {
    id: number;
    household_number: string;
}

interface MembershipStatus {
    id: number;
    name: string;
}

interface Member {
    id: number;
    member_number: string;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    suffix: string | null;
    age: number | null;
    age_group: string | null;
    household: Household;
    membership_status: MembershipStatus;
}

interface Props {
    members: {
        data: Member[];
        links: any[];
        current_page?: number;
        last_page?: number;
        from?: number;
        to?: number;
        total?: number;
        meta?: {
            current_page?: number;
            last_page?: number;
            from?: number;
            to?: number;
            total?: number;
        };
    };
    households: Household[];
    membershipStatuses: MembershipStatus[];
    filters: {
        household_id?: string;
        membership_status_id?: string;
        search?: string;
    };
}

export default function MembersIndex({ members, households, membershipStatuses, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [householdId, setHouseholdId] = useState(filters.household_id || '');
    const [statusId, setStatusId] = useState(filters.membership_status_id || '');

    const handleFilter = () => {
        router.get(
            membersRoute.index().url,
            {
                search: search || undefined,
                household_id: householdId || undefined,
                membership_status_id: statusId || undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Members" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-sidebar-foreground">Members</h1>
                    <Link
                        href={membersRoute.create().url}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        Add Member
                    </Link>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-4 dark:border-sidebar-border">
                    <div className="grid gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-1 block text-sm text-sidebar-foreground/70">Search</label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
                                placeholder="Name or member number..."
                                className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm text-sidebar-foreground/70">Household</label>
                            <select
                                value={householdId}
                                onChange={(e) => setHouseholdId(e.target.value)}
                                className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                            >
                                <option value="">All Households</option>
                                {households.map((h) => (
                                    <option key={h.id} value={h.id}>
                                        {h.household_number}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-sm text-sidebar-foreground/70">Status</label>
                            <select
                                value={statusId}
                                onChange={(e) => setStatusId(e.target.value)}
                                className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                            >
                                <option value="">All Statuses</option>
                                {membershipStatuses.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleFilter}
                                className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                            >
                                Filter
                            </button>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b border-sidebar-border/70 bg-sidebar-background dark:border-sidebar-border">
                                <tr>
                                    <th className="px-4 py-3 text-left text-sm font-medium text-sidebar-foreground">
                                        Member Number
                                    </th>
                                    <th className="px-4 py-3 text-left text-sm font-medium text-sidebar-foreground">
                                        Name
                                    </th>
                                    <th className="px-4 py-3 text-left text-sm font-medium text-sidebar-foreground">
                                        Household
                                    </th>
                                    <th className="px-4 py-3 text-left text-sm font-medium text-sidebar-foreground">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-sm font-medium text-sidebar-foreground">
                                        Age
                                    </th>
                                    <th className="px-4 py-3 text-right text-sm font-medium text-sidebar-foreground">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                                {members.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-8 text-center text-sm text-sidebar-foreground/70">
                                            No members found
                                        </td>
                                    </tr>
                                ) : (
                                    members.data.map((member) => (
                                        <tr key={member.id} className="hover:bg-sidebar-background/50">
                                            <td className="px-4 py-3 text-sm text-sidebar-foreground">{member.member_number}</td>
                                            <td className="px-4 py-3 text-sm text-sidebar-foreground">
                                                {member.first_name} {member.middle_name} {member.last_name}
                                                {member.suffix && `, ${member.suffix}`}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-sidebar-foreground">
                                                {member.household.household_number}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-sidebar-foreground">
                                                {member.membership_status.name}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-sidebar-foreground">
                                                {member.age ?? 'N/A'}
                                                {member.age_group && ` (${member.age_group})`}
                                            </td>
                                            <td className="px-4 py-3 text-right text-sm">
                                                <Link
                                                    href={membersRoute.show(member.id).url}
                                                    className="text-primary hover:text-primary/80"
                                                >
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {(members.last_page ?? members.meta?.last_page ?? 0) > 1 && (
                        <div className="border-t border-sidebar-border/70 px-4 py-3 dark:border-sidebar-border">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-sidebar-foreground/70">
                                    Showing {members.from ?? members.meta?.from ?? 0} to {members.to ?? members.meta?.to ?? 0} of {members.total ?? members.meta?.total ?? 0} results
                                </div>
                                <div className="flex gap-2">
                                    {members.links && members.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`px-3 py-1 text-sm rounded ${
                                                link.active
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-sidebar-background text-sidebar-foreground hover:bg-sidebar-border/30'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
