/**
 * 比較表示のドラッグアンドドロップのスライドバー
 * 対応方法がわからず(window as any)で指定
 */
export function compBarDndStart(fileId: number, setFileInfoList: any): any{
    return function(event: any) {
        event.preventDefault();
        console.log(event.clientX);
        const barDOM = event.currentTarget;
        const shiftX = event.clientX - (barDOM.getBoundingClientRect().left + barDOM.clientWidth / 2);


        const onMouseMove = function mouseMove(event: any): void {
            let barLeft = event.clientX - shiftX;
            const rightEdge = innerWidth;

            if (barLeft < 0) {
                barLeft = 0;
            }else if (barLeft > rightEdge) {
                barLeft = rightEdge;
            }
    
            setFileInfoList((prevState: any[]) => prevState.map((obj) => (obj.id == fileId ? { ...obj, barLeft: `${barLeft}px`, fileClipPath: `${barLeft}px` } : obj)));
        }

        const onMouseUp = function MouseUp() {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }
}

export function compBarTouchStart(fileId: number, setFileInfoList: any): any {
    return function(event: any) {
        event.preventDefault();
        const barDOM = event.currentTarget;
        const shiftX = event.changedTouches[0].clientX - (barDOM.getBoundingClientRect().left + barDOM.clientWidth / 2);

        const onTouchMove = function touchMove(event: any): void {
            let barLeft = event.changedTouches[0].clientX - shiftX;
            const rightEdge = innerWidth;

            if (barLeft < 0) {
                barLeft = 0;
            }else if (barLeft > rightEdge) {
                barLeft = rightEdge;
            }
    
            setFileInfoList((prevState: any[]) => prevState.map((obj) => (obj.id == fileId ? { ...obj, barLeft: `${barLeft}px`, fileClipPath: `${barLeft}px` } : obj)));
        }

        const onTouchEnd = function touchEnd() {
            document.removeEventListener('touchmove', onTouchMove);
            document.removeEventListener('touchend', onTouchEnd);
        }

        document.addEventListener('touchmove', onTouchMove);
        document.addEventListener('touchend', onTouchEnd);
    }
}