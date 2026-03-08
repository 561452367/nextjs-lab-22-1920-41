import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function PostsPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    next: { revalidate: 60 },
  });

  const posts: Post[] = await res.json();

  return (
    <div className="py-12 max-w-5xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center mb-12">Posts</h1>

      <div className="space-y-6">
        {posts.slice(0, 10).map(post => (
          <Link key={post.id} href={`/posts/${post.id}`} className="block">
            <div className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition">
              <h2 className="text-2xl text-black font-semibold mb-3">{post.title}</h2>
              <p className="text-gray-600 line-clamp-3">{post.body}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}