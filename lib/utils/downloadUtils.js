"use client";

export default function CsvDownloader({ csvUrl, slug }) {
  const downloadCsv = async () => {
    try {
      // Use proxy to avoid CORS issues
      const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(csvUrl)}`;
      const response = await fetch(proxiedUrl);

      if (!response.ok) throw new Error("Failed to fetch CSV");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Create and trigger a temporary link
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${slug || "dataset"}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Cleanup
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("CSV Download Error:", err);
      alert("Failed to download file. Please try again.");
    }
  };

  return (
    <button
      onClick={downloadCsv}
      className="text-xs text-gray-400 transition hover:underline"
    >
      csv, json, xml, excel
    </button>
  );
}
