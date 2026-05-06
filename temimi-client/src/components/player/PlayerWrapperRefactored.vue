<template>
  <div id="playerWrap" class="player-wrap" :style="`height: ${wrapSize.height}px; width: ${wrapSize.width}px;`">
    <div class="player-placeholder">
      <div class="player-placeholder-top"></div>
      <div class="player-placeholder-bottom">
        <div class="player-placeholder-bottom-left"></div>
        <div class="player-placeholder-bottom-right"></div>
      </div>
    </div>
    <div class="player">
      <div class="player-primary-area">
        <div class="player-video-area" id="video-area" :class="{ 'state-paused': pause, 'state-buff': buff && !pause }" :data-screen="screenType" :data-ctrl-hidden="ctrlHidden" @mouseleave="ctrlHidden = true">
          <div class="player-video-perch">
            <div class="player-video-wrap">
              <video ref="videoPlayer" :src="videoUrl"
                @loadedmetadata="onVideoCanPlay"
                @timeupdate="onTimeUpdate"
                @progress="updateBufferingBar"
                @waiting="buff = true"
                @canplay="buff = false"
                @ended="onEnded"
                :loop="setting.loop"
              ></video>
            </div>
          </div>
          <div class="player-row-dm-wrap" :class="{'dm-show': danmuOpen}"></div>
          <div class="player-state">
            <div class="player-state-play"></div>
            <div class="player-state-buff-icon">
              <LoadingBuff></LoadingBuff>
            </div>
            <div class="player-state-buff-text">
              <span>正在缓冲...</span><span>{{ bufferSpeed }}KB/s</span>
            </div>
          </div>
          <div class="player-loading-panel" :style="canPlay ? 'display: none;' : 'display: block;'">
            <PlayerLoading></PlayerLoading>
          </div>
          <div class="player-masking" @mousemove="showCtrl" @click="handleClick" @dblclick="handleDblClick"></div>
          <div class="player-top-wrap">
            <div class="player-top-left">
              <div class="player-title">{{ title }}</div>
              <div v-if="user.uid">
                <div class="player-follow" @mouseenter="showCtrlAlways">
                  <img class="player-follow-face" :src="user.avatar_url" alt="">
                  <svg class="icon player-follow-icon" viewBox="0 0 1024 1024" width="12" height="12">
                    <path d="M512 972.8a51.2 51.2 0 0 1-51.2-51.2V102.4a51.2 51.2 0 0 1 102.4 0v819.2a51.2 51.2 0 0 1-51.2 51.2z" fill="#FFFFFF"></path>
                    <path d="M921.6 512H102.4a51.2 51.2 0 0 1 0-102.4h819.2a51.2 51.2 0 0 1 0 102.4z" fill="#FFFFFF"></path>
                  </svg>
                  <span class="player-follow-text">关注</span>
                </div>
              </div>
            </div>
          </div>
          <PlayerControlBar
            :pause="pause"
            :currentTime="currentTime"
            :duration="duration"
            :currentPer="currentPer"
            :bufferPer="bufferPer"
            :volume="volume"
            :isMuted="isMuted"
            :playbackRate="playbackRate"
            @play="playVideo"
            @pause="pauseVideo"
            @changeCurrent="changeCurrentPer"
            @toggleMute="toggleMute"
            @setVolume="setVolume"
            @setSpeed="setPlaybackRate"
            @toggleFullscreen="toggleFullscreen"
            @mouseenter="showCtrlAlways"
          >
            <template #center>
              <div class="player-sending-bar" v-if="screenType !== 'normal'">
                <div class="player-dm-root">
                  <el-tooltip :visible="dmTips" placement="top" :show-arrow="false">
                    <template #content>
                      <span>{{ danmuOpen ? '关闭' : '开启' }}弹幕 (d)</span>
                    </template>
                    <div class="player-dm-switch player-dm-outside" @click="toggleDanmu" @mouseenter="dmTips = true" @mouseleave="dmTips = false">
                      <svg v-if="danmuOpen" class="icon" viewBox="0 0 1024 1024" width="100%" height="100%">
                        <path d="M673.10933333 432.64H616.6755552v40.50488854h56.43377813v-40.50488854z" fill="currentColor"></path>
                      </svg>
                      <svg v-else class="icon" viewBox="0 0 1024 1024" width="100%" height="100%">
                        <path d="M673.10933333 432.64H616.6755552v40.50488854h56.43377813v-40.50488854z" fill="currentColor" opacity="0.5"></path>
                      </svg>
                    </div>
                  </el-tooltip>
                  <PlayerDanmuSettings
                    :dmSetting="dmSetting"
                    @update:opacity="dmSetting.opacity = $event"
                    @update:speed="dmSetting.dmSpeed = $event"
                  />
                  <div class="player-dm-inputbar" v-if="showDmInput">
                    <div class="player-video-inputbar-wrap">
                      <PlayerDanmuStyle
                        :dmStyle="dmStyle"
                        @update:fontsize="dmStyle.fontsize = $event"
                        @update:mode="dmStyle.mode = $event"
                        @update:color="dmStyle.color = $event"
                      />
                      <el-input
                        type="text"
                        maxlength="100"
                        placeholder="发个友善的弹幕见证当下"
                        v-model="input"
                        @keyup.enter="sendDm"
                      ></el-input>
                      <div class="player-dm-btn-send" @click="sendDm">发送</div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </PlayerControlBar>
        </div>
        <div class="player-sending-area">
          <div class="player-video-info">
            <div class="player-video-info-text">
              {{ population }} 人正在观看，已装填 {{ dmList.length }} 条弹幕
            </div>
          </div>
          <div class="player-dm-root">
            <el-tooltip :visible="dmTips" placement="top" :show-arrow="false">
              <template #content>
                <span>{{ danmuOpen ? '关闭' : '开启' }}弹幕 (d)</span>
              </template>
              <div class="player-dm-switch player-dm-outside" @click="toggleDanmu" @mouseenter="dmTips = true" @mouseleave="dmTips = false">
                <svg v-if="danmuOpen" class="icon" viewBox="0 0 1024 1024" width="100%" height="100%">
                  <path d="M673.10933333 432.64H616.6755552v40.50488854h56.43377813v-40.50488854z" fill="currentColor"></path>
                </svg>
                <svg v-else class="icon" viewBox="0 0 1024 1024" width="100%" height="100%">
                  <path d="M673.10933333 432.64H616.6755552v40.50488854h56.43377813v-40.50488854z" fill="currentColor" opacity="0.5"></path>
                </svg>
              </div>
            </el-tooltip>
            <PlayerDanmuSettings
              :dmSetting="dmSetting"
              @update:opacity="dmSetting.opacity = $event"
              @update:speed="dmSetting.dmSpeed = $event"
            />
            <div class="player-dm-inputbar">
              <div class="player-video-inputbar-wrap">
                <PlayerDanmuStyle
                  :dmStyle="dmStyle"
                  @update:fontsize="dmStyle.fontsize = $event"
                  @update:mode="dmStyle.mode = $event"
                  @update:color="dmStyle.color = $event"
                />
                <el-input
                  type="text"
                  maxlength="100"
                  placeholder="发个友善的弹幕见证当下"
                  v-model="input"
                  @keyup.enter="sendDm"
                ></el-input>
                <div class="player-dm-btn-send" @click="sendDm">发送</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, watch, onMounted, onUnmounted } from 'vue'
import PlayerLoading from './PlayerLoading.vue'
import LoadingBuff from './LoadingBuff.vue'
import PlayerControlBar from './PlayerControlBar.vue'
import PlayerDanmuSettings from './PlayerDanmuSettings.vue'
import PlayerDanmuStyle from './PlayerDanmuStyle.vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { useDanmuStore } from '@/stores/danmu'
import { useKeyboardShortcuts, useFullscreen, useDanmu } from '@/composables'

export default {
  name: 'PlayerWrapperRefactored',
  components: {
    PlayerLoading,
    LoadingBuff,
    PlayerControlBar,
    PlayerDanmuSettings,
    PlayerDanmuStyle
  },
  props: {
    videoUrl: { type: String, default: '' },
    title: { type: String, default: '' },
    duration: { type: Number, default: 0 },
    user: { type: Object, default: () => ({}) },
    population: { type: Number, default: 0 },
    jumpTimePoint: { type: Number, default: -1 },
    autonext: { type: Boolean, default: false }
  },
  emits: ['resize', 'sendDm', 'next', 'update:jumpTimePoint', 'update:autonext'],
  setup(props, { emit, expose }) {
    const videoPlayer = ref(null)
    const userStore = useUserStore()
    const danmuStore = useDanmuStore()

    const {
      screenType,
      enterFullscreen,
      exitFullscreen
    } = useFullscreen()

    const {
      danmuOpen,
      dmList,
      lastTimePoint,
      input,
      dmSetting,
      dmStyle,
      toggleDanmu,
      updateDanmuList,
      initDanmuIndex,
      displayDanmus,
      displaySentDanmu
    } = useDanmu()

    const pause = ref(true)
    const currentTime = ref(0)
    const volume = ref(35)
    const isMuted = ref(false)
    const playbackRate = ref(1)
    const canPlay = ref(false)
    const buff = ref(false)
    const currentPer = ref(0)
    const bufferPer = ref(0)
    const bufferSpeed = ref(0)
    const ctrlHidden = ref(true)
    const dmTips = ref(false)
    const showDmInput = ref(false)
    const hasRecordedPlay = ref(false)
    const isMounted = ref(false)

    const wrapSize = reactive({ width: 704, height: 442 })

    const setting = reactive({
      loop: false,
      autoplay: true,
      autonext: false
    })

    let hideCtrlTimer = null
    let clickTimer = null
    let speedInterval = null
    let lastByte = 0
    let videoSize = 0

    const playVideo = () => {
      if (videoPlayer.value) {
        videoPlayer.value.play()
        pause.value = false
        speedInterval = setInterval(updateBufferSpeed, 1000)
      }
    }

    const pauseVideo = () => {
      if (videoPlayer.value) {
        videoPlayer.value.pause()
        pause.value = true
        clearInterval(speedInterval)
      }
    }

    const togglePlay = () => {
      pause.value ? playVideo() : pauseVideo()
    }

    const toggleMute = () => {
      if (isMuted.value) {
        volume.value = parseInt(localStorage.getItem('volume')) || 35
        isMuted.value = false
      } else {
        volume.value = 0
        isMuted.value = true
      }
      if (videoPlayer.value) {
        videoPlayer.value.volume = volume.value / 100
      }
    }

    const setVolume = (val) => {
      volume.value = val
      if (videoPlayer.value) {
        videoPlayer.value.volume = val / 100
      }
      if (isMuted.value && val > 0) {
        isMuted.value = false
      } else if (val === 0 && !isMuted.value) {
        isMuted.value = true
      }
      localStorage.setItem('volume', JSON.stringify(val))
    }

    const setPlaybackRate = (rate) => {
      playbackRate.value = rate
      if (videoPlayer.value) {
        videoPlayer.value.playbackRate = rate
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

    const handleClick = () => {
      clearTimeout(clickTimer)
      clickTimer = setTimeout(() => {
        togglePlay()
      }, 300)
    }

    const handleDblClick = () => {
      clearTimeout(clickTimer)
      toggleFullscreen()
    }

    const toggleFullscreen = () => {
      const videoArea = document.querySelector('.player-video-area')
      if (screenType.value !== 'full') {
        enterFullscreen(videoArea)
      } else {
        exitFullscreen()
      }
    }

    const updateBufferSpeed = () => {
      if (!videoPlayer.value) return
      const video = videoPlayer.value
      if (video.buffered.length > 0) {
        const currentByte = video.buffered.end(video.buffered.length - 1) * videoSize / video.duration
        bufferSpeed.value = ((currentByte - lastByte) / 1024).toFixed(2)
        lastByte = currentByte
      }
    }

    const updateBufferingBar = () => {
      if (!videoPlayer.value) return
      const video = videoPlayer.value
      const buffered = video.buffered
      if (buffered.length > 0) {
        bufferPer.value = buffered.end(buffered.length - 1) / video.duration
      }
    }

    const onVideoCanPlay = () => {
      canPlay.value = true
      if (videoPlayer.value) {
        videoSize = videoPlayer.value.duration * 1000000 / 8
      }
      if (!pause.value) {
        videoPlayer.value?.play().catch(() => {
          pause.value = true
        })
      }
    }

    const onTimeUpdate = () => {
      if (!videoPlayer.value) return
      const time = videoPlayer.value.currentTime
      if (time === 0) {
        initDanmuIndex(0)
      }
      currentTime.value = time
      currentPer.value = time / props.duration

      if (!hasRecordedPlay.value && props.duration > 0) {
        const watchProgress = time / props.duration
        if (watchProgress >= 0.5) {
          hasRecordedPlay.value = true
          increasePlay()
        }
      }

      if (danmuOpen.value) {
        displayDanmus(time, userStore.userId)
      }
      lastTimePoint.value = time
    }

    const onEnded = () => {
      if (setting.autonext) {
        emit('next')
      }
    }

    const changeCurrentPer = (per) => {
      currentPer.value = per
      const time = per * props.duration
      currentTime.value = time
      if (videoPlayer.value) {
        videoPlayer.value.currentTime = time
      }
      initDanmuIndex(time)
    }

    const sendDm = () => {
      if (!userStore.token) {
        userStore.openLogin = true
        ElMessage.warning('请先登录')
        return
      }
      if (input.value.trim().length === 0) {
        ElMessage.error('写点东西吧')
        return
      }
      const dm = {
        content: input.value,
        fontsize: dmStyle.fontsize,
        mode: dmStyle.mode,
        color: dmStyle.color,
        timePoint: currentTime.value
      }
      emit('sendDm', dm)
      displaySentDanmu(dm, currentTime.value, userStore.userId)
      input.value = ''
    }

    const increasePlay = async () => {
      const formData = new FormData()
      formData.append('vid', Number(window.location.pathname.split('/').pop()))
      if (userStore.userId) {
        await fetch('/api/video/play/user', {
          method: 'POST',
          body: formData,
          headers: { Authorization: 'Bearer ' + localStorage.getItem('teri_token') }
        })
      }
    }

    const changeWindowSize = () => {
      const windowWidth = window.innerWidth
      const windowHeight = window.innerHeight
      let rightWidth = windowWidth < 1681 ? 380 : 441
      let bottomHeight = windowWidth < 1681 ? 46 : 56

      let height = (windowHeight - 64) * 0.7
      let width = (height - bottomHeight) * (16 / 9)

      if (windowWidth - width - rightWidth < 112) {
        width = windowWidth - rightWidth - 112
        height = width * (9 / 16) + bottomHeight
      }

      height = Math.max(windowWidth < 1681 ? 424 : 434, Math.min(1010, height))
      width = (height - bottomHeight) * (16 / 9)

      wrapSize.width = width
      wrapSize.height = height
      emit('resize', wrapSize)
    }

    const handleVideoResize = () => {
      const videoArea = document.querySelector('.player-video-area')
      if (videoArea) {
        if (videoArea.clientWidth < window.innerWidth - 1 &&
            videoArea.clientHeight < window.innerHeight - 1 &&
            screenType.value !== 'normal') {
          screenType.value = 'normal'
        }
        showDmInput.value = videoArea.clientWidth > 980
      }
    }

    useKeyboardShortcuts({
      togglePlay,
      toggleFullscreen,
      toggleDanmu,
      toggleMute,
      seekForward: (s) => { if (videoPlayer.value) videoPlayer.value.currentTime += s },
      seekBackward: (s) => { if (videoPlayer.value) videoPlayer.value.currentTime -= s },
      volumeUp: (a) => setVolume(Math.min(100, volume.value + a)),
      volumeDown: (a) => setVolume(Math.max(0, volume.value - a))
    })

    watch(() => danmuStore.danmuList, (curr) => {
      updateDanmuList(curr.slice())
    }, { deep: true, immediate: true })

    watch(() => props.jumpTimePoint, (curr) => {
      if (curr >= 0) {
        currentPer.value = curr / props.duration
        currentTime.value = curr
        if (videoPlayer.value) {
          videoPlayer.value.currentTime = curr
        }
        initDanmuIndex(curr)
        playVideo()
        emit('update:jumpTimePoint', -1)
      }
    })

    watch(() => props.videoUrl, () => {
      canPlay.value = false
      initDanmuIndex(0)
      hasRecordedPlay.value = false
    })

    watch(dmSetting, () => {
      localStorage.setItem('dmSetting', JSON.stringify(dmSetting))
    }, { deep: true })

    watch(dmStyle, () => {
      localStorage.setItem('dmStyle', JSON.stringify(dmStyle))
    }, { deep: true })

    onMounted(() => {
      window.addEventListener('resize', changeWindowSize)
      window.addEventListener('resize', handleVideoResize)
      changeWindowSize()

      const savedSetting = localStorage.getItem('playerSetting')
      if (savedSetting) Object.assign(setting, JSON.parse(savedSetting))

      const savedVolume = localStorage.getItem('volume')
      if (savedVolume) volume.value = parseInt(savedVolume)

      const savedDmSetting = localStorage.getItem('dmSetting')
      if (savedDmSetting) Object.assign(dmSetting, JSON.parse(savedDmSetting))

      const savedDmStyle = localStorage.getItem('dmStyle')
      if (savedDmStyle) Object.assign(dmStyle, JSON.parse(savedDmStyle))

      if (videoPlayer.value) {
        videoPlayer.value.volume = volume.value / 100
      }

      setTimeout(() => {
        isMounted.value = true
      }, 3000)
    })

    onUnmounted(() => {
      window.removeEventListener('resize', changeWindowSize)
      window.removeEventListener('resize', handleVideoResize)
      clearInterval(speedInterval)
      clearTimeout(hideCtrlTimer)
      clearTimeout(clickTimer)
    })

    expose({
      playVideo,
      pauseVideo,
      togglePlay
    })

    return {
      videoPlayer,
      userStore,
      danmuStore,
      screenType,
      pause,
      currentTime,
      volume,
      isMuted,
      playbackRate,
      canPlay,
      buff,
      currentPer,
      bufferPer,
      bufferSpeed,
      ctrlHidden,
      dmTips,
      showDmInput,
      wrapSize,
      setting,
      danmuOpen,
      dmList,
      dmSetting,
      dmStyle,
      input,
      playVideo,
      pauseVideo,
      togglePlay,
      toggleMute,
      setVolume,
      setPlaybackRate,
      showCtrl,
      showCtrlAlways,
      handleClick,
      handleDblClick,
      toggleFullscreen,
      toggleDanmu,
      onVideoCanPlay,
      onTimeUpdate,
      onEnded,
      updateBufferingBar,
      changeCurrentPer,
      sendDm,
      initDanmuIndex
    }
  }
}
</script>

<style scoped>
@import './PlayerWrapper.css';
</style>
