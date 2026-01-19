import { Form, Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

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

interface HousingUnit {
    id: number;
    house_number: string;
    address: string | null;
}

interface Household {
    id: number;
    household_number: string;
    address: string | null;
    notes: string | null;
    housing_unit_id: number | null;
    housing_unit: HousingUnit | null;
    household_head_id: number | null;
    representative_id: number | null;
    members: Member[];
    permanent_address: string | null;
    present_address: string | null;
    total_household_income: string | null;
    number_of_dependents: number | null;
    household_type: string | null;
    has_electricity: boolean;
    has_water: boolean;
    has_internet: boolean;
    electricity_provider: string | null;
    water_provider: string | null;
    housing_condition: string | null;
    number_of_rooms: number | null;
    tenure_status: string | null;
    monthly_rent: string | null;
    main_water_source: string | null;
    drinking_water_source: string | null;
    laundry_water_source: string | null;
    lighting_fuel: string | null;
    cooking_fuel: string | null;
    housing_acquisition: string | null;
    financing_source: string | null;
    lot_tenure_status: string | null;
    land_ownership: string | null;
    toilet_facility_type: string | null;
    garbage_disposal_method: string | null;
    household_conveniences: string[] | null;
    language_spoken: string | null;
    additional_notes: string | null;
}

const CONVENIENCE_OPTIONS = [
    'Refrigerator',
    'Television',
    'Radio',
    'Washing Machine',
    'Air Conditioner',
    'Computer',
    'Internet Connection',
    'Cable TV',
    'Landline Phone',
    'Mobile Phone',
    'Motorcycle',
    'Car',
    'Bicycle',
];

interface Props {
    household: Household;
    housingUnits: HousingUnit[];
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

export default function EditHousehold({ household, housingUnits }: Props) {
    const [conveniences, setConveniences] = useState<string[]>(
        household.household_conveniences || []
    );

    useEffect(() => {
        setConveniences(household.household_conveniences || []);
    }, [household.household_conveniences]);

    const toggleConvenience = (convenience: string) => {
        setConveniences((prev) =>
            prev.includes(convenience)
                ? prev.filter((c) => c !== convenience)
                : [...prev, convenience]
        );
    };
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
                                        <Label htmlFor="housing_unit_id">Housing Unit *</Label>
                                        <select
                                            id="housing_unit_id"
                                            name="housing_unit_id"
                                            required
                                            defaultValue={household.housing_unit_id?.toString() || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Housing Unit</option>
                                            {housingUnits.map((unit) => (
                                                <option key={unit.id} value={unit.id}>
                                                    {unit.house_number}
                                                    {unit.address && ` - ${unit.address}`}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.housing_unit_id} />
                                        <p className="text-xs text-sidebar-foreground/70">
                                            Select the housing unit this household belongs to
                                        </p>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="household_head_id">Household Head *</Label>
                                        <select
                                            id="household_head_id"
                                            name="household_head_id"
                                            required
                                            defaultValue={household.household_head_id?.toString() || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Household Head</option>
                                            {household.members.map((member) => (
                                                <option key={member.id} value={member.id}>
                                                    {member.first_name} {member.last_name} ({member.member_number})
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.household_head_id} />
                                        <p className="text-xs text-sidebar-foreground/70">
                                            Select the head of this household
                                        </p>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="representative_id">Representative to the Association</Label>
                                        <select
                                            id="representative_id"
                                            name="representative_id"
                                            defaultValue={household.representative_id?.toString() || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">No representative (can be same as household head)</option>
                                            {household.members.map((member) => (
                                                <option key={member.id} value={member.id}>
                                                    {member.first_name} {member.last_name} ({member.member_number})
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.representative_id} />
                                        <p className="text-xs text-sidebar-foreground/70">
                                            Select a representative to the association. This can be the same person as the household head.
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

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Address Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="permanent_address">Permanent Address</Label>
                                        <Input
                                            id="permanent_address"
                                            name="permanent_address"
                                            defaultValue={household.permanent_address || ''}
                                            placeholder="Complete permanent address"
                                        />
                                        <InputError message={errors.permanent_address} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="present_address">Present Address</Label>
                                        <Input
                                            id="present_address"
                                            name="present_address"
                                            defaultValue={household.present_address || ''}
                                            placeholder="Current address if different"
                                        />
                                        <InputError message={errors.present_address} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Household Information (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="total_household_income">Total Household Income</Label>
                                        <Input
                                            id="total_household_income"
                                            name="total_household_income"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            defaultValue={household.total_household_income || ''}
                                            placeholder="0.00"
                                        />
                                        <InputError message={errors.total_household_income} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="number_of_dependents">Number of Dependents</Label>
                                        <Input
                                            id="number_of_dependents"
                                            name="number_of_dependents"
                                            type="number"
                                            min="0"
                                            defaultValue={household.number_of_dependents || ''}
                                            placeholder="0"
                                        />
                                        <InputError message={errors.number_of_dependents} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="household_type">Household Type</Label>
                                        <select
                                            id="household_type"
                                            name="household_type"
                                            defaultValue={household.household_type || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Type</option>
                                            <option value="single">Single</option>
                                            <option value="nuclear">Nuclear</option>
                                            <option value="extended">Extended</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <InputError message={errors.household_type} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Utilities (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="has_electricity"
                                            name="has_electricity"
                                            defaultChecked={household.has_electricity}
                                            className="h-4 w-4 rounded border-sidebar-border/70"
                                        />
                                        <Label htmlFor="has_electricity" className="cursor-pointer">
                                            Has Electricity
                                        </Label>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="has_water"
                                            name="has_water"
                                            defaultChecked={household.has_water}
                                            className="h-4 w-4 rounded border-sidebar-border/70"
                                        />
                                        <Label htmlFor="has_water" className="cursor-pointer">
                                            Has Water
                                        </Label>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="has_internet"
                                            name="has_internet"
                                            defaultChecked={household.has_internet}
                                            className="h-4 w-4 rounded border-sidebar-border/70"
                                        />
                                        <Label htmlFor="has_internet" className="cursor-pointer">
                                            Has Internet
                                        </Label>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="electricity_provider">Electricity Provider</Label>
                                        <Input
                                            id="electricity_provider"
                                            name="electricity_provider"
                                            defaultValue={household.electricity_provider || ''}
                                            placeholder="e.g., Meralco, Davao Light"
                                        />
                                        <InputError message={errors.electricity_provider} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="water_provider">Water Provider</Label>
                                        <Input
                                            id="water_provider"
                                            name="water_provider"
                                            defaultValue={household.water_provider || ''}
                                            placeholder="e.g., Maynilad, Manila Water"
                                        />
                                        <InputError message={errors.water_provider} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Housing Conditions (Optional)</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="housing_condition">Housing Condition</Label>
                                        <select
                                            id="housing_condition"
                                            name="housing_condition"
                                            defaultValue={household.housing_condition || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Condition</option>
                                            <option value="excellent">Excellent</option>
                                            <option value="good">Good</option>
                                            <option value="fair">Fair</option>
                                            <option value="poor">Poor</option>
                                            <option value="dilapidated">Dilapidated</option>
                                        </select>
                                        <InputError message={errors.housing_condition} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="number_of_rooms">Number of Rooms</Label>
                                        <Input
                                            id="number_of_rooms"
                                            name="number_of_rooms"
                                            type="number"
                                            min="0"
                                            defaultValue={household.number_of_rooms || ''}
                                            placeholder="0"
                                        />
                                        <InputError message={errors.number_of_rooms} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Water Supply</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="main_water_source">Main Source of Water Supply</Label>
                                        <Input
                                            id="main_water_source"
                                            name="main_water_source"
                                            defaultValue={household.main_water_source || ''}
                                            placeholder="e.g., Own Use, Faucet Community Water System, Shared"
                                        />
                                        <InputError message={errors.main_water_source} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="drinking_water_source">Drinking and/or Cooking</Label>
                                        <Input
                                            id="drinking_water_source"
                                            name="drinking_water_source"
                                            defaultValue={household.drinking_water_source || ''}
                                            placeholder="e.g., Bottled Water, Tap Water, Well"
                                        />
                                        <InputError message={errors.drinking_water_source} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="laundry_water_source">Laundry and/or Bathing</Label>
                                        <Input
                                            id="laundry_water_source"
                                            name="laundry_water_source"
                                            defaultValue={household.laundry_water_source || ''}
                                            placeholder="e.g., Tap Water, Well, River"
                                        />
                                        <InputError message={errors.laundry_water_source} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Fuel</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="lighting_fuel">Fuel for Lighting (Source of Lighting)</Label>
                                        <Input
                                            id="lighting_fuel"
                                            name="lighting_fuel"
                                            defaultValue={household.lighting_fuel || ''}
                                            placeholder="e.g., Electricity, Kerosene, Gas, Solar"
                                        />
                                        <InputError message={errors.lighting_fuel} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="cooking_fuel">Fuel for Cooking</Label>
                                        <Input
                                            id="cooking_fuel"
                                            name="cooking_fuel"
                                            defaultValue={household.cooking_fuel || ''}
                                            placeholder="e.g., LPG, Electricity, Firewood, Charcoal"
                                        />
                                        <InputError message={errors.cooking_fuel} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Tenure Status & Acquisition</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="tenure_status">Tenure Status of the Housing Unit</Label>
                                        <select
                                            id="tenure_status"
                                            name="tenure_status"
                                            defaultValue={household.tenure_status || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="">Select Status</option>
                                            <option value="owned">Owned</option>
                                            <option value="rented">Rented</option>
                                            <option value="rent_free">Rent-Free</option>
                                            <option value="squatter">Squatter</option>
                                        </select>
                                        <InputError message={errors.tenure_status} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="monthly_rent">Monthly Rental of Housing Unit and/or Lot</Label>
                                        <Input
                                            id="monthly_rent"
                                            name="monthly_rent"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            defaultValue={household.monthly_rent || ''}
                                            placeholder="0.00"
                                        />
                                        <InputError message={errors.monthly_rent} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="housing_acquisition">Acquisition of Housing Unit</Label>
                                        <Input
                                            id="housing_acquisition"
                                            name="housing_acquisition"
                                            defaultValue={household.housing_acquisition || ''}
                                            placeholder="e.g., Purchase, Inheritance, Gift"
                                        />
                                        <InputError message={errors.housing_acquisition} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="financing_source">Source of Financing</Label>
                                        <Input
                                            id="financing_source"
                                            name="financing_source"
                                            defaultValue={household.financing_source || ''}
                                            placeholder="e.g., Bank Loan, Pag-IBIG, Personal Savings"
                                        />
                                        <InputError message={errors.financing_source} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="lot_tenure_status">Tenure Status of the Lot</Label>
                                        <Input
                                            id="lot_tenure_status"
                                            name="lot_tenure_status"
                                            defaultValue={household.lot_tenure_status || ''}
                                            placeholder="e.g., Owned, Rented, Rent-Free"
                                        />
                                        <InputError message={errors.lot_tenure_status} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="land_ownership">Land Ownership</Label>
                                        <Input
                                            id="land_ownership"
                                            name="land_ownership"
                                            defaultValue={household.land_ownership || ''}
                                            placeholder="e.g., Owned, Rented, Government"
                                        />
                                        <InputError message={errors.land_ownership} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Facilities</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="toilet_facility_type">Kind of Toilet Facility</Label>
                                        <Input
                                            id="toilet_facility_type"
                                            name="toilet_facility_type"
                                            defaultValue={household.toilet_facility_type || ''}
                                            placeholder="e.g., Water Sealed, Open Pit, None"
                                        />
                                        <InputError message={errors.toilet_facility_type} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="garbage_disposal_method">Usual Manner of Garbage Disposal</Label>
                                        <Input
                                            id="garbage_disposal_method"
                                            name="garbage_disposal_method"
                                            defaultValue={household.garbage_disposal_method || ''}
                                            placeholder="e.g., Collected, Burned, Buried, Compost"
                                        />
                                        <InputError message={errors.garbage_disposal_method} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Presence of Household Conveniences</h3>
                                <div className="grid gap-4 md:grid-cols-3">
                                    {CONVENIENCE_OPTIONS.map((convenience) => (
                                        <div key={convenience} className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                id={`convenience_${convenience}`}
                                                checked={conveniences.includes(convenience)}
                                                onChange={() => toggleConvenience(convenience)}
                                                className="h-4 w-4 rounded border-sidebar-border/70"
                                            />
                                            <Label htmlFor={`convenience_${convenience}`} className="cursor-pointer text-sm">
                                                {convenience}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                                {conveniences.map((convenience, index) => (
                                    <input
                                        key={index}
                                        type="hidden"
                                        name={`household_conveniences[${index}]`}
                                        value={convenience}
                                    />
                                ))}
                                <InputError message={errors.household_conveniences} />
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Additional Information</h3>
                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="language_spoken">Language/dialect generally spoken at home</Label>
                                        <Input
                                            id="language_spoken"
                                            name="language_spoken"
                                            defaultValue={household.language_spoken || ''}
                                            placeholder="e.g., Tagalog, Cebuano, Ilocano, English"
                                        />
                                        <InputError message={errors.language_spoken} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
                                <h3 className="mb-4 text-lg font-semibold text-sidebar-foreground">Additional Notes (Optional)</h3>
                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="additional_notes">Additional Notes</Label>
                                        <textarea
                                            id="additional_notes"
                                            name="additional_notes"
                                            rows={4}
                                            defaultValue={household.additional_notes || ''}
                                            className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                                            placeholder="Any additional information about this household..."
                                        />
                                        <InputError message={errors.additional_notes} />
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
