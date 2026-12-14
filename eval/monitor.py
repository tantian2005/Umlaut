"""Log every file open under the watched trees (inotify), for the leakage audit.
   python3 eval/monitor.py <logfile> <dir> [<dir> ...]"""
import os, sys, time
from inotify_simple import INotify, flags
log = open(sys.argv[1], 'a', buffering=1)
ino = INotify(); wd = {}
SKIP = {'.git', 'node_modules', '__pycache__'}
def add(root):
    for d, subs, _ in os.walk(root):
        subs[:] = [s for s in subs if s not in SKIP]
        try: wd[ino.add_watch(d, flags.OPEN | flags.CREATE | flags.ISDIR)] = d
        except OSError: pass
for r in sys.argv[2:]: add(r)
while True:
    for ev in ino.read(timeout=1000):
        base = wd.get(ev.wd)
        if base is None: continue
        p = os.path.join(base, ev.name) if ev.name else base
        if ev.mask & flags.CREATE and ev.mask & flags.ISDIR: add(p); continue
        if ev.mask & flags.OPEN:
            log.write('%.3f\t%s%s\n' % (time.time(), p, '/' if ev.mask & flags.ISDIR else ''))
