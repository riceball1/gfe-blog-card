import BlogCard from "@/components/BlogCard"


const BlogData = {
  content: "Curated vibrants colors for your living, make it pop & calm in the same time.",
  title: "Top Five Living Room Inspirations", tag: "Interior",
  link: "www.amazon.com"
}

export default function Home() {
  return (
    <BlogCard {...BlogData}   />
  );
}
