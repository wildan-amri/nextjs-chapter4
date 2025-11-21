"use client";
import {ReactNode, useEffect, useState} from "react";
import Link from "next/link";

type SidebarProps = {
    children: ReactNode;
    title: string;
};

export default function Sidebar({children, title}: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <div className=" bg-orange-400 text-white p-8 md:p-4">
                <div className="hidden md:inline md:space-x-10">
            <Link href="/" className="text-2xl font-bold ml-200 hover:text-amber-300">Home</Link>
            <Link href="/profil" className="text-2xl font-bold ml-4 hover:text-amber-300">profil</Link>
            <Link href="/berita" className="text-2xl font-bold ml-4 hover:text-amber-300">berita</Link>
                </div>
                {isOpen ? (
                    <button onClick={() => setIsOpen(false)} className="md:hidden absolute right-6 top-5
                    text-2xl font-bold text-white"><img className="w-10 " src="gambar2.png" alt="" /></button>

                ):(
                    <button onClick={() => setIsOpen(true)} className="md:hidden absolute right-6 top-5
                    text-2xl font-bold text-white"><img className="w-10" src="gambar2.png" alt="" /></button>
                )}
            </div>
            {/* {isOpen && ( */}
                <div className={"md:hidden bg-white text-orange-400 p-8 md:p-4 absolute "+(isOpen?"translate-x-0 right-0":"translate-x-full right-0")+" transition-all duration-300 ease-in-out top-0 shadow-2xl  h-full w-5=8"}>
                <div className="md:inline md:space-x-10 flex flex-col space-y-10">
                <Link href="/" className="text-2xl font-bold  hover:text-amber-300">Home</Link>
                <Link href="/profil" className="text-2xl font-bold  hover:text-amber-300">profil</Link>
                <Link href="/berita" className="text-2xl font-bold  hover:text-amber-300">berita</Link>
                <Link href="#" onClick={() => setIsOpen(false)} className="text-2xl font-bold  hover:text-amber-300">Close</Link>
                </div>
                </div>
            {/* )} */}
            <div>{children}</div>
            <div></div>
        </div>


    )
}