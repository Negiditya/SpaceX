import React, { useEffect, useMemo, useState } from "react";
import useLaunchStore from "../store/launchStore";
import Filters from "../components/Filters";
import LaunchCard from "../components/LaunchCard";
import LaunchDetailModal from "../components/LaunchDetailModal";
import SkeletonGrid from "../components/SkeletonGrid";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import { useDebounce } from "../hooks/useDebounce";

export default function Home() {
    const { launches, loading, error, fetchLaunches, favorites } = useLaunchStore();
    const [search, setSearch] = useState("");
    const [yearFilter, setYearFilter] = useState("");
    const [successOnly, setSuccessOnly] = useState(false);
    const [showFavs, setShowFavs] = useState(false);
    const [selected, setSelected] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const ITEMS_PER_PAGE = 12; // 4 rows x 3 columns grid
    const debouncedSearch = useDebounce(search, 300); // 300ms debounce

    useEffect(() => { fetchLaunches(); }, [fetchLaunches]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, yearFilter, successOnly, showFavs]);

    const years = useMemo(() => {
        const setYears = new Set(
            launches.map((l) => new Date(l.date_utc).getFullYear())
        );
        return Array.from(setYears).sort((a, b) => b - a);
    }, [launches]);

    const filtered = useMemo(() => {
        let arr = launches;
        if (debouncedSearch)
            arr = arr.filter((l) =>
                l.name.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
        if (yearFilter)
            arr = arr.filter(
                (l) => new Date(l.date_utc).getFullYear().toString() === yearFilter
            );
        if (successOnly) arr = arr.filter((l) => l.success);
        if (showFavs) arr = arr.filter((l) => favorites.includes(l.id));
        return arr.sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc));
    }, [launches, debouncedSearch, yearFilter, successOnly, showFavs, favorites]);

    // Pagination calculations
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedLaunches = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    return (
        <div className="p-4 max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Atmosly · SpaceX Mission Explorer</h1>

            <Filters
                search={search}
                setSearch={setSearch}
                years={years}
                yearFilter={yearFilter}
                setYearFilter={setYearFilter}
                successOnly={successOnly}
                setSuccessOnly={setSuccessOnly}
                showFavs={showFavs}
                setShowFavs={setShowFavs}
            />

            {loading && <SkeletonGrid count={12} />}
            {error && <div className="text-red-600">{error}</div>}
            {!loading && filtered.length === 0 && <EmptyState />}

            {!loading && filtered.length > 0 && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {paginatedLaunches.map((l) => (
                            <LaunchCard key={l.id} launch={l} onOpen={setSelected} />
                        ))}
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        totalItems={filtered.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                    />
                </>
            )}

            <LaunchDetailModal launch={selected} onClose={() => setSelected(null)} />
        </div>
    );
}

