# GitPanel

本地优先的 Git 图形客户端：分支树、提交图、并排 Diff、交互式 rebase、工作树、按块暂存，
外加一个把仓库能力开放给 AI 的 MCP 服务端。

纯本地运行，不联网、不上传代码、不保存任何凭据。

[![Release](https://img.shields.io/github/v/release/mrsealhh/gitpanel?include_prereleases&sort=semver)](https://github.com/mrsealhh/gitpanel/releases)
[![License](https://img.shields.io/github/license/mrsealhh/gitpanel)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)](#install)

<p align="center">
  <img src="docs/screenshots/hero.png" alt="GitPanel 主界面：提交图、变动详情、工作区与文件面板" width="100%" />
</p>

## 界面预览

截图来自真实仓库，不是设计稿。

| 并排 Diff（大文件分段加载） | 工作区与按块暂存 |
| --- | --- |
| ![](docs/screenshots/diff.png) | ![](docs/screenshots/working.png) |

| 安全网快照与 reflog | 设置：安全网自动清理 |
| --- | --- |
| ![](docs/screenshots/safety.png) | ![](docs/screenshots/settings.png) |

<details>
<summary>更多截图：仓库分组 / 多仓库看板 / 命令面板 / 浅色主题</summary>

| 仓库分组与置顶 tab | 多仓库看板 |
| --- | --- |
| ![](docs/screenshots/repo-groups.png) | ![](docs/screenshots/dashboard.png) |

| 命令面板 | 浅色主题 |
| --- | --- |
| ![](docs/screenshots/palette.png) | ![](docs/screenshots/light.png) |

</details>

## 功能

**历史与浏览**
- Canvas 自绘提交图：泳道布局、分页加载、相对时间
- 搜索提交（说明 / 作者 / SHA）+ 日期范围筛选（今日 / 昨日 / 近三天 / 近一周，或自定义起止）
- 「只看某分支 / 某提交起的历史」，顶部常驻返回栏
- 任选两个提交 / 分支对比：文件列表 + 并排 Diff
- 提交详情按需打开：点某行提交才出现「变动详情」页签，可随时关闭，默认只留「文件」页签
- 内容级历史搜索（`git log -S`）：查某段代码 / 文案是在哪个提交加入或删除的
- 提交详情、文件历史（跟随重命名）、Blame、仓库体检、reflog

**改动与提交**
- 工作区三态（已暂存 / 未暂存 / 未跟踪）+ 冲突文件一眼可见
- **按 diff 块暂存 / 取消暂存 / 丢弃**，也可以整文件操作
- 文件多选：`Ctrl` 点击逐个加选，`Shift` 点击从锚点整段选择区间；选中的文件可批量暂存 / 取消暂存 / 丢弃
- 工作区标题栏「撤销全部」：一次撤销所有暂存 + 未暂存改动（先自动打安全网快照），未跟踪文件二次确认后可一并删除；合并中会先中止合并，变基中会提示先中止
- 多段提交信息、amend、`Ctrl+Enter` 提交；可开启「提交后自动推送」
- Diff 支持**并排**（左右两份）与**单栏**（同一文件从上往下看增删）两种布局，一键切换并记住偏好；未变更段落自动折叠，并排时左右滚动同步
- 冲突解决面板同样支持并排 / 单栏：并排左右对照「我方 / 对方」，单栏在同一文件里上下查看，块级可选我方 / 对方 / 两者都要 / 都不要
- 浅色 / 深色主题都做了语法配色与 Diff 调整：深色下降低红绿饱和度、加左侧色条，长时间看 diff 不刺眼；支持「忽略空白」过滤格式化噪音
- 大文件 Diff 滚动到底部自动续读下一段，也可以手动「继续加载」

**分支与协作**
- 分支按 `/` 分层成树，本地 / 远端 / 标签分组可折叠；本地分支与远端分支各有独立刷新按钮（远端刷新会 `fetch --prune`）
- 远端仓库管理：新增 remote、修改地址、删除本地 remote 配置
- 每个分支显示上游 ahead / behind；当前分支下方常驻抓取 / 拉取 / 推送
- 任意本地分支都可直接推送：分支行内推送图标或右键「推送此分支到远端」，自动建立同名跟踪分支，不用先切过去
- Pull 策略可配：merge / rebase / ff-only，自动 autostash
- 检出 `origin/xxx` 自动建同名本地跟踪分支；远端分支也可直接签出或删除
- 分支右键：从该分支新建分支、合并、交互式 rebase、重命名、删除（可联动删除远端分支）
- 推送时自动 `--set-upstream`，不再被 "no upstream branch" 卡住
- Cherry-pick / Revert，冲突后「继续 / 跳过 / 中止」

**改写历史**
- 交互式 rebase：pick / reword / edit / squash / fixup / drop，支持冲突与编辑暂停
- reset soft / mixed / hard，reflog 一键回滚
- **安全网**：合并、拉取、重置、丢弃前自动打快照，可回滚，也可彻底删除；默认不自动清理，可在设置里开启「删除超过 N 天（默认 30 天）的快照」
- **操作日志**：错误与关键操作可复盘；日志同样支持配置保留天数，默认不自动删除

**工作树与多仓库**
- 工作树（并行副本）增删、prune；新建时可直接搜索本地 / 远端分支，「新建分支」从所选来源拉出，「检出已有分支」直接检出（远端分支自动建同名跟踪分支）
- 新建时可手填目录，也可点「选择目录」挑存放位置
- 分支右键可直接「从此分支新建工作树」或「检出此分支到新工作树」，自动填好分支与目录
- 点击工作树卡片直接切换过去；列表显示最后活动时间、未跟踪改动也会计入脏状态
- 移除工作树支持未跟踪文件确认强制删除、被 lock 时自动解锁、目录已丢失时自动清理登记
- 每个副本可记录「由谁使用」「在做什么」（prompt / issue 链接），并标注是否已合回主干
- 仓库分组（最多三级）+ 排序（手动 / 名称 / 最近打开）；扫描文件夹自动导入 Git 项目并按目录建树
- 置顶仓库出现在顶部快速切换 tab，可拖拽排序、可取消置顶，当前仓库高亮；超出后横向滚动
- 多仓库看板：逐仓库流式统计，先出来的先展示；一次看所有仓库的分组、分支、漂移、脏改动、最后活动；关闭面板立即停止剩余统计
- 欢迎页「最近打开」按最后打开时间倒序，分 置顶 / 近一周 / 近一个月 / 更多，长列表自动滚动

**桌面体验**
- 客户端单实例：再次启动只会唤起已有窗口（托盘常驻时也能拉回前台），不会开出第二个 GitPanel

**文件**
- 右侧「文件」页签：目录树、按名称搜索、**按内容搜索**（两种结果都按文件树分组，可逐层折叠、按文件展开命中行）
- 直接在应用内查看 / 编辑文件，`Ctrl+F` 文件内搜索（所有匹配高亮），`Ctrl+S` 保存
- 语法高亮覆盖常见后缀：`.cs` / `.java` / `.kt` / `.rs` / `.go` / `.py` / `.rb` / `.php` / `.sql` / `.yaml` / `.toml` / `.sh` / `.ps1` / `.vue` 以及 `Dockerfile`、`CMakeLists.txt` 等；未知格式回退纯文本，不会出现乱配色
- Markdown（`.md` / `.mdx`）默认打开预览，一键切回源码；预览支持表格、代码块、引用与仓库内相对图片，链接走系统浏览器
- 预览里也能 `Ctrl+F` 搜索：命中全部高亮，当前项单独强调并自动滚动定位，`Enter` / 上下箭头逐个跳转
- 大文件预览按 512KB 分段流式加载，滚动到底部自动续读，首屏不用等整文件
- 文件树 / 文件页签右键可复制相对路径、绝对路径、所在目录路径，方便直接贴给 AI
- 文件 / 目录 / 文件页签右键支持「在资源管理器中打开 / 定位」
- 文件内容搜索按文件批次流式返回，命中关键词高亮，显示已搜索进度，大仓库不再一次卡住
- 启动性能：编辑器 / Diff / 看板 / 各类弹窗按需加载，首屏主包减少约 70%，空闲时预热常用模块；内容搜索先做字节级预筛，未命中文件不再解码
- 阻塞操作全部移出 UI 线程：git / 文件 IO / 仓库统计在阻塞线程池执行，创建工作树、刷新状态、看板统计都不再卡住窗口
- 只写 UTF-8（保留 BOM 与原换行风格）；GBK 等其它编码只读，避免写坏文件
- 编辑器与 Diff 都是**多标签**，可横向滚动、单个或全部关闭

**给 AI 用**
- `gitpanel-mcp.exe`：stdio MCP 服务端，29 个工具，读仓库 + 执行暂存 / 提交 / 分支 / 工作树 / 文件读写
- 支持只读模式：`GITPANEL_MCP_READ_ONLY=1`
- 详见 [docs/mcp.md](docs/mcp.md)

## 安装

从 [Releases](https://github.com/mrsealhh/gitpanel/releases) 下载对应平台安装包：

| 平台 | 文件 |
|---|---|
| Windows 10/11 (x64) | `GitPanel_*_x64-setup.exe`（NSIS，支持自动更新） |
| macOS (Apple Silicon) | `GitPanel_*_aarch64.dmg` |
| macOS (Intel) | 暂未提供预编译包，可从源码构建 |
| Linux (x64) | `*.AppImage` / `*.deb` |

要求本机已安装 `git` 并加入 `PATH`。首次克隆私有仓库时，凭据由系统 Git 凭据管理器处理，
GitPanel 自身不保存账号密码。

### macOS 未签名版说明

当前 macOS 包**没有 Apple Developer ID 签名和公证**（需要 $99/年开发者账号）。
首次打开可能提示「无法验证开发者」或「已损坏」，这是 Gatekeeper 的隔离属性，不是文件真的损坏。

任选一种方式打开：

1. 右键 `GitPanel.app` → 打开 → 再点「打开」（macOS 14 及更早）。
2. macOS 15：双击被拦截后，打开 **系统设置 → 隐私与安全性 → 仍要打开**。
3. 终端执行（推荐）：

```bash
xattr -dr com.apple.quarantine /Applications/GitPanel.app
```

4. 如果仍提示签名问题，可本地 ad-hoc 签名后重开：

```bash
codesign --force --deep --sign - /Applications/GitPanel.app
```

没有付费开发者账号不影响使用，只是首次安装需要手动放行；想彻底消除警告才需要
Apple Developer Program（$99/年）+ Developer ID 签名 + 公证。

## 开发

前置：Node 22+、pnpm 11、Rust stable、各平台 Tauri 依赖（Windows 需要 WebView2）。

```bash
pnpm install

# 前端 + 数据桥（直调本机 git）
pnpm dev:all        # vite:5173 bridge:7717

# 只跑其中一半
pnpm dev           # vite
pnpm dev:bridge    # bridge

# 桌面端（Tauri）
pnpm desktop:dev
pnpm desktop:build
```

常用检查：

```bash
pnpm typecheck
pnpm rust:test       # 等价于 cargo test -p git-core
```

> 编译产物目录：`pnpm rust:*` / `pnpm desktop:*` 会在 Windows 上默认输出到
> `C:\cargo-target\gitpanel`（可用 `CARGO_TARGET_DIR` 覆盖）；macOS / Linux
> 保持 Cargo 默认的 `target/`。直接用 `cargo` 命令时各平台也都使用默认目录。

## 架构

```
crates/git-core       Git 内核：仓库、遍历、泳道布局、提交详情、文件对比、写操作
crates/gitpanel-mcp   MCP 服务端（stdio），把 git-core 能力暴露给 AI 客户端
crates/perf-probe     性能基准 CLI
src-tauri/            桌面壳（Tauri 2）+ SQLite（最近项目 / 工作树元数据）
devserver/            开发期数据桥：直调本机 git，与 Rust 端保持同一份 JSON 契约
src/                  Vue 3 + TypeScript + Tailwind 前端
  api/                前端唯一数据入口（Tauri invoke / HTTP 二选一，组件无感知）
  stores/             仓库状态、设置、更新
  components/         提交图、列表、详情、Diff、编辑器、面板、对话框
scripts/              开发脚本（准备 MCP 产物、图标、CDP 截图）
```

读路径用 libgit2（结构清晰），写路径走 `git` CLI（与命令行行为完全一致）。
所有子进程在 Windows 上以 `CREATE_NO_WINDOW` 启动，不会闪黑框。

## 快捷键

| 快捷键 | 作用 |
|---|---|
| `Ctrl/⌘ + K` | 命令面板 |
| `Ctrl/⌘ + F` | 搜索提交；编辑器内为文件内搜索 |
| `Ctrl/⌘ + ,` | 设置 |
| `Ctrl/⌘ + S` | 保存当前文件 |
| `Ctrl/⌘ + Enter` | 提交 |
| `↑` / `↓` | 切换提交 |
| `Enter` | 打开选中提交的第一个变更文件 |
| `Esc` | 关闭当前标签 / 浮层 |

## 数据与隐私

- 最近项目、工作树备注存在本机 SQLite：`%APPDATA%\com.gitpanel.desktop\gitpanel.db`
  （macOS `~/Library/Application Support/com.gitpanel.desktop`，Linux `~/.local/share/com.gitpanel.desktop`）
- 设置存在 WebView localStorage
- 安全网快照是仓库内的 `refs/gitpanel/snapshots/*`，可随时在面板里删除
- 所有操作都在本机完成，不访问除你配置的 git 远端以外的任何网络地址

## 路线图

- [x] 按块暂存 / 丢弃（hunk staging）
- [x] 提交 / 分支之间的对比
- [x] 多标签编辑器与 Diff
- [x] 分支状态与内联推拉
- [x] 远端仓库管理（新增 / 改 URL / 删除）
- [x] Pull 策略（merge / rebase / ff-only）
- [x] 内容级历史搜索（`git log -S`）
- [x] Markdown 预览 / 源码切换、常见后缀语法高亮、深色 Diff 配色
- [x] 工作树并行副本（分支右键创建 / 一键切换 / 安全移除）
- [ ] Submodule / Git LFS / Bisect

## 参与

欢迎提 Issue 和 PR。改动请保持与现有结构、命名和代码风格一致；
提交前跑一遍 `pnpm typecheck && pnpm rust:test`。

## 许可

[MIT](LICENSE)
