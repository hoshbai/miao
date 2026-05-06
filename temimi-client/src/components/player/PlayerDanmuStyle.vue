<template>
  <div class="player-dm-btn-font player-dm-outside"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
  >
    <svg t="1700493799646" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
      <path d="M220.36510341 728.70570667h139.03341036l57.78818844-140.5868563h226.4147437l54.9143135 140.5868563h146.25693392L584.41515614 45.96622222H480.64496829l-260.27986488 682.73948445zM609.81399703 473.94057482H447.01286399L530.43291021 234.70990222 609.81399703 474.01824711zM166.30518518 819.65996563v136.54789689h728.17777778V819.58229333H166.30518518z" fill="currentColor"></path>
    </svg>
    <div class="player-mode-selection-container">
      <div class="player-mode-selection-panel">
        <div class="player-mode-selection-row">
          <div class="row-title">字号</div>
          <div class="row-selection">
            <div 
              class="selection-span type-fontsize" 
              :class="{'active': dmStyle.fontsize === 18}" 
              @click="$emit('update:fontsize', 18)"
            >
              <span class="selection-name">小</span>
            </div>
            <div 
              class="selection-span type-fontsize" 
              :class="{'active': dmStyle.fontsize === 25}" 
              @click="$emit('update:fontsize', 25)"
            >
              <span class="selection-name">标准</span>
            </div>
          </div>
        </div>
        <div class="player-mode-selection-row">
          <div class="row-title">模式</div>
          <div class="row-selection">
            <div 
              class="selection-span type-mode" 
              :class="{'active': dmStyle.mode === 1}" 
              @click="$emit('update:mode', 1)"
            >
              <span class="selection-icon">
                <svg t="1700749596256" class="icon" viewBox="0 0 1192 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1067.17373094 1051.22149218H111.25014969C67.48417906 1051.22149218 32 1015.52238843 32 971.42686593V175.80179062C32 131.72776124 67.81373094 95.99999999 111.25014969 95.99999999h955.92358125c43.77313406 0 79.25731312 35.69910469 79.25731406 79.80179062v795.62507532c0 44.06686594-35.82089531 79.79462719-79.25731406 79.79462625z m-119.74925344-358.208955H390.208955a39.83283563 39.83283563 0 0 0-39.80417906 39.80417906A39.81850781 39.81850781 0 0 0 390.208955 772.61373093h557.2155225a39.81134344 39.81134344 0 0 0 39.79701469-39.79701469 39.81850781 39.81850781 0 0 0-39.79701469-39.80417906z" fill="currentColor"></path>
                </svg>
              </span>
              <span class="selection-name">滚动</span>
            </div>
            <div 
              class="selection-span type-mode" 
              :class="{'active': dmStyle.mode === 2}" 
              @click="$emit('update:mode', 2)"
            >
              <span class="selection-icon">
                <svg t="1700749716948" class="icon" viewBox="0 0 1192 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1066.82268688 95.99999999c43.93791 0 79.60835812 35.67044813 79.60835812 79.60119375v796.01910469c0 43.93791-35.67044813 79.60119375-79.60835812 79.60119375H111.60119375C67.67044813 1051.22149218 32 1015.55820937 32 971.62029843V175.60119374C32 131.67044812 67.67044813 95.99999999 111.60119375 95.99999999h955.22149312z" fill="currentColor"></path>
                </svg>
              </span>
              <span class="selection-name">顶部</span>
            </div>
            <div 
              class="selection-span type-mode" 
              :class="{'active': dmStyle.mode === 3}" 
              @click="$emit('update:mode', 3)"
            >
              <span class="selection-icon">
                <svg t="1700749744954" class="icon" viewBox="0 0 1192 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1066.82985031 95.99999999c43.93791 0 79.59403031 35.66328375 79.59403031 79.60119375v796.01910469c0 43.94507438-35.65611938 79.60119375-79.59403031 79.60119375H111.59403031C67.66328375 1051.22149218 32 1015.5653728 32 971.6274628V175.5940303C32 131.66328374 67.66328375 95.99999999 111.60119375 95.99999999h955.22865656z" fill="currentColor"></path>
                </svg>
              </span>
              <span class="selection-name">底部</span>
            </div>
          </div>
        </div>
        <div class="player-mode-selection-row">
          <div class="row-title">颜色</div>
          <ColorPicker class="row-selection" v-model:color="localColor" @update:color="$emit('update:color', $event)"></ColorPicker>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ColorPicker from '@/components/color/ColorPicker.vue'

export default {
  name: 'PlayerDanmuStyle',
  components: {
    ColorPicker
  },
  props: {
    dmStyle: {
      type: Object,
      required: true
    }
  },
  emits: ['update:fontsize', 'update:mode', 'update:color', 'mouseenter', 'mouseleave'],
  data() {
    return {
      localColor: this.dmStyle.color
    }
  },
  watch: {
    'dmStyle.color'(newVal) {
      this.localColor = newVal
    }
  }
}
</script>

<style scoped>
.player-dm-btn-font {
  position: relative;
  cursor: pointer;
}

.player-dm-btn-font .icon {
  width: 20px;
  height: 20px;
  color: #fff;
}

.player-mode-selection-container {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  display: none;
  margin-bottom: 10px;
}

.player-dm-btn-font:hover .player-mode-selection-container {
  display: block;
}

.player-mode-selection-panel {
  background: rgba(21, 21, 21, 0.9);
  border-radius: 4px;
  padding: 12px;
  min-width: 200px;
}

.player-mode-selection-row {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.player-mode-selection-row:last-child {
  margin-bottom: 0;
}

.row-title {
  color: #fff;
  font-size: 12px;
  width: 40px;
  flex-shrink: 0;
}

.row-selection {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.selection-span {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.selection-span:hover {
  background: rgba(255, 255, 255, 0.2);
}

.selection-span.active {
  background: #00a1d6;
}

.selection-icon {
  width: 16px;
  height: 16px;
  margin-right: 4px;
}

.selection-icon .icon {
  width: 100%;
  height: 100%;
}
</style>
