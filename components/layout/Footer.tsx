"use client"

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import Image from "next/image";
import { useRef } from "react";
import { useRouter } from "next/navigation";

const ADMIN_TAP_COUNT = 5;
const ADMIN_TAP_RESET_MS = 1000;

export default function Footer() {

  const router = useRouter();
  const tapCountRef = useRef(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSecretTap = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    tapCountRef.current += 1;

    if (tapCountRef.current >= ADMIN_TAP_COUNT) {
      tapCountRef.current = 0;
      router.push("/admin/feedback");
      return;
    }

    resetTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, ADMIN_TAP_RESET_MS);
  };

  return (
    <footer className="w-full bg-background">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-16 sm:py-20 flex flex-col md:flex-row justify-between gap-12">

        {/* Brand Column */}
        <div className="flex flex-col gap-5 max-w-[320px]">
          <Link
            href="/"
            className="flex items-center gap-3 text-xl sm:text-[22px] font-bold tracking-tight text-foreground hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-md w-fit"
          >
            <Image src="/icon.png" alt="Lockout Icon" width={24} height={24} className="rounded object-contain" />
            <span>{siteConfig.name}</span>
          </Link>
          <p className="text-[15px] text-muted-foreground leading-relaxed text-balance">
            {siteConfig.description}
          </p>
        </div>

        {/* Links Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-16 lg:gap-24 pt-2 md:pt-0">
          <div className="flex flex-col gap-3.5">
            <h3 className="text-[11px] font-semibold text-foreground uppercase tracking-wider mb-2">Product</h3>
            <Link href="/" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Home</Link>
            <Link href="/download" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Download APK</Link>
          </div>
          <div className="flex flex-col gap-3.5">
            <h3 className="text-[11px] font-semibold text-foreground uppercase tracking-wider mb-2">Legal</h3>
            <Link href="/transparency" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Transparency</Link>
            <Link href="/privacy" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Privacy Policy</Link>
          </div>
          <div className="flex flex-col gap-3.5 col-span-2 sm:col-span-1">
            <h3 className="text-[11px] font-semibold text-foreground uppercase tracking-wider mb-2">Developer</h3>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Source Code</a>
            <a href="https://shubgupta.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm py-1.5 sm:py-0">Contact Developer</a>
          </div>
        </div>

      </div>

      {/* Bottom Sub-Footer Bar */}
      <div className="w-full border-t border-border">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-muted-foreground font-medium">
            &copy;{" "}
            <span
              onClick={handleSecretTap}
              className="cursor-pointer select-none [-webkit-touch-callout:none]"
            >
              {new Date().getFullYear()}
            </span>{" "}
            Lockout App
          </p>
          <p className="text-[13px] text-muted-foreground">
            Open Source under GNU GPL-3.0 License
          </p>
        </div>
      </div>
    </footer>
  );
}