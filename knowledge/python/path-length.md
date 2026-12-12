---
layout: note
label: 计算轨迹长度
title: 用 Python 计算一段轨迹的长度
topic: python
updated: "2026-12-12"
summary: 用 zip 和 hypot 累加相邻坐标点之间的平面距离。
---

从 (0, 0) 出发，经过 (3, 4)，再走到 (6, 4)。直接连起点和终点只能得到约 7.21 米，而沿折线走了 8 米。计算轨迹长度的关键是保留中间的转折。

## 让相邻的点配对

下面的函数接收按时间排好序的二维坐标列表。两个轴的单位都是米。

```python
from math import hypot

def path_length(points):
    total = 0.0
    pairs = zip(points, points[1:])
    for (x1, y1), (x2, y2) in pairs:
        total += hypot(x2 - x1, y2 - y1)
    return total

track = [(0, 0), (3, 4), (6, 4)]
print(path_length(track))  # 8.0
```

`points[1:]` 从第二个点开始。把原列表和这个切片交给 `zip`，就得到了第一段和第二段的端点。第一段长 5 米，第二段长 3 米。

## 用边界情况检查结果

```python
assert path_length([]) == 0
assert path_length([(2, 3)]) == 0
assert path_length([(2, 3), (2, 3)]) == 0
assert path_length(track[::-1]) == 8
```

反向走同一条折线，长度应当保持不变。若发现长度突然增大，可以先按段打印距离，定位异常跳点或时间顺序错误。

如果输入来自 GPS，先确认[坐标单位]({{ '/knowledge/gis/coordinate-systems/' | relative_url }})。直接将经纬度代入这个函数，得到的数值不能当作米。
