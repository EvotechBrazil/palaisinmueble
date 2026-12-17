"""Build the exterior film from the approved native 24 fps facade orbit.

Run from the repository root with Python, NumPy and FFmpeg:
    python3 scripts/grade-tower-day.py /path/to/day.mp4
Add --proof to render a small contact sheet of the lighting cues instead.
"""
import argparse
import subprocess
from pathlib import Path

import numpy as np

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("--proof", action="store_true")
args = parser.parse_args()

SOURCE = "images/fachada.mp4"
FPS = 24
FRAMES = 480
# Five seconds on the opening composition let the morning light move before the orbit.
HOLD = 119
width, height = (384, 512) if args.proof else (1248, 1664)
x = np.linspace(0, 1, width, dtype=np.float32)[None, :]
y = np.linspace(0, 1, height, dtype=np.float32)[:, None]

# Seconds, ambient RGB, direct sunlight RGB, sky lift, artificial lighting.
cues = [
    (0,   (.54,.56,.66), (.46,.25,.09), .02, .50),
    (3,   (.69,.70,.76), (.57,.36,.18), .08, .24),
    (7,   (.91,.97,1.04), (.50,.47,.41), .17, .00),
    (10,  (.91,.97,1.04), (.46,.45,.40), .17, .00),
    (14,  (.69,.65,.64), (.64,.34,.10), .06, .31),
    (16.5,(.47,.43,.51), (.45,.17,.05), .01, .66),
    (19,  (.19,.24,.41), (.00,.00,.00), .00, .98),
    (20,  (.17,.22,.38), (.00,.00,.00), .00, 1.0),
]
times = [cue[0] for cue in cues]
values = np.array([(*a,*b,c,d) for _,a,b,c,d in cues], dtype=np.float32)


def smooth(v):
    v = np.clip(v, 0, 1)
    return v * v * (3 - 2 * v)


def relight(pixels, t):
    idx = min(len(times)-2, np.searchsorted(times, t, side='right')-1)
    w = smooth((t-times[idx]) / (times[idx+1]-times[idx]))
    ambient_r, ambient_g, ambient_b, sun_r, sun_g, sun_b, sky_lift, lamps = values[idx] * (1-w) + values[idx+1] * w
    r, g, b = (pixels[:,:,i].astype(np.float32) / 255 for i in range(3))
    # Sky, reflected light and the warm fittings respond differently to the sun.
    sky = smooth((b-r+.025)*7) * smooth((b-.15)*3) * (1-smooth((y-.48)*4))
    brightness = .2126*r + .7152*g + .0722*b
    warm_fixture = smooth((r-b-.05)*4) * smooth((r-g+.025)*5) * smooth((brightness-.30)*3.1)
    phase = min(1, t/17.4)
    sun_x = -.10 + 1.04*phase
    sun_y = .57 - .77*np.sin(phase*np.pi)
    # A broad directional wash travels from the left elevation to overhead and to
    # the right. The sky glow drops below the roofline as the direct light fades.
    cross = (x-sun_x)*1.02
    rise = (y-sun_y)*1.36
    glow = np.exp(-3.7*(cross*cross + rise*rise))
    side = smooth(.50 + (x-.5)*(phase-.5)*4.8)
    sunlight = .17 + .57*side + .39*glow
    practical = lamps*warm_fixture
    output = np.empty_like(pixels)
    for i,(channel, ambient, direct, sky_color) in enumerate(zip(
            (r,g,b), (ambient_r,ambient_g,ambient_b), (sun_r,sun_g,sun_b), (.63,.87,1.0))):
        lit = channel * (ambient + direct*sunlight) + sky_lift*sky*sky_color
        lit += sky*glow*direct*.34
        # The stone and glass fall into shade while the luminous arches stay warm.
        lit += practical * np.maximum(0, channel*1.14 - lit)
        # Shoulder rolls bright reflections into white without hard clipping.
        excess = np.maximum(0, lit-.82)
        lit = np.minimum(lit,.82) + .18*excess/(excess+.18)
        output[:,:,i] = np.rint(np.clip(lit,0,1)*255).astype(np.uint8)
    return output


def decoder(extra):
    return ['ffmpeg','-v','error','-threads','2',*extra,'-i',SOURCE,'-map','0:v:0',
            '-vf',f'scale={width}:{height}', '-f','rawvideo','-pix_fmt','rgb24']


if args.proof:
    from PIL import Image
    sheet = Image.new('RGB', (width*4,height))
    for i,t in enumerate((0,8,14.5,19.5)):
        seek = max(0,(round(t*FPS)-HOLD)/FPS)
        raw = subprocess.check_output([*decoder(['-ss',str(seek)]),'-frames:v','1','pipe:1'])
        pixels = np.frombuffer(raw,np.uint8).reshape(height,width,3)
        sheet.paste(Image.fromarray(relight(pixels,t)),(i*width,0))
    sheet.save(args.output)
else:
    encode = ['ffmpeg','-y','-v','error','-f','rawvideo','-pixel_format','rgb24',
              '-video_size',f'{width}x{height}','-framerate',str(FPS),'-i','pipe:0',
              '-vf','scale=out_color_matrix=bt709,format=yuv420p','-c:v','libx264',
              '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
              '-preset','fast','-crf','19','-threads','3','-g','12','-keyint_min','12',
              '-sc_threshold','0','-an','-movflags','+faststart',str(args.output)]
    with subprocess.Popen([*decoder([]),'pipe:1'],stdout=subprocess.PIPE) as source, \
            subprocess.Popen(encode,stdin=subprocess.PIPE) as film:
        for frame in range(FRAMES):
            if frame == 0 or frame > HOLD:
                raw = source.stdout.read(width*height*3)
                if len(raw) != width*height*3:
                    raise RuntimeError(f'Incomplete source frame at output frame {frame}')
                pixels = np.frombuffer(raw,np.uint8).reshape(height,width,3)
            film.stdin.write(relight(pixels,frame/FPS).tobytes())
        film.stdin.close()
        if film.wait() or source.wait():
            raise RuntimeError('FFmpeg failed to process the facade orbit')
