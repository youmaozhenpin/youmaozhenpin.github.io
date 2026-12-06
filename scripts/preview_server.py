#!/usr/bin/env python3
"""本地预览 dist：把找不到的路径回落到 index.html，模拟线上单页应用行为。

用法：python3 scripts/preview_server.py [端口] [目录]
"""

import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5181
ROOT = sys.argv[2] if len(sys.argv) > 2 else "dist"


class SpaHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.abspath(ROOT), **kwargs)

    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and "." not in os.path.basename(path):
            self.path = "/index.html"
        return super().do_GET()

    def do_HEAD(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and "." not in os.path.basename(path):
            self.path = "/index.html"
        return super().do_HEAD()

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), SpaHandler)
    print(f"预览地址：http://127.0.0.1:{PORT}/  （目录：{os.path.abspath(ROOT)}）")
    server.serve_forever()