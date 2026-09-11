"""Check the actual Jekyll output for URL, indexing, and resource regressions."""
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.elements = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))


root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site")
home = Page((root / "index.html").read_text())
canonical = [a["href"] for t, a in home.elements if t == "link" and a.get("rel") == "canonical"]
assert canonical == ["https://www.mubuky.com/"], canonical
meta = {a.get("name") or a.get("property"): a.get("content") for t, a in home.elements if t == "meta"}
assert meta["og:url"] == canonical[0]
assert meta["description"] and meta["og:description"] == meta["description"]
assert meta["og:image"].startswith("https://www.mubuky.com/")
assert (root / urlsplit(meta["og:image"]).path.lstrip("/")).is_file()

urls = [e.text for e in ET.parse(root / "sitemap.xml").iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
assert canonical[0] in urls, urls
assert all(u.startswith("https://www.mubuky.com/") and "/includes/" not in u for u in urls), urls
assert not (root / "_pages" / "includes").exists()
assert not (root / "_includes").exists()
assert not (root / "scripts").exists()
assert "https://www.mubuky.com/sitemap.xml" in (root / "robots.txt").read_text()

for tag, attrs in home.elements:
    resource = attrs.get("src") if tag in {"script", "img"} else attrs.get("href") if tag == "link" and attrs.get("rel") != "canonical" else None
    if not resource:
        continue
    assert "mathjax" not in resource.lower(), resource
    parts = urlsplit(resource)
    if not parts.netloc or parts.netloc == "www.mubuky.com":
        assert (root / unquote(parts.path).lstrip("/")).is_file(), resource

print(f"Validated homepage metadata, {len(urls)} sitemap URL(s), and local assets.")
