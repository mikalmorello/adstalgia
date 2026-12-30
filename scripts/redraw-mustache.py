# Builds the redrawn mustache ad: real type for the words, a vector trace for the face.
#   python3 scripts/redraw-mustache.py face.svg
# Positions are measured on the flattened photo at 922 x 1600.
import base64, re, subprocess, sys
from urllib.parse import quote
from xml.sax.saxutils import escape

H, B = 'ad-head', 'ad-body'  # headline and body type
# (baseline, size, face, [(left, right, words)]) — "[]" is a tick box
LINES = [
    (103, 72, H, [(66, 872, 'ENJOY AN EXCITING, ROMANTIC')]),
    (213, 122, H, [(317, 632, 'LOOK')]),
    (308, 74, H, [(106, 834, 'IMPRESSIVE ANYTIME!')]),
    (384, 45, H, [(67, 508, 'QUICK CHANGE'), (552, 870, 'to suit your')]),
    (439, 38, B, [(66, 364, 'mood time:')]),
    (475, 36, B, [(385, 465, 'Send'), (546, 603, 'for'), (675, 868, 'Mustache,')]),
    (510, 36, B, [(63, 335, 'All Three $6.'), (385, 558, 'Sideburns'), (648, 718, 'and'), (795, 870, 'Van')]),
    (547, 36, B, [(382, 868, 'Dyke at once! Simply')]),
    (585, 36, B, [(63, 872, 'check the color you want or send a')]),
    (619, 36, B, [(63, 872, 'sample of your hair and leave the')]),
    (655, 36, B, [(64, 872, 'matching to our expert. MAIL COU-')]),
    (692, 36, B, [(382, 622, 'PON NOW!')]),
    (750, 36, B, [(424, 872, 'Adheres securely . . .')]),
    (786, 36, B, [(380, 872, 'off and on in seconds')]),
    (822, 36, B, [(380, 872, '. . . can be worn as')]),
    (857, 36, B, [(380, 870, 'is or trimmed to just')]),
    (892, 36, B, [(380, 802, 'the style you want.')]),
    (941, 34, B, [(420, 872, 'To Order give hair col-')]),
    (976, 34, B, [(384, 424, 'or'), (452, 482, '[]'), (506, 638, 'Blond;'), (676, 706, '[]'), (731, 868, 'Black;')]),
    (1013, 34, B, [(380, 410, '[]'), (436, 710, 'Light Brown;'), (735, 765, '[]'), (790, 868, 'Me-')]),
    (1048, 34, B, [(379, 662, 'dium Brown;'), (702, 732, '[]'), (756, 868, 'Dark')]),
    (1084, 34, B, [(385, 522, 'Brown;'), (551, 581, '[]'), (605, 713, 'Grey;'), (750, 780, '[]'), (806, 868, 'Sil-')]),
    (1119, 34, B, [(384, 455, 'ver;'), (485, 515, '[]'), (540, 868, 'Auburn or send')]),
    (1155, 34, B, [(381, 456, 'hair'), (510, 660, 'sample.'), (705, 735, '[]'), (760, 868, 'Mus-')]),
    (1190, 34, B, [(381, 470, 'tache'), (535, 590, '$2;'), (652, 682, '[]'), (735, 868, 'Deluxe')]),
    (1225, 34, B, [(381, 563, 'Mustache'), (598, 655, '$5;'), (702, 732, '[]'), (767, 868, 'Side-')]),
    (1260, 34, B, [(381, 481, 'burns'), (540, 598, '$3;'), (650, 680, '[]'), (735, 868, 'Deluxe')]),
    (1283, 34, H, [(62, 312, 'MODOCRYLIC')]),
    (1297, 34, B, [(381, 563, 'Sideburns'), (608, 663, '$5;'), (718, 748, '[]'), (796, 868, 'Van')]),
    (1337, 34, B, [(62, 165, 'Dyke'), (210, 263, '$3;'), (302, 332, '[]'), (377, 862, 'Deluxe Van Dyke $5;')]),
    (1374, 34, B, [(58, 92, '[]'), (123, 414, 'All Three $6;'), (443, 473, '[]'), (505, 864, 'All Three Deluxe')]),
    (1412, 34, B, [(55, 411, '$10 (I save $5).')]),
    (1446, 36, B, [(171, 752, 'Masculiner Co., Dept. 978')]),
    (1482, 36, B, [(64, 862, '160 Amherst, E. Orange, N.J. 07019')]),
    (1524, 36, B, [(101, 826, 'Sold On Money Back Guarantee')]),
]
FONTS = {H: ('Oswald', 700), B: ('Old Standard TT', 700)}

def curl(url):
    return subprocess.run(['curl', '-sfL', '-A', 'Mozilla/5.0 (Macintosh) Chrome/120', url], capture_output=True, check=True).stdout

# Only the letters used are embedded, so the drawing looks the same everywhere.
css = ''
for key, (family, weight) in FONTS.items():
    letters = ''.join(sorted({c for _, _, f, parts in LINES if f == key for _, _, t in parts for c in t}))
    sheet = curl(f'https://fonts.googleapis.com/css2?family={quote(family)}:wght@{weight}&text={quote(letters)}').decode()
    font = base64.b64encode(curl(re.search(r'url\((https:[^)]+)\)', sheet).group(1))).decode()
    css += f"@font-face{{font-family:{key};src:url(data:font/woff2;base64,{font})}}.{key}{{font-family:{key}}}"

out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 922 1600" width="922" height="1600"><style>{css}</style><rect width="922" height="1600" fill="#fff"/>']
trace = open(sys.argv[1]).read()
size = re.search(r'<svg[^>]*?\swidth="([\d.]+)[a-z]*"[^>]*?\sheight="([\d.]+)', trace)
box = re.search(r'viewBox="([^"]+)"', trace)
view = box.group(1) if box else f'0 0 {size.group(1)} {size.group(2)}'
inner = trace[trace.index('>', trace.index('<svg')) + 1:trace.rindex('</svg>')]
# The trace's light grey is the paper, and its near-black is the ink.
inner = inner.replace('#d3d3d3', '#fff').replace('#2c2c2c', '#111')
out.append(f'<svg x="25" y="666" width="352" height="594" viewBox="{view}">{inner}</svg>')
out.append('<g fill="#111">')
for y, size, face, parts in LINES:
    for x1, x2, words in parts:
        if words == '[]':
            out.append(f'<rect x="{x1 + 2}" y="{y - 24}" width="23" height="23" fill="none" stroke="#111" stroke-width="4"/>')
        else:
            out.append(f'<text class="{face}" x="{x1}" y="{y}" font-size="{size}" textLength="{x2 - x1}" lengthAdjust="spacingAndGlyphs">{escape(words)}</text>')
# The striped border down both sides.
for i in range(32):
    y = 62 + i * 46.5
    if y < 650 or y > 1300:
        out.append(f'<path d="M36 {y + 30}l8-30h11l-8 30z"/>')
    out.append(f'<path d="M879 {y + 30}l8-30h11l-8 30z"/>')
out.append('</g></svg>')
open('public/art/mustache-sideburns-van-dyke.svg', 'w').write(''.join(out))
