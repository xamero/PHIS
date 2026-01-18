import { Form, Head, Link } from '@inertiajs/react';

import HouseholdController from '@/actions/App/Http/Controllers/HouseholdController';
import InputError from '@/components/input-error';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import households from '@/routes/households/index';
import { type BreadcrumbItem } from '@/types';

interface Member {
    id: number;
    first_name: string;
    last_name: string;
    member_number: string;
}

interface Household {
    id: number;
    household_number: string;
    address: string | null;
    notes: string | null;
    representative_id: number | null;
    members: Member[];
}

interface Props {
    household: Household;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Households',
        href: households.index().url,
    },
    {
        title: 'Edit',
        href: '',
    },
];

export default function EditHousehold({ household }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Household: ${household.household_number}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <HeadingSmall
                    title={`Edit Household: ${household.household_number}`}
                    description="Update household information"
                />

                <Form
                    {...HouseholdController.update.form(household.id)}
                    className="space-y-6"
                    options={{
                        preserveScroll: true,
                    }}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                                    Household Information
                                </h3>
                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="household_number">Household Number</Label>
                                        <Input
                                            id="household_number"
                                            name="household_number"
                                            value={household.household_number}
                                            disabled
                                            className="bg-sidebar-border/30"
                                        />
                                        <p className="text-xs text-sidebar-foreground/70">
                                            Household number is system-generated and cannot be changed
                                        </p>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input
                                            id="address"
                                            name="address"
                                            defaultValue={household.address || ''}
                                            placeholder="Street address, Barangay, City"
                                        />
                                        <InputError message={errors.address} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="representative_id">Household Representative</Label>
                                        <select
                                            id="representative_id"
                                            name="representative_id"
                                            defaultValue={household.representative_id?.toString() || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">No representative</option>
                                            {household.members.map((member) => (
                                                <option key={member.id} value={member.id}>
                                                    {member.first_name} {member.last_name} ({member.member_number})
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.representative_id} />
                                        <p className="text-xs text-sidebar-foreground/70">
                                            Select a member from this household to be the representative
                                        </p>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="notes">Notes</Label>
                                        <textarea
                                            id="notes"
                                            name="notes"
                                            rows={4}
                                            defaultValue={household.notes || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                            placeholder="Additional notes about this household..."
                                        />
                                        <InputError message={errors.notes} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                <Link
                                    href={households.show(household.id).url}
                                    className="rounded-md border border-sidebar-border/70 bg-background px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-background"
                                >
                                    Cancel
                                </Link>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Updating...' : 'Update Household'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
