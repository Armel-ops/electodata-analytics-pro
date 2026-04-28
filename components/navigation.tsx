"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Database, Home, LineChart, Network, PieChart, PlusCircle, ShieldCheck } from "lucide-react";
import { ThemeController } from "@/components/theme-controller";

const links = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/collecte", label: "Collecte", icon: PlusCircle },
  { href: "/donnees", label: "Données", icon: Database },
  { href: "/analyse-descriptive", label: "Analyse", icon: PieChart },
  { href: "/regression", label: "Régression", icon: LineChart },
  { href: "/classification", label: "Classification", icon: Network },
  { href: "/a-propos", label: "À propos", icon: ShieldCheck }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur-xl">
      <div className="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="navbar-start gap-2">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-square">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
            </div>
            <ul tabIndex={0} className="menu dropdown-content mt-3 w-64 rounded-box bg-base-100 p-2 shadow-xl">
              {links.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link href={href} className={pathname === href ? "active" : ""}>
                    <Icon className="h-4 w-4" /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-content shadow-lg">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-black leading-4 tracking-tight">ElectoData</p>
              <p className="text-xs text-base-content/60">INF 232 EC2</p>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className={pathname === href ? "active font-semibold" : ""}>
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <ThemeController />
        </div>
      </div>
    </div>
  );
}
