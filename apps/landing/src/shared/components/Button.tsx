
import { cn } from '@/lib/utils'
import React from 'react'
import {
  buttonSizeConfig,
  buttonVariantConfig
} from '../utils/button.config'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'outline' | 'danger' | 'warning' | 'ghost' | 'link' | 'secondary'
}

const Button = ({
  size = 'md',
  variant = 'default',
  children,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        `${buttonVariantConfig[variant]} ${buttonSizeConfig[size]} transition-all ease-in-out duration-150 rounded-lg`,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
