"""Checks every link on the site: the ones written out, and each project's repository."""
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# LinkedIn answers scripts with an error; the font hosts have no page at their root
SKIP = ("https://www.linkedin.com/", "https://fonts.googleapis.com", "https://fonts.gstatic.com")


def links():
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    script = (ROOT / "assets/script.js").read_text(encoding="utf-8")
    found = set(re.findall(r'(?:href|src|content)="(https://[^"]+)"', page))
    found |= set(re.findall(r'(?:demo|site): "(https://[^"]+)"', script))
    for repo, rest in re.findall(r'repo: "([^"]+)",(.*(?:\n.*)?)', script):
        if "private: true" not in rest:
            found.add(f"https://github.com/KNCn23/{repo}")
    return sorted(url for url in found if not url.startswith(SKIP))


def problem(url):
    """None when the page opens, otherwise what went wrong. Tries three times."""
    for attempt in range(3):
        if attempt:
            time.sleep(5)
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link check)"})
            with urllib.request.urlopen(request, timeout=20):
                return None
        except urllib.error.HTTPError as error:
            result = f"HTTP {error.code}"
        except OSError as error:
            result = str(error)
    return result


def main():
    urls = links()
    broken = [(url, why) for url in urls if (why := problem(url))]
    for url, why in broken:
        print(f"broken: {url} ({why})")
    print(f"{len(urls) - len(broken)} of {len(urls)} links work")
    return 1 if broken else 0


if __name__ == "__main__":
    sys.exit(main())
