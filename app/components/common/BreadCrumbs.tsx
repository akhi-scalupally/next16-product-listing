"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface Link {
  title: string;
  url: string;
}

const BreadCrumbs = ({ data }: { data: Link[] }) => {
  const pathname = usePathname();
  return (
    <div className="flex items-center">
      {data.map((link: Link, index) => (
        <Link
          key={link.title}
          className={`${
            link.url && pathname.includes(link.url)
              ? "text-blue-500"
              : "cursor-default"
          }`}
          href={link.url}
        >
          {link.title}
          <span className="mx-4">{data.length - 1 !== index && ">"}</span>
        </Link>
      ))}
    </div>
  );
};

export default BreadCrumbs;
