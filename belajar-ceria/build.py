#!/usr/bin/env python3
"""Generate js/font.js (Baloo 2 woff2 as base64, embedded in exported worksheets).
Usage: python3 build.py path/to/baloo.woff2"""
import base64, sys, pathlib
root = pathlib.Path(__file__).parent
b64 = base64.b64encode(pathlib.Path(sys.argv[1]).read_bytes()).decode()
(root / 'js' / 'font.js').write_text("/* Baloo 2 (SIL OFL 1.1), used inside exported worksheets */\nwindow.BC=window.BC||{};BC.FONT_B64='" + b64 + "';\n")
print('js/font.js', len(b64))
