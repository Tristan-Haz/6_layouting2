"use client"
import Link from "next/link";
import React from "react";

export default function Profile() {
    return (
        <div className="px-[70px] py-[50px] flex md:flex-row flex-col justify-center">
            <div className="bg-[#292929]/10 p-[40px] rounded-[20px] flex flex-col items-center md:self-start shadow-[5px_5px_1px_rgb(159,150,150)] mb-[30px] md:mx-[20px] w-full md:w-auto">
                <img src="../img/profile.png" className="w-[200px] rounded-full" />
                <div className="text-center font-bold my-[15px]">
                    <p className="text-[20px]">Muhammad Tristan Haziq</p>
                    <p className="text-[15px]">XI RPL 5</p>
                </div>
                <p className="text-center text-[15px] my-[20px]">Frontend Developer, Photographer.</p>
                <div className="flex flex-col w-full">
                    <p className="font-bold text-[20px]">Socials:</p>
                    <Link href="https://instagram.com" target="_blank" className="flex self-start my-[10px] items-center">
                        <img src="../img/ig.png" className="w-[25px] mr-[10px]" />
                        Instagram
                    </Link>
                    <Link href="https://facebook.com" target="_blank" className="flex self-start my-[10px] items-center">
                        <img src="../img/fb.png" className="w-[25px] mr-[10px]" />
                        Facebook
                    </Link>
                    <Link href="https://tiktok.com" target="_blank" className="flex self-start my-[10px] items-center">
                        <img src="../img/tt.png" className="w-[25px] mr-[10px]" />
                        TikTok
                    </Link>
                </div>
            </div>
            <div className=" bg-[#292929]/10 p-[40px] rounded-[20px] flex flex-col shadow-[5px_5px_1px_rgb(159,150,150)] md:mx-[20pxj]">
                <p className="text-[40px] font-bold text-center">Portofolio</p>
                <div className="my-[20px] flex flex-row flex-wrap items-center justify-center">
                    <img src="../img/img2.jpg" className="w-[500px] h-[700px] rounded-[20px] m-[10px]" />
                    <img src="../img/img1.jpeg" className="w-[500px] h-[700px] rounded-[20px] m-[10px]" />
                </div>
            </div>
        </div>
    );
}