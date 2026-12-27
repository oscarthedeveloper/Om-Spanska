import {MDXRemote} from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
// @ts-expect-error — lokal plugin utan typer
import rehypeWrapTables from '@/lib/rehype-wrap-tables.mjs';
import remarkGfm from 'remark-gfm';
// @ts-expect-error — lokal plugin utan typer
import remarkAdmonitions from './remark-admonitions.mjs';
import mdxComponents from './MdxComponents';
import type {AnchorHTMLAttributes} from 'react';

function ReaderAnchor({href = '', ...props}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={href} {...props} {...(href.startsWith('/') ? {target: '_top'} : /^https?:/.test(href) ? {target: '_blank', rel: 'noopener noreferrer'} : {})} />;
}

export default function Mdx({source, hideDrill = false, embedded = false}: {source: string; hideDrill?: boolean; embedded?: boolean}) {
  const baseComponents = hideDrill
    ? {...mdxComponents, Drill: () => null}
    : mdxComponents;
  const components = embedded ? {...baseComponents, a: ReaderAnchor} : baseComponents;

  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkAdmonitions],
          rehypePlugins: [rehypeSlug, rehypeWrapTables],
        },
      }}
    />
  );
}
