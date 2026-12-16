"""Verify the downloadable files in the static build with an independent PDF reader."""

import json
from pathlib import Path

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
PROFILE = json.loads((ROOT / "src/data/profile.json").read_text(encoding="utf-8"))


def check_cv(language: str, education_heading: str) -> None:
    filename = f"cosmin-mihai-bratianu-cv-{language}.pdf"
    pdf = PdfReader(ROOT / "dist/cv" / filename)
    if len(pdf.pages) != 2:
        raise ValueError(f"{filename} has {len(pdf.pages)} pages, expected two")

    for number, page in enumerate(pdf.pages, start=1):
        size = page.mediabox
        if abs(float(size.width) - 595) > 1 or abs(float(size.height) - 842) > 1:
            raise ValueError(f"{filename} page {number} is outside A4 dimensions")

    first, second = pdf.pages
    header = " ".join(first.extract_text().split())
    for field in (PROFILE["name"], PROFILE["phoneDisplay"][language], PROFILE["email"]):
        if field not in header:
            raise ValueError(f"{filename} has missing or unreadable contact details")
    if education_heading not in second.extract_text().splitlines():
        raise ValueError(f"{filename} is missing the expected education heading on page two")

    links = {
        annotation.get_object().get("/A", {}).get("/URI")
        for annotation in first.get("/Annots", [])
    }
    for network in ("github", "linkedin"):
        url = PROFILE[network]
        display_url = url.removeprefix("https://").removeprefix("www.").rstrip("/")
        if url not in links or display_url not in header:
            raise ValueError(f"{filename} needs a readable, clickable {network} URL")
    print(f"{filename} passed page, text and link checks")


if __name__ == "__main__":
    check_cv("en", "Education")
    check_cv("ro", "Studii")
