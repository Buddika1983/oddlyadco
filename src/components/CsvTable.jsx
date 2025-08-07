"use client";

import React, { useEffect, useState } from "react";
import Papa from "papaparse";

export default function CsvTable({ csvUrl }) {
    const [rows, setRows] = useState([]);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10; // Constant Rows per Page

    useEffect(() => {
        if (!csvUrl) {
            setError("No CSV file URL provided.");
            return;
        }

        const proxiedUrl = `https://corsproxy.io/?${csvUrl}`;
        console.log("Fetching CSV from Proxied URL:", proxiedUrl);

        fetch(proxiedUrl)
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch CSV file.");
                return res.text();
            })
            .then((text) => {
                const result = Papa.parse(text, { skipEmptyLines: true });
                if (result.errors.length > 0) {
                    setError("Error parsing CSV.");
                    console.error("CSV Parse Errors:", result.errors);
                } else {
                    setRows(result.data);
                    setError(null);
                }
            })
            .catch((err) => {
                setError(err.message);
            });
    }, [csvUrl]);

    if (error) return <p className="text-red-500">{error}</p>;
    if (rows.length === 0) return <p>Loading table...</p>;

    const totalRows = rows.length - 1; // Exclude header
    const totalPages = Math.ceil(totalRows / rowsPerPage);
    const startIndex = (currentPage - 1) * rowsPerPage + 1;
    const endIndex = Math.min(startIndex + rowsPerPage - 1, rows.length - 1);
    const currentRows = rows.slice(startIndex, endIndex + 1);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="overflow-x-auto mt-10">
            <table className="min-w-full border-collapse border border-gray-300 text-sm">
                <thead className="bg-pink-100 text-left text-gray-700">
                    <tr>
                        {rows[0].map((cell, i) => (
                            <th key={i} className="border border-gray-300 px-4 py-2 font-medium">
                                {cell}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="text-gray-800">
                    {currentRows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="odd:bg-white even:bg-gray-50">
                            {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className="border border-gray-300 px-4 py-2">
                                    {cell || <span className="text-gray-400">—</span>}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination Controls */}
            <div className="flex items-center justify-end mt-4 space-x-4">
                <div className="text-sm text-gray-600">
                    {startIndex}-{endIndex} of {totalRows}
                </div>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-2 py-1 border rounded text-sm disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {/* Numbered Page Buttons */}
                    {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        return (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`px-3 py-1 border rounded text-sm ${page === currentPage
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-gray-100"
                                    }`}
                            >
                                {page}
                            </button>
                        );
                    })}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-2 py-1 border rounded text-sm disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
