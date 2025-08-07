import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export async function fetchCsvData(csvUrl) {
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
}

export async function downloadAsPdf(csvUrl, slug) {
  try {
    const data = await fetchCsvData(csvUrl);
    const doc = new jsPDF();
    autoTable(doc, { body: data });
    doc.save(`${slug}.pdf`);
  } catch (err) {
    console.error("PDF Download Error:", err);
  }
}

export async function downloadAsExcel(csvUrl, slug) {
  try {
    const data = await fetchCsvData(csvUrl);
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
}

export async function downloadCsv(csvUrl, slug) {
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
}
