import { ref, reactive, onMounted } from 'vue'

export function useDanmu() {
  const danmuOpen = ref(true)
  const dmList = ref([])
  const dmIndex = ref(-1)
  const lastTimePoint = ref(0)
  const input = ref('')

  const rollRow = ref(new Array(12).fill(-1))
  const topRow = ref(new Array(12).fill(-1))
  const bottomRow = ref(new Array(12).fill(-1))

  const dmSetting = reactive({
    opacity: 100,
    dmSpeed: 2
  })

  const dmStyle = reactive({
    fontsize: 25,
    mode: 1,
    color: '#FFFFFF'
  })

  const toggleDanmu = () => {
    danmuOpen.value = !danmuOpen.value
    localStorage.setItem('danmuOpen', danmuOpen.value ? 'on' : 'off')
  }

  const setOpacity = (per) => {
    dmSetting.opacity = Math.floor(per * 100)
  }

  const setSpeed = (speed) => {
    dmSetting.dmSpeed = speed
  }

  const setStyle = (style) => {
    Object.assign(dmStyle, style)
  }

  const updateDanmuList = (dms) => {
    dmList.value = dms
    dmList.value.sort((a, b) => a.timePoint - b.timePoint)
  }

  const initDanmuIndex = (time = 0) => {
    removeAllDanmu()
    lastTimePoint.value = time
    dmIndex.value = -1
    rollRow.value = new Array(12).fill(-1)
    topRow.value = new Array(12).fill(-1)
    bottomRow.value = new Array(12).fill(-1)
  }

  const createDanmuElement = (dm, isSelf = false, currentUserId = null) => {
    const dmWrap = document.querySelector('.player-row-dm-wrap')
    const screen = document.querySelector('.player-video-area')
    
    if (!dmWrap || !screen) return null

    const danmuElement = document.createElement('div')
    danmuElement.classList.add('dm')
    danmuElement.innerText = dm.content
    danmuElement.style.setProperty('--opacity', `${dmSetting.opacity / 100}`)
    danmuElement.style.setProperty('--fontSize', `${dm.fontsize}px`)
    danmuElement.style.setProperty('--color', `${dm.color}`)

    if (isSelf || (currentUserId && dm.uid === currentUserId)) {
      danmuElement.style.setProperty('border', '2px solid #FFFFFF')
    }

    dmWrap.appendChild(danmuElement)

    return { danmuElement, screen }
  }

  const displayRollDanmu = (dm, danmuElement, screen, currentTime) => {
    danmuElement.classList.add('roll')
    const contentWidth = danmuElement.offsetWidth
    const distance = screen.offsetWidth + contentWidth
    danmuElement.style.setProperty('--offset', `${screen.offsetWidth}px`)
    danmuElement.style.setProperty('--translateX', `-${distance}px`)
    danmuElement.style.setProperty('--duration', `${distance / (dmSetting.dmSpeed * 75)}s`)

    const rowOutTime = (contentWidth + 10) / (dmSetting.dmSpeed * 75) + currentTime
    let i = 0, full = false, min = -1, minIndex = 0

    while (i < 12) {
      if (rollRow.value[i] <= currentTime) {
        danmuElement.style.setProperty('--top', `${i * 30 + 4}px`)
        rollRow.value[i] = rowOutTime
        break
      }
      if (min === -1 || rollRow.value[i] < min) {
        min = rollRow.value[i]
        minIndex = i
      }
      i++
      if (i === 12) {
        full = true
      }
    }

    if (full) {
      danmuElement.style.setProperty('--top', `${minIndex * 30 + 4}px`)
      rollRow.value[minIndex] = rowOutTime
    }
  }

  const displayCenterDanmu = (dm, danmuElement, currentTime, isTop = true) => {
    danmuElement.classList.add('center')
    const duration = dmSetting.dmSpeed === 1 ? 6 : dmSetting.dmSpeed === 2 ? 4 : 2
    danmuElement.style.setProperty('--duration', `${duration}s`)

    const rowOutTime = duration + currentTime
    const row = isTop ? topRow : bottomRow
    let i = 0, full = false, min = -1, minIndex = 0

    while (i < 12) {
      if (row.value[i] <= currentTime) {
        if (isTop) {
          danmuElement.style.setProperty('--top', `${i * 30 + 4}px`)
        } else {
          danmuElement.style.setProperty('bottom', `${i * 30 + 5}px`)
        }
        row.value[i] = rowOutTime
        break
      }
      if (min === -1 || row.value[i] < min) {
        min = row.value[i]
        minIndex = i
      }
      i++
      if (i === 12) {
        full = true
      }
    }

    if (full) {
      if (isTop) {
        danmuElement.style.setProperty('--top', `${minIndex * 30 + 4}px`)
      } else {
        danmuElement.style.setProperty('bottom', `${minIndex * 30 + 5}px`)
      }
      row.value[minIndex] = rowOutTime
    }
  }

  const displayDanmus = (currTimePoint, currentUserId = null) => {
    while (dmIndex.value + 1 < dmList.value.length && dmList.value[dmIndex.value + 1].timePoint <= currTimePoint) {
      const dm = dmList.value[dmIndex.value + 1]
      if (dm.timePoint > lastTimePoint.value) {
        const result = createDanmuElement(dm, false, currentUserId)
        if (!result) continue

        const { danmuElement, screen } = result

        if (dm.mode === 1) {
          displayRollDanmu(dm, danmuElement, screen, currTimePoint)
        } else if (dm.mode === 2) {
          displayCenterDanmu(dm, danmuElement, currTimePoint, true)
        } else {
          displayCenterDanmu(dm, danmuElement, currTimePoint, false)
        }

        danmuElement.addEventListener('animationend', () => {
          danmuElement.remove()
        })
      }
      dmIndex.value++
    }
  }

  const displaySentDanmu = (dm, currentTime, currentUserId = null) => {
    const result = createDanmuElement(dm, true, currentUserId)
    if (!result) return

    const { danmuElement, screen } = result

    if (dmStyle.mode === 1) {
      displayRollDanmu(dm, danmuElement, screen, currentTime)
    } else if (dmStyle.mode === 2) {
      displayCenterDanmu(dm, danmuElement, currentTime, true)
    } else {
      displayCenterDanmu(dm, danmuElement, currentTime, false)
    }

    danmuElement.addEventListener('animationend', () => {
      danmuElement.remove()
    })
  }

  const removeAllDanmu = () => {
    const dmWrap = document.querySelector('.player-row-dm-wrap')
    if (dmWrap) {
      const dmElements = dmWrap.querySelectorAll('.dm')
      dmElements.forEach((dmElement) => {
        dmElement.remove()
      })
    }
  }

  const loadDanmuSetting = () => {
    const savedDanmuOpen = localStorage.getItem('danmuOpen')
    if (savedDanmuOpen === 'off') {
      danmuOpen.value = false
    }
  }

  onMounted(() => {
    loadDanmuSetting()
  })

  return {
    danmuOpen,
    dmList,
    dmIndex,
    lastTimePoint,
    input,
    rollRow,
    topRow,
    bottomRow,
    dmSetting,
    dmStyle,
    toggleDanmu,
    setOpacity,
    setSpeed,
    setStyle,
    updateDanmuList,
    initDanmuIndex,
    displayDanmus,
    displaySentDanmu,
    removeAllDanmu
  }
}

export default useDanmu
