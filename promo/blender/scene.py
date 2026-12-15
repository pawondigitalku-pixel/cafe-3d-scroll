"""Belajar Ceria promo diorama, built from scratch with Blender's Python API.
Usage: blender -b -P scene.py -- <mode> <out> [w h samples]
 mode: still | wide | tall | video | test
"""
import bpy, math, os, sys
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['test', os.path.join(HERE, 'test.png')]
MODE, OUT = argv[0], argv[1]
W = int(argv[2]) if len(argv) > 2 else 1080
H = int(argv[3]) if len(argv) > 3 else 1080
SAMPLES = int(argv[4]) if len(argv) > 4 else 48

# ---------- reset ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1,)

PAL = dict(sky='#CFE7E8', ink='#0B3B5C', orange='#D9722A', mustard='#E8B443', teal='#218C7A', grass='#7DBE98',
           cream='#F4ECDD', cloud='#FDFBF2', soil='#C98552', coral='#FF6B4A', sun='#FFC23D', blue='#3D7BF7',
           pink='#F2668B', white='#FFFFFF', green='#13A38E', grape='#8D5BE8')
MATS = {}
def mat(key, hexc=None, rough=.6, emit=0.0):
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new(key); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(hexc or PAL[key])
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = lin(hexc or PAL[key]); b.inputs['Emission Strength'].default_value = emit
    MATS[key] = m; return m

def put(o, m=None, smooth=False, bevel=0.0, segs=3):
    if m: o.data.materials.append(m if not isinstance(m, str) else mat(m))
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    if bevel:
        md = o.modifiers.new('bev', 'BEVEL'); md.width = bevel; md.segments = segs; md.limit_method = 'ANGLE'
    return o

def cube(name, loc, size, m, bevel=.06, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    bpy.ops.object.transform_apply(scale=True)
    return put(o, m, True, bevel)

def ball(name, loc, r, m, scale=(1, 1, 1), seg=24):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=r, segments=seg, ring_count=seg // 2)
    o = bpy.context.object; o.name = name; o.scale = scale
    return put(o, m, True)

def cyl(name, loc, r, depth, m, rot=(0, 0, 0), verts=48, bevel=.02):
    bpy.ops.mesh.primitive_cylinder_add(location=loc, radius=r, depth=depth, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name = name
    return put(o, m, True, bevel)

def parent(child, par):
    child.parent = par; child.matrix_parent_inverse = par.matrix_world.inverted()

FONT_T = bpy.data.fonts.load(os.path.join(HERE, 'fonts', 'PatrickHandSC.ttf'))
FONT_F = bpy.data.fonts.load(os.path.join(HERE, 'fonts', 'Fredoka.ttf'))
def text(name, body, loc, size, m, font=FONT_F, extrude=.05, rot=(math.radians(90), 0, 0), bevel=.012):
    cu = bpy.data.curves.new(name, 'FONT'); cu.body = body; cu.font = font; cu.size = size
    cu.extrude = extrude; cu.bevel_depth = bevel; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    cu.materials.append(mat(m) if isinstance(m, str) else m)
    return o

def drive(o, path, idx, expr):
    d = o.driver_add(path, idx).driver; d.type = 'SCRIPTED'; d.expression = expr

# ---------- world ----------
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = lin(PAL['sky']); bg.inputs[1].default_value = 1.0

# ---------- island ----------
isl = cyl('island', (0, .6, -.35), 7.2, .7, 'soil', verts=96, bevel=.18)
top = cyl('lawn', (0, .6, .02), 7.25, .08, 'grass', verts=96, bevel=.03)
path = []
for i, (x, y, s) in enumerate([(-1.7, -1.1, .42), (-1.35, -1.9, .48), (-1.7, -2.8, .55), (-1.3, -3.8, .6)]):
    st = cyl(f'stone{i}', (x, y, .08), s, .06, 'cream', verts=32); st.scale = (1, .62, 1)
# hills behind
for i, (x, y, r, sz) in enumerate([(-4.6, 5.2, 3.2, 1.0), (.2, 6.4, 3.8, 1.3), (5.0, 5.0, 3.0, .9)]):
    ball(f'hill{i}', (x, y, 0), r, 'teal', scale=(1.25, .6, .62 * sz))
# grass tufts
for i, (x, y) in enumerate([(-4.2, -2.6), (3.6, -3.2), (4.8, -.4), (-5.2, .4), (.9, -4.6), (-3.1, -4.4)]):
    for k in range(3):
        cyl(f'tuft{i}{k}', (x + (k - 1) * .1, y, .25), .035, .42, 'teal', rot=(0, math.radians((k - 1) * 22), 0), verts=8, bevel=0)

# ---------- house with solar panels ----------
hx, hy = -2.6, 1.4
cube('walls', (hx, hy, .95), (2.6, 2.0, 1.9), 'mustard', .04)
# gable roof built from vertices: eaves at z 1.9, ridge at z 3.0
from mathutils import Matrix
me = bpy.data.meshes.new('roof'); X, Y = 1.5, 1.25
V = [(-X, -Y, 1.85), (X, -Y, 1.85), (X, Y, 1.85), (-X, Y, 1.85), (-X, 0, 3.0), (X, 0, 3.0)]
F = [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)]
me.from_pydata(V, [], F); me.update()
roof = bpy.data.objects.new('roof', me); sc.collection.objects.link(roof); roof.location = (hx, hy, 0)
sol_r = roof.modifiers.new('sol', 'SOLIDIFY'); sol_r.thickness = .08
put(roof, 'orange', False, .03)
# solar panel lying on the front slope
ang = math.atan2(Y, 3.0 - 1.85)  # slope tilt from vertical
th = math.radians(90) - ang
rotm = Matrix.Rotation(math.atan2(1.15, 1.25), 3, 'X')
nrm = rotm @ Vector((0, 0, 1))
mid = Vector((hx, hy - Y / 2, (1.85 + 3.0) / 2)) + nrm * .1
rx = math.atan2(1.15, 1.25)
pan = cube('panelbase', tuple(mid), (2.4, 1.2, .05), 'ink', .01, rot=(rx, 0, 0))
for r in range(2):
    for c in range(4):
        t = cube(f'cell{r}{c}', (0, 0, 0), (.52, .48, .04), 'cream', .008)
        t.location = mid + rotm @ Vector(((c - 1.5) * .57, (r - .5) * .54, .035)); t.rotation_euler = (rx, 0, 0)
for i, x in enumerate((-.75, .75)):
    cube(f'win{i}', (hx + x, hy - 1.01, 1.15), (.62, .06, .58), 'cream', .02)
    cube(f'winbar{i}', (hx + x, hy - 1.05, 1.15), (.05, .04, .58), 'ink', .0)
cube('door', (hx, hy - 1.01, .55), (.55, .06, 1.08), 'orange', .02)
ball('knob', (hx + .17, hy - 1.06, .55), .04, 'ink')

# ---------- power pole + wire ----------
px, py = 3.4, 2.2
cyl('pole', (px, py, 1.9), .09, 3.8, 'orange', verts=24)
cube('arm', (px, py, 3.45), (1.3, .12, .12), 'orange', .03)
cu = bpy.data.curves.new('wire', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .018
sp = cu.splines.new('BEZIER'); sp.bezier_points.add(1)
p0, p1 = sp.bezier_points
p0.co = (px - .6, py, 3.5); p1.co = (hx + 1.2, hy, 2.9)
p0.handle_left = p0.co; p0.handle_right = (px - 1.8, py, 2.7); p1.handle_left = (hx + 2.4, hy, 2.4); p1.handle_right = p1.co
w = bpy.data.objects.new('wire', cu); sc.collection.objects.link(w); cu.materials.append(mat('ink'))

# ---------- sun + clouds ----------
sun = bpy.data.objects.new('sunrig', None); sc.collection.objects.link(sun); sun.location = (5.6, 7.0, 7.4)
s = ball('sunball', (0, 0, 0), 1.0, mat('sunm', PAL['mustard'], emit=.6)); s.parent = sun; s.location = (0, 0, 0)
for i in range(8):
    a = i * math.pi / 4
    r = cyl(f'ray{i}', (0, 0, 0), .07, .55, mat('sunm'), verts=12, bevel=0)
    r.parent = sun; r.location = (math.cos(a) * 1.55, 0, math.sin(a) * 1.55); r.rotation_euler = (0, -a + math.pi / 2, 0)
drive(sun, 'rotation_euler', 1, 'frame*0.012')
clouds = []
for j, (cx, cy, cz, k) in enumerate([(-5.6, 6.8, 6.4, 1.0), (7.6, 5.5, 3.4, .7), (-8.4, 5.0, 3.2, .6)]):
    cl = bpy.data.objects.new(f'cloud{j}', None); sc.collection.objects.link(cl); cl.location = (cx, cy, cz)
    for i, (x, z, r) in enumerate([(-.9, 0, .55), (-.25, .3, .75), (.55, .15, .62), (1.1, -.05, .42)]):
        b = ball(f'c{j}{i}', (0, 0, 0), r * k, 'cloud', scale=(1, .7, .85)); b.parent = cl; b.location = (x * k, 0, z * k)
    drive(cl, 'location', 0, f'{cx}+0.5*sin(frame*0.02+{j})')

# ---------- robot (the coding mascot) ----------
rob = bpy.data.objects.new('robot', None); sc.collection.objects.link(rob); rob.location = (2.35, -1.7, 0)
def rp(o, loc):
    o.parent = rob; o.location = loc; return o
rp(cube('rbody', (0, 0, 0), (.78, .62, .62), 'blue', .12), (0, 0, .58))
rp(cube('rhead', (0, 0, 0), (.86, .66, .6), 'white', .16), (0, 0, 1.2))
rp(cube('rface', (0, 0, 0), (.62, .05, .36), 'ink', .06), (0, -.33, 1.2))
for i, x in enumerate((-.15, .15)):
    rp(ball(f'reye{i}', (0, 0, 0), .065, mat('eye', '#7FE3FF', emit=2.0)), (x, -.36, 1.23))
rp(cyl('rant', (0, 0, 0), .03, .3, 'ink', verts=12), (0, 0, 1.6))
rp(ball('rbulb', (0, 0, 0), .09, mat('bulb', PAL['coral'], emit=.8)), (0, 0, 1.78))
for i, x in enumerate((-.24, .24)):
    rp(cyl(f'rwheel{i}', (0, 0, 0), .17, .14, 'ink', rot=(0, math.radians(90), 0), verts=32), (x * 1.6, 0, .18))
    rp(cube(f'rarm{i}', (0, 0, 0), (.12, .12, .42), 'blue', .05), (x * 2.05, 0, .62))
rp(ball('rstar', (0, 0, 0), .0001, 'sun'), (0, 0, 0))
drive(rob, 'location', 2, '0.22*abs(sin(frame*0.16))')
drive(rob, 'rotation_euler', 2, 'radians(-25)+0.18*sin(frame*0.08)')

# star the robot wants
star = bpy.data.objects.new('starrig', None); sc.collection.objects.link(star); star.location = (3.5, -4.3, .8)
bpy.ops.mesh.primitive_circle_add(vertices=10, radius=1.0, fill_type='NGON')
st = bpy.context.object
for i, v in enumerate(st.data.vertices):
    rr = .42 if i % 2 == 0 else .19; a = math.pi / 2 + i * math.pi / 5; v.co = (math.cos(a) * rr, math.sin(a) * rr, 0)
sol = st.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .14; sol.offset = 0
put(st, mat('starm', PAL['sun'], emit=.3), False, .03); st.parent = star; st.location = (0, 0, 0); st.rotation_euler = (math.radians(90), 0, 0)
drive(star, 'rotation_euler', 2, 'frame*0.05')
drive(star, 'location', 2, '0.8+0.12*sin(frame*0.1)')

# ---------- letter blocks ----------
blocks = [('A', (-3.9, -2.2, .4), 'coral', 0, 12), ('B', (-3.0, -3.1, .4), 'sun', 1, -18), ('C', (-3.5, -2.55, 1.2), 'green', 2, 8),
          ('1', (-.3, -3.6, .32), 'blue', 3, 22), ('2', (.55, -3.95, .32), 'pink', 4, -10), ('3', (5.0, .3, .36), 'grape', 5, -30)]
for ch, loc, col, ph, rz in blocks:
    sz = .8 if loc[2] > .35 else .64
    piv = bpy.data.objects.new(f'blk{ch}', None); sc.collection.objects.link(piv); piv.location = loc
    b = cube(f'blkbox{ch}', (0, 0, 0), (sz, sz, sz), col, .08); b.parent = piv; b.location = (0, 0, 0)
    t = text(f'blktxt{ch}', ch, (0, 0, 0), sz * .78, 'white', FONT_F, extrude=.03)
    t.parent = piv; t.location = (0, -sz / 2 - .02, 0)
    piv.rotation_euler = (0, 0, math.radians(rz))
    drive(piv, 'location', 2, f'{loc[2]}+0.09*sin(frame*0.12+{ph})')

# ---------- phone with the real app ----------
phone = bpy.data.objects.new('phone', None); sc.collection.objects.link(phone)
phone.location = (.35, -1.6, 2.0); phone.rotation_euler = (math.radians(8), 0, math.radians(-10)); phone.scale = (1.4, 1.4, 1.4)
pb = cube('phonebody', (0, 0, 0), (1.32, .12, 2.72), 'ink', .1); pb.parent = phone; pb.location = (0, 0, 0)
SCREENS = ['scr_hub.png', 'scr_code.png', 'scr_story.png', 'scr_body.png']
screens = []
for i, f in enumerate(SCREENS):
    bpy.ops.mesh.primitive_plane_add(size=1); pl = bpy.context.object; pl.name = f'screen{i}'
    pl.scale = (1.2, 2.6, 1); bpy.ops.object.transform_apply(scale=True)
    m = bpy.data.materials.new(f'scr{i}'); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(os.path.join(HERE, f))
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[1].default_value = 1.0
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(tex.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
    pl.data.materials.append(m)
    pl.parent = phone; pl.location = (0, -.065, -.02); pl.rotation_euler = (math.radians(90), 0, 0)
    screens.append(pl)

# ---------- 3D title ----------
title = text('title', 'Belajar Ceria', (0, 3.4, 5.5), 2.2, 'ink', FONT_T, extrude=.12, bevel=.02)
sub = text('sub', 'Bermain  •  Membaca  •  Berkarya', (0, 3.4, 4.3), .55, mat('subm', PAL['orange']), FONT_F, extrude=.03, bevel=.006)

# ---------- lights ----------
ld = bpy.data.lights.new('key', 'SUN'); ld.energy = 3.2; ld.angle = math.radians(8)
lo = bpy.data.objects.new('key', ld); sc.collection.objects.link(lo); lo.rotation_euler = (math.radians(50), math.radians(-6), math.radians(-35))

# ---------- camera ----------
cam_d = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
tgt = bpy.data.objects.new('tgt', None); sc.collection.objects.link(tgt)
tc = cam.constraints.new('TRACK_TO'); tc.target = tgt; tc.track_axis = 'TRACK_NEGATIVE_Z'; tc.up_axis = 'UP_Y'
def place_cam(angle_deg, radius, height, target=(0, 0, 1.6), lens=40):
    a = math.radians(angle_deg); cam.location = (math.sin(a) * radius, -math.cos(a) * radius, height)
    tgt.location = target; cam_d.lens = lens

# ---------- render settings ----------
r = sc.render; r.engine = 'CYCLES'; r.resolution_x = W; r.resolution_y = H; r.resolution_percentage = 100
sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_adaptive_sampling = True
sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 0
try:
    sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception:
    sc.cycles.use_denoising = False
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
# navy outlines, like the app's line art
r.use_freestyle = True; r.line_thickness_mode = 'ABSOLUTE'; r.line_thickness = max(1.4, W / 540)
vl = sc.view_layers[0]; fs = vl.freestyle_settings; ls = fs.linesets[0] if fs.linesets else fs.linesets.new('L')
fs.use_culling = True
ls.select_by_visibility = True; ls.select_by_edge_types = True
ls.select_silhouette = True; ls.select_border = True; ls.select_crease = False; ls.select_external_contour = True
if ls.linestyle is None: ls.linestyle = bpy.data.linestyles.new('LS')
lst = ls.linestyle; lst.color = lin(PAL['ink'])[:3]; lst.thickness = max(1.4, W / 540)
for o in screens + [title, sub]:
    pass
# keep text and screen free of outline clutter: exclude via a collection
ex = bpy.data.collections.new('noline'); sc.collection.children.link(ex)
for o in screens:
    for c in o.users_collection: c.objects.unlink(o)
    ex.objects.link(o)
ls.select_by_collection = True; ls.collection = ex; ls.collection_negation = 'EXCLUSIVE'

def show_screen(k):
    for i, s in enumerate(screens): s.hide_render = i != k

# ---------- modes ----------
if MODE in ('still', 'test'):
    sc.frame_set(30); show_screen(0); place_cam(-14, 13.2, 4.3, (0, 0, 2.2), 38)
elif MODE == 'tall':
    sc.frame_set(30); show_screen(1); cam_d.sensor_fit = 'HORIZONTAL'; place_cam(-12, 15.5, 4.0, (0, 0, 2.6), 33)
elif MODE == 'wide':
    sc.frame_set(30); show_screen(2); place_cam(-6, 17.0, 3.8, (0, 0, 3.1), 33)
elif MODE in ('video', 'blend'):
    sc.frame_start, sc.frame_end = 1, 192; r.fps = 24
    # screen changes every 60 frames, with a little phone bounce at each change
    for i, s in enumerate(screens):
        for f in range(1, 241):
            pass
        s.hide_render = i != 0; s.keyframe_insert('hide_render', frame=1)
        for k in range(1, 4):
            s.hide_render = i != k; s.keyframe_insert('hide_render', frame=k * 48)
    for k in range(4):
        f = max(1, k * 48)
        phone.scale = (1.4, 1.4, 1.4); phone.keyframe_insert('scale', frame=f)
        phone.scale = (1.5, 1.5, 1.5); phone.keyframe_insert('scale', frame=f + 4)
        phone.scale = (1.4, 1.4, 1.4); phone.keyframe_insert('scale', frame=f + 10)
    # title pops in
    for o, f0 in ((title, 1), (sub, 8)):
        o.scale = (.35, .35, .35); o.keyframe_insert('scale', frame=f0)
        o.scale = (1.12, 1.12, 1.12); o.keyframe_insert('scale', frame=f0 + 10)
        o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=f0 + 16)
    # slow orbit + push in
    tgt.location = (0, 0, 2.2); cam_d.lens = 38
    for f, ang, rad, hgt in ((1, -24, 14.8, 4.8), (192, 10, 13.0, 4.1)):
        a = math.radians(ang); cam.location = (math.sin(a) * rad, -math.cos(a) * rad, hgt); cam.keyframe_insert('location', frame=f)
    r.image_settings.file_format = 'PNG'
    r.filepath = OUT
    if MODE == 'blend':
        r.resolution_x, r.resolution_y = 1080, 1080; sc.frame_set(1)
        bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=OUT, compress=True); sys.exit(0)
    if os.environ.get('VSTEP'): sc.frame_step = int(os.environ['VSTEP'])
    bpy.ops.render.render(animation=True)
    sys.exit(0)

r.image_settings.file_format = 'PNG'; r.filepath = OUT
bpy.ops.render.render(write_still=True)
