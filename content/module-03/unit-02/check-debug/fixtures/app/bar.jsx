"use client";
import { usePathname } from "next/navigation";
const items = [["Home","/"],["List","/list"],["Reports","/reports"]];
export default function Bar() {
  const path=usePathname();
  const current=items.find(([,href])=>path.startsWith(href));
  return <nav>{items.map(([label,href])=><a key={href} href={href} aria-current={current?.[1]===href?"page":undefined}>{label}</a>)}</nav>;
}
