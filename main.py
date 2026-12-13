"""Bathroom mirror note entry.

Running this program writes the one-line note to /output/entry.txt,
which is the file the bounty judges read.
"""

from pathlib import Path

NOTE = (
    "Be nice to the person in the mirror "
    "— they woke up at exactly the same time you did."
)

OUTPUT_PATH = Path("/output/entry.txt")


def write_entry(path: Path = OUTPUT_PATH) -> Path:
    """Write the note as UTF-8, creating the output folder if needed."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(NOTE + "\n", encoding="utf-8")
    return path


def check_entry() -> None:
    """Guard the brief's hard limits before anything is written."""
    if not 1 <= len(NOTE) <= 140:
        raise ValueError(f"note must be 1-140 characters, got {len(NOTE)}")
    if "\n" in NOTE or not NOTE.strip():
        raise ValueError("note must be a single non-empty line")


if __name__ == "__main__":
    check_entry()
    written = write_entry()
    print(f"wrote {len(NOTE)} characters to {written}")
    print(NOTE)
