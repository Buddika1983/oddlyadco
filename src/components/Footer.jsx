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

          if (
            parent.label.toLowerCase() === "dashboards" &&
            children.length > 0
          ) {
            const halfway = Math.ceil(children.length / 2);
            const col1 = children.slice(0, halfway);
            const col2 = children.slice(halfway);

            return (
              <div key={parent.id}>
                <h4 className="font-semibold text-base mb-4 relative">
                  <span className="border-t-2 border-[#DF4879] absolute top-0 left-0 w-6"></span>
                  <span className="pl-8">{parent.label}</span>
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-2">
                    {col1.map((child) => (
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
                  <ul className="space-y-2">
                    {col2.map((child) => (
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
              </div>
            );
          }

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

        {/* Newsletter */}
        <div className="border border-gray-600 p-6 rounded">
          <d
