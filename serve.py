#!/usr/bin/env python3
"""
Turath Palestine - Lightweight static file server.
Zero dependencies (Python 3 standard library only).

Usage:
    python serve.py              # serves on http://localhost:8000
    python serve.py 8080         # custom port
    python serve.py 8080 0.0.0.0 # custom port + bind to all interfaces (LAN/server)

Designed for shared servers hosting many projects: no virtualenv, no packages,
no node_modules - just one file.
"""

import sys
import os
import posixpath
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial


class TurathHandler(SimpleHTTPRequestHandler):
    """Serves the site with correct MIME types and a clean directory root."""

    # Ensure modern MIME types are sent (e.g. JS modules, SVG).
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
    }

    def log_message(self, format, *args):
        # Concise single-line log: METHOD PATH -> CODE
        sys.stderr.write(
            "%s - %s\n" % (self.address_string(), format % args)
        )


def main():
    port = 8000
    host = "127.0.0.1"

    if len(sys.argv) >= 2:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("Invalid port: %s" % sys.argv[1])
            sys.exit(1)
    if len(sys.argv) >= 3:
        host = sys.argv[2]

    # Always serve from this script's own directory (the project root),
    # regardless of where the command is invoked from.
    project_root = os.path.dirname(os.path.abspath(__file__))
    os.chdir(project_root)

    handler = partial(TurathHandler, directory=project_root)

    server = ThreadingHTTPServer((host, port), handler)
    url = "http://%s:%d/" % ("localhost" if host in ("127.0.0.1", "0.0.0.0") else host, port)

    print("=" * 52)
    print("  Turath Palestine - static server")
    print("  Root : %s" % project_root)
    print("  URL  : %s" % url)
    print("  Stop : Ctrl+C")
    if host == "0.0.0.0":
        print("  (bound to all interfaces - reachable from LAN)")
    print("=" * 52)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down.")
        server.shutdown()


if __name__ == "__main__":
    main()
