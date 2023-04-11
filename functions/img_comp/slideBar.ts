/**
 * 比較表示のドラッグアンドドロップのスライドバー
 * 対応方法がわからず(window as any)で指定
 */
export function compBarDndStart(fileId: number, setFileInfoList: any): any{
    return function(event: any) {
        event.preventDefault();
        const barDOM = event.currentTarget;
        const shiftX = event.clientX - barDOM.getBoundingClientRect().left;

        const onMouseMove = function mouseMove(event: any): void {
            let barLeft = event.clientX - shiftX;
            // const rightEdge = innerWidth - barDOM.clientWidth;
            const rightEdge = innerWidth;
    
            if (barLeft < 0) {
                barLeft = 0;
            }else if (barLeft > rightEdge) {
                barLeft = rightEdge;
            }

            const fileClipPath = barLeft + barDOM.clientWidth / 2;
    
            setFileInfoList((prevState: any[]) => prevState.map((obj) => (obj.id == fileId ? { ...obj, barLeft: `${barLeft}px`, fileClipPath: `${fileClipPath}px` } : obj)));
        }

        const onMouseUp = function MouseUp() {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }
}