"""Build the static directory from the supplied UTF-8 file."""
import csv
import datetime
import json
import re
import shutil
from pathlib import Path
from skyline import draw

fields = 'company_number name old_name state incorporated status paid_up_capital_inr'.split()


def read(stream):
    reader = csv.DictReader(stream, strict=True)
    if sorted(reader.fieldnames or []) != sorted(fields):
        raise ValueError('Expected columns ' + ', '.join(fields))
    rows = []
    seen = set()
    for row in reader:
        try:
            if None in row or None in row.values() or not row['name'].strip():
                raise ValueError('Missing name or incorrect column count')
            key = re.sub(r'[^A-Z0-9]', '', row['company_number'].upper())
            if not key or key in seen:
                raise ValueError('Missing or duplicate company number')
            seen.add(key)
            if row['incorporated']:
                datetime.date.fromisoformat(row['incorporated'])
            if row['paid_up_capital_inr'] and not re.fullmatch('[0-9]+', row['paid_up_capital_inr']):
                raise ValueError('Expected whole rupees')
        except ValueError as exc:
            raise ValueError(f'Line {reader.line_num} - {exc}') from exc
        rows.append(row)
    if not rows:
        raise ValueError('Empty directory')
    return rows


def safe(value):
    return "'" + value if re.match(r'^[\s\ufeff]*[=+@-]|^[\t\r\n]', value) else value


def export(rows, stream):
    writer = csv.writer(stream, quoting=csv.QUOTE_ALL)
    writer.writerow(fields)
    for row in rows:
        writer.writerow([safe(row[k]) for k in fields])


if __name__ == '__main__':
    with open('companies.csv', encoding='utf-8-sig', newline='') as source:
        rows = read(source)
    out = Path('dist')
    out.mkdir(exist_ok=True)
    for path in ('index.html', 'style.css', 'app.js', 'search.mjs'):
        shutil.copy(path, out)
    (out/'directory.json').write_text(json.dumps(rows, ensure_ascii=False), encoding='utf8')
    (out/'skyline.svg').write_text(draw(), encoding='utf8')
    with (out/'filesure-all-companies.csv').open('w', newline='', encoding='utf-8-sig') as target:
        export(rows, target)
    print(f'Built {len(rows)} records')
