"use client";
import Link from "next/link";

export default function BadgeChip() {
    const badgeColors = [
        "gray",
        "red",
        "yellow",
        "green",
        "blue",
        "indigo",
        "purple",
        "pink",
    ];

    return (
        <div className="bg-white text-center pb-20">
            {/* Badge Section */}
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                Badge
            </h1>
            <div className="flex flex-wrap justify-center gap-4">
                {badgeColors.map((color) => (
                    <span key={color} className={`badge badge-${color}`}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="8"
                            height="8"
                            viewBox="0 0 8 8"
                            fill="none"
                        >
                            <circle cx="4" cy="4" r="3" fill="currentColor" />
                        </svg>
                        Badge
                    </span>
                ))}
            </div>

            {/* Chip Pill */}
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                Chip Pill
            </h1>
            <div className="flex flex-wrap justify-center gap-4">
                <Link href="#" className="chip chip-pill chip-pressed">
                    Chip pill
                </Link>
            </div>

            {/* Chip Box */}
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                Chip Box
            </h1>
            <div className="flex flex-wrap justify-center gap-4">
                <Link href="#" className="chip chip-box chip-pressed">
                    Chip box
                </Link>
            </div>
        </div>
    );
}
