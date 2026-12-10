#!/usr/bin/env python3
"""Local static demonstration server. No reporting endpoint; no request-body processing."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import os

SITE_ROOT=Path(__file__).resolve().parent.parent
PAGES={'index.html','report.html','confirmation.html','follow-up.html','explore.html','story.html','safety.html'}
CSP="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'"
class CampusShieldHandler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(SITE_ROOT),**kwargs)
    def log_message(self,*args):
        pass
    def version_string(self):
        return 'CampusShield-Local'
    def end_headers(self):
        for k,v in {'Content-Security-Policy':CSP,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Cache-Control':'no-store','Permissions-Policy':'geolocation=(), microphone=(), camera=()'}.items():
            self.send_header(k,v)
        super().end_headers()
    def _allowed(self):
        raw=unquote(urlsplit(self.path).path)
        if raw=='/':return True
        parts=Path(raw.lstrip('/')).parts
        if not parts or any(p.startswith('.') or p=='..' for p in parts) or '\\' in raw:return False
        relative=raw.lstrip('/')
        target=(SITE_ROOT/relative).resolve()
        if SITE_ROOT not in target.parents or not target.is_file() or target.is_symlink():return False
        return relative in PAGES or (relative.startswith('assets/') and target.suffix.lower() in {'.css','.mjs','.woff2','.png','.txt'})
    def do_GET(self):
        if not self._allowed():self.send_error(404);return
        super().do_GET()
    def do_HEAD(self):
        if not self._allowed():self.send_error(404);return
        super().do_HEAD()
    def do_POST(self):
        self.send_error(405,'Reporting endpoints are disabled in this demonstration')
    do_PUT=do_POST
    do_PATCH=do_POST
    do_DELETE=do_POST

def main():
    host=os.environ.get('CAMPUSSHIELD_HOST','127.0.0.1')
    port=int(os.environ.get('CAMPUSSHIELD_PORT','8806'))
    server=ThreadingHTTPServer((host,port),CampusShieldHandler)
    print(f'CampusShield local demonstration: http://{host}:{port}',flush=True)
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
if __name__=='__main__':main()
