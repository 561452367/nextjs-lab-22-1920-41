import Link from 'next/link';
import { notFound } from 'next/navigation';

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

// We explicitly type params as a Promise (required in Next.js 15+)
export default async function PostDetail({ params }: { params: Promise<{ id: string }> }) {
  // Await the params Promise to get the actual object
  const { id } = await params;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    notFound();
  }

  const post: Post = await res.json();

  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link
        href="/posts"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-lg mb-10"
      >
        ← Back
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
          {post.title}
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          User ID: {post.userId}
        </p>

        <p className="text-gray-700 leading-relaxed text-lg">
          {post.body}
        </p>
      </div>
    </div>
  );
}

// Optional: pre-render the first 10 posts (bonus requirement)
export async function generateStaticParams() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts: Post[] = await res.json();

  // Only pre-render first 10
  return posts.slice(0, 10).map((post) => ({
    id: post.id.toString(),
  }));
}