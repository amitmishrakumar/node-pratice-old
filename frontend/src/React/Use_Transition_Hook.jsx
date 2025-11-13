import { useTransition } from "react"

export default function Use_Transition_Hook() {
    const [pending, startTransition] = useTransition();

    const handleButton = () => {
        startTransition(async () => {
            await new Promise(res => setTimeout(res, 4000))
        })
    }


    return (
        <>
            <h1>useTransition Hook in React js 19</h1>
            {pending ? <img width={"100px"} src="https://res.cloudinary.com/bytesizedpieces/image/upload/v1656084931/article/a-how-to-guide-on-making-an-animated-loading-image-for-a-website/animated_loader_gif_n6b5x0.gif" />
                : null
            }
            <button disabled={pending} onClick={handleButton} >{pending?'Submitting...':'Submit'}</button>

        </>
    )
}