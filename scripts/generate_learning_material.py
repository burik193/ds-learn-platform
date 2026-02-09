import os
import re

script_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.dirname(script_dir)
ROADMAP_FILE = os.path.join(project_root, "roadmap.md")
OUTPUT_DIR = os.path.join(project_root, "learning_material")

def clean_filename(name):
    return re.sub(r'[<>:"/\\|?*]', '', name).strip()

def main():
    if not os.path.exists(ROADMAP_FILE):
        print(f"Error: {ROADMAP_FILE} not found.")
        return

    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)

    with open(ROADMAP_FILE, "r", encoding="utf-8") as f:
        lines = f.readlines()

    current_section = None
    current_subsection = None
    
    # Regex patterns
    section_pattern = re.compile(r"^##\s+(.*)")
    subsection_pattern = re.compile(r"^###\s+(.*)")
    item_pattern = re.compile(r"^-\s+\*\*(.*)\*\*")
    description_pattern = re.compile(r"^\s+-\s+(.*)")

    for i, line in enumerate(lines):
        line = line.strip()
        
        # Section (Level 1 Folder)
        match = section_pattern.match(line)
        if match:
            current_section = clean_filename(match.group(1))
            current_subsection = None
            section_path = os.path.join(OUTPUT_DIR, current_section)
            os.makedirs(section_path, exist_ok=True)
            print(f"Created Section: {current_section}")
            continue

        # Subsection (Level 2 Folder)
        match = subsection_pattern.match(line)
        if match:
            if not current_section:
                print(f"Warning: Subsection found without section: {line}")
                continue
            current_subsection = clean_filename(match.group(1))
            subsection_path = os.path.join(OUTPUT_DIR, current_section, current_subsection)
            os.makedirs(subsection_path, exist_ok=True)
            print(f"  Created Subsection: {current_subsection}")
            continue

        # Item (Markdown File)
        match = item_pattern.match(line)
        if match:
            title = match.group(1)
            filename = clean_filename(title) + ".md"
            
            # Determine path
            if current_subsection:
                file_path = os.path.join(OUTPUT_DIR, current_section, current_subsection, filename)
            elif current_section:
                file_path = os.path.join(OUTPUT_DIR, current_section, filename)
            else:
                # Top level items? Unlikely based on roadmap structure but safe fallback
                file_path = os.path.join(OUTPUT_DIR, filename)

            # Look ahead for description
            description = ""
            if i + 1 < len(lines):
                next_line = lines[i+1]
                desc_match = description_pattern.match(next_line.rstrip()) # Use rstrip to keep indentation check valid if needed, but regex handles it
                if desc_match:
                    description = desc_match.group(1).strip()

            # Create file
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(f"# {title}\n\n")
                f.write(f"## Description\n{description}\n\n")
                f.write(f"## Definition\n\n")
                f.write(f"## Exercises\n\n")
                f.write(f"## Sources\n\n")
            
            # print(f"    Created Item: {filename}")

if __name__ == "__main__":
    main()
