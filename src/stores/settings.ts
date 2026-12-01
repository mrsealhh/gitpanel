import { defineStore } from 'pinia'

export type ThemeId = 'dark' | 'midnight' | 'light' | 'contrast'
export type Density = 'compact' | 'normal' | 'relaxed'

/** 画布泳道配色：Canvas 不认 CSS 变量，按主题各给一套 */
export const LANE_PALETTES: Record<ThemeId, string[]> = {
  dark: [
    '#5b9dff', '#f2a93b', '#3ddc97', '#f472b6', '#a78bfa',
    '#38bdf8', '#fb7185', '#eab308', '#2dd4bf', '#c084fc',
  ],
  midnight: [
    '#38bdf8', '#fbbf24', '#34d399', '#f472b6', '#a78bfa',
    '#22d3ee', '#fb7185', '#facc15', '#2dd4bf', '#c4b5fd',
  ],
  light: [
    '#2563eb', '#d97706', '#059669', '#db2777', '#7c3aed',
    '#0284c7', '#e11d48', '#ca8a04', '#0d9488', '#9333ea',
  ],
  contrast: [
    '#00e5ff', '#ffd400', '#00ff9d', '#ff5edb', '#b48cff',
    '#4dd2ff', '#ff6b6b', '#fff176', '#00ffcc', '#e0a8ff',
  ],
}

export const THEME_LABELS: Record<ThemeId, string> = {
  dark: '深色（默认）',
  midnight: '午夜蓝',
  light: '浅色',
  contrast: '高对比',
}

export const DENSITY_LABELS: Record<Density, string> = {
  compact: '紧凑',
  normal: '标准',
  relaxed: '宽松',
}

const KEY = 'gitpanel.settings'

interface Persisted {
  theme: ThemeId
  density: Density
  relativeTime: boolean
  showGraph: boolean
  confirmDangerous: boolean
  graphWidth: number
  /** 最小化按钮：收进托盘 */
  minimizeToTray: boolean
  /** 关闭按钮：收进托盘 或 直接退出 */
  closeAction: 'tray' | 'exit'
  /** 启动时自动检查更新 */
  autoCheckUpdate: boolean
  /** 检查到更新后自动下载安装（静默更新） */
  autoInstallUpdate: boolean
  /** 左侧面板宽度 / 是否显示 */
  leftWidth: number
  showLeft: boolean
  /** 右侧面板宽度 / 是否显示 */
  rightWidth: number
  showRight: boolean
  /** 大文件 diff：单次最多显示多少行（0 = 不限行） */
  diffMaxLines: number
  /** 大文件阈值（KB）：超过就提示「已按性能优先分段加载」 */
  diffLargeKB: number
  /** Diff / 冲突视图布局：side 并排，unified 单栏（同一文件从上到下看改动） */
  diffMode: 'side' | 'unified'
  /** 安全网自动清理旧快照：默认关闭，开启后删除超过保留天数的快照 */
  snapshotAutoPrune: boolean
  /** 安全网快照保留天数（默认 30 天） */
  snapshotRetentionDays: number
  /** 操作日志自动清理：默认关闭，开启后删除超过保留天数的日志 */
  logAutoPrune: boolean
  /** 操作日志保留天数（默认 30 天） */
  logRetentionDays: number
  /** Pull 策略：merge / rebase / ff-only */
  pullStrategy: 'merge' | 'rebase' | 'ff-only'
  /** 仓库列表排序：manual 手动 / name 名称 / recent 最近打开 */
  repoSort: 'manual' | 'name' | 'recent'
  /** 提交成功后自动 push 当前分支 */
  autoPushAfterCommit: boolean
  /** 底部工作区面板：高度 / 是否展开 */
  workDockHeight: number
  workDockOpen: boolean
}

function load(): Persisted {
  const fallback: Persisted = {
    theme: 'light',
    density: 'normal',
    relativeTime: true,
    showGraph: true,
    confirmDangerous: true,
    graphWidth: 14,
    minimizeToTray: true,
    closeAction: 'tray',
    autoCheckUpdate: true,
    autoInstallUpdate: false,
    leftWidth: 240,
    showLeft: true,
    rightWidth: 340,
    showRight: true,
    diffMaxLines: 3000,
    diffLargeKB: 512,
    diffMode: 'side',
    snapshotAutoPrune: false,
    snapshotRetentionDays: 30,
    logAutoPrune: false,
    logRetentionDays: 30,
    pullStrategy: 'merge',
    repoSort: 'manual',
    autoPushAfterCommit: false,
    workDockHeight: 280,
    workDockOpen: true,
  }
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return fallback
  }
}

const ROW_HEIGHT: Record<Density, number> = { compact: 24, normal: 28, relaxed: 32 }

export const useSettingsStore = defineStore('settings', {
  state: () => load(),

  getters: {
    rowHeight: (s) => ROW_HEIGHT[s.density],
    palette: (s) => LANE_PALETTES[s.theme],
    themeLabel: (s) => THEME_LABELS[s.theme],
  },

  actions: {
    init() {
      const t = new URLSearchParams(location.search).get('theme')
      if (t && t in THEME_LABELS) {
        // 深链接主题只做预览，不写入本地设置
        this.theme = t as ThemeId
        document.documentElement.dataset.theme = this.theme
        return
      }
      this.applyTheme()
    },

    applyTheme() {
      document.documentElement.dataset.theme = this.theme
      this.save()
    },

    setTheme(theme: ThemeId) {
      this.theme = theme
      this.applyTheme()
    },

    save() {
      const {
        theme,
        density,
        relativeTime,
        showGraph,
        confirmDangerous,
        graphWidth,
        minimizeToTray,
        closeAction,
        autoCheckUpdate,
        autoInstallUpdate,
        leftWidth,
        showLeft,
        rightWidth,
        showRight,
        diffMaxLines,
        diffLargeKB,
        diffMode,
        snapshotAutoPrune,
        snapshotRetentionDays,
        logAutoPrune,
        logRetentionDays,
        pullStrategy,
        repoSort,
        autoPushAfterCommit,
        workDockHeight,
        workDockOpen,
      } = this
      localStorage.setItem(
        KEY,
        JSON.stringify({
          theme,
          density,
          relativeTime,
          showGraph,
          confirmDangerous,
          graphWidth,
          minimizeToTray,
          closeAction,
          autoCheckUpdate,
          autoInstallUpdate,
          leftWidth,
          showLeft,
          rightWidth,
          showRight,
          diffMaxLines,
          diffLargeKB,
          diffMode,
          snapshotAutoPrune,
          snapshotRetentionDays,
          logAutoPrune,
          logRetentionDays,
          pullStrategy,
          repoSort,
          autoPushAfterCommit,
          workDockHeight,
          workDockOpen,
        }),
      )
    },

    reset() {
      this.theme = 'light'
      this.density = 'normal'
      this.relativeTime = true
      this.showGraph = true
      this.confirmDangerous = true
      this.graphWidth = 14
      this.minimizeToTray = true
      this.closeAction = 'tray'
      this.autoCheckUpdate = true
      this.autoInstallUpdate = false
      this.leftWidth = 240
      this.showLeft = true
      this.rightWidth = 340
      this.showRight = true
      this.diffMaxLines = 3000
      this.diffLargeKB = 512
      this.diffMode = 'side'
      this.snapshotAutoPrune = false
      this.snapshotRetentionDays = 30
      this.logAutoPrune = false
      this.logRetentionDays = 30
      this.pullStrategy = 'merge'
      this.repoSort = 'manual'
      this.autoPushAfterCommit = false
      this.workDockHeight = 280
      this.workDockOpen = true
      this.applyTheme()
    },
  },
})
