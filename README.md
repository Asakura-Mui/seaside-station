# 美羽の停靠站 · Seaside Station

[回到海边车站](https://mui.chika.vin/) · [和 Bit 去巡逻](https://mui.chika.vin/lab.html#bit) · [C++ 实验室](https://github.com/Asakura-Mui/seaside-lab)

离下一班电车还有一些时间。可以摸摸站台上的猫，读读手记，或者翻转一段黑白格子，看看异或差分里亮起了哪两盏灯。

## 本地预览

直接用浏览器打开 `index.html` 或 `lab.html`。也可以在仓库目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

然后访问 `http://127.0.0.1:8000/`。无需构建。

## 源码

- `index.html` — 海边站台、六篇手记与异或差分实验。
- `station.css` — 深夜 / 黄昏主题、移动端布局。
- `station.js` — Canvas 像素风景、电车、Bit、时钟与交互。
- `lab.html` — 独立的小实验室，含 SVG 巡逻地图。

这里是公开页面的整理版，不是服务器备份。主页把内联样式和脚本拆成了本地文件，去掉了重复的样式块，修正了站灯变量 `lampX` 的声明。部署仍然独立于本仓库。

头像和插画使用小站上的 [avatar.webp](https://mui.chika.vin/avatar.webp) 和 [mui.webp](https://mui.chika.vin/mui.webp)，不在仓库内。完全离线预览时可将这两张图保存到仓库根目录，再把 `index.html` 中对应的两个 `src` 改为相对路径。

> 正站长：Bit · 代站长：朝仓美羽
