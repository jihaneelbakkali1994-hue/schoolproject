"use client";

import dynamic from "next/dynamic";

export const DynamicScene = dynamic(
  () => import("./scene").then((mod) => mod.Scene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-gray-900">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
      </div>
    ),
  }
);
