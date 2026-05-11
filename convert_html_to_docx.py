#!/usr/bin/env python3
"""Convert HTML report to DOCX format using pandoc or built-in conversion."""

import os
import subprocess
import sys

html_file = r'l:\Projects\Global Sales Dashboard\ACADEMIC_REPORT.html'
docx_file = r'l:\Projects\Global Sales Dashboard\ACADEMIC_REPORT.docx'

# Try pandoc first
try:
    result = subprocess.run(
        ['pandoc', html_file, '-o', docx_file, '--reference-doc', 'reference.docx'],
        capture_output=True,
        text=True
    )
    if result.returncode == 0:
        print(f"Converted with pandoc: {docx_file}")
        sys.exit(0)
except FileNotFoundError:
    print("Pandoc not found, trying alternative method...")

# Fallback: use python-docx with HTML parsing
try:
    from docx import Document
    from docx.shared import Pt, RGBColor, Inches
    from docx.enum.text import WD_PARAGRAPH_ALIGNMENT
    from html.parser import HTMLParser
    import re

    class HTMLToDocxParser(HTMLParser):
        def __init__(self, doc):
            super().__init__()
            self.doc = doc
            self.current_para = None
            self.current_run = None
            self.in_title = False
            self.in_h2 = False
            self.in_h3 = False
            self.in_table = False
            self.table_rows = []
            self.table_cells = []
            self.current_cell = []

        def handle_starttag(self, tag, attrs):
            if tag == 'h1':
                self.in_title = True
            elif tag == 'h2':
                self.in_h2 = True
            elif tag == 'h3':
                self.in_h3 = True
            elif tag == 'table':
                self.in_table = True
                self.table_rows = []
            elif tag == 'tr' and self.in_table:
                self.table_cells = []
            elif tag == 'td' or tag == 'th':
                self.current_cell = []
            elif tag == 'p':
                self.current_para = self.doc.add_paragraph()
            elif tag == 'li':
                self.current_para = self.doc.add_paragraph(style='List Bullet')
            elif tag == 'strong' or tag == 'b':
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                self.current_run = self.current_para.add_run()
                self.current_run.bold = True
            elif tag == 'em' or tag == 'i':
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                self.current_run = self.current_para.add_run()
                self.current_run.italic = True

        def handle_endtag(self, tag):
            if tag == 'h1':
                self.in_title = False
            elif tag == 'h2':
                self.in_h2 = False
            elif tag == 'h3':
                self.in_h3 = False
            elif tag == 'table':
                self.in_table = False
            elif tag == 'tr' and self.in_table:
                if self.table_cells:
                    self.table_rows.append(self.table_cells)
                if len(self.table_rows) > 0:
                    # Create table after last row
                    pass
            elif tag in ['td', 'th']:
                self.table_cells.append(''.join(self.current_cell))
                self.current_cell = []
            elif tag == 'p' or tag == 'li':
                self.current_para = None

        def handle_data(self, data):
            text = data.strip()
            if not text:
                return

            if self.current_cell is not None and self.in_table:
                self.current_cell.append(text)
            elif self.in_title:
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                run = self.current_para.add_run(text)
                run.font.size = Pt(28)
                run.font.bold = True
                self.current_para.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
            elif self.in_h2:
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                run = self.current_para.add_run(text)
                run.font.size = Pt(18)
                run.font.bold = True
            elif self.in_h3:
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                run = self.current_para.add_run(text)
                run.font.size = Pt(14)
                run.font.bold = True
            else:
                if not self.current_para:
                    self.current_para = self.doc.add_paragraph()
                self.current_para.add_run(text)

    doc = Document()
    parser = HTMLToDocxParser(doc)

    with open(html_file, 'r', encoding='utf-8') as f:
        html_content = f.read()
        parser.feed(html_content)

    doc.save(docx_file)
    print(f"Converted with python-docx: {docx_file}")

except ImportError:
    print("python-docx not installed. Creating a simpler DOCX...")
    # Fallback: Create basic DOCX
    try:
        from docx import Document
        doc = Document()

        # Read HTML and extract text
        with open(html_file, 'r', encoding='utf-8') as f:
            html = f.read()
            # Remove tags for basic text extraction
            text = re.sub('<[^<]+?>', '', html)
            text = re.sub(r'\s+', ' ', text).strip()

            # Add paragraphs
            for para_text in text.split('.'):
                if para_text.strip():
                    doc.add_paragraph(para_text.strip() + '.')

        doc.save(docx_file)
        print(f"Created basic DOCX: {docx_file}")
    except Exception as e:
        print(f"Error: {e}")
        print(f"HTML file available at: {html_file}")
        sys.exit(1)
