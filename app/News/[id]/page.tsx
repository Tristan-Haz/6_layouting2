import Link from "next/link";
import { arrayNews } from "@/data/news";

type Params = Promise<{
    id: string,
}>

export default async function NewsDetail({ params }: { params: Params }) {
    const { id } = await params;
    const news = arrayNews.find(p => p.id === parseInt(id));
    return (
        <div className="px-[70px] py-[50px]">
            <Link href={"/News"} className="text-[20px] font-semibold hover:underline">&lt; Back to News</Link>
            <p className="mt-[30px] text-[45px] font-bold">{news?.title}</p>
            <div className="flex flex-col mt-[30px] justify-between">
                <img src={news?.image} className="flex w-full h-full rounded-[30px] px-[20px]"></img>
                <p className="flex p-[20px] text-[35px] font-medium text-center">{news?.news}</p>
            </div>
        </div>
    )
}