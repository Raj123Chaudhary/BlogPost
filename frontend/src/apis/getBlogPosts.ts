export interface BlogPost {
  id: string;
  title: string;
  body: string;
}
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    console.log("i am in get all blogpost folder");
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10",
    );
    const data = await res.json();

    return data;
  } catch (error) {
    console.log(error);
    throw new Error();
  }
};

export const singleBlogPost = async (id: string): Promise<BlogPost> => {
  console.log("i am in signle blog post page");
  console.log(id);
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "no-store", // always fresh
  });

  if (!res.ok) throw new Error("Failed to fetch article");

  return res.json();
};
