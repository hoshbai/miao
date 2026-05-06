import { ref, reactive, onMounted, onUnmounted } from 'vue'

export function usePlayerControls(videoRef) {
  const pause = ref(true)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(35)
  const isMuted = ref(false)
  const playbackRate = ref(1)
  const canPlay = ref(false)
  const buff = ref(false)
  const currentPer = ref(0)
  const bufferPer = ref(0)
  const bufferSpeed = ref(0)
  const ctrlHidden = ref(true)

  let hideCtrlTimer = null
  let speedInterval = null
  let lastByte = 0
  let videoSize = 0

  const setting = reactive({
    loop: false,
    autoplay: true,
    autonext: false
  })

  const playVideo = () => {
    if (videoRef.value) {
      videoRef.value.play()
      pause.value = false
      speedInterval = setInterval(updateBufferSpeed, 1000)
    }
  }

  const pauseVideo = () => {
    if (videoRef.value) {
      videoRef.value.pause()
      pause.value = true
      clearInterval(speedInterval)
    }
  }

  const togglePlay = () => {
    if (pause.value) {
      playVideo()
    } else {
      pauseVideo()
    }
  }

  const seekTo = (time) => {
    if (videoRef.value) {
      videoRef.value.currentTime = time
    }
  }

  const seekForward = (seconds) => {
    if (videoRef.value) {
      videoRef.value.currentTime += seconds
    }
  }

  const seekBackward = (seconds) => {
    if (videoRef.value) {
      videoRef.value.currentTime -= seconds
    }
  }

  const setVolume = (val) => {
    volume.value = val
    if (videoRef.value) {
      videoRef.value.volume = val / 100
    }
    if (isMuted.value && val > 0) {
      isMuted.value = false
    } else if (val === 0 && !isMuted.value) {
      isMuted.value = true
    }
    localStorage.setItem('volume', JSON.stringify(val))
  }

  const volumeUp = (amount) => {
    const newVolume = Math.min(100, volume.value + amount)
    setVolume(newVolume)
  }

  const volumeDown = (amount) => {
    const newVolume = Math.max(0, volume.value - amount)
    setVolume(newVolume)
  }

  const toggleMute = () => {
    if (isMuted.value) {
      volume.value = parseInt(localStorage.getItem('volume')) || 35
      isMuted.value = false
    } else {
      volume.value = 0
      isMuted.value = true
    }
    if (videoRef.value) {
      videoRef.value.volume = volume.value / 100
    }
  }

  const setPlaybackRate = (rate) => {
    playbackRate.value = rate
    if (videoRef.value) {
      videoRef.value.playbackRate = rate
    }
  }

  const showCtrl = () => {
    clearTimeout(hideCtrlTimer)
    ctrlHidden.value = false
    hideCtrlTimer = setTimeout(() => {
      ctrlHidden.value = true
    }, 1000)
  }

  const showCtrlAlways = () => {
    clearTimeout(hideCtrlTimer)
    ctrlHidden.value = false
  }

  const updateBufferSpeed = () => {
    if (!videoRef.value) return
    const video = videoRef.value
    if (video.buffered.length > 0) {
      const currentByte = video.buffered.end(video.buffered.length - 1) * videoSize / video.duration
      bufferSpeed.value = ((currentByte - lastByte) / 1024).toFixed(2)
      lastByte = currentByte
    }
  }

  const updateBufferingBar = () => {
    if (!videoRef.value) return
    const video = videoRef.value
    const buffered = video.buffered
    if (buffered.length > 0) {
      bufferPer.value = buffered.end(buffered.length - 1) / video.duration
    }
  }

  const onVideoCanPlay = () => {
    canPlay.value = true
    if (videoRef.value) {
      duration.value = videoRef.value.duration
      const averageBitrate720p = 1000000
      videoSize = duration.value * averageBitrate720p / 8
    }
    if (!pause.value) {
      videoRef.value?.play().catch(() => {
        pause.value = true
      })
    }
  }

  const onTimeUpdate = (callback) => {
    if (!videoRef.value) return
    const time = videoRef.value.currentTime
    if (time === 0) {
      callback?.onReset?.()
    }
    currentTime.value = time
    currentPer.value = time / duration.value
    callback?.onTimeUpdate?.(time)
  }

  const changeCurrentPer = (per) => {
    currentPer.value = per
    const time = per * duration.value
    currentTime.value = time
    if (videoRef.value) {
      videoRef.value.currentTime = time
    }
  }

  const toggleSetting = (type) => {
    switch (type) {
      case 'loop':
        setting.loop = !setting.loop
        break
      case 'autoplay':
        setting.autoplay = !setting.autoplay
        break
      case 'autonext':
        setting.autonext = !setting.autonext
        break
    }
    localStorage.setItem('playerSetting', JSON.stringify(setting))
  }

  const loadSetting = () => {
    const saved = localStorage.getItem('playerSetting')
    if (saved) {
      const parsed = JSON.parse(saved)
      Object.assign(setting, parsed)
    }
    const savedVolume = localStorage.getItem('volume')
    if (savedVolume) {
      volume.value = parseInt(savedVolume)
    }
  }

  onMounted(() => {
    loadSetting()
  })

  onUnmounted(() => {
    clearInterval(speedInterval)
    clearTimeout(hideCtrlTimer)
  })

  return {
    pause,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackRate,
    canPlay,
    buff,
    currentPer,
    bufferPer,
    bufferSpeed,
    ctrlHidden,
    setting,
    playVideo,
    pauseVideo,
    togglePlay,
    seekTo,
    seekForward,
    seekBackward,
    setVolume,
    volumeUp,
    volumeDown,
    toggleMute,
    setPlaybackRate,
    showCtrl,
    showCtrlAlways,
    updateBufferSpeed,
    updateBufferingBar,
    onVideoCanPlay,
    onTimeUpdate,
    changeCurrentPer,
    toggleSetting,
    loadSetting
  }
}

export default usePlayerControls
