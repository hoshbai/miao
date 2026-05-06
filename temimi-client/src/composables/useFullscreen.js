import { ref } from 'vue'

export function useFullscreen() {
  const screenType = ref('normal')

  const enterFullscreen = (element) => {
    if (element.requestFullscreen) {
      element.requestFullscreen()
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen()
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen()
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen()
    }
    screenType.value = 'full'
  }

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    }
    screenType.value = 'normal'
  }

  const toggleFullscreen = (element) => {
    if (screenType.value !== 'full') {
      enterFullscreen(element)
    } else {
      exitFullscreen()
    }
  }

  const handleFullscreenChange = (videoArea, callbacks) => {
    if (
      videoArea.clientWidth < window.innerWidth - 1 &&
      videoArea.clientHeight < window.innerHeight - 1 &&
      screenType.value !== 'normal'
    ) {
      screenType.value = 'normal'
    }
    callbacks?.onResize?.()
  }

  const enterWebFullscreen = () => {
    screenType.value = 'web'
  }

  const exitWebFullscreen = () => {
    screenType.value = 'normal'
  }

  const toggleWebFullscreen = () => {
    if (screenType.value !== 'web') {
      screenType.value = 'web'
    } else {
      screenType.value = 'normal'
    }
  }

  return {
    screenType,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
    handleFullscreenChange,
    enterWebFullscreen,
    exitWebFullscreen,
    toggleWebFullscreen
  }
}

export default useFullscreen
