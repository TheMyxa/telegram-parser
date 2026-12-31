import json
import os
import shutil
import tempfile
from datetime import datetime
from pathlib import Path
from errors import DatasetCorruptedError


def backup_problem_file(path):
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_path = path.with_name(f"{path.name}.bak_{timestamp}")
    shutil.copy2(path, backup_path)
    return backup_path


def load_json_dataset(path):
    dataset_path = Path(path)

    if not dataset_path.exists():
        return []

    try:
        with dataset_path.open("r", encoding="utf-8") as f:
            data = json.load(f)
    except (json.JSONDecodeError, UnicodeError) as e:
        backup_path = backup_problem_file(dataset_path)
        raise DatasetCorruptedError(
            f"Invalid JSON dataset; backup saved as {backup_path.name}"
        ) from e

    if not isinstance(data, list):
        raise DatasetCorruptedError("Dataset must contain a JSON list")

    return data


def write_json_atomic(data, path, indent=2):
    target_path = Path(path)
    target_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=target_path.parent,
            prefix=f"{target_path.name}.", suffix=".tmp", delete=False,
        ) as f:
            tmp_path = Path(f.name)
            json.dump(data, f, ensure_ascii=False, indent=indent)

        os.replace(tmp_path, target_path)
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
