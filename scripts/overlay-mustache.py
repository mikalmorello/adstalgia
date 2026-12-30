# Builds the mustache ad as the cleaned-up photo with its own words laid invisibly on top,
# so they can be selected, copied and searched while the ad looks exactly as printed.
#   python3 scripts/overlay-mustache.py straight.jpg "a b c d" [--show]
# a b c d are the numbers scripts/straighten.swift printed; --show paints the words red to check them.
# Positions are measured on the flattened ad at 922 x 1600. The words are proofread by hand.
import base64, sys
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
photo = base64.b64encode(open(sys.argv[1], 'rb').read()).decode()
a, b, c, d = map(float, sys.argv[2].split())


def moved(x, y):
    u, v = x / 922 - 0.5, y / 1600 - 0.5
    return y + a * u + b * u * v + c * u * u + d * u * u * v


fill = 'rgba(255,0,0,.55)' if '--show' in sys.argv else 'transparent'
out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 922 1600" width="922" height="1600">'
       f'<image width="922" height="1600" preserveAspectRatio="none" href="data:image/jpeg;base64,{photo}"/>'
       f'<g fill="{fill}" font-family="serif" font-weight="700">']
for y, size, _, parts in LINES:
    for x1, x2, words in parts:
        if words != '[]':  # tick boxes are part of the picture
            # The trailing space keeps words apart when copied.
            out.append(f'<text x="{x1}" y="{moved((x1 + x2) / 2, y):.0f}" font-size="{size}" textLength="{x2 - x1}" lengthAdjust="spacingAndGlyphs">{escape(words)} </text>')
out.append('</g></svg>')
open('public/art/mustache-sideburns-van-dyke.svg', 'w').write('\n'.join(out))
