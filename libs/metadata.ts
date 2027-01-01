import type { Metadata } from 'next'

// ページごとのOGPを作る。
// openGraphはページ側で指定するとレイアウトの内容が丸ごと上書きされるため、共通の項目もここで含める
export function pageOpenGraph(path: string): Metadata['openGraph'] {
    return {
        url: path,
        type: 'website',
        siteName: 'toimg',
        locale: 'ja_JP',
        images: [{ url: '/ogp.jpg', width: 1200, height: 630 }],
    }
}
