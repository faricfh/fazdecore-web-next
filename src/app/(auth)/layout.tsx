import '@/styles/shadcn/index.css'

import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative container grid h-svh flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="bg-muted relative hidden h-full flex-col p-10 text-white lg:flex dark:border-e">
        <div className="absolute inset-0 bg-zinc-900" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          {/* <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="me-2 h-6 w-6"
          >
            <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
          </svg>
          Shadcn Auth */}
        </div>

        <img
          src="/images/logo.png"
          className="relative m-auto"
          width={220}
          height={60}
          alt="FazDecore"
        />

        <div className="relative z-20 mt-auto space-y-2">
          <p className="text-lg">“Kelola dekorasi dengan cepat dan simpel.”</p>
          <footer className="text-sm">FazDecore</footer>
        </div>
      </div>
      <div className="lg:p-8">{children}</div>
    </div>
  );
}
