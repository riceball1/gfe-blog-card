import Image from "next/image"

interface BlogCardProps {
    content: string
    title: string
    link: string
    tag: string
}

export default function BlogCard({content, title, link, tag} : BlogCardProps) {
    return (
    <div className="p-0 border rounded-md mx-auto my-[20px] w-[300px] h-[500px] flex-row items-center justify-items-center">
        <Image src="/spacejoy.jpg" alt="room" width={300} height={80} />
        <div className="p-[10px] flex flex-col">
            <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-xs font-medium text-black inset-ring inset-ring-green-500/20 w-fit">{tag}</span>
            <h2 className="font-bold mt-[10px]">{title}</h2>
            <p className="my-[10px]">{content}</p>
            <a href={link} className=" text-purple-600 font-bold">Read More &rarr;</a>
        </div>
    </div>
    )
}