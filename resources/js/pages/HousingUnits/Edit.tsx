import { Form, Head, Link } from '@inertiajs/react';

import HousingUnitController from '@/actions/App/Http/Controllers/HousingUnitController';
import InputError from '@/components/input-error';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import housingUnitsRoute from '@/routes/housing-units/index';
import { type BreadcrumbItem } from '@/types';

interface HousingUnit {
    id: number;
    house_number: string;
    address: string | null;
    description: string | null;
}

interface Props {
    housingUnit: HousingUnit;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Housing Units',
        href: housingUnitsRoute.index().url,
    },
];

export default function EditHousingUnit({ housingUnit }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Housing Unit: ${housingUnit.house_number}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <HeadingSmall
                    title={`Edit Housing Unit: ${housingUnit.house_number}`}
                    description="Update housing unit information"
                />

                <Form
                    {...HousingUnitController.update.form(housingUnit.id)}
                    className="space-y-6"
                    options={{
                        preserveScroll: true,
                    }}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">
                                    Housing Unit Information
                                </h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="house_number">House Number *</Label>
                                        <Input
                                            id="house_number"
                                            name="house_number"
                                            required
                                            autoFocus
                                            defaultValue={housingUnit.house_number}
                                            placeholder="H-001"
                                        />
                                        <InputError message={errors.house_number} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input
                                            id="address"
                                            name="address"
                                            defaultValue={housingUnit.address || ''}
                                            placeholder="Street address, Barangay, City"
                                        />
                                        <InputError message={errors.address} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="description">Description</Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={4}
                                            defaultValue={housingUnit.description || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                            placeholder="Additional notes or description about this housing unit..."
                                        />
                                        <InputError message={errors.description} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                <Link
                                    href={housingUnitsRoute.show(housingUnit.id).url}
                                    className="rounded-md border border-sidebar-border/70 bg-background px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-background"
                                >
                                    Cancel
                                </Link>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Updating...' : 'Update Housing Unit'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
