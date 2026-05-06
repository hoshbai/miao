import { onMounted, onUnmounted } from 'vue'

export function useKeyboardShortcuts(callbacks) {
  const handleKeydown = (event) => {
    const activeElement = document.activeElement
    const isInputField = activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA'

    if (isInputField) return

    switch (event.keyCode) {
      case 32:
        event.preventDefault()
        callbacks.togglePlay?.()
        break
      case 70:
        callbacks.toggleFullscreen?.()
        break
      case 68:
        callbacks.toggleDanmu?.()
        break
      case 77:
        callbacks.toggleMute?.()
        break
      case 39:
        event.preventDefault()
        callbacks.seekForward?.(5)
        break
      case 37:
        event.preventDefault()
        callbacks.seekBackward?.(5)
        break
      case 38:
        event.preventDefault()
        callbacks.volumeUp?.(10)
        break
      case 40:
        event.preventDefault()
        callbacks.volumeDown?.(10)
        break
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })

  return {
    handleKeydown
  }
}

export default useKeyboardShortcuts
