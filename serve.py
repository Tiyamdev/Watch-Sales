#!/usr/bin/env python3
"""Local server: python serve.py [port]"""
import http.server,socketserver,sys,webbrowser,os
port=int(sys.argv[1]) if len(sys.argv)>1 else 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.webp':'image/webp','.js':'text/javascript'}
socketserver.TCPServer.allow_reuse_address=True
with socketserver.TCPServer(('',port),H) as s:
    url=f'http://localhost:{port}';print(url);webbrowser.open(url);s.serve_forever()
