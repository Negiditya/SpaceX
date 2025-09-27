import React from "react";

export default function LaunchDetailModal({ launch, onClose }) {
    if (!launch) return null;
    const patch = launch.links?.patch?.small;

    return (
        <div role="dialog" aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            <div className="bg-white rounded-lg p-6 max-w-lg w-full z-10">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold">{launch.name}</h2>
                    <button onClick={onClose} aria-label="Close">✕</button>
                </div>
                <div className="flex gap-4">
                    {patch && (
                        <img
                            src={patch}
                            alt={`${launch.name} patch`}
                            className="w-24 h-24 object-contain"
                        />
                    )}
                    <div className="text-sm">
                        <p>{launch.details || "No details available."}</p>
                        <p className="mt-2">Rocket: {launch.rocket}</p>
                        <div className="mt-3 space-x-3">
                            {launch.links?.wikipedia && (
                                <a
                                    href={launch.links.wikipedia}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="underline text-blue-600"
                                >
                                    Wikipedia
                                </a>
                            )}
                            {launch.links?.webcast && (
                                <a
                                    href={launch.links.webcast}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="underline text-blue-600"
                                >
                                    Webcast
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

