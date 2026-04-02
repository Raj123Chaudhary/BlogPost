import { Blog7 } from "@/components/blog7";

import { getBlogPosts } from "@/apis/getBlogPosts";
export default async function BlogPage() {
  console.log("i am in blog page");

  const posts = await getBlogPosts();
  // console.log("posts", posts);

  return (
    <div>
      <Blog7
        postUrl="https://images.unsplash.com/photo-1773332585771-5c9c5fa642d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        posts={posts}
      />
      blogs
    </div>
  );
}
