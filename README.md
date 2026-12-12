# 雨夜疾驰 · RAINLINE

[在 GitHub Pages 上驾驶](https://jassy930.github.io/i9-rain/)

用理想 i9、L7 或 L9 游览 3.96 公里的虚构浦江环线。车库可拖动环视，选择小雨、中雨或暴雨。右上角可以打开声音。

- **NOA 观景**开启后，车外小蓝灯常亮，车辆沿蓝色引导线自动起步、转向和减速，跑完一圈继续巡航。点暂停可返回车库。观景不计入成绩。
- **开始驾驶**进入单圈计时赛。起步开始计时，撞击护栏罚 2 秒，重置车身罚 3 秒。当前浏览器按车型和雨量分别保存最佳用时。

| 操作 | 键盘 |
| --- | --- |
| 起步、加速 | W 或 ↑ |
| 制动、停稳后倒车 | S 或 ↓ |
| 转向 | A / D 或 ← / → |
| 手刹 | 空格 |
| 跟车、低机位、引擎盖、车头跟拍（仅 NOA） | C |
| 重置车身 | R |
| 暂停和继续 | Esc |

手机支持多点触控。手动驾驶时，拿稳手机，点「体感」并允许浏览器访问运动与方向。以当前握姿为中心，左右倾斜手机转向，长按加速或刹车。暂停后继续会重新校准，再点「体感」可关闭。传感器数据只在本机处理。未授权或没有传感器时可用屏幕方向键。

需要启用 WebGL 2，体感转向需要安全上下文，建议直接用 Safari 打开上方的 HTTPS 链接。运行时所有资源由本站提供。

## 本地开发

使用 Bun 安装依赖、测试并构建。用任意静态 HTTP 服务器打开 `docs/`。GitHub Pages 从 `main` 的 `/docs` 发布。

```sh
bun install --frozen-lockfile
bun test
bun run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

## 模拟范围和素材

游戏以每秒 120 步计算平面双轮模型，前后轴分别计算轮胎侧偏、载荷转移和摩擦圆。车身俯仰和侧倾由加速度驱动。车轮位置来自模型，质量、动力、路面附着和碰撞参数是游戏设定，未做实车标定。游戏成绩和制动距离仅供娱乐。

- 车辆模型来自本地理想 App 车型资源的 GLB 导出，网页版本经过减面、材质调整、轮组分离和压缩。车型、标识和模型权利归相关权利人。本游戏为非官方作品。
- 外滩夜景和云层来自 Greg Zaal 的 [Shanghai Bund](https://polyhaven.com/a/shanghai_bund) 和 [Approaching Storm](https://polyhaven.com/a/approaching_storm)。路面纹理来自 Rob Tuytel 的 [Asphalt 02](https://polyhaven.com/a/asphalt_02)。均按 [Poly Haven CC0](https://polyhaven.com/license) 使用。
- Three.js、Meshoptimizer 解码器、Russo One 和 Noto Sans SC 的授权见 [licenses.txt](docs/licenses.txt)。
