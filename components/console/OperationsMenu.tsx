'use client'

import Link from "next/link";
import { useContext } from "react";
import PortalContext from "@/lib/context/AdminContext";

export default function OperationsMenu() {

  const { updatePortalState } = useContext(PortalContext)


  return (
    <section className="p-2">
      <h2 className="h-8 px-2 text-xs font-semibold text-gray-500 uppercase">
        Operations
      </h2>
      {/* Shipments */}
      <div className="w-full h-8 inline-flex font-normal gap-2 rounded-lg text-sm hover:bg-gray-200 px-2 py-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.9 17.9 0 0 0-3.213-9.193a2.06 2.06 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.6 48.6 0 0 0-10.026 0a1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
          />
        </svg>
        <button
          type="button"
          name="shipments_button"
          onClick={updatePortalState}
          >
            Shipments
        </button>
          
        
      </div>
      {/* Quotes */}
      <div className="w-full h-8 inline-flex font-normal gap-2 rounded-lg text-sm hover:bg-gray-200 px-2 py-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <g
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
          >
            <path d="M19 17V5a2 2 0 0 0-2-2H4" />
            <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
          </g>
        </svg>
        <button
          type="button"
          name="quotes_button"
          onClick={updatePortalState}
          >
            Quotes
        </button>
      </div>
    </section>
  );
}
