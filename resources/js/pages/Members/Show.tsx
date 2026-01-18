import { Head, Link } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import members from '@/routes/members/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Members',
        href: members.index().url,
    },
    {
        title: 'View',
        href: '',
    },
];

interface Household {
    id: number;
    household_number: string;
    housing_unit?: {
        id: number;
        house_number: string;
    } | null;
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
    date_of_birth: string | null;
    age: number | null;
    household: Household;
    membership_status: MembershipStatus;
    permanent_address: string | null;
    present_address: string | null;
    occupation: string | null;
    estimated_income: string | null;
    health_information: string | null;
}

interface Props {
    member: Member;
    ageGroup: {
        id: number;
        name: string;
    } | null;
    profileCompleteness: number;
}

export default function ShowMember({ member, ageGroup, profileCompleteness }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Member: ${member.first_name} ${member.last_name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-sidebar-foreground">
                            {member.first_name} {member.middle_name} {member.last_name}
                            {member.suffix && `, ${member.suffix}`}
                        </h1>
                        <p className="mt-1 text-sm text-sidebar-foreground/70">{member.member_number}</p>
                    </div>
                    <div className="flex gap-2">
                        <Link
                            href={members.edit(member.id).url}
                            className="rounded-md border border-sidebar-border/70 bg-sidebar-background px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-border/30 dark:border-sidebar-border"
                        >
                            Edit
                        </Link>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                        <p className="text-sm text-sidebar-foreground/70">Profile Completeness</p>
                        <p className="mt-2 text-3xl font-bold text-sidebar-foreground">{profileCompleteness}%</p>
                        <div className="mt-2 h-2 w-full rounded-full bg-sidebar-border/30">
                            <div
                                className="h-2 rounded-full bg-primary"
                                style={{ width: `${profileCompleteness}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                    <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Basic Information</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Full Name</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">
                                {member.first_name} {member.middle_name} {member.last_name}
                                {member.suffix && `, ${member.suffix}`}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Date of Birth</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">
                                {member.date_of_birth
                                    ? new Date(member.date_of_birth).toLocaleDateString()
                                    : 'Not provided'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Age</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">
                                {member.age !== null ? `${member.age} years old` : 'N/A'}
                                {ageGroup && ` (${ageGroup.name})`}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Member Number</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">{member.member_number}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                    <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Household & Status</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Household</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">
                                {member.household.household_number}
                                {member.household.housing_unit && ` - ${member.household.housing_unit.house_number}`}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-sidebar-foreground/70">Membership Status</p>
                            <p className="mt-1 font-medium text-sidebar-foreground">
                                {member.membership_status.name}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                    <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Additional Information</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        {member.permanent_address && (
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Permanent Address</p>
                                <p className="mt-1 font-medium text-sidebar-foreground">
                                    {member.permanent_address}
                                </p>
                            </div>
                        )}
                        {member.present_address && (
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Present Address</p>
                                <p className="mt-1 font-medium text-sidebar-foreground">
                                    {member.present_address}
                                </p>
                            </div>
                        )}
                        {member.occupation && (
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Occupation</p>
                                <p className="mt-1 font-medium text-sidebar-foreground">{member.occupation}</p>
                            </div>
                        )}
                        {member.estimated_income && (
                            <div>
                                <p className="text-sm text-sidebar-foreground/70">Estimated Income</p>
                                <p className="mt-1 font-medium text-sidebar-foreground">
                                    ₱{parseFloat(member.estimated_income).toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </p>
                            </div>
                        )}
                        {member.health_information && (
                            <div className="md:col-span-2">
                                <p className="text-sm text-sidebar-foreground/70">Health Information</p>
                                <p className="mt-1 font-medium text-sidebar-foreground">
                                    {member.health_information}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
