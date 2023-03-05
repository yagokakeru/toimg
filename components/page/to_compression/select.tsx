import Image from 'next/image'

import Styles from './select.module.scss'

export default function Select() {
    return (
        <>
            <div className={Styles.btn_wrap}>
                <div className={Styles.btn}>
                    <Image className={Styles.btn_img} src="/delete_icon.svg" alt="すべて削除" width={1} height={1} priority />
                    <p className={Styles.btn_text}>すべて削除</p>
                </div>
                <label className={Styles.btn} >
                    <Image className={Styles.btn_img} src="/plus_icon.svg" alt="画像を追加" width={1} height={1} priority />
                    <p className={Styles.btn_text}>画像を追加</p>
                    <p className={Styles.btn_number}>12</p>
                    <input className={Styles.input} name="File[]" type="file" accept=".png, .jpg, .jpeg, .gif" multiple={true} />
                </label>
                <button className={Styles.btn} >
                    <Image className={Styles.btn_img} src="/download_white_icon.svg" alt="一括ダウンロード" width={1} height={1} priority />
                    <p className={Styles.btn_text}>一括ダウンロード</p>
                </button>
            </div>

            <div className={Styles.file_wrap}>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample02.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample03.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
                <div className={Styles.file_inner}>
                    <div className={Styles.file_btn_box}>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                        </div>
                        <div className={Styles.file_btn}>
                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                        </div>
                    </div>
                    <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                    <div className={Styles.file_info_box}>
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換前</p>
                            <p className={Styles.file_info_data_size}>80KB</p>
                        </div>
                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.file_info_data}>
                            <p className={Styles.file_info_data_text}>変換後</p>
                            <p className={Styles.file_info_data_size}>5KB</p>
                        </div>
                        <p className={Styles.file_info_data_ratio}>-95%</p>
                    </div>
                </div>
            </div>
        </>
    )
}