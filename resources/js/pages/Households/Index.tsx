import { Head, Link, router } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import householdsRoute from '@/routes/households/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Households',
        href: householdsRoute.index().url,
    },
];

interface Household {
    id: number;
    household_number: string;
    address: string | null;
    housing_unit: {
        id: number;
        house_number: string;
        address: string | null;
    } | null;
    household_head: {
        id: number;
        first_name: string;
        last_name: string;
    } | null;
    representative: {
        id: number;
        first_name: string;
        last_name: string;
    } | null;
    members_count: number;
}

interface Props {
    households: {
        data: Household[];
        links: any;
        current_page: number;
        last_page: number;
    };
    filters: {
        search?: string;
    };
}

export default function HouseholdsIndex({ households, filters }: Props) {
    const handleFilterChange = (key: string, value: string) => {
        router.get(
            householdsRoute.index().url,
            {
                ...filters,
                [key]: value || undefined,
            },
            { preserveState: true, preserveScroll: true }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Households" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-sidebar-foreground">Households</h1>
                    <Link
                        href={householdsRoute.create().url}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Add Household
                    </Link>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-sidebar-foreground">Search</label>
                    <input
                        type="text"
                        defaultValue={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        placeholder="Search by household number or address..."
                        className="w-full rounded-lg border border-sidebar-border/70 px-3 py-2 dark:border-sidebar-border"
                    />
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                        {households.data.length === 0 ? (
                            <div className="p-8 text-center text-sidebar-foreground/70">
                                No households found
                            </div>
                        ) : (
                            households.data.map((household) => (
                                <Link
                                    key={household.id}
                                    href={householdsRoute.show(household.id).url}
                                    className="block p-4 transition-colors hover:bg-sidebar-border/30"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-sidebar-foreground">
                                                {household.household_number}
                                            </p>
                                            {household.housing_unit && (
                                                <p className="text-sm text-sidebar-foreground/70">
                                                    Housing Unit: {household.housing_unit.house_number}
                                                    {household.housing_unit.address && ` - ${household.housing_unit.address}`}
                                                </p>
                                            )}
                                            {household.address && (
                                                <p className="text-sm text-sidebar-foreground/70">
                                                    {household.address}
                                                </p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-medium text-sidebar-foreground">
                                                {household.members_count} member
                                                {household.members_count !== 1 ? 's' : ''}
                                            </span>
                                            {household.household_head && (
                                                <p className="text-xs text-sidebar-foreground/70">
                                                    Head: {household.household_head.first_name}{' '}
                                                    {household.household_head.last_name}
                                                </p>
                                            )}
                                            {household.representative && (
                                                <p className="text-xs text-sidebar-foreground/70">
                                                    Rep: {household.representative.first_name}{' '}
                                                    {household.representative.last_name}
                                                    {household.household_head && household.representative.id === household.household_head.id && (
                                                        <span className="ml-1">(Same)</span>
                                                    )}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {households.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2">
                        {households.links.map((link: any, index: number) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-3 py-1 rounded ${
                                    link.active
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-sidebar-border/30 text-sidebar-foreground hover:bg-sidebar-border/50'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
