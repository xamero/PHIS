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
    occupation: string | null;
    health_information: string | null;
    phone: string | null;
    email: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    emergency_contact_relationship: string | null;
    gender: string | null;
    civil_status: string | null;
    nationality: string | null;
    religion: string | null;
    educational_attainment: string | null;
    employer: string | null;
    work_address: string | null;
    employment_status: string | null;
    blood_type: string | null;
    disabilities: string | null;
    medical_conditions: string | null;
    sss_number: string | null;
    tin_number: string | null;
    philhealth_number: string | null;
    pagibig_number: string | null;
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
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Personal Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="gender">Gender</Label>
                                        <select
                                            id="gender"
                                            name="gender"
                                            defaultValue={member.gender || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                            <option value="prefer_not_to_say">Prefer not to say</option>
                                        </select>
                                        <InputError message={errors.gender} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="civil_status">Civil Status</Label>
                                        <select
                                            id="civil_status"
                                            name="civil_status"
                                            defaultValue={member.civil_status || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Civil Status</option>
                                            <option value="single">Single</option>
                                            <option value="married">Married</option>
                                            <option value="widowed">Widowed</option>
                                            <option value="divorced">Divorced</option>
                                            <option value="separated">Separated</option>
                                        </select>
                                        <InputError message={errors.civil_status} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="nationality">Nationality</Label>
                                        <Input
                                            id="nationality"
                                            name="nationality"
                                            defaultValue={member.nationality || ''}
                                            placeholder="e.g., Filipino"
                                        />
                                        <InputError message={errors.nationality} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="religion">Religion</Label>
                                        <Input
                                            id="religion"
                                            name="religion"
                                            defaultValue={member.religion || ''}
                                            placeholder="e.g., Catholic, Muslim"
                                        />
                                        <InputError message={errors.religion} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Contact Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            defaultValue={member.phone || ''}
                                            placeholder="+63 9XX XXX XXXX"
                                        />
                                        <InputError message={errors.phone} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            defaultValue={member.email || ''}
                                            placeholder="example@email.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="emergency_contact_name">Emergency Contact Name</Label>
                                        <Input
                                            id="emergency_contact_name"
                                            name="emergency_contact_name"
                                            defaultValue={member.emergency_contact_name || ''}
                                            placeholder="Full name"
                                        />
                                        <InputError message={errors.emergency_contact_name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="emergency_contact_phone">Emergency Contact Phone</Label>
                                        <Input
                                            id="emergency_contact_phone"
                                            name="emergency_contact_phone"
                                            type="tel"
                                            defaultValue={member.emergency_contact_phone || ''}
                                            placeholder="+63 9XX XXX XXXX"
                                        />
                                        <InputError message={errors.emergency_contact_phone} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="emergency_contact_relationship">Relationship</Label>
                                        <Input
                                            id="emergency_contact_relationship"
                                            name="emergency_contact_relationship"
                                            defaultValue={member.emergency_contact_relationship || ''}
                                            placeholder="e.g., Spouse, Parent, Sibling"
                                        />
                                        <InputError message={errors.emergency_contact_relationship} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Education & Employment (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="educational_attainment">Educational Attainment</Label>
                                        <Input
                                            id="educational_attainment"
                                            name="educational_attainment"
                                            defaultValue={member.educational_attainment || ''}
                                            placeholder="e.g., High School, College, Bachelor's Degree"
                                        />
                                        <InputError message={errors.educational_attainment} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="occupation">Occupation</Label>
                                        <Input
                                            id="occupation"
                                            name="occupation"
                                            defaultValue={member.occupation || ''}
                                            placeholder="Job title or occupation"
                                        />
                                        <InputError message={errors.occupation} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="employer">Employer</Label>
                                        <Input
                                            id="employer"
                                            name="employer"
                                            defaultValue={member.employer || ''}
                                            placeholder="Company or organization name"
                                        />
                                        <InputError message={errors.employer} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="work_address">Work Address</Label>
                                        <Input
                                            id="work_address"
                                            name="work_address"
                                            defaultValue={member.work_address || ''}
                                            placeholder="Complete work address"
                                        />
                                        <InputError message={errors.work_address} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="employment_status">Employment Status</Label>
                                        <select
                                            id="employment_status"
                                            name="employment_status"
                                            defaultValue={member.employment_status || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Status</option>
                                            <option value="employed">Employed</option>
                                            <option value="unemployed">Unemployed</option>
                                            <option value="self_employed">Self-Employed</option>
                                            <option value="student">Student</option>
                                            <option value="retired">Retired</option>
                                            <option value="housewife">Housewife</option>
                                        </select>
                                        <InputError message={errors.employment_status} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Health Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="blood_type">Blood Type</Label>
                                        <Input
                                            id="blood_type"
                                            name="blood_type"
                                            defaultValue={member.blood_type || ''}
                                            placeholder="e.g., A+, B-, O+"
                                        />
                                        <InputError message={errors.blood_type} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="health_information">General Health Information</Label>
                                        <textarea
                                            id="health_information"
                                            name="health_information"
                                            rows={3}
                                            defaultValue={member.health_information || ''}
                                            placeholder="General health information (non-diagnostic)"
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        />
                                        <InputError message={errors.health_information} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="disabilities">Disabilities</Label>
                                        <textarea
                                            id="disabilities"
                                            name="disabilities"
                                            rows={2}
                                            defaultValue={member.disabilities || ''}
                                            placeholder="List any disabilities (if applicable)"
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        />
                                        <InputError message={errors.disabilities} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="medical_conditions">Medical Conditions</Label>
                                        <textarea
                                            id="medical_conditions"
                                            name="medical_conditions"
                                            rows={2}
                                            defaultValue={member.medical_conditions || ''}
                                            placeholder="List any medical conditions (if applicable)"
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        />
                                        <InputError message={errors.medical_conditions} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Government IDs (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="sss_number">SSS Number</Label>
                                        <Input
                                            id="sss_number"
                                            name="sss_number"
                                            defaultValue={member.sss_number || ''}
                                            placeholder="XX-XXXXXXX-X"
                                        />
                                        <InputError message={errors.sss_number} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="tin_number">TIN Number</Label>
                                        <Input
                                            id="tin_number"
                                            name="tin_number"
                                            defaultValue={member.tin_number || ''}
                                            placeholder="XXX-XXX-XXX-XXX"
                                        />
                                        <InputError message={errors.tin_number} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="philhealth_number">PhilHealth Number</Label>
                                        <Input
                                            id="philhealth_number"
                                            name="philhealth_number"
                                            defaultValue={member.philhealth_number || ''}
                                            placeholder="XX-XXXXXXXXX-X"
                                        />
                                        <InputError message={errors.philhealth_number} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="pagibig_number">Pag-IBIG Number</Label>
                                        <Input
                                            id="pagibig_number"
                                            name="pagibig_number"
                                            defaultValue={member.pagibig_number || ''}
                                            placeholder="XXXX-XXXX-XXXX"
                                        />
                                        <InputError message={errors.pagibig_number} />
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
