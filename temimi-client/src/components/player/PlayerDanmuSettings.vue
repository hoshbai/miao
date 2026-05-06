<template>
  <div class="player-dm-setting player-dm-outside"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
  >
    <svg t="1700490442936" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <path d="M167.25546667 293.9904h-54.61333333c-40.84622222 0-73.95555555-33.10933333-73.95555555-73.95555555s33.10933333-73.95555555 73.95555555-73.95555556h54.61333333c40.84622222 0 73.95555555 33.10933333 73.95555555 73.95555556s-33.10933333 73.95555555-73.95555555 73.95555555zM732.73102222 293.9904h-366.36444444c-40.84622222 0-73.95555555-33.10933333-73.95555555-73.95555555s33.10933333-73.95555555 73.95555555-73.95555556h366.36444444c40.84622222 0 73.95555555 33.10933333 73.95555557 73.95555556s-33.10933333 73.95555555-73.95555557 73.95555555zM367.50435555 589.81262222h-254.86222221c-40.84622222 0-73.95555555-33.10933333-73.95555555-73.95555555s33.10933333-73.95555555 73.95555555-73.95555556h254.86222221c40.84622222 0 73.95555555 33.10933333 73.95555556 73.95555556s-33.10933333 73.95555555-73.95555556 73.95555555z" fill="currentColor"></path>
    </svg>
    <div class="player-dm-setting-wrap">
      <div class="player-dm-setting-box v-ui v-ui-panel v-ui-dark">
        <div class="v-ui-area">
          <div class="v-ui-panel-wrap" style="width: 320px; height: 78px;">
            <div class="v-ui-panel-move" style="width: 586px; transform: translateX(0px);">
              <div class="v-ui-panel-item v-ui-panel-item-active" style="width: 320px; height: 78px;">
                <div class="player-dm-setting-left">
                  <div class="player-dm-setting-left-opacity">
                    <div class="player-dm-setting-left-title">不透明度</div>
                    <div class="player-dm-setting-left-content">
                      <div class="v-ui" style="height: 12px;">
                        <div class="v-ui-area">
                          <SliderRow 
                            class="player-dm-setting-left-progress" 
                            :currentPer="dmSetting.opacity / 100" 
                            :sliderWidth="182" 
                            v-model:order="opacityOrder"
                            @changeCurrent="handleOpacityChange"
                          ></SliderRow>
                          <div class="player-dm-setting-left-value">{{ dmSetting.opacity }}%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="player-dm-setting-left-speed">
                    <div class="player-dm-setting-left-title">弹幕速度</div>
                    <div class="player-dm-setting-left-content" style="height: 22px;">
                      <div class="dm-speed-items">
                        <div 
                          class="dm-speed-item" 
                          :class="{'active': dmSetting.dmSpeed === 1}" 
                          @click="$emit('update:speed', 1)"
                        >慢</div>
                        <div 
                          class="dm-speed-item" 
                          :class="{'active': dmSetting.dmSpeed === 2}" 
                          @click="$emit('update:speed', 2)"
                        >适中</div>
                        <div 
                          class="dm-speed-item" 
                          :class="{'active': dmSetting.dmSpeed === 4}" 
                          @click="$emit('update:speed', 4)"
                        >快</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SliderRow from '@/components/slider/SliderRow.vue'

export default {
  name: 'PlayerDanmuSettings',
  components: {
    SliderRow
  },
  props: {
    dmSetting: {
      type: Object,
      required: true
    }
  },
  emits: ['update:opacity', 'update:speed', 'mouseenter', 'mouseleave'],
  data() {
    return {
      opacityOrder: false
    }
  },
  methods: {
    handleOpacityChange(per) {
      const opacity = Math.floor(per * 100)
      this.$emit('update:opacity', opacity)
    }
  }
}
</script>

<style scoped>
.player-dm-setting {
  position: relative;
  cursor: pointer;
}

.player-dm-setting .icon {
  width: 20px;
  height: 20px;
  color: #fff;
}

.player-dm-setting-wrap {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  display: none;
}

.player-dm-setting:hover .player-dm-setting-wrap {
  display: block;
}

.player-dm-setting-box {
  background: rgba(21, 21, 21, 0.9);
  border-radius: 4px;
  padding: 12px;
}

.player-dm-setting-left-title {
  color: #fff;
  font-size: 12px;
  margin-bottom: 8px;
}

.player-dm-setting-left-content {
  display: flex;
  align-items: center;
}

.player-dm-setting-left-value {
  color: #fff;
  font-size: 12px;
  margin-left: 10px;
  min-width: 35px;
}

.player-dm-setting-left-opacity,
.player-dm-setting-left-speed {
  margin-bottom: 12px;
}

.player-dm-setting-left-speed:last-child {
  margin-bottom: 0;
}

.dm-speed-items {
  display: flex;
  gap: 8px;
}

.dm-speed-item {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.dm-speed-item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.dm-speed-item.active {
  background: #00a1d6;
}
</style>
