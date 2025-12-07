import Image from "next/image"

const Logo = () => {
    return (
        <Image 
            src={'/fronty.png'}
            alt="Logo Bk Video Juegos"
            width={28}
            height={28}
            priority
        />
    )
}

export default Logo