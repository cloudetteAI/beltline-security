import bruvAvatar from '../assets/bruv-avatar.jpg'

type Props = {
  className?: string
  alt?: string
}

export function BruvAvatar({ className = '', alt = '' }: Props) {
  return (
    <img
      className={`bruv-avatar-img ${className}`.trim()}
      src={bruvAvatar}
      alt={alt}
      width={657}
      height={1007}
    />
  )
}
