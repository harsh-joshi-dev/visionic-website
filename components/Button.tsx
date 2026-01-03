import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  href?: string
  onClick?: () => void
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  type?: 'button' | 'submit'
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 text-sm shadow-lg hover:shadow-xl relative overflow-hidden group'
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-primary-light text-white hover:from-primary-dark hover:to-primary hover:scale-105 hover:shadow-glow',
    secondary: 'bg-gradient-to-r from-accent to-accent-light text-white hover:from-accent-dark hover:to-accent hover:scale-105 hover:shadow-glow',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white hover:scale-105 bg-white/90 backdrop-blur-sm',
  }

  // Ensure className doesn't override text color incorrectly
  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

