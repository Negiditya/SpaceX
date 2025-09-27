import React from "react";
import Badge from "./Badge";
import useLaunchStore from "../store/launchStore";

export default function LaunchCard({ launch, onOpen }) {
    const { favorites, toggleFavorite } = useLaunchStore();
    const year = new Date(launch.date_utc).getFullYear();
    const success = launch.success;

    return (
        <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold">{launch.name}</h3>
                    <button
                        aria-label="Toggle favorite"
                        onClick={() => toggleFavorite(launch.id)}
                        className="text-lg"
                    >
                        {favorites.includes(launch.id) ? "★" : "☆"}
                    </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                    {new Date(launch.date_utc).toLocaleString()}
                </p>
                <div className="mt-2 flex gap-2">
                    <Badge color={success === true ? "green" : success === false ? "red" : "gray"}>
                        {success === null ? "TBD" : success ? "Success" : "Failed"}
                    </Badge>
                    <Badge>{year}</Badge>
                </div>
            </div>

            <button
                onClick={() => onOpen(launch)}
                className="mt-3 text-sm underline text-blue-600 hover:text-blue-800"
            >
                View details
            </button>
        </div>
    );
}

