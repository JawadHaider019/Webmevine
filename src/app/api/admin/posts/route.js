import { NextResponse } from 'next/server';
import { errorResponse, guardAdmin } from '@/lib/apiAuth';
import { validateBlogInput } from '@/lib/blogSchema';
import { createPost, listPostSummaries } from '@/lib/blogAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** All posts, drafts included, without article bodies. */
export async function GET() {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    return NextResponse.json({ posts: await listPostSummaries() });
  } catch (err) {
    return errorResponse(err, 'Could not load posts from the database.');
  }
}

/** Creates a post. */
export async function POST(request) {
  const denied = await guardAdmin();
  if (denied) return denied;

  let input;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  const result = validateBlogInput(input);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(' '), errors: result.errors }, { status: 422 });
  }

  try {
    const post = await createPost(result.doc);
    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    return errorResponse(err, 'Could not save the post.');
  }
}
