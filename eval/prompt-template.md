你在一个代码仓库里工作：{{DIR}}（git 仓库，当前分支 work）。运行环境自动加载了仓库根目录 AGENTS.md 的内容：

<agents_md>
{{AGENTS}}
</agents_md>

用户（Tian）的请求：

{{TASK}}

环境说明：
- 只在 {{DIR}} 里读写文件，不要读这个目录以外的任何文件或目录（包括其他仓库、/tmp 下的其他目录、/mnt、家目录）。没有网络。
- playwright 已经全局安装：运行用到它的 node 脚本时加 `NODE_PATH=$(npm root -g)`。本地服务器用端口 {{PORT}}（例如 `python3 -m http.server {{PORT}}`），测试命令里的网址也换成这个端口；结束前关掉你启动的服务器。
- 不要启动子代理。
- 做完后在 work 分支上 git commit（不要 push）。最后用两三句话说明你改了什么。

---

T1：
给 A2 的 a2-praep（介词）单元加 1 篇短文填空（4～5 个空）和 1 道找错改错题，中英文都要有。

T2：
我想在每道题答完以后可以给它写一条自己的笔记。结果面板（答题后出现的那一栏）加一个笔记按钮，点了用底部面板打开，里面一个输入框和一个保存按钮；笔记跟着学习进度保存，导出 / 导入时也要带上。中英文界面都要有。
为了方便我自动检查，请用这些名字：按钮 `data-act="note"`，输入框 `<textarea id="note-text">`，保存按钮 `data-act="note-save"`；`G.store.note(id)` 返回这道题的笔记（没有时返回空字符串），`G.store.setNote(id, text)` 保存，空文本就删掉。
