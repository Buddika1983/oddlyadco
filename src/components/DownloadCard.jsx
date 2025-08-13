import React, { useEffect } from "react";
import Link from "next/link";

const ComponentDownloadCards = () => {
    useEffect(() => {
        const setupDownloadCard = (card, fileUrl, fileName) => {
            const iconContainer = card.querySelector(".download-icon");
            const originalIcon = iconContainer.innerHTML;
            let isDownloading = false;

            const downloadFile = async () => {
                try {
                    const response = await fetch(fileUrl);
                    const blob = await response.blob();
                    const blobUrl = window.URL.createObjectURL(blob);

                    const link = document.createElement("a");
                    link.href = blobUrl;
                    link.download = fileName;
                    document.body.appendChild(link);
                    link.click();
                    setTimeout(() => {
                        window.URL.revokeObjectURL(blobUrl);
                        document.body.removeChild(link);
                    }, 100);

                    return true;
                } catch (error) {
                    console.error("Download failed:", error);
                    return false;
                }
            };

            card.addEventListener("click", async (e) => {
                e.preventDefault();
                if (isDownloading) return;
                isDownloading = true;

                iconContainer.innerHTML = `
          <img 
            src="/assets/images/card-imgs/download-loading-icon.png" 
            alt="Downloading..." 
            width="24" 
            height="24" 
            class="animate-spin" 
            style="animation-duration: 2s;"
          >`;

                try {
                    const downloadSuccess = await downloadFile();
                    if (downloadSuccess) {
                        iconContainer.innerHTML = `
              <svg class="text-green-500" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>`;
                        setTimeout(() => {
                            iconContainer.innerHTML = originalIcon;
                        }, 1000);
                    } else {
                        iconContainer.innerHTML = `
              <svg class="text-red-500" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>`;
                        setTimeout(() => {
                            iconContainer.innerHTML = originalIcon;
                        }, 2000);
                    }
                } catch (err) {
                    console.error("Error during download:", err);
                    iconContainer.innerHTML = originalIcon;
                } finally {
                    isDownloading = false;
                }
            });
        };

        const card7 = document.querySelector(".card-type-7");
        if (card7) {
            setupDownloadCard(card7, "/assets/files/example.pdf", "document.pdf");
        }

        const card8 = document.querySelector(".card-type-8");
        if (card8) {
            setupDownloadCard(card8, "/assets/files/example-data.pdf", "data-2023.pdf");
        }
    }, []);

    return (
        <div className="bg-gray-400 pb-20">
            <style>
                {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          .animate-spin { animation: spin 1s linear infinite; }
        `}
            </style>

            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                Downloading Cards (type-7 & type-8)
            </h1>

            <div className="mx-auto max-w-7xl px-6 pt-3 pb-6">
                {/* Card type 7 */}
                <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">
                    Component Cards Card-type - 7
                </h3>
                <div className="grid grid-cols-2 gap-4 pt-20 pb-6">
                    <div>
                        <Link href="#" className="card card-type-7">
                            <div className="card-body">
                                <div className="flex-1">
                                    <div>
                                        <h2>PDF</h2>
                                        <p>You can access your file via PDF</p>
                                    </div>
                                </div>
                                <div className="download-icon">
                                    <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="25" fill="none" viewBox="0 0 24 25">
                                        <path d="M21 15.5V19.5C21 20.0304 20.7893 20.5391 20.4142 20.9142C20.0391 21.2893 19.5304 21.5 19 21.5H5C4.46957 21.5 3.96086 21.2893 3.58579 20.9142C3.21071 20.5391 3 20.0304 3 19.5V15.5M7 10.5L12 15.5M12 15.5L17 10.5M12 15.5V3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Card type 8 */}
                <div className="grid grid-cols-1 gap-4 pt-20 pb-6">
                    <div>
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">
                            Component Cards Card-type - 8
                        </h3>
                        <Link href="#" className="card card-type-8">
                            <div className="card-body">
                                <div className="flex-1">
                                    <div>
                                        <span>Statistical release 28 September 2023</span>
                                        <h2>Digital Health Maturity Data 2023</h2>
                                        <p>Download Country-Level Digital Health Indicators for Analysis and Reporting</p>
                                    </div>
                                </div>
                                <div className="download-icon">
                                    <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="25" fill="none" viewBox="0 0 24 25">
                                        <path d="M21 15.5V19.5C21 20.0304 20.7893 20.5391 20.4142 20.9142C20.0391 21.2893 19.5304 21.5 19 21.5H5C4.46957 21.5 3.96086 21.2893 3.58579 20.9142C3.21071 20.5391 3 20.0304 3 19.5V15.5M7 10.5L12 15.5M12 15.5L17 10.5M12 15.5V3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComponentDownloadCards;
