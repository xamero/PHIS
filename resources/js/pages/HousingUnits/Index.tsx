import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import housingUnitsRoute from '@/routes/housing-units/index';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Housing Units',
        href: housingUnitsRoute.index().url,
    },
];

interface HousingUnit {
    id: number;
    house_number: string;
    address: string | null;
    description: string | null;
    households_count: number;
}

interface Props {
    housingUnits: {
        data: HousingUnit[];
        links: any;
        current_page?: number;
        last_page?: number;
        from?: number;
        to?: number;
        total?: number;
        meta?: {
            current_page?: number;
            last_page?: number;
            from?: number;
            to?: number;
            total?: number;
        };
    };
    filters: {
        search?: string;
    };
}

export default function HousingUnitsIndex({ housingUnits, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');

    const handleFilter = () => {
        router.get(
            housingUnitsRoute.index().url,
            {
                search: search || undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Housing Units" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-sidebar-foreground">Housing Units</h1>
                    <Link
                        href={housingUnitsRoute.create().url}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        Add Housing Unit
                    </Link>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar p-4 dark:border-sidebar-border">
                    <div className="grid gap-4 md:grid-cols-4">
                        <div className="md:col-span-3">
                            <label className="mb-1 block text-sm text-sidebar-foreground/70">Search</label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
                                placeholder="Search by house number, address, or description..."
                                className="w-full rounded-md border border-sidebar-border/70 bg-background px-3 py-2 text-sm"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleFilter}
                                className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                            >
                                Filter
                            </button>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border">
                    <div className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                        {housingUnits.data.length === 0 ? (
                            <div className="p-8 text-center text-sidebar-foreground/70">
                                No housing units found
                            </div>
                        ) : (
                            housingUnits.data.map((housingUnit) => (
                                <Link
                                    key={housingUnit.id}
                                    href={housingUnitsRoute.show(housingUnit.id).url}
                                    className="block p-4 transition-colors hover:bg-sidebar-border/30"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-sidebar-foreground">
                                                {housingUnit.house_number}
                                            </p>
                                            {housingUnit.address && (
                                                <p className="text-sm text-sidebar-foreground/70">
                                                    {housingUnit.address}
                                                </p>
                                            )}
                                            {housingUnit.description && (
                                                <p className="mt-1 text-sm text-sidebar-foreground/70">
                                                    {housingUnit.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-sidebar-foreground">
                                                {housingUnit.households_count} Household{housingUnit.households_count !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {(housingUnits.last_page ?? housingUnits.meta?.last_page ?? 0) > 1 && (
                    <div className="border-t border-sidebar-border/70 px-4 py-3 dark:border-sidebar-border">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-sidebar-foreground/70">
                                Showing {housingUnits.from ?? housingUnits.meta?.from ?? 0} to{' '}
                                {housingUnits.to ?? housingUnits.meta?.to ?? 0} of{' '}
                                {housingUnits.total ?? housingUnits.meta?.total ?? 0} results
                            </div>
                            <div className="flex gap-2">
                                {housingUnits.links &&
                                    housingUnits.links.map((link: any, index: number) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`px-3 py-1 text-sm rounded ${
                                                link.active
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-sidebar-background text-sidebar-foreground hover:bg-sidebar-border/30'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
