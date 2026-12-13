import { NextResponse } from 'next/server';
import { errorResponse, guardAdmin } from '@/lib/apiAuth';
import { validateBlogInput } from '@/lib/blogSchema';
import { deletePost, getPostBySlug, updatePost } from '@/lib/blogAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** One post with its full body, for loading into the editor. */
export async function GET(request, { params }) {
  const denied = await guardAdmin();
  if (denied) return denied;
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    if (!post) return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
    return NextResponse.json({ post });
  } catch (err) {
    return errorResponse(err, 'Could not load the post.');
  }
}

/** Replaces a post. The slug in the URL identifies the existing document, so
 *  the body may carry a different slug to rename it. */
export async function PUT(request, { params }) {
  const denied = await guardAdmin();
  if (denied) return denied;
  const { slug } = await params;

  let input;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  const result = validateBlogInput(input, { isUpdate: true });
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(' '), errors: result.errors }, { status: 422 });
  }

  try {
    const post = await updatePost(slug, result.doc);
    return NextResponse.json({ post });
  } catch (err) {
    return errorResponse(err, 'Could not update the post.');
  }
}

export async function DELETE(request, { params }) {
  const denied = await guardAdmin();
  if (denied) return denied;
  const { slug } = await params;
  try {
    return NextResponse.json(await deletePost(slug));
  } catch (err) {
    return errorResponse(err, 'Could not delete the post.');
  }
}
