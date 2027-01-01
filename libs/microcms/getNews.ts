import { notFound } from 'next/navigation';
import { client } from '@/libs/microcms/client';


// トップページ用：最新の記事を取得
export async function getBlogPosts(limit: number) {
  const data = await client.getList({ endpoint: 'news', queries: { limit } });
  return data.contents;
}

// 一覧ページ用：すべての記事を取得
export async function getAllBlogPosts() {
  return client.getAllContents({ endpoint: 'news' });
}

// microCMSから特定の記事を取得
export async function getBlogPost(id: string) {
  try {
    return await client.getListDetail({ endpoint: 'news', contentId: id });
  } catch (error) {
    // 記事が存在しない場合は404ページを表示し、それ以外のエラーはそのまま投げる
    if (error instanceof Error && 'status' in error && error.status === 404) {
      notFound();
    }
    throw error;
  }
}