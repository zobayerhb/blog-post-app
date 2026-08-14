import BlogCard from "@/components/modules/homepage/blog-card";
import { blogPostServices } from "@/services";
import { BlogPost } from "@/types";

export default async function Home() {
  const { data } = await blogPostServices.getAllBlogPost(
    {
      isFeatured: false,
    },
    {
      cache: "no-store"
    }
  );
  console.log("Blog post data", data);

  return (
    <main className="w-full grid grid-cols-3 gap-6 p-7">
      {data?.data?.map((blog: BlogPost) => {
        return <BlogCard key={blog.id} post={blog} />;
      })}
    </main>
  );
}
