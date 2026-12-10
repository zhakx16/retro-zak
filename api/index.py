from http.server import BaseHTTPRequestHandler

PAGE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#10091a">
  <meta name="description" content="Zak Lord — a first-person purple-lit retro gaming room.">
  <title>Zak Lord — Insert Disc</title>
</head>
<body>
  <noscript>This experience needs JavaScript enabled.</noscript>
  <script src="/app.js" defer></script>
  <script src="/intro.js" defer></script>
</body>
</html>
"""

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = PAGE.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        pass
