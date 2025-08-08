"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const fetchFooterMenu = async () => {
      const res = await fetch(
        "https://bpheadlessb418.wpenginepowered.com/graphql",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: `
              query GetFooterMenu {
                menu(id: "footer", idType: LOCATION) {
                  menuItems {
                    nodes {
                      id
                      label
                      url
                      parentId
                    }
                  }
                }
              }
            `,
          }),
        }
      );

      const json = await res.json();
      const items = json?.data?.menu?.menuItems?.nodes || [];
      setMenuItems(items);
    };

    fetchFooterMenu();
  }, []);

  const topLevelItems = menuItems.filter((item) => item.parentId === null);
  const getChildren = (parentId) =>
    menuItems.filter((item) => item.parentId === parentId);

  return (
    <footer className="bg-[#101010] text-white pt-12 pb-8 px-4 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {topLevelItems.map((parent) => {
          const children = getChildren(parent.id);

          return (
            <div key={parent.id}>
              <h4 className="font-semibold text-base mb-4 relative">
                <span className="border-t-2 border-[#DF4879] absolute top-0 left-0 w-6"></span>
                <span className="pl-8">{parent.label}</span>
              </h4>
              <ul className="space-y-2">
                {children.map((child) => (
                  <li key={child.id}>
                    <Link
                      href={child.url}
                      className="text-gray-400 hover:text-white"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-16 border-t border-white pt-11 sm:mt-20 md:mt-24 md:flex md:items-center md:justify-between">
        <div className="pl-3 mt-3 mb-11 md:my-0">
          <div className="flex justify-center md:justify-start gap-x-12">
            {["Facebook", "X", "YouTube", "Linked In", "Instagram"].map(
              (label, i) => (
                <Link key={i} href="#" className="footer-social-link">
                  <span className="sr-only">{label}</span>
                  <svg className="size-5">
                    <title>{label}</title>
                  </svg>
                </Link>
              )
            )}
          </div>
        </div>
        <div className="pr-3">
          <ul className="grid md:flex gap-3.5 md:gap-12 text-center md:text-start">
            <li>
              <Link href="#" className="text-slate-50/60 hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-50/60 hover:underline">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col md:flex-row justify-between items-center text-slate-50/60 text-xs px-3">
        <p>&copy; 2025 Advocata, Inc. All rights reserved.</p>
        <p className="mt-3.5 md:mt-0">
          Site built by{" "}
          <Link
            href="https://oddly.lk/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ODDLY
          </Link>
        </p>
      </div>
    </footer>
  );
}
