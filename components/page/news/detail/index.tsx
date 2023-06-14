// React
import { Fragment } from 'react'

// Component
import Image from 'next/image'
import Button from '@/components/ui/button/button'

// Style
import Styles from '@/components/page/news/detail/index.module.scss'

// Function
export function Text({ text }: any) {
    if(!text) {
        return null;
    }

    return text.map((value: any) => {
        const { text } = value;
        return (
            <span key={text.content}>{text.content}</span>
        )
    })
}

function renderBlock(block: any) {
    const { type, id } = block;
    const value = block[type];

    console.log(value);
    console.log(type);

    switch( type ) {
        case 'paragraph':
            return (
                <p>
                    <Text text={value.rich_text} />
                </p>
            );
        case 'heading_1':
            return (
                <h1>
                    <Text text={value.rich_text} />
                </h1>
            );
        case 'heading_2':
            return (
                <h2>
                    <Text text={value.rich_text} />
                </h2>
            );
        case 'image':
            const caption = value.caption ? value.caption[0]?.plain_text : '';
            return (
                <Image src={value.external.url} width={120} height={63} alt={caption} />
            );
        case 'video':
            return (
                <video src={value.file.url}></video>
            );
        default:
            return 'サポートしていない形式';
    }
}



export default function Detail({ page, blocks }: any) {
    /**
     * Setting
     */
    const title = page.properties.title.title[0].plain_text;
    const date = new Date(page.created_time).toISOString().split('T')[0].replace(/-/g, '.');
    const thumbnail = page.properties.thumbnail.files[0].file.url

    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <p className={Styles.date}>{date}
                        {page.properties.category.multi_select.map((cate: any) => {
                            return (
                                <span key={cate.id}>{cate.name}</span>
                            )
                        })}
                    </p>
                    <h1 className={Styles.title}>{title}</h1>
                    <Image className={Styles.thumbnail} src={thumbnail} width={120} height={63} alt={title} />
                    {/* <p>{date}</p>
                    <ul>
                        {page.properties.category.multi_select.map((cate: any) => {
                        return (
                            <li key={cate.id}>{cate.name}</li>
                        )})}
                    </ul> */}
                    
                    {blocks.map((block: any) => {
                        return (
                            <Fragment key={block.id}>
                                {renderBlock(block)}
                            </Fragment>
                        );
                    })}

                    <div className={Styles.btn}>
                        <Button text='Back Page' back={true} />
                    </div>
                </div>
            </section>
        </>
    )
}