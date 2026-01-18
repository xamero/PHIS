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
    birthday_day?: number;
    turning_age?: number;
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
    birthdayMembers: Member[];
    currentMonth: string;
}

export default function Dashboard({
    stats,
    membersByStatus,
    membersByAgeGroup,
    recentMembers,
    birthdayMembers,
    currentMonth,
}: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Birthday Greeting Card */}
                {birthdayMembers.length > 0 && (
                    <div className="relative overflow-hidden rounded-xl border border-pink-200/50 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6 shadow-lg dark:border-pink-800/50 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-blue-900/20">
                        <div className="absolute right-0 top-0 -mr-4 -mt-4 size-32 rounded-full bg-pink-200/30 blur-3xl dark:bg-pink-800/30" />
                        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 size-32 rounded-full bg-purple-200/30 blur-3xl dark:bg-purple-800/30" />
                        <div className="relative z-10">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="rounded-full bg-pink-500/10 p-3">
                                    <svg
                                        className="size-6 text-pink-600 dark:text-pink-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                        🎉 Birthday Celebrations - {currentMonth}
                                    </h2>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {birthdayMembers.length} member{birthdayMembers.length !== 1 ? 's' : ''} celebrating this month!
                                    </p>
                                </div>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {birthdayMembers.map((member) => (
                                    <Link
                                        key={member.id}
                                        href={members.show(member.id).url}
                                        className="group rounded-lg border border-pink-200/50 bg-white/80 p-4 transition-all hover:scale-105 hover:shadow-md dark:border-pink-800/50 dark:bg-gray-800/80"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="mb-1 flex items-center gap-2">
                                                    <span className="text-lg">🎂</span>
                                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                                                        {member.first_name} {member.last_name}
                                                    </h3>
                                                </div>
                                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                                    {member.household.household_number} • {member.membership_status.name}
                                                </p>
                                                {member.turning_age && (
                                                    <p className="mt-2 text-sm font-medium text-pink-600 dark:text-pink-400">
                                                        Turning {member.turning_age} on the {member.birthday_day}
                                                        {member.birthday_day === 1 || member.birthday_day === 21 || member.birthday_day === 31
                                                            ? 'st'
                                                            : member.birthday_day === 2 || member.birthday_day === 22
                                                              ? 'nd'
                                                              : member.birthday_day === 3 || member.birthday_day === 23
                                                                ? 'rd'
                                                                : 'th'}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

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
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-sidebar-foreground">
                                Members by Status
                            </h3>
                            <div className="rounded-full bg-blue-500/10 p-2">
                                <svg
                                    className="size-4 text-blue-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                    />
                                </svg>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {membersByStatus.length === 0 ? (
                                <p className="text-sm text-sidebar-foreground/70">No status data available</p>
                            ) : (
                                membersByStatus.map((status) => (
                                    <div
                                        key={status.name}
                                        className="flex items-center justify-between rounded-lg border border-sidebar-border/30 bg-background/50 p-3 transition-colors hover:bg-sidebar-border/30"
                                    >
                                        <span className="text-sm font-medium text-sidebar-foreground">
                                            {status.name}
                                        </span>
                                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                                            {status.count.toLocaleString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-sidebar-foreground">
                                Members by Age Group
                            </h3>
                            <div className="rounded-full bg-green-500/10 p-2">
                                <svg
                                    className="size-4 text-green-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {membersByAgeGroup.length === 0 ? (
                                <p className="text-sm text-sidebar-foreground/70">No age group data available</p>
                            ) : (
                                membersByAgeGroup.map((group) => (
                                    <div
                                        key={group.name}
                                        className="flex items-center justify-between rounded-lg border border-sidebar-border/30 bg-background/50 p-3 transition-colors hover:bg-sidebar-border/30"
                                    >
                                        <span className="text-sm font-medium text-sidebar-foreground">
                                            {group.name}
                                        </span>
                                        <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-600 dark:text-green-400">
                                            {group.count.toLocaleString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="rounded-full bg-purple-500/10 p-2">
                                    <svg
                                        className="size-5 text-purple-500"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-semibold text-sidebar-foreground">
                                    Recent Members
                                </h3>
                            </div>
                            <Link
                                href={members.index().url}
                                className="text-sm font-medium text-sidebar-foreground/70 transition-colors hover:text-sidebar-foreground"
                            >
                                View All →
                            </Link>
                        </div>
                    </div>
                    <div className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                        {recentMembers.length === 0 ? (
                            <div className="p-8 text-center text-sm text-sidebar-foreground/70">
                                <svg
                                    className="mx-auto mb-2 size-12 text-sidebar-foreground/30"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                                <p>No members found</p>
                            </div>
                        ) : (
                            recentMembers.map((member) => (
                                <Link
                                    key={member.id}
                                    href={members.show(member.id).url}
                                    className="block p-4 transition-all hover:bg-sidebar-border/30 hover:shadow-sm"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <p className="font-semibold text-sidebar-foreground">
                                                {member.first_name} {member.last_name}
                                            </p>
                                            <div className="mt-1 flex items-center gap-2 text-sm text-sidebar-foreground/70">
                                                <span>{member.member_number}</span>
                                                <span>•</span>
                                                <span>{member.household.household_number}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-block rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                                                {member.membership_status.name}
                                            </span>
                                            {member.age && (
                                                <p className="mt-1 text-xs text-sidebar-foreground/70">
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
