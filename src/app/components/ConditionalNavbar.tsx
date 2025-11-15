"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const links = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/about" },
  { name: "Nos Produits", href: "/products" },
  { name: "Contact", href: "/contact" },
] as const;

export default function ConditionalNavbar() {
  const pathname = usePathname();
  const hideNavbar = pathname === "/login" || pathname === "/register";

  if (hideNavbar) return null;

  return <Navbar links={links} />;
}
