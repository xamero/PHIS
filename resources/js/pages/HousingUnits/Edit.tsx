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
    property_type: string | null;
    roof_material: string | null;
    wall_material: string | null;
    state_of_repair: string | null;
    year_built: number | null;
    floor_area_sqm: string | null;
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
                                    Basic Information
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

                                    <div className="grid gap-2">
                                        <Label htmlFor="property_type">Type of Building/House</Label>
                                        <Input
                                            id="property_type"
                                            name="property_type"
                                            defaultValue={housingUnit.property_type || ''}
                                            placeholder="e.g., Single Family, Apartment, Duplex"
                                        />
                                        <InputError message={errors.property_type} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input
                                            id="address"
                                            name="address"
                                            defaultValue={housingUnit.address || ''}
                                            placeholder="Street address"
                                        />
                                        <InputError message={errors.address} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="description">Description</Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={3}
                                            defaultValue={housingUnit.description || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                            placeholder="Additional notes or description..."
                                        />
                                        <InputError message={errors.description} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Construction Materials</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="roof_material">Construction Material of the Roof</Label>
                                        <Input
                                            id="roof_material"
                                            name="roof_material"
                                            defaultValue={housingUnit.roof_material || ''}
                                            placeholder="e.g., Galvanized Iron, Concrete, Nipa, Cogon"
                                        />
                                        <InputError message={errors.roof_material} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="wall_material">Construction Material of the Outer Walls</Label>
                                        <Input
                                            id="wall_material"
                                            name="wall_material"
                                            defaultValue={housingUnit.wall_material || ''}
                                            placeholder="e.g., Concrete, Wood, Bamboo, Nipa"
                                        />
                                        <InputError message={errors.wall_material} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Building Information</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="state_of_repair">State of Repair</Label>
                                        <select
                                            id="state_of_repair"
                                            name="state_of_repair"
                                            defaultValue={housingUnit.state_of_repair || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select State</option>
                                            <option value="excellent">Excellent</option>
                                            <option value="good">Good</option>
                                            <option value="fair">Fair</option>
                                            <option value="poor">Poor</option>
                                            <option value="dilapidated">Dilapidated</option>
                                        </select>
                                        <InputError message={errors.state_of_repair} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="year_built">Year of Building/House was Built</Label>
                                        <Input
                                            id="year_built"
                                            name="year_built"
                                            type="number"
                                            min="1800"
                                            max={new Date().getFullYear()}
                                            defaultValue={housingUnit.year_built || ''}
                                            placeholder="2020"
                                        />
                                        <InputError message={errors.year_built} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="floor_area_sqm">Floor Area of the Housing Unit (sqm)</Label>
                                        <Input
                                            id="floor_area_sqm"
                                            name="floor_area_sqm"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            defaultValue={housingUnit.floor_area_sqm || ''}
                                            placeholder="0.00"
                                        />
                                        <InputError message={errors.floor_area_sqm} />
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
