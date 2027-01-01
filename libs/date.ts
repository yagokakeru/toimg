/**
 * @file libs/date.ts
 * @brief 日付のフォーマットを行う関数を提供するモジュール
 * @details dayjsライブラリを使用して、日付文字列を指定されたフォーマットに変換する関数を提供します。
 * タイムゾーンはAsia/Tokyoに設定されています。
 */

import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export function formatDate(date?: string) {
    return date ? dayjs(date).tz('Asia/Tokyo').format('YY.MM.DD') : ''
}