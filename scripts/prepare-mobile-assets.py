"""Deriva os arquivos de visita para celular. Requer Pillow e OpenCV."""
import io
import json
from pathlib import Path
import struct

import cv2
from PIL import Image

STUDIES = Path(__file__).resolve().parents[1] / "public" / "estudos"


def mobile_name(path):
    return path.with_stem(path.stem + "-mobile")


def resize_glb(path, destination, edge, quality):
    raw = path.read_bytes()
    json_size = struct.unpack_from("<I", raw, 12)[0]
    scene = json.loads(raw[20:20 + json_size])
    binary = memoryview(raw)[28 + json_size:]
    output = bytearray()
    images = {image["bufferView"]: image for image in scene.get("images", [])}

    def copy_view(view, image=None):
        if view["buffer"] != 0:  # Buffer virtual de fallback do Meshopt.
            return
        start = view.get("byteOffset", 0)
        chunk = binary[start:start + view["byteLength"]]
        if image:
            with Image.open(io.BytesIO(chunk)) as texture:
                texture.thumbnail((edge, edge), Image.Resampling.LANCZOS)
                rgba = texture.convert("RGBA")
                encoded = io.BytesIO()
                if rgba.getchannel("A").getextrema()[0] < 255:
                    rgba.save(encoded, "PNG", optimize=True)
                    image["mimeType"] = "image/png"
                else:
                    rgba.convert("RGB").save(encoded, "JPEG", quality=quality, subsampling=0)
                    image["mimeType"] = "image/jpeg"
                chunk = encoded.getvalue()
        view.update(byteOffset=len(output), byteLength=len(chunk))
        output.extend(chunk)
        output.extend(bytes(-len(output) % 4))

    for index, view in enumerate(scene["bufferViews"]):
        copy_view(view, images.get(index))
        compressed = view.get("extensions", {}).get("EXT_meshopt_compression")
        if compressed:
            copy_view(compressed)
    scene["buffers"][0]["byteLength"] = len(output)
    metadata = json.dumps(scene, ensure_ascii=False, separators=(",", ":")).encode()
    metadata += b" " * (-len(metadata) % 4)
    header = struct.pack("<4sIII4s", b"glTF", 2, 28 + len(metadata) + len(output), len(metadata), b"JSON")
    destination.write_bytes(header + metadata + struct.pack("<I4s", len(output), b"BIN\0") + output)


def mobile_light(path):
    light = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    height, width = light.shape[:2]
    ratio = min(1, 768 / width)
    resized = cv2.resize(light, (round(width * ratio), round(height * ratio)), interpolation=cv2.INTER_AREA)
    if not cv2.imwrite(str(mobile_name(path)), resized):
        raise OSError(path)


if __name__ == "__main__":
    for model in [STUDIES / "residencia/residencia.glb", *STUDIES.glob("visitas/*/modelo.glb")]:
        resize_glb(model, mobile_name(model), 512, 86)
    for hdr in ["residencia/entorno.hdr", "residencia/horizonte.hdr", "residencia/reflexo-cozinha.hdr", "visitas/torre/ceu.hdr", "visitas/garagem/reflexos.hdr"]:
        mobile_light(STUDIES / hdr)
