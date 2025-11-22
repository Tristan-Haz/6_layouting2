import Link from "next/link";
import { arrayNews } from "@/data/news";

export default function NewsPage() {
    return (
        <div className="px-[70px] py-[50px]">
            <div className="flex flex-wrap justify-center">
                {arrayNews.map((news) => (
                    <div key={news.id} className="m-[20px] w-[500px] bg-[#292929]/20 p-[15px] rounded-[20px] hover:bg-[#292929]/10 hover:shadow-[7px_7px_25px_rgb(150,150,150)] hover:w-[550px] items-center transition-all">
                        <Link href={"/News/" + news.id} className="flex flex-col">
                            <img src={news.thumbnail} className="h-full w-full rounded-[20px] mb-[10px]"></img>
                            <div className="flex flex-col">
                                <p className="font-bold text-[20px] mb-[5px]">{news.title}</p>
                                <p className="font-medium text-[15px] mb-[5px]">{news.description}</p>
                                <p className="font-semibold text-[13px] text-end">{news.date}</p>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}