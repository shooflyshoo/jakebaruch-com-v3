import {
  PortableText as PortableTextReact,
  type PortableTextComponents,
} from '@portabletext/react'
import Image from 'next/image'
import { urlFor } from './image'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 font-body text-[length:var(--text-base)] leading-relaxed text-text-secondary last:mb-0">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-10 font-display text-[length:var(--text-xl)] text-text-primary first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 font-display text-[length:var(--text-lg)] text-text-primary first:mt-0">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-3 mt-6 font-body text-[length:var(--text-base)] font-semibold text-text-primary first:mt-0">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-2 border-accent pl-6 italic text-text-secondary">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-text-primary">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => {
      const href = value?.href || ''
      const target = value?.blank ? '_blank' : undefined
      return (
        <a
          href={href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          className="text-accent underline underline-offset-2 transition-colors hover:text-accent-hover"
        >
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      const alt = value.alt || ''
      return (
        <figure className="my-10">
          <Image
            src={urlFor(value).width(1200).auto('format').url()}
            alt={alt}
            width={1200}
            height={675}
            className="w-full rounded-sm"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

interface PortableTextProps {
  value: unknown
}

export default function PortableText({ value }: PortableTextProps) {
  if (!value) return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PortableTextReact value={value as any} components={components} />
}
