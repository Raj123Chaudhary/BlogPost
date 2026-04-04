// const articlePage = async ({ params }: { params: Promise<{ id: string }> }) => {
//   const { id } = await params;
//   console.log(id);

//   return <div>single article page {id}</div>;
// };
// export default articlePage;

// app/blog/[id]/page.tsx
import { singleBlogPost } from "@/apis/getBlogPosts";

const ArticlePage = async ({ params }: { params: Promise<{ id: string }> }) => {
  console.log("i am in article page");
  const { id } = await params;
  console.log("params id value", id);

  const article = await singleBlogPost(id);
  console.log("singleBlogPost article me ", article);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p>{article.body}</p>
    </div>
  );
};

export default ArticlePage;
