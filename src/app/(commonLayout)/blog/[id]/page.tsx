import { blogPostServices } from "@/services";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: blog } = await blogPostServices.getBlogPostDetails(id);
  console.log(blog)

  return (
    <div>
      <h1>This is dynamic id: {blog?.id}</h1>
    </div>
  );
}
