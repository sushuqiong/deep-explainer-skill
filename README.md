<div align="center">
  <img src="assets/repo-cover.svg" alt="Deep Explainer Skill 封面：深度选题、原创几何配图、科学口径复核、批量图文验收" width="880">
</div>

# Deep Explainer Skill · 深度图文科普生产包

[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-0f766e)](SKILL.md)
[![Validate](https://github.com/sushuqiong/deep-explainer-skill/actions/workflows/validate.yml/badge.svg)](https://github.com/sushuqiong/deep-explainer-skill/actions/workflows/validate.yml)
[![Release](https://img.shields.io/badge/release-v0.1.0-c85d4a)](https://github.com/sushuqiong/deep-explainer-skill/releases/tag/v0.1.0)
[![Pages](https://img.shields.io/badge/docs-GitHub%20Pages-315f8a)](https://sushuqiong.github.io/deep-explainer-skill/)
[![License](https://img.shields.io/badge/code-MIT-b7791f)](LICENSE)
[![Privacy](https://img.shields.io/badge/offline-no%20telemetry-5f6d69)](SECURITY.md)

中文 · [English](README.en.md) · [在线展示](https://sushuqiong.github.io/deep-explainer-skill/) · [作品集](https://sushuqiong.github.io/agent-skills-showcase/)

把「写几份有深度的公众号科普 Word」变成一套可复用、可检查的生产流程。它不负责通用的来源核验与隐私复核，那部分由 [ai-knowledge-writing-skill](https://github.com/sushuqiong/ai-knowledge-writing-skill) 承担；本包补上四道专项门禁。

## 30 秒开始

```text
npx skills add sushuqiong/deep-explainer-skill --skill deep-explainer-skill -g -y
```

然后对 Agent 说：

> 用 $deep-explainer-skill，做一批 8 篇关于数据分析 / 医疗 AI / 生信分析的中文科普，要求选题不落基础题、配原创几何图、核对统计口径、交付可验收的 Word。

只想检查一段统计表述时，加载 `recipes/wording-audit.md` 与 `references/scientific-audit.md` 即可，不必读全包。

## 能力地图

| 门禁 | 解决什么 | 硬性停止条件 | 详细文档 |
| --- | --- | --- | --- |
| G1 深度选题 | 避免写成网络常见的入门题，避免一个批次里多篇同质 | 选题是基础概念或批内共享同一失效模式 | [topic-map.md](references/topic-map.md) |
| G2 原创几何配图 | 用几何元素把概念关系画出来，不依赖截帧与第三方图 | 缺字、越界、文字互压、画布尺寸不统一 | [figure-pipeline.md](references/figure-pipeline.md) |
| G3 科学口径复核 | 揪出读起来顺、技术上错的表述 | 结论无法附带成立前提写出 | [scientific-audit.md](references/scientific-audit.md) |
| G4 批量图文验收 | 保证图、图注、正文与源稿一致 | 任一检查未通过；不以保存成功代替验收 | [batch-delivery.md](references/batch-delivery.md) |

## 四道门禁的流程

```text
选题四问 → 六角色配图 → 概念混淆对复核 → Markdown + %%IMG%% → DOCX → 对抗性验收 → 验收回执
   G1           G2              G3                    G4
```

每一步都有可检查的中间结果。详细规则放在 `references/`，`SKILL.md` 只保留触发、路由和不可协商的门禁——这是 [Skill Atelier](https://sushuqiong.github.io/agent-skills-showcase/) 的统一质量基线。

## 与已有写作 Skill 的分工

| 需求 | 用哪个 |
| --- | --- |
| 把材料 / 论文 / 链接写成一篇；核查时效性说法；清除隐私信息 | `ai-knowledge-writing-skill` |
| 一批有深度的选题 + 原创配图 + 图文 Word | 本 skill |
| 多篇但不配图 | `ai-knowledge-writing-skill` + 本包 `topic-map.md` |
| 只查一段统计表述 | 本包 `scientific-audit.md` |

本包**刻意不重复**：七步写作流程、五功能工作台、来源核验与证据分级、隐私复核、任务选择器、`concept-explainer` recipe，以及 JSON schema 的无图 `render_docx.py` 路线。完整对照见 [boundary-with-writing-skill.md](references/boundary-with-writing-skill.md)。唯一真实交叠是 DOCX 交付：已有 skill 渲染无图 JSON，本包渲染带 `%%IMG%%` 占位的 Markdown 并检查图片顺序与显示尺寸；只要无图 Word，请用已有 skill。

## 八个已交付案例

`examples/articles/` 收录 8 篇复核后的 Markdown 源稿，`assets/cases/` 是每篇一张原创几何图缩略图。

| 组 | 家族 | 失效模式 | 关键概念 |
| --- | --- | --- | --- |
| A | 条件化 | 对共同结果做条件化打开非因果路径 | 对撞变量、Berkson 偏倚、M-bias |
| B | 抽样单位 | 观测值并不独立 | 伪重复、ICC、有效样本量 |
| C | 数据几何 | 分量被常数和约束 | 组成型数据、闭合效应、CLR |
| D | 数据划分 | 信息跨过训练/测试边界 | 批次效应、数据泄漏、GroupKFold |
| E | 评价 | 区分度不等于可用性 | 净获益、阈值概率、校准 |
| F | 时间到事件 | 删失不等于事件未发生 | 竞争风险、CIF、永生时间偏倚 |
| G | 选择性报告 | 首个显著效应被高估 | 赢家诅咒、Beavis 效应、收缩 |
| H | 测量 | 自变量误差压平斜率 | 回归稀释、衰减因子、重复测量 |

它们是格式范例，不是可照抄的选题清单。新批次仍需跑 G1 新颖性检验。

## 本地工具

确定性、离线、不联网、不调用模型。

```text
python scripts/check_figures.py --dir assets/cases
python scripts/figure_canvas.py figs/example.png
node scripts/build_docx_img.js examples/articles/A.md dist/A.docx <六张 PNG>
python scripts/verify_docx_batch.py --md examples/articles/A.md --docx dist/A.docx --figs <六张 PNG>
python scripts/validate_package.py
python -m unittest discover -s tests -v
```

配图需 Python 3 + Pillow + matplotlib；带图 DOCX 需 Node.js + `docx`。Skill 指令本身不需要任何依赖。

## 验证与边界

- 自动检查：包结构、链接、案例数、图片格式与尺寸一致性、DOCX 图文一致性、单元测试。
- 人工评测：`evals/cases.json` 的 12 条行为案例与 [rubric.md](evals/rubric.md)，不是自动测试。
- 未运行就不写「通过」；验收回执同时写明检查范围与未覆盖项（视觉美观、阅读理解、来源事实均未由脚本检查）。
- 新颖性是相对常见入门材料的判断，不是文献新颖性检索。
- 仓库无后端、无遥测、无自动上传；脚本只在本地读写文件。

## 许可证

代码与文档采用 [MIT](LICENSE)；原创示意配图与范例文本采用 CC BY 4.0，见 [ASSET-NOTICE.md](ASSET-NOTICE.md)。隐私说明见 [SECURITY.md](SECURITY.md)，变更见 [CHANGELOG.md](CHANGELOG.md)，贡献见 [CONTRIBUTING.md](CONTRIBUTING.md)。
