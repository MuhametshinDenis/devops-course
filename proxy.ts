import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    /^\/(course|reference)(\/|$)/.test(pathname) &&
    !/\.(md|txt)$/.test(pathname) &&
    isMarkdownPreferred(request)
  ) {
    const markdownPath = `/llms.mdx${pathname.replace(/\/$/, "")}.md`
    return NextResponse.rewrite(new URL(markdownPath, request.nextUrl), {
      // this URL has two representations, selected by `Accept`
      headers: { Vary: 'Accept' },
    });
  }

  return NextResponse.next();
}
