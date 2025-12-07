"use client";
import { useEffect } from "react";

export function HtmlFix() {
    useEffect(() => {
        document.documentElement.classList.add("js-focus-visible");
        document.documentElement.setAttribute("data-js-focus-visible", "");
    }, []);
    return null;
}
