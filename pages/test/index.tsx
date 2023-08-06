import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger);

export default function Test() {
    const ref = useRef<HTMLDivElement>(null);
    const comp = useRef();


    useEffect(() => {
        let ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: ref.current,
                // trigger: '#section_pin',
                start: 'top top',
                end: '+=1000s',
                pin: true,
                markers: true,
            })
        }, comp);

        return () => ctx.revert();
    })

    return (
        <>
            <section style={{ width: '100%', height: '100vh', background: '#ff6c4d' }}></section>
            <section style={{ width: '100%', height: '100vh', background: '#ba59ff' }}></section>
            <section ref={ref} id='section_pin' style={{ width: '100%', height: '100vh', background: '#ff59ba' }}>
                <p>pin要素</p>
            </section>
            <section style={{ width: '100%', height: '100vh', background: '#f1f1f1' }}></section>
            <section style={{ width: '100%', height: '100vh', background: '#ff6c4d' }}></section>
        </>
    )
}