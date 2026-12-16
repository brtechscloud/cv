"""Generate the short English cover letter and its downloadable site copy.

Requires reportlab: python -m pip install reportlab
Run from any directory: python scripts/generate-cover-letter.py
"""

import json
from pathlib import Path
from shutil import copyfile

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
FILENAME = "cosmin-mihai-bratianu-cover-letter.pdf"
OUTPUT = ROOT / "output" / "pdf" / FILENAME
PUBLIC = ROOT / "public" / "documents" / FILENAME
PROFILE = json.loads((ROOT / "src" / "data" / "profile.json").read_text(encoding="utf-8"))
NAME = PROFILE["name"]
LINKEDIN = PROFILE["linkedin"]
LETTER = (
    "I am a Senior Software Engineer focused on backend development in C# and .NET. "
    "I build APIs, integrate services, and maintain applications, with experience "
    "in Angular and Azure. I am comfortable taking ownership of features "
    "independently and working closely with engineering teams to clarify "
    "requirements, implement changes, investigate defects, and test through "
    "release. I would welcome the opportunity to contribute to your team."
)


def generate():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    regular, bold = "Helvetica", "Helvetica-Bold"
    font_dir = Path("C:/Windows/Fonts")
    if all((font_dir / name).exists() for name in ("calibri.ttf", "calibrib.ttf")):
        pdfmetrics.registerFont(TTFont("LetterBody", str(font_dir / "calibri.ttf")))
        pdfmetrics.registerFont(TTFont("LetterBold", str(font_dir / "calibrib.ttf")))
        regular, bold = "LetterBody", "LetterBold"

    doc = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1, invariant=1)
    doc.setTitle(f"Cover Letter | {NAME}")
    doc.setAuthor(NAME)
    doc.setSubject("Application cover letter")
    doc.setCreator("Cosmin-Mihai Bratianu CV website")
    width, height = A4
    left = 58
    ink, muted, blue = map(colors.HexColor, ("#141a22", "#535c67", "#2456cc"))

    doc.setFillColor(ink)
    doc.setFont(bold, 23)
    doc.drawString(left, height - 74, NAME)
    doc.setFont(regular, 10)
    doc.setFillColor(muted)
    doc.drawString(left, height - 96, PROFILE["location"])
    phone_label = PROFILE["phoneDisplay"]["en"]
    phone_width = pdfmetrics.stringWidth(phone_label, regular, 10)
    doc.drawRightString(width - left, height - 96, phone_label)
    doc.linkURL(f'tel:{PROFILE["phone"]}', (width - left - phone_width, height - 98, width - left, height - 85), relative=0)
    contact = "linkedin.com/in/bratianuc"
    contact_y = height - 113
    doc.setFillColor(blue)
    doc.drawString(left, contact_y, contact)
    doc.linkURL(LINKEDIN, (left, contact_y - 2, left + pdfmetrics.stringWidth(contact, regular, 10), contact_y + 11), relative=0)
    email = PROFILE["email"]
    email_y = height - 130
    doc.drawString(left, email_y, email)
    doc.linkURL(f"mailto:{email}", (left, email_y - 2, left + pdfmetrics.stringWidth(email, regular, 10), email_y + 11), relative=0)
    doc.setStrokeColor(colors.HexColor("#d5d2c9"))
    doc.setLineWidth(0.6)
    doc.line(left, height - 150, width - left, height - 150)

    style = ParagraphStyle("Letter", fontName=regular, fontSize=12, leading=19, textColor=ink, alignment=TA_LEFT)
    y = height - 190
    for text, gap in (("Dear Hiring Team,", 18), (LETTER, 25), ("Best regards,", 4)):
        paragraph = Paragraph(text, style)
        _, paragraph_height = paragraph.wrap(width - 2 * left, height)
        paragraph.drawOn(doc, left, y - paragraph_height)
        y -= paragraph_height + gap
    doc.setFillColor(ink)
    doc.setFont(bold, 12)
    doc.drawString(left, y - 12, NAME)
    doc.showPage()
    doc.save()
    copyfile(OUTPUT, PUBLIC)
    print(OUTPUT)
    print(PUBLIC)


if __name__ == "__main__":
    generate()
