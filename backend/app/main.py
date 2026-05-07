import html as _html

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse

from .crud import (
    create_page,
    create_site,
    delete_page,
    delete_site,
    get_page,
    get_pages_for_site,
    get_site,
    get_sites,
    update_page,
    update_site,
)
from .storage import ensure_data_store
from .schemas import PageCreate, PageRead, PageUpdate, SiteCreate, SiteRead, SiteUpdate


def _render_block(block: dict) -> str:
    btype = block.get("type", "")
    if btype == "heading":
        return f"<h1>{_html.escape(block.get('content', ''))}</h1>"
    if btype == "text":
        return f"<p>{_html.escape(block.get('content', '')).replace(chr(10), '<br>')}</p>"
    if btype == "image":
        src = _html.escape(block.get("src", ""))
        alt = _html.escape(block.get("alt", ""))
        return f'<img src="{src}" alt="{alt}">'
    if btype == "button":
        content = _html.escape(block.get("content", "Click me"))
        href = _html.escape(block.get("href", "#"))
        return f'<a href="{href}" class="btn">{content}</a>'
    return f"<div>{_html.escape(str(block.get('content', '')))}</div>"


def _build_site_html(site: dict, pages: list, current_page: dict) -> str:
    site_name = _html.escape(site.get("name", "Untitled Site"))
    page_title = _html.escape(current_page.get("title", "Untitled Page"))
    site_id = site["id"]

    nav_links = "".join(
        f'<a href="/sites/{site_id}/pages/{p["id"]}/render" '
        f'class="nav-link{"  active" if p["id"] == current_page["id"] else ""}">'
        f'{_html.escape(p.get("title", "Page"))}</a>'
        for p in pages
    )

    blocks_html = "".join(_render_block(b) for b in current_page.get("blocks", []))
    if not blocks_html:
        blocks_html = "<p><em>This page has no content yet.</em></p>"

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{page_title} — {site_name}</title>
  <style>
    *, *::before, *::after {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{ font-family: system-ui, sans-serif; background: #fff; color: #111; line-height: 1.6; }}
    nav {{ background: #1a1a2e; padding: 1rem 2rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }}
    .site-name {{ color: #fff; font-weight: 700; font-size: 1.1rem; margin-right: auto; text-decoration: none; }}
    .nav-link {{ color: #ccc; text-decoration: none; padding: .4rem .8rem; border-radius: 4px; }}
    .nav-link:hover, .nav-link.active {{ background: #e94560; color: #fff; }}
    main {{ max-width: 860px; margin: 2.5rem auto; padding: 0 1.5rem; }}
    h1 {{ font-size: 2rem; font-weight: 700; margin-bottom: 1rem; }}
    p {{ margin-bottom: 1rem; color: #333; }}
    img {{ display: block; max-width: 100%; margin-bottom: 1.5rem; border-radius: 6px; }}
    .btn {{ display: inline-block; background: #e94560; color: #fff; padding: .6rem 1.4rem;
            border-radius: 4px; text-decoration: none; margin-bottom: 1rem; font-weight: 600; }}
    .btn:hover {{ background: #c73652; }}
  </style>
</head>
<body>
  <nav>
    <a href="/sites/{site_id}/render" class="site-name">{site_name}</a>
    {nav_links}
  </nav>
  <main>
    {blocks_html}
  </main>
</body>
</html>"""

app = FastAPI(title="Site Builder Admin API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    ensure_data_store()


@app.get("/sites", response_model=list[SiteRead])
def api_get_sites() -> list[SiteRead]:
    return get_sites()


@app.post("/sites", response_model=SiteRead)
def api_create_site(site_in: SiteCreate) -> SiteRead:
    return create_site(site_in)


@app.get("/sites/{site_id}", response_model=SiteRead)
def api_get_site(site_id: int) -> SiteRead:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    return site


@app.put("/sites/{site_id}", response_model=SiteRead)
def api_update_site(site_id: int, site_in: SiteUpdate) -> SiteRead:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    return update_site(site_id, site_in)


@app.delete("/sites/{site_id}")
def api_delete_site(site_id: int) -> dict:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    delete_site(site_id)
    return {"success": True}


@app.get("/sites/{site_id}/pages", response_model=list[PageRead])
def api_get_pages_for_site(site_id: int) -> list[PageRead]:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    return get_pages_for_site(site_id)


@app.post("/sites/{site_id}/pages", response_model=PageRead)
def api_create_page(site_id: int, page_in: PageCreate) -> PageRead:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    return create_page(site_id, page_in)


@app.get("/pages/{page_id}", response_model=PageRead)
def api_get_page(page_id: int) -> PageRead:
    page = get_page(page_id)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    return page


@app.put("/pages/{page_id}", response_model=PageRead)
def api_update_page(page_id: int, page_in: PageUpdate) -> PageRead:
    page = get_page(page_id)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    return update_page(page_id, page_in)


@app.delete("/pages/{page_id}")
def api_delete_page(page_id: int) -> dict:
    page = get_page(page_id)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    delete_page(page_id)
    return {"success": True}


@app.get("/sites/{site_id}/render", response_class=HTMLResponse)
def api_render_site(site_id: int) -> HTMLResponse:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    pages = get_pages_for_site(site_id)
    if not pages:
        name = _html.escape(site.get("name", "Untitled Site"))
        return HTMLResponse(
            f"<!DOCTYPE html><html><head><meta charset='UTF-8'><title>{name}</title></head>"
            f"<body style='font-family:system-ui;padding:2rem'>"
            f"<h1>{name}</h1><p>No pages have been created yet.</p></body></html>"
        )
    return HTMLResponse(_build_site_html(site, pages, pages[0]))


@app.get("/sites/{site_id}/pages/{page_id}/render", response_class=HTMLResponse)
def api_render_page(site_id: int, page_id: int) -> HTMLResponse:
    site = get_site(site_id)
    if not site:
        raise HTTPException(status_code=404, detail="Site not found")
    page = get_page(page_id)
    if not page or page.get("site_id") != site_id:
        raise HTTPException(status_code=404, detail="Page not found")
    pages = get_pages_for_site(site_id)
    return HTMLResponse(_build_site_html(site, pages, page))
