"""Render the illustrative exterior sequence from torre.blend in background Blender.

Pass an output directory after --. Pass 'proof' after the directory for four stills.
The source scene is modified in memory only. To encode the sequential JPEGs, run
ffmpeg with input rate 15/2, the filter below, output length 9.6 s and H.264
options -crf 18 -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart.

tpad=stop_mode=clone:stop_duration=0.4,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p
"""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

arguments = sys.argv[sys.argv.index("--") + 1:]
out = Path(arguments[0]).resolve()
out.mkdir(exist_ok=True, parents=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 5
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = True
scene.render.use_persistent_data = True
scene.render.resolution_x, scene.render.resolution_y = 864, 648
scene.render.resolution_percentage = 100
scene.render.threads_mode = "FIXED"
scene.render.threads = 4
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 94

sun = next(o for o in scene.objects if o.type == 'LIGHT' and o.data.type == 'SUN')
camera = scene.camera
world = scene.world.node_tree
background = next(n for n in world.nodes if n.type == 'BACKGROUND')
environment = background.inputs['Color'].links[0].from_socket
sky_tint = world.nodes.new('ShaderNodeMixRGB')
sky_tint.blend_type = 'MULTIPLY'
sky_tint.inputs[0].default_value = 1
world.links.new(environment, sky_tint.inputs[1])
world.links.new(sky_tint.outputs[0], background.inputs['Color'])
emitters = []
for material in bpy.data.materials:
    if not material.use_nodes:
        continue
    shader = next((n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if shader:
        strength = shader.inputs['Emission Strength']
        if strength.default_value > 0 and not strength.is_linked:
            emitters.append((strength, strength.default_value))

# Frame, camera position, point of interest, lens, solar bearing/elevation,
# sun energy and tint, environment strength and tint, architectural lighting.
states = [
    (1, (33,-76,3.1), (0,0,35), 22, -73,8, 2.1,(1,.59,.31), .45,(1,.83,.74), .36),
    (29, (21,-76,5), (0,0,35), 21.5, -40,39, 3.1,(1,.87,.69), .72,(1,.97,.93), .12),
    (53, (1,-76,7), (0,0,36), 21.5, 4,75, 3.8,(1,.98,.91), .85,(.94,.98,1), .08),
    (81, (-23,-65,14), (0,-1,26), 25, 55,22, 2.7,(1,.71,.43), .57,(1,.87,.80), .26),
    (100, (-22,-44,9), (0,-4,17), 26, 78,5, 1.65,(1,.49,.22), .33,(.96,.71,.72), .62),
    (121, (-9,-29,4.3), (0,-9,8.2), 26, 87,-4, 0,(.94,.43,.23), .16,(.43,.57,.88), 1.14),
    (144, (-1.5,-20,2.4), (0,-9.5,5.1), 25, 91,-9, 0,(.88,.42,.25), .12,(.36,.49,.84), 1.5),
]
def key(obj, path, value, frame):
    setattr(obj, path, value)
    obj.keyframe_insert(data_path=path, frame=frame)

for frame, position, target, lens, az, el, power, color, sky, tint, lights in states:
    key(camera, 'location', position, frame)
    key(camera, 'rotation_euler', (Vector(target)-Vector(position)).to_track_quat('-Z','Y').to_euler(), frame)
    key(camera.data, 'lens', lens, frame)
    az, el = map(math.radians, (az, el))
    direction = Vector((-math.sin(az)*math.cos(el), math.cos(az)*math.cos(el), -math.sin(el)))
    key(sun, 'rotation_euler', direction.to_track_quat('-Z','Y').to_euler(), frame)
    key(sun.data, 'energy', power, frame)
    key(sun.data, 'color', color, frame)
    key(background.inputs['Strength'], 'default_value', sky, frame)
    key(sky_tint.inputs[2], 'default_value', (*tint,1), frame)
    for strength, base in emitters:
        key(strength, 'default_value', base*lights, frame)
proof = 'proof' in arguments[1:]
if proof:
    scene.render.resolution_percentage = 55
    scene.cycles.samples = 4
scene.frame_start, scene.frame_end = 1, 144
frames = [1, 53, 100, 144] if proof else [1 + round(i * 143 / 71) for i in range(72)]
for index, frame in enumerate(frames, 1):
    number = frame if proof else index
    dest = out / f"{number:04d}.jpg"
    if dest.exists():
        continue
    scene.frame_set(frame)
    scene.render.filepath = str(dest)
    bpy.ops.render.render(write_still=True)
