import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

interface ProjectImageProps {
  src?: string
  alt: string
  className?: string
  placeholderHint?: string
}

export function ProjectImage({
  src,
  alt,
  className = '',
  placeholderHint = '图片未找到，请将文件放入项目文件夹',
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 border border-dashed border-white/10 bg-black/30 ${className}`}
      >
        <ImageIcon className="h-8 w-8 text-zinc-700" />
        <p className="px-4 text-center font-mono text-[10px] text-zinc-600 leading-relaxed">
          {placeholderHint}
        </p>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
