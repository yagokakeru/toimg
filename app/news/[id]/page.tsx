// Component
import Product from '@/components/base/product/product'
import Detail from '@/components/page/news/detail'
import { getBlogPost } from '@/libs/microcms/getNews'
import { pageOpenGraph } from '@/libs/metadata'
import type { Metadata } from 'next'

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const id = (await params).id;
  const page = await getBlogPost(id);
  return {
    title: page.title,
    description: page.outline,
    alternates: {
        canonical: `/news/${id}`,
    },
    openGraph: pageOpenGraph(`/news/${id}`),
  }
}

export default async function NewsSingle({params}: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const page = await getBlogPost(id);

    return(
        <>
            <Detail page={page} />
            <Product />
        </>
    )
}