import Image from 'next/image'
import React from 'react'

type Props = {
  variant?: 'auto' | 'onDark'
  className?: string
  priority?: boolean
}

const COLOUR = '/wantok-wheels-logo.png'
const WHITE = '/wantok-wheels-logo-white.png'

export const BrandLogo: React.FC<Props> = ({ variant = 'auto', className = 'h-9 md:h-11', priority }) => {
  if (variant === 'onDark') {
    return <Image src={WHITE} alt="Wantok Wheels" width={600} height={108} className={`w-auto ${className}`} />
  }
  return (
    <>
      <Image
        src={COLOUR}
        alt="Wantok Wheels"
        width={600}
        height={108}
        priority={priority}
        className={`w-auto dark:hidden ${className}`}
      />
      <Image
        src={WHITE}
        alt="Wantok Wheels"
        width={600}
        height={108}
        priority={priority}
        className={`hidden w-auto dark:block ${className}`}
      />
    </>
  )
}
