// React
import { Fragment } from 'react'

// Dependencies
import parse from 'html-react-parser'

// Component
import Image from "next/image"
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
        const content = text.content.replace(/\n/g, '<br />');
        return (
            <>
                {
                    text.link ?
                        <a key={text.content} href={text.link.url} target="_blank" rel="noopener noreferrer">{parse(content)}</a>
                        :
                        <span key={text.content}>{parse(content)}</span>
                }
            </>
        )
    });
}

const renderNestedList = (block: any) => {
    const { type } = block;
    const value = block[type];
    if (!value) return null;

    const isNumberedList = value.children[0].type === 'numbered_list_item';

    if (isNumberedList) {
    return <ol>{value.children.map((block: any) => renderBlock(block))}</ol>;
    }
    return <ul>{value.children.map((block: any) => renderBlock(block))}</ul>;
};

function renderBlock(block: any) {
    const { type, id } = block;
    const value = block[type];

    switch( type ) {
        case 'paragraph':
            return (
                <p className={Styles.text}>
                    <Text text={value.rich_text} />
                </p>
            );
        case 'heading_1':
            return (
                <h2 className={Styles.heading_1}>
                    <Text text={value.rich_text} />
                </h2>
            );
        case 'heading_2':
            return (
                <h3 className={Styles.heading_2}>
                    <Text text={value.rich_text} />
                </h3>
            );
        case 'heading_3':
            return (
                <h4 className={Styles.heading_3}>
                    <Text text={value.rich_text} />
                </h4>
            );
        case 'image':
            const caption = value.caption ? value.caption[0]?.plain_text : '';
            const src = value.type == 'file' ? value.file.url : value.external.url;
            return (
                <Image
                    className={Styles.img}
                    src={src}
                    width={1200}
                    height={630}
                    alt={caption}
                    style={{
                        maxWidth: "100%",
                        height: "auto"
                    }} />
            );
        // case 'video':
        //     console.log(value);
        //     return (
        //         <video className={Styles.img} src={value.file.url} autoplay loop muted playsinline></video>
        //     );
        case 'bulleted_list_item':
        case 'numbered_list_item':
            return (
                <li key={block.id} className={`${(type == 'bulleted_list_item') ? Styles.bulleted_list_item : Styles.numbered_list_item}`}>
                    <Text text={value.rich_text} />
                    {!!value.children && renderNestedList(block)}
                </li>
            );
        case 'callout':
            return (
                <div className={Styles.callout}>
                    <span className={Styles.emoji}>{value.icon.emoji}</span>
                    <p className={Styles.callout_text}>
                        <Text text={value.rich_text} />
                    </p>
                </div>
            );
        case 'toggle':
            return (
                <details>
                    <summary className={Styles.toggle_title}>
                        <Text text={value.rich_text} />
                    </summary>
                    <div className={Styles.toggle_content}>
                        {value.children?.map((child: any) => (
                            <>
                                <Fragment key={child.id}>{renderBlock(child)}</Fragment>
                            </>
                        ))}
                    </div>
                </details>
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
    const thumbnail = page.properties.thumbnail.files[0].file.url;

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
                                <span className={Styles.cate} key={cate.id}>{cate.name}</span>
                            )
                        })}
                    </p>
                    <h1 className={Styles.title}>{title}</h1>
                    <Image
                        className={Styles.thumbnail}
                        src={thumbnail}
                        width={1200}
                        height={630}
                        alt={title}
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />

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
    );
}