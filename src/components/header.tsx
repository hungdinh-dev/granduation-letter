'use client'
import { ModeToggle } from "@/components/button-change-theme"

export default function Header() {
    return (
        <header className="w-full h-[50px] px-3 flex justify-end items-center ">
            <ModeToggle />
        </header>
    )
}