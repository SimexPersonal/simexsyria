import type { Lang } from "@/lib/routes";
import { ar } from "./ar";
import { en } from "./en";

export const getContent = (lang: Lang) => (lang === "ar" ? ar : en);
