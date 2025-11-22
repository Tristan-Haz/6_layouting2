"use client"
import { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";

type sidebarProps = {
    children: ReactNode;
    title: String;
};
export default function Sidebar({ children, title }: sidebarProps) {
    const [show, setShow] = useState(false);
    return (
        <div>
            <div className="flex w-full h-[80px] bg-[#292929]/70 shadow-2xl px-[30px] py-[10px] items-center hover:bg-[#292929] duration-5000 hover:duration-300 transition">
                <div className="flex flex-row items-center align-middle w-full justify-between">
                    <div className="flex flex-row items-center w-1/2">
                        {show ? (
                            <div className="flex flex-row">
                                <button onClick={() => setShow(false)} className="flex justify-center items-center transition-all">
                                    <img src={"../img/back.png"} className="h-[40px] w-[40px] mx-[10px]"></img>
                                </button>
                                <div className="bg-[#efefef] flex flex-col md:flex-row items-center rounded-[5px] transition-all px-[10px] hover:shadow-[3px_0_20px_rgb(150,150,150)] mt-[160px] md:mt-[0px] ml-[10px] md:ml-0  z-[999]">
                                    <Link onClick={() => setShow(false)} href="/" className="hover:bg-[#292929] text-[#292929] p-[5px] my-[5px] hover:text-[#efefef] rounded-[5px] transition">
                                        <p className="text-[20px] font-bold">Home</p>
                                    </Link>
                                    <Link onClick={() => setShow(false)} href="/News" className="hover:bg-[#292929] text-[#292929] p-[5px] my-[5px] hover:text-[#efefef] rounded-[5px] transition">
                                        <p className="text-[20px] font-bold">News</p>
                                    </Link>
                                    <Link onClick={() => setShow(false)} href="/Profile" className="hover:bg-[#292929] text-[#292929] p-[5px] my-[5px] hover:text-[#efefef] rounded-[5px] transition">
                                        <p className="text-[20px] font-bold">Profile</p>
                                    </Link>
                                    <Link onClick={() => setShow(false)} href="/AboutUs" className="hover:bg-[#292929] text-[#292929] p-[5px] my-[5px] hover:text-[#efefef] rounded-[5px] transition">
                                        <p className="text-[20px] font-bold">About Us</p>
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <div className="flex transition-all">
                                <button onClick={() => setShow(true)} className="flex justify-center items-center">
                                    <img src={"../img/menu.png"} className="flex h-[30px] w-[40px] mx-[10px]"></img>
                                </button>
                                <div className="text-[40px] font-black text-[#efefef]">{title}</div>
                            </div>
                        )}
                    </div>
                    <div className="w-1/2 flex justify-between items-center">
                        <Link href={"/"}>
                            <img src="../img/logow2.png" className="flex w-[50px] h-[50px]"></img>
                        </Link>
                        <Link href={"/Profile"} className="rounded-full hover:bg-[#292929] hover:shadow-[0px_0px_15px_rgb(255,255,255)] hover:inset-shadow-[0px_0px_5px_rgb(255,255,255)] transition">
                            <img src={"../img/profile.png"} className="h-[50px] w-[50px]"></img>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="my-8">
                {children}
            </div>

            <div className="flex flex-row justify-center bg-[#292929] px-[50px] py-[30px] shadow-[0_-25px_50px_-12px_rgb(0_0_0/0.25)]">

                <div className=" mr-[150px]">
                    <Link href={"/Home"}>
                        <img src="../img/logow2.png" className="w-[100px] h-[100px]"></img>
                    </Link>
                </div>
                <div className="flex flex-col items-start mr-[50px]">
                    <Link href="/" className="mx-[5px]">
                        <p className="text-[20px] font-bold text-[#f7f7f7]">Home</p>
                    </Link>
                    <Link href="/News" className="mx-[5px]">
                        <p className="text-[20px] font-bold text-[#f7f7f7]">News</p>
                    </Link>
                    <Link href="/Profile" className="mx-[5px]">
                        <p className="text-[20px] font-bold text-[#f7f7f7]">Profile</p>
                    </Link>
                    <Link href="/AboutUs" className="mx-[5px]">
                        <p className="text-[20px] font-bold text-[#f7f7f7]">About Us</p>
                    </Link>
                </div>
                <div className="flex flex-col">
                    <p className="text-[20px] font-bold text-[#f7f7f7]">Our Socials</p>
                    <Link href="https://instagram.com" target="_blank" className="flex flex-row items-center my-[5px]">
                        <img src="../img/igw.png" className="h-[40px] mr-[7px]"></img>
                        <p className="text-[20px] font-bold text-[#f7f7f7]">Instagram</p>
                    </Link>
                    <Link href="https://facebook.com" target="_blank" className="flex flex-row items-center my-[5px]">
                        <img src="../img/fbw.png" className="h-[40px] mr-[7px]"></img>
                        <p className="text-[20px] font-bold text-[#f7f7f7]">Facebook</p>
                    </Link>
                    <Link href="https://tiktok.com" target="_blank" className="flex flex-row items-center my-[5px]">
                        <img src="../img/ttw.png" className="h-[40px] mr-[7px]"></img>
                        <p className="text-[20px] font-bold text-[#f7f7f7]">TikTok</p>
                    </Link>
                </div>
            </div>
        </div>
    )
}