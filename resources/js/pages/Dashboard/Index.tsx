import { Head, Link } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import members from '@/routes/members/index';
import households from '@/routes/households/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

interface Member {
    id: number;
    member_number: string;
    first_name: string;
    last_name: string;
    age: number | null;
    age_group: string | null;
    household: {
        id: number;
        household_number: string;
    };
    membership_status: {
        id: number;
        name: string;
    };
}

interface Props {
    stats: {
        total_members: number;
        total_households: number;
        total_representatives: number;
    };
    membersByStatus: Array<{ name: string; count: number }>;
    membersByAgeGroup: Array<{ name: string; count: number }>;
    recentMembers: Member[];
}

export default function Dashboard({
    stats,
    membersByStatus,
    membersByAgeGroup,
    recentMembers,
}: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Total Members</p>
                                <p className="mt-2 text-3xl font-bold text-sidebar-foreground">
                                    {stats.total_members.toLocaleString()}
                                </p>
                            </div>
                            <div className="rounded-full bg-blue-500/10 p-3">
                                <svg
                                    className="size-6 text-blue-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Total Households</p>
                                <p className="mt-2 text-3xl font-bold text-sidebar-foreground">
                                    {stats.total_households.toLocaleString()}
                                </p>
                            </div>
                            <div className="rounded-full bg-green-500/10 p-3">
                                <svg
                                    className="size-6 text-green-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Representatives</p>
                                <p className="mt-2 text-3xl font-bold text-sidebar-foreground">
                                    {stats.total_representatives.toLocaleString()}
                                </p>
                            </div>
                            <div className="rounded-full bg-purple-500/10 p-3">
                                <svg
                                    className="size-6 text-purple-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Members by Status
                        </h3>
                        <div className="space-y-2">
                            {membersByStatus.map((status) => (
                                <div key={status.name} className="flex items-center justify-between">
                                    <span className="text-sm text-sidebar-foreground/70">
                                        {status.name}
                                    </span>
                                    <span className="font-semibold text-sidebar-foreground">
                                        {status.count.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                            Members by Age Group
                        </h3>
                        <div className="space-y-2">
                            {membersByAgeGroup.map((group) => (
                                <div key={group.name} className="flex items-center justify-between">
                                    <span className="text-sm text-sidebar-foreground/70">
                                        {group.name}
                                    </span>
                                    <span className="font-semibold text-sidebar-foreground">
                                        {group.count.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-sidebar-foreground">
                                Recent Members
                            </h3>
                            <Link
                                href={members.index().url}
                                className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground"
                            >
                                View All
                            </Link>
                        </div>
                    </div>
                    <div className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                        {recentMembers.length === 0 ? (
                            <div className="p-4 text-center text-sm text-sidebar-foreground/70">
                                No members found
                            </div>
                        ) : (
                            recentMembers.map((member) => (
                                <Link
                                    key={member.id}
                                    href={members.show(member.id).url}
                                    className="block p-4 transition-colors hover:bg-sidebar-border/30"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-sidebar-foreground">
                                                {member.first_name} {member.last_name}
                                            </p>
                                            <p className="text-sm text-sidebar-foreground/70">
                                                {member.member_number} • {member.household.household_number}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-medium text-sidebar-foreground">
                                                {member.membership_status.name}
                                            </span>
                                            {member.age && (
                                                <p className="text-xs text-sidebar-foreground/70">
                                                    Age: {member.age}
                                                    {member.age_group && ` • ${member.age_group}`}
                                                </p>
                                            )}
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
