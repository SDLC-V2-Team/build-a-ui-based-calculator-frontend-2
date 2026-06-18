# UI Calculator

A minimal, single-file UI-based calculator implementing **ADR-001** (depth-1 toy/demo).

## Tech Stack

- **HTML5** — structure (`index.html`)
- **CSS3** — embedded styling (in `index.html`)
- **Vanilla JavaScript** — DOM event handlers + controlled `eval()` calculation (`app.js`)

No frameworks, no build tooling, no dependencies — exactly as decided in ADR-001.

## Features

- Core arithmetic: addition, subtraction, multiplication, division
- Clear (AC) and delete (DEL) controls
- Decimal support
- Full keyboard support (digits, operators, `Enter`/`=`, `Backspace`, `Esc`)
- Floating-point noise trimming and divide-by-zero handling (`Error`)

## Running Locally

This is a static site with **no build step**. Just open the file:

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Or serve it with any static file server:

```bash
# Python (if available)
python3 -m http.server 8080

# Node (if available)
npx serve .
```

Then visit <http://localhost:8080>.

## Security Note

Per ADR-001, calculation uses `eval()`. Because input is constrained to UI
buttons (and keyboard digits/operators), and the expression is sanitized via an
allow-list regex (`[0-9+\-*/.() ]`) before evaluation, the practical risk is
minimal for this depth-1 demo. For any expanded scope, replace `eval()` with a
proper math expression parser.

## Project Structure

```
.
├── index.html   # UI markup + embedded styles
├── app.js       # Calculator logic and event handlers
├── README.md
└── .gitignore
```

## License

MIT
