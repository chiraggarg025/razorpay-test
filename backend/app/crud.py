from typing import Any, List, Optional

from .schemas import PageCreate, PageUpdate, SiteCreate, SiteUpdate
from .storage import load_data, save_data


def _find_site(data: dict[str, Any], site_id: int) -> Optional[dict[str, Any]]:
    return next((site for site in data["sites"] if site["id"] == site_id), None)


def _find_page(data: dict[str, Any], page_id: int) -> Optional[dict[str, Any]]:
    return next((page for page in data["pages"] if page["id"] == page_id), None)


def create_site(site_in: SiteCreate) -> dict[str, Any]:
    data = load_data()
    site = {
        "id": data["next_site_id"],
        "name": site_in.name,
        "description": site_in.description,
        "pages": [],
    }
    data["next_site_id"] += 1
    data["sites"].append(site)
    save_data(data)
    return site


def get_sites() -> List[dict[str, Any]]:
    data = load_data()
    return data["sites"]


def get_site(site_id: int) -> Optional[dict[str, Any]]:
    data = load_data()
    return _find_site(data, site_id)


def update_site(site_id: int, site_in: SiteUpdate) -> dict[str, Any]:
    data = load_data()
    site = _find_site(data, site_id)
    if not site:
        raise ValueError("Site not found")
    update_data = site_in.model_dump(exclude_unset=True)
    site.update(update_data)
    save_data(data)
    return site


def delete_site(site_id: int) -> None:
    data = load_data()
    data["sites"] = [site for site in data["sites"] if site["id"] != site_id]
    data["pages"] = [page for page in data["pages"] if page["site_id"] != site_id]
    save_data(data)


def create_page(site_id: int, page_in: PageCreate) -> dict[str, Any]:
    data = load_data()
    site = _find_site(data, site_id)
    if not site:
        raise ValueError("Site not found")
    page = {
        "id": data["next_page_id"],
        "site_id": site_id,
        "title": page_in.title,
        "path": page_in.path,
        "blocks": page_in.blocks,
    }
    data["next_page_id"] += 1
    data["pages"].append(page)
    site.setdefault("pages", []).append(page["id"])
    save_data(data)
    return page


def get_pages_for_site(site_id: int) -> List[dict[str, Any]]:
    data = load_data()
    return [page for page in data["pages"] if page["site_id"] == site_id]


def get_page(page_id: int) -> Optional[dict[str, Any]]:
    data = load_data()
    return _find_page(data, page_id)


def update_page(page_id: int, page_in: PageUpdate) -> dict[str, Any]:
    data = load_data()
    page = _find_page(data, page_id)
    if not page:
        raise ValueError("Page not found")
    update_data = page_in.model_dump(exclude_unset=True)
    page.update(update_data)
    save_data(data)
    return page


def delete_page(page_id: int) -> None:
    data = load_data()
    data["pages"] = [page for page in data["pages"] if page["id"] != page_id]
    for site in data["sites"]:
        if page_id in site.get("pages", []):
            site["pages"] = [pid for pid in site.get("pages", []) if pid != page_id]
    save_data(data)
