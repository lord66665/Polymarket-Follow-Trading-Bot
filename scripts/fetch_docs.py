#!/usr/bin/env python3
"""Simple crawler that mirrors Polymarket docs into Markdown files."""

import argparse
import os
import re
import sys
from collections import deque
from typing import Deque, Set
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

try:
    from markdownify import markdownify as to_markdown
except ImportError:  # fallback to plain text extraction

    def to_markdown(html: str) -> str:
        soup = BeautifulSoup(html, 'html.parser')
        return soup.get_text('\n')


def sanitize_filename(url_path: str) -> str:
    slug = url_path.strip('/') or 'index'
    slug = re.sub(r"[^a-zA-Z0-9_-]", "_", slug)
    return f"{slug}.md"


def extract_links(base_netloc: str, scope_prefix: str, soup: BeautifulSoup, current_url: str) -> Set[str]:
    links: Set[str] = set()
    for tag in soup.find_all('a', href=True):
        href = urljoin(current_url, tag['href'])
        parsed = urlparse(href)
        if parsed.scheme not in {'http', 'https'}:
            continue
        if parsed.netloc != base_netloc:
            continue
        if scope_prefix and not parsed.path.startswith(scope_prefix):
            continue
        normalized = parsed._replace(fragment='').geturl()
        links.add(normalized)
    return links


def save_markdown(output_dir: Path, url: str, soup: BeautifulSoup, html_text: str) -> None:
    title = soup.title.string.strip() if soup.title and soup.title.string else url
    main = soup.find('main') or soup.find('article') or soup.body
    html_content = main.decode_contents() if main else html_text
    markdown = f"# {title}\n\n" + to_markdown(html_content)
    filename = sanitize_filename(urlparse(url).path)
    target_path = output_dir / filename
    target_path.write_text(markdown, encoding='utf-8')
    print(f"Saved {url} -> {target_path}")


def crawl_docs(base_url: str, output_dir: Path, max_pages: int = 100, scope_prefix: str = '/') -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    parsed_base = urlparse(base_url)
    scope_prefix = scope_prefix.rstrip('/') or '/'
    queue: Deque[str] = deque([base_url])
    visited: Set[str] = set()

    session = requests.Session()
    session.headers.update({'User-Agent': 'docs-mirror/1.0'})

    while queue and len(visited) < max_pages:
        url = queue.popleft()
        if url in visited:
            continue
        try:
            resp = session.get(url, timeout=20)
            resp.raise_for_status()
        except requests.RequestException as exc:
            print(f"Failed to fetch {url}: {exc}", file=sys.stderr)
            visited.add(url)
            continue

        soup = BeautifulSoup(resp.text, 'html.parser')
        save_markdown(output_dir, url, soup, resp.text)
        visited.add(url)

        for link in extract_links(parsed_base.netloc, scope_prefix, soup, url):
            if link not in visited and len(visited) + len(queue) < max_pages:
                queue.append(link)


def main() -> None:
    parser = argparse.ArgumentParser(description='Mirror Polymarket docs into Markdown files.')
    parser.add_argument('--url', default='https://docs.polymarket.com/quickstart/introduction/main', help='Docs entry URL')
    parser.add_argument('--out', default='docs', help='Output directory for Markdown files')
    parser.add_argument('--max-pages', type=int, default=200, help='Maximum number of pages to crawl')
    parser.add_argument('--scope-prefix', default='/', help='Restrict crawling to URLs whose path starts with this prefix')
    args = parser.parse_args()

    output_dir = Path(args.out)
    crawl_docs(args.url, output_dir, max_pages=args.max_pages, scope_prefix=args.scope_prefix)


if __name__ == '__main__':
    main()
