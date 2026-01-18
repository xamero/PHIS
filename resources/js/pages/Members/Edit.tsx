import { Form, Head, Link } from '@inertiajs/react';

import MemberController from '@/actions/App/Http/Controllers/MemberController';
import InputError from '@/components/input-error';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import members from '@/routes/members/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Members',
        href: members.index().url,
    },
    {
        title: 'Edit',
        href: '',
    },
];

interface Household {
    id: number;
    household_number: string;
    housing_unit_id: number | null;
    housing_unit?: {
        id: number;
        house_number: string;
    } | null;
}

interface HousingUnit {
    id: number;
    house_number: string;
}

interface MembershipStatus {
    id: number;
    name: string;
}

interface Member {
    id: number;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    suffix: string | null;
    date_of_birth: string | null;
    age: number | null;
    household_id: number;
    membership_status_id: number;
    permanent_address: string | null;
    present_address: string | null;
    occupation: string | null;
    estimated_income: string | null;
    health_information: string | null;
}

interface Props {
    member: Member;
    households: Household[];
    housingUnits: HousingUnit[];
    membershipStatuses: MembershipStatus[];
}

export default function EditMember({ member, households, housingUnits, membershipStatuses }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Member" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <HeadingSmall
                    title="Edit Member"
                    description={`Update information for ${member.first_name} ${member.last_name}`}
                />

                <Form
                    {...MemberController.update(member.id).form()}
                    className="space-y-6"
                    options={{
                        preserveScroll: true,
                    }}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Basic Information</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="first_name">First Name *</Label>
                                        <Input
                                            id="first_name"
                                            name="first_name"
                                            defaultValue={member.first_name}
                                            required
                                            autoFocus
                                        />
                                        <InputError message={errors.first_name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="middle_name">Middle Name</Label>
                                        <Input
                                            id="middle_name"
                                            name="middle_name"
                                            defaultValue={member.middle_name || ''}
                                        />
                                        <InputError message={errors.middle_name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="last_name">Last Name *</Label>
                                        <Input
                                            id="last_name"
                                            name="last_name"
                                            defaultValue={member.last_name}
                                            required
                                        />
                                        <InputError message={errors.last_name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="suffix">Suffix</Label>
                                        <Input
                                            id="suffix"
                                            name="suffix"
                                            defaultValue={member.suffix || ''}
                                        />
                                        <InputError message={errors.suffix} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="date_of_birth">Date of Birth</Label>
                                        <Input
                                            id="date_of_birth"
                                            name="date_of_birth"
                                            type="date"
                                            defaultValue={member.date_of_birth || ''}
                                            max={new Date().toISOString().split('T')[0]}
                                        />
                                        <InputError message={errors.date_of_birth} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Household & Status</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="household_id">Household *</Label>
                                        <select
                                            id="household_id"
                                            name="household_id"
                                            defaultValue={member.household_id}
                                            required
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Household</option>
                                            {households.map((household) => (
                                                <option key={household.id} value={household.id}>
                                                    {household.household_number}
                                                    {household.housing_unit && ` - ${household.housing_unit.house_number}`}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.household_id} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="membership_status_id">Membership Status *</Label>
                                        <select
                                            id="membership_status_id"
                                            name="membership_status_id"
                                            defaultValue={member.membership_status_id}
                                            required
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Status</option>
                                            {membershipStatuses.map((status) => (
                                                <option key={status.id} value={status.id}>
                                                    {status.name}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.membership_status_id} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Additional Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="permanent_address">Permanent Address</Label>
                                        <Input
                                            id="permanent_address"
                                            name="permanent_address"
                                            defaultValue={member.permanent_address || ''}
                                        />
                                        <InputError message={errors.permanent_address} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="present_address">Present Address</Label>
                                        <Input
                                            id="present_address"
                                            name="present_address"
                                            defaultValue={member.present_address || ''}
                                        />
                                        <InputError message={errors.present_address} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="occupation">Occupation</Label>
                                        <Input
                                            id="occupation"
                                            name="occupation"
                                            defaultValue={member.occupation || ''}
                                        />
                                        <InputError message={errors.occupation} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="estimated_income">Estimated Income</Label>
                                        <Input
                                            id="estimated_income"
                                            name="estimated_income"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            defaultValue={member.estimated_income || ''}
                                        />
                                        <InputError message={errors.estimated_income} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="health_information">Health Information</Label>
                                        <textarea
                                            id="health_information"
                                            name="health_information"
                                            rows={3}
                                            defaultValue={member.health_information || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        />
                                        <InputError message={errors.health_information} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-4">
                                <Link
                                    href={members.show(member.id).url}
                                    className="rounded-md border border-sidebar-border/70 bg-sidebar-background px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-border/30 dark:border-sidebar-border"
                                >
                                    Cancel
                                </Link>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Updating...' : 'Update Member'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
