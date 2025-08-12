"use client";

import { useState } from "react";

export async function CsvDownloader({ csvUrl, slug }) {
  const downloadCsv = async () => {
    try {
      const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(csvUrl)}`;
      const response = await fetch(proxiedUrl);

      if (!response.ok) throw new Error("Failed to fetch CSV");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${slug || "dataset"}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("CSV Download Error:", err);
      alert("Failed to download file. Please try again.");
    }
  };
}
