"""Haggai series cover: an unfinished course of hewn temple stone under a descending light.

Haggai 2:3, 9 - the rebuilt house looks "as nothing" beside Solomon's, yet
"the latter glory of this house shall be greater than the former."

usage: python3 haggai_cover.py <out.png|jpg> [--audio]
"""

import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1920, 1080
OUT = sys.argv[1]
BADGE = "--audio" in sys.argv[2:]
rng = np.random.default_rng(520)  # 520 BC

OPTIMA = "/System/Library/Fonts/Optima.ttc"
BASKERVILLE = "/System/Library/Fonts/Supplemental/Baskerville.ttc"

NIGHT = np.array([14, 12, 10], float)
EMBER = np.array([66, 50, 32], float)
LIGHT = np.array([255, 228, 172], float)
STONE = np.array([188, 164, 128], float)
CREAM = (240, 226, 196)
BRASS = (204, 168, 104)

yy, xx = np.mgrid[0:H, 0:W].astype(float)
cx = W / 2


def noise(scale, octaves, seed):
	r = np.random.default_rng(seed)
	acc, amp, total = np.zeros((H, W)), 1.0, 0.0
	for o in range(octaves):
		s = max(2, int(scale / (2**o)))
		small = r.random((H // s + 3, W // s + 3))
		big = Image.fromarray((small * 255).astype(np.uint8)).resize(
			(small.shape[1] * s, small.shape[0] * s), Image.BICUBIC
		)
		acc += amp * np.asarray(big, float)[:H, :W] / 255
		total += amp
		amp *= 0.5
	return acc / total


def blur(a, r):
	return np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), float) / 255


# ---------- sky: near-black, warming into a shaft of light ----------
WALL_TOP = 842  # top of the finished courses
beam = np.exp(-(((xx - cx) / (260 + 0.25 * yy)) ** 2)) * np.clip(yy / WALL_TOP, 0, 1) ** 1.2
halo = np.exp(-(((xx - cx) / 700) ** 2 + ((yy - WALL_TOP) / 320) ** 2))
glow = np.clip(0.45 * beam + 0.9 * halo, 0, 1)
img = NIGHT + (EMBER - NIGHT) * np.clip(glow * 1.5, 0, 1)[..., None]
img = img + (LIGHT - img) * (glow[..., None] ** 3) * 0.6
img *= (0.88 + 0.2 * noise(260, 4, 1))[..., None]

# ---------- the stones ----------
tex_big = noise(140, 5, 2)
tex_fine = noise(5, 2, 3)
pits = blur((noise(3, 1, 4) > 0.86).astype(float), 0.6)
edge_n = noise(9, 3, 5)

stone_mask = np.zeros((H, W))
stone_rgb = np.zeros((H, W, 3))
stone_shade = np.zeros((H, W))


def lay(x0, x1, y0, y1, seed):
	"""One rough-hewn ashlar with a drafted margin around a raised boss."""
	r = np.random.default_rng(seed)
	gap = 7
	j = lambda: r.uniform(-5, 5)
	poly = [
		(x0 + gap + j(), y0 + gap + j()),
		(x1 - gap + j(), y0 + gap + j()),
		(x1 - gap + j(), y1 - gap + j()),
		(x0 + gap + j(), y1 - gap + j()),
	]
	m = Image.new("L", (W, H), 0)
	ImageDraw.Draw(m).polygon(poly, fill=255)
	m = np.asarray(m.filter(ImageFilter.GaussianBlur(3)), float) / 255
	# chipped, irregular arris
	m = np.clip((m - 0.5 + 0.45 * (edge_n - 0.5)) * 9 + 0.5, 0, 1)
	region = m > 0.01
	# distance-ish fields for drafting and bevels
	inner = blur(m, 9)
	draft = blur(m, 16)
	boss = blur(np.clip((draft - 0.9) * 30, 0, 1), 2.5)  # raised centre
	tone = r.uniform(0.84, 1.06)
	stone_mask[region] = np.maximum(stone_mask[region], m[region])
	stone_rgb[region] = STONE * tone * (1 + r.uniform(-0.03, 0.03, 3))
	# light from above: vertical gradient of the bevel
	gy = np.gradient(inner, axis=0)
	gx = np.gradient(inner, axis=1)
	bgy = np.gradient(boss, axis=0)
	s = 6 * gy - 3 * gx + 1.6 * bgy + 0.04 * boss - 0.04
	stone_shade[region] = s[region]


rows = [  # (y0, y1, x breakpoints) - bottom-heavy, large blocks
	(842, 968, [-90, 250, 690, 1010, 1430, 1730, 2050]),
	(968, 1100, [-180, 120, 520, 960, 1250, 1640, 2050]),
]
seed = 100
for y0, y1, xs in rows:
	for a, b in zip(xs, xs[1:]):
		lay(a, b, y0, y1, seed)
		seed += 1
# the unfinished course above: two runs and a lone stone, open where the work goes on
for a, b in [(-60, 240), (240, 560), (1460, 1770)]:
	lay(a, b, 722, 848, seed)
	seed += 1
lay(805, 1115, 726, 848, seed)  # newly set stone, right under the light

wall_light = 0.3 + 0.85 * np.exp(-(((xx - cx) / 560) ** 2)) * np.clip(1.25 - (yy - 720) / 520, 0.3, 1.25)
tex = 0.74 + 0.34 * tex_big + 0.1 * tex_fine - 0.18 * pits
col = stone_rgb * (tex * wall_light)[..., None] + 255 * (stone_shade * wall_light)[..., None] * 0.9
# joints: shadow behind the stones on the finished courses
joint_zone = (yy >= WALL_TOP - 4).astype(float)[..., None]
under = img * (1 - joint_zone) + NIGHT * 0.5 * joint_zone
img = under * (1 - stone_mask[..., None]) + np.clip(col, 0, 255) * stone_mask[..., None]

# ---------- vignette, dust in the light, grain ----------
vig = np.clip(1 - 0.6 * (((xx - cx) / (W * 0.6)) ** 2 + ((yy - H * 0.5) / (H * 0.8)) ** 2), 0.2, 1)
img *= vig[..., None]

dust = np.zeros((H, W))
for x0, y0 in zip(rng.normal(cx, 230, 1100), rng.uniform(20, WALL_TOP - 90, 1100)):
	if 0 <= x0 < W:
		dust[int(y0), int(x0)] = rng.uniform(0.2, 1)
img += LIGHT * (blur(dust, 1.0) * 3.0 * beam)[..., None]
img += rng.normal(0, 5, (H, W, 1))
out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB")

# ---------- type ----------
d = ImageDraw.Draw(out)


def spaced_widths(text, font, tracking):
	ws = [d.textlength(c, font=font) for c in text]
	return sum(ws) + tracking * (len(text) - 1), ws


def draw_spaced(draw, text, font, tracking, y, fill):
	total, ws = spaced_widths(text, font, tracking)
	x = cx - total / 2 + tracking / 2 * 0
	for c, w in zip(text, ws):
		draw.text((x, y), c, font=font, fill=fill)
		x += w + tracking


title = ImageFont.truetype(OPTIMA, 250, index=0)
kicker = ImageFont.truetype(OPTIMA, 30, index=0)
verse = ImageFont.truetype(BASKERVILLE, 44, index=2)
ref = ImageFont.truetype(OPTIMA, 24, index=0)

TITLE_Y = 200
glow = Image.new("L", out.size, 0)
draw_spaced(ImageDraw.Draw(glow), "HAGGAI", title, 44, TITLE_Y, 170)
glow = glow.filter(ImageFilter.GaussianBlur(40)).point(lambda v: int(v * 0.4))
out = Image.composite(Image.new("RGB", out.size, (255, 212, 150)), out, glow)
d = ImageDraw.Draw(out)

draw_spaced(d, "THE WORD OF THE LORD BY", kicker, 14, 150, BRASS)
draw_spaced(d, "HAGGAI", title, 44, TITLE_Y, CREAM)
d.line([(cx - 60, 500), (cx + 60, 500)], fill=BRASS, width=2)
d.text((cx, 530), "The latter glory of this house shall be greater than the former.", font=verse, fill=CREAM, anchor="ma")
draw_spaced(d, "HAGGAI 2:9", ref, 9, 600, (222, 186, 120))
if BADGE:
	draw_spaced(d, "AUDIO ONLY", ImageFont.truetype(OPTIMA, 28, index=0), 12, 655, CREAM)

if OUT.endswith(".jpg"):
	out.save(OUT, quality=86, optimize=True, progressive=True)
else:
	out.save(OUT)
