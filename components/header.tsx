import Image from "next/image";

import { t } from "@/literals";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex h-(--header-height) items-center justify-center bg-neutral-100">
      <Image
        src="/logo.png"
        alt={t("site.name")}
        width={50}
        height={50}
        draggable={false}
      />
    </header>
  );
}
