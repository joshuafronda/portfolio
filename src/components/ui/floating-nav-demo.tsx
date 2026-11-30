import { Home, Settings } from "lucide-react";

import { FloatingNav } from "@/components/ui/floating-nav";

export function FloatingNavDemo() {
  return (
    <FloatingNav
      items={[
        { icon: Home, title: "Home", href: "/" },
        { icon: Settings, title: "Settings", href: "/settings" },
      ]}
    />
  );
}
