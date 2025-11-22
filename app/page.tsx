import Image from "next/image";
import Static from "@/components/static"
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Static title={"Home"}>
        <div className="px-[70px] py-[50px] md:h-screen flex items-center">
          <div className="flex items-center justify-center md:flex-row flex-col">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 w-full">
                <div className="flex flex-col">
                  <p className="text-[50px] font-light">Welcome to</p>
                  <p className="text-[100px] font-bold mt-[-50px]">MoraluNews</p>
                  <p className="text-[30px] mt-[-30px] my-[15px]">Most updated news platform.</p>
                </div>
                <Link href={"/News"} className="py-[20px] px-[80px] rounded-[20px] bg-[#292929] text-[#efefef] border-[2px] border-[#292929] font-bold inline-block shadow-[7px_7px_20px_rgb(150,150,150)] hover:bg-[#efefef] md:hover:px-[180px] hover:border-[#292929] hover:text-[#292929] transition-all">Get Started &gt;</Link>
              </div>
              <div className="md:w-1/2 w-full  md:static">
                <img src={"../img/mountain.png"}></img>
              </div>
            </div>
          </div>
        </div>
      </Static>
    </>
  );
}
