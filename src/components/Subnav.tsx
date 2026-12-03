"use client";
import Link from "next/link";
import { useLanguage } from "./useLanguage";
export function Subnav({ source: _source }: { source?: string }) {
  const { t } = useLanguage();
  void _source;
  return (
    <div className="subnav">
      <Link href="/">
        {t("MY WORLD · HOME", "MY WORLD · ГЛАВНАЯ", "MY WORLD · БАСТЫ БЕТ")}
      </Link>
      <Link href="/#contact">
        {t("Contact & resume", "Контакты и резюме", "Байланыс және түйіндеме")}
      </Link>
    </div>
  );
}
