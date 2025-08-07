"use client";
import React from "react";
import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export default function DownloadCards({ csvUrl, slug }) {
  const fetchCsvData = async () => {
    const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(csvUrl)}`;
    const response = await fetch(proxiedUrl);
    if (!response.ok) throw new Error("Failed to fetch CSV");
    const csvText = await response.text();
    return new Promise((resolve) => {
      Papa.parse(csvText, {
        header: false,
        complete: (result) => resolve(result.data),
      });
    });
  };

  const downloadAsPdf = async () => {
    try {
      const data = await fetchCsvData();
      const doc = new jsPDF();
      autoTable(doc, { body: data });
      doc.save(`${slug}.pdf`);
    } catch (err) {
      console.error("PDF Download Error:", err);
    }
  };

  const downloadAsExcel = async () => {
    try {
      const data = await fetchCsvData();
      const worksheet = XLSX.utils.aoa_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });
      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = `${slug}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error("Excel Download Error:", err);
    }
  };

  const downloadCsv = async () => {
    try {
      const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(csvUrl)}`;
      const response = await fetch(proxiedUrl);
      if (!response.ok) throw new Error("Failed to fetch CSV");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${slug}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("CSV Download Error:", err);
    }
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <div onClick={downloadAsPdf} className="cursor-pointer">
            <DownloadCard type="PDF" />
          </div>
          <div onClick={downloadAsExcel} className="cursor-pointer">
            <DownloadCard type="Excel" />
          </div>
          <div onClick={downloadCsv} className="cursor-pointer">
            <DownloadCard type="CSV" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DownloadCard({ type }) {
  return (
    <div className="card card-type-7">
      <div className="card-body flex items-center">
        <div className="flex-1">
          <div>
            <h2>{type}</h2>
            <p>You can access your file via {type}</p>
          </div>
        </div>
        <div className="download-icon">
          <svg
            className="icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="25"
            viewBox="0 0 24 25"
            fill="none"
          >
            <path
              d="M21 15.5V19.5C21 20.03 20.79 20.54 20.41 20.91C20.04 21.29 19.53 21.5 19 21.5H5C4.47 21.5 3.96 21.29 3.59 20.91C3.21 20.54 3 20.03 3 19.5V15.5M7 10.5L12 15.5M12 15.5L17 10.5M12 15.5V3.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
