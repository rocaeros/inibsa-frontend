import os
from pypdf import PdfReader

for file in os.listdir("."):
    if file.endswith(".pdf"):
        print(f"\n========== {file} ==========\n")
        try:
            reader = PdfReader(file)
            for i, page in enumerate(reader.pages):
                text = page.extract_text()
                if text:
                    print(f"\n--- Page {i+1} ---\n")
                    print(text)
        except Exception as e:
            print(f"Error reading {file}: {e}")
