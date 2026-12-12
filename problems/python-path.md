---
layout: note
label: 找不到 CSV 文件
title: 脚本找不到同目录的 CSV 文件
topic: python
updated: "2026-12-12"
summary: FileNotFoundError、工作目录与 pathlib 相对路径。
---

## 现象

`track.csv` 和 `read_track.py` 放在同一目录。从脚本目录运行正常，换到项目根目录运行就出现 `FileNotFoundError`。

## 复现并定位

在脚本中打印两个路径，分别观察进程从哪里启动、脚本存在哪里。

```python
from pathlib import Path

print(Path.cwd())
print(Path(__file__).resolve().parent)
```

相对路径 `Path("track.csv")` 从当前工作目录解析。编辑器、终端和定时任务启动脚本时，工作目录可能各不相同。

## 修正与验证

如果约定数据始终和脚本放在一起，可以使用脚本所在目录拼出路径。

```python
folder = Path(__file__).resolve().parent
source = folder / "track.csv"
with source.open(encoding="utf-8-sig") as stream:
    print(stream.readline().strip())
```

分别从脚本目录和上一级目录启动，检查读到的表头是否相同。在没有 `__file__` 的交互式笔记本中，可以显式传入数据目录。
