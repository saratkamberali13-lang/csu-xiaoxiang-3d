"""Preview the 03 movement interface against a copy of the team build, without editing runtime or 02."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CACHE = ROOT / '.csucache'
ENTRY = '02-story-gameplay/roam-src/game.js'
PATCH = HERE / 'integration/game.patch'
DATA = ('yuelu.js', 'xiaoxiang.js', 'lunan.js')


def check_data():
    for name in DATA:
        f = ROOT / 'runtime/data' / name
        if not f.is_file() or f.stat().st_size < 1_000_000:
            raise SystemExit('缺少地图数据，请先按仓库 README 初始化 assets-v2。')


def copy_inputs(stage):
    for part in ('01-world-modeling', '02-story-gameplay', '03-physics-ai', '04-ui-av'):
        shutil.copytree(ROOT/part/'roam-src', stage/part/'roam-src')
    shutil.copytree(ROOT/'05-core-qa/scripts', stage/'05-core-qa/scripts', ignore=shutil.ignore_patterns('__pycache__'))
    shutil.copy2(ROOT/'05-core-qa/campus-scope.json', stage/'05-core-qa')
    shutil.copytree(ROOT/'runtime', stage/'runtime')
    for name in ('package.json', 'package-lock.json'):
        shutil.copy2(ROOT/name, stage/name)


def test():
    # Use separate processes so the scene loader and storage fixtures never leak.
    cases = sorted(p for p in (HERE/'tests').glob('*.mjs')
                   if p.name not in {'partition-loader.mjs', 'law-world.mjs'})
    return subprocess.call(['node', '--import', './03-physics-ai/tests/partition-loader.mjs',
                            '--test', '--test-concurrency=1', *map(str, cases)], cwd=ROOT)


def build():
    CACHE.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=CACHE, prefix='physics-') as tmp:
        stage = Path(tmp)
        copy_inputs(stage)
        # Do not touch the checkout. Check the patch against the exact staged source.
        if 'gta.motion.step(' not in (stage / ENTRY).read_text(encoding='utf-8'):
            files = [line for line in PATCH.read_text(encoding='utf-8').splitlines() if line.startswith(('--- ', '+++ '))]
            if files != ['--- a/' + ENTRY, '+++ b/' + ENTRY]:
                raise SystemExit('接线补丁必须只涉及游戏入口。')
            cmd = ['git', 'apply', '--directory=' + stage.relative_to(ROOT).as_posix()]
            subprocess.run([*cmd, '--check', str(PATCH)], cwd=ROOT, check=True)
            subprocess.run([*cmd, str(PATCH)], cwd=ROOT, check=True)
        subprocess.run(['node', '05-core-qa/scripts/build.cjs'], cwd=stage, check=True)
        subprocess.run([sys.executable, '-X', 'utf8', '05-core-qa/scripts/verify_partitions.py'], cwd=stage, check=True)
        target = CACHE/'physics-preview'
        target.mkdir(exist_ok=True)
        # Copy only team runtime files plus the two compiled outputs, never .git or build caches.
        shutil.copytree(stage/'runtime', target/'runtime', dirs_exist_ok=True)
        print('Preview:', target/'runtime', flush=True)
        return target


class PreviewHandler(SimpleHTTPRequestHandler):
    # An idle browser preconnection must never block a second tab or map script.
    timeout = 30

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_request(self, code='-', size='-'):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
            pass  # The tab closed or reloaded partway through a large map.


def serve(preview, port):
    handler = partial(PreviewHandler, directory=str(preview/'runtime'))
    with ThreadingHTTPServer(('127.0.0.1', port), handler) as server:
        print(f'http://127.0.0.1:{server.server_port}/', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--port', type=int, default=18937)
    mode = args.add_mutually_exclusive_group()
    mode.add_argument('--build-only', action='store_true')
    mode.add_argument('--test', action='store_true')
    opts = args.parse_args()
    check_data()
    if opts.test:
        raise SystemExit(test())
    preview = build()
    if not opts.build_only:
        serve(preview, opts.port)


if __name__ == '__main__':
    main()
