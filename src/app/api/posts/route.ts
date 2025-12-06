import { NextResponse } from 'next/server';

interface Post {
  id: string;
  text: string;
  createdAt: number;
}

// In-memory store. Note: This clears on server restart (which is fine for this demo scope).
// We use a global variable pattern to try and persist across HMR in dev.
const globalForPosts = global as unknown as { posts: Post[] };
if (!globalForPosts.posts) globalForPosts.posts = [];
let posts = globalForPosts.posts;

const TTL = 45 * 60 * 1000; // 45 minutes in milliseconds

export async function GET() {
  const now = Date.now();
  // Filter out expired posts
  posts = posts.filter(post => now - post.createdAt < TTL);
  // Update global ref just in case
  globalForPosts.posts = posts;
  
  return NextResponse.json(posts.sort((a, b) => b.createdAt - a.createdAt));
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const newPost: Post = {
      id: Math.random().toString(36).substring(2, 9),
      text: text.trim().slice(0, 280), // Twitter-like limit
      createdAt: Date.now(),
    };

    posts.push(newPost);
    globalForPosts.posts = posts;

    return NextResponse.json(newPost);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
