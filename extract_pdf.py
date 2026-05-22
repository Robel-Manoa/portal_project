import pathlib
import PyPDF2
p = pathlib.Path(r'c:\Users\mrobel\OneDrive - Baker Tilly MRU\Personnel\portal_project\technical analysis V2.1.pdf')
reader = PyPDF2.PdfReader(str(p))
for i, page in enumerate(reader.pages, start=1):
    text = page.extract_text() or ''
    print(f'---PAGE {i}---')
    print(text)
