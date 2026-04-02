import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/apis/getBlogPosts";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Blog7Props {
  postUrl: string;
  posts: BlogPost[];
}

const Blog7 = ({ postUrl, posts }: Blog7Props) => {
  return (
    <section className={cn("py-16")}>
      <div className="container mx-auto flex flex-col items-center gap-8">
        <div className="text-center">
          <h2 className="mb-3 text-5xl tracking-tighter text-pretty md:mb-4 lg:mb-6 lg:max-w-3xl lg:text-7xl">
            Blogs
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0"
            >
              <CardHeader>
                <h3 className="text-xl hover:underline md:text-xl">
                  {post.title}
                </h3>
              </CardHeader>
              <Image src={postUrl} alt="blog image" width={400} height={50} />
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  {post.body}
                </p>
              </CardContent>
              <CardFooter>
                <Link href={`/blog/${post.id}`}> Read more</Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Blog7 };
