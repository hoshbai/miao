<template>
  <div class="player-control-wrap" @mouseenter="$emit('mouseenter')">
    <div class="player-control-mask"></div>
    <div class="player-control-entity">
      <div class="player-control-top">
        <PlayerProgress 
          :currentPer="currentPer" 
          :bufferPer="bufferPer" 
          @changeCurrent="$emit('changeCurrent', $event)"
        ></PlayerProgress>
      </div>
      <div class="player-control-bottom">
        <div class="player-control-bottom-left">
          <div class="player-ctrl-btn player-ctrl-play">
            <div 
              class="player-ctrl-btn-icon player-ctrl-play-play" 
              :style="pause ? '' : 'display: none;'" 
              @click="$emit('play')"
            >
              <span class="common-svg-icon">
                <svg viewBox="0 0 1024 1024" width="22" height="22">
                  <path d="M847.52000001 429.80266667L344.50133334 101.152c-78.176-45.184-142.21866667-8.18133333-142.21866667 82.13333333v657.22666667c0 90.368 64.04266667 127.30666667 142.21866667 82.19733333L847.52000001 594.13333333c78.25066667-45.25866667 78.25066667-119.14666667 0-164.33066666z" fill="#FFFFFF"></path>
                </svg>
              </span>
            </div>
            <div 
              class="player-ctrl-btn-icon player-ctrl-play-pause" 
              :style="!pause ? '' : 'display: none;'" 
              @click="$emit('pause')"
            >
              <span class="common-svg-icon">
                <svg viewBox="0 0 1024 1024" width="22" height="22">
                  <path d="M735.9 64.9c-51.2 0-96 44.7-96 95.8v702.6c0 51.1 44.8 95.8 96 95.8s96-44.7 96-95.8V160.7c0-51.1-44.8-95.8-96-95.8z m-447.8 0c-51.2 0-96 44.7-96 95.8v702.6c0 51.1 44.8 95.8 96 95.8s96-44.7 96-95.8V160.7c-0.1-51.1-44.9-95.8-96-95.8z" fill="#FFFFFF"></path>
                </svg>
              </span>
            </div>
          </div>
          <div class="player-ctrl-btn player-ctrl-time">
            <div class="player-ctrl-time-label">
              <span class="player-ctrl-time-current">{{ formatTime(currentTime) }}</span>
              <span class="player-ctrl-time-divide">/</span>
              <span class="player-ctrl-time-duration">{{ formatTime(duration) }}</span>
            </div>
          </div>
        </div>
        <div class="player-control-bottom-center">
          <slot name="center"></slot>
        </div>
        <div class="player-control-bottom-right">
          <div class="player-ctrl-btn player-ctrl-volume" @mouseenter="showVolumePanel = true" @mouseleave="showVolumePanel = false">
            <div class="player-ctrl-btn-icon" @click="$emit('toggleMute')">
              <span class="common-svg-icon">
                <svg v-if="!isMuted && volume > 0" viewBox="0 0 1024 1024" width="22" height="22">
                  <path d="M634.88 832a32 32 0 0 1-22.4-9.28L352 563.2V460.8l260.48-259.52a32 32 0 0 1 54.4 22.4v576a32 32 0 0 1-32 32z m-320-320v320a32 32 0 0 1-64 0V192a32 32 0 0 1 64 0v320z" fill="#FFFFFF"></path>
                </svg>
                <svg v-else viewBox="0 0 1024 1024" width="22" height="22">
                  <path d="M634.88 832a32 32 0 0 1-22.4-9.28L352 563.2V460.8l260.48-259.52a32 32 0 0 1 54.4 22.4v576a32 32 0 0 1-32 32z m-320-320v320a32 32 0 0 1-64 0V192a32 32 0 0 1 64 0v320z" fill="#FFFFFF" opacity="0.5"></path>
                </svg>
              </span>
            </div>
            <div class="player-volume-panel" v-show="showVolumePanel">
              <SliderColumn 
                :currentPer="volume / 100" 
                :sliderHeight="80" 
                @changeCurrent="handleVolumeChange"
              ></SliderColumn>
            </div>
          </div>
          <div class="player-ctrl-btn player-ctrl-speed" @mouseenter="showSpeedPanel = true" @mouseleave="showSpeedPanel = false">
            <div class="player-ctrl-btn-icon">
              <span class="player-ctrl-speed-text">{{ speedText }}</span>
            </div>
            <div class="player-speed-panel" v-show="showSpeedPanel">
              <div 
                v-for="rate in speedRates" 
                :key="rate.value"
                class="speed-item" 
                :class="{'active': playbackRate === rate.value}"
                @click="$emit('setSpeed', rate.value)"
              >{{ rate.label }}</div>
            </div>
          </div>
          <div class="player-ctrl-btn player-ctrl-fullscreen" @click="$emit('toggleFullscreen')">
            <div class="player-ctrl-btn-icon">
              <span class="common-svg-icon">
                <svg viewBox="0 0 1024 1024" width="22" height="22">
                  <path d="M256 128H128v128h128V128z m640 0h-128v128h128V128z m-640 640H128v128h128v-128z m640 0h-128v128h128v-128z" fill="#FFFFFF"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import PlayerProgress from './PlayerProgress.vue'
import SliderColumn from '@/components/slider/SliderColumn.vue'
import { handleTime } from '@/utils/utils.js'

export default {
  name: 'PlayerControlBar',
  components: {
    PlayerProgress,
    SliderColumn
  },
  props: {
    pause: {
      type: Boolean,
      default: true
    },
    currentTime: {
      type: Number,
      default: 0
    },
    duration: {
      type: Number,
      default: 0
    },
    currentPer: {
      type: Number,
      default: 0
    },
    bufferPer: {
      type: Number,
      default: 0
    },
    volume: {
      type: Number,
      default: 35
    },
    isMuted: {
      type: Boolean,
      default: false
    },
    playbackRate: {
      type: Number,
      default: 1
    }
  },
  emits: ['play', 'pause', 'changeCurrent', 'toggleMute', 'setVolume', 'setSpeed', 'toggleFullscreen', 'mouseenter'],
  data() {
    return {
      showVolumePanel: false,
      showSpeedPanel: false,
      speedRates: [
        { label: '0.5x', value: 0.5 },
        { label: '0.75x', value: 0.75 },
        { label: '1.0x', value: 1 },
        { label: '1.25x', value: 1.25 },
        { label: '1.5x', value: 1.5 },
        { label: '2.0x', value: 2 }
      ]
    }
  },
  computed: {
    speedText() {
      return this.playbackRate === 1 ? '倍速' : `${this.playbackRate}x`
    }
  },
  methods: {
    formatTime(time) {
      return handleTime(time)
    },
    handleVolumeChange(per) {
      const volume = Math.floor(per * 100)
      this.$emit('setVolume', volume)
    }
  }
}
</script>

<style scoped>
.player-control-wrap {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
}

.player-control-mask {
  height: 44px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
}

.player-control-entity {
  padding: 0 12px 8px;
}

.player-control-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.player-control-bottom-left,
.player-control-bottom-right {
  display: flex;
  align-items: center;
}

.player-ctrl-btn {
  position: relative;
  cursor: pointer;
  padding: 0 8px;
}

.player-ctrl-btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
}

.player-ctrl-time-label {
  color: #fff;
  font-size: 12px;
  white-space: nowrap;
}

.player-ctrl-speed-text {
  color: #fff;
  font-size: 14px;
}

.player-volume-panel {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(21, 21, 21, 0.9);
  border-radius: 4px;
  padding: 12px;
}

.player-speed-panel {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(21, 21, 21, 0.9);
  border-radius: 4px;
  padding: 8px 0;
  min-width: 80px;
}

.speed-item {
  padding: 8px 16px;
  color: #fff;
  font-size: 12px;
  text-align: center;
  cursor: pointer;
  transition: background 0.2s;
}

.speed-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.speed-item.active {
  color: #00a1d6;
}
</style>
