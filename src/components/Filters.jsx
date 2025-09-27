import React from "react";

export default function Filters({
    search,
    setSearch,
    years,
    yearFilter,
    setYearFilter,
    successOnly,
    setSuccessOnly,
    showFavs,
    setShowFavs,
}) {
    return (
        <div className="flex flex-col md:flex-row gap-3 items-center mb-6">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search mission…"
                className="border rounded px-3 py-2 flex-1"
                aria-label="Search missions"
            />

            <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="border rounded px-2 py-2"
            >
                <option value="">All years</option>
                {years.map((y) => (
                    <option key={y} value={y}>
                        {y}
                    </option>
                ))}
            </select>

            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={successOnly}
                    onChange={(e) => setSuccessOnly(e.target.checked)}
                />
                Successful only
            </label>

            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={showFavs}
                    onChange={(e) => setShowFavs(e.target.checked)}
                />
                Show favorites
            </label>
        </div>
    );
}

