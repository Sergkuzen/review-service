import { useEffect, useRef } from 'react'

interface UseTypeTextOptions {
  text?: string;
  placeholder?: string;
  speed?: number;
  autoClear?: boolean;
}

export function useTypeText({
                                             text = '',
                                             placeholder = '',
                                             speed = 60,
                                             autoClear = true,
                                           }: UseTypeTextOptions = {}) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const element = ref.current

    // очистка перед вводом
    if (autoClear) element.value = ''
    if (autoClear) element.placeholder = ''

    // анимация текста
    let i = 0
    let textTimeout: ReturnType<typeof setTimeout>
    const typeText = () => {
      if (i < text.length) {
        element.value += text[i]
        i++
        textTimeout = setTimeout(typeText, speed)
      }
    }

    // анимация placeholder
    let j = 0
    let placeholderTimeout: ReturnType<typeof setTimeout>
    const typePlaceholder = () => {
      if (j < placeholder.length) {
        element.placeholder += placeholder[j]
        j++
        placeholderTimeout = setTimeout(typePlaceholder, speed)
      }
    }

    if (text) typeText()
    if (placeholder) typePlaceholder()

    return () => {
      clearTimeout(textTimeout)
      clearTimeout(placeholderTimeout)
      if (autoClear) {
        element.value = ''
        element.placeholder = ''
      }
    }
  }, [text, placeholder, speed, autoClear])

  return ref
}
