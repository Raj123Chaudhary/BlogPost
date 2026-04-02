export interface BlogPost {
  id: string;
  title: string;
  body: string;
}
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    console.log("i am in api folder");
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
