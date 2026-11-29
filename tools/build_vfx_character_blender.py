"""
Build & animate stylized VFX Target Hero (`vfx_hero.glb`) in Blender 4.5.0 headless.
Exports 15-bone rigged mesh with 9 elemental reaction animation clips:
  Idle, Electrocuted, BurnPanic, Frozen, Knockback, VoidLift, HitStagger, WindBlown, Blessed
"""
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

OUT_GLB = "/Users/thanhlong/Documents/Muse Game/vfx-studio-1000/assets/models/vfx_hero.glb"


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, base_rgba, metallic=0.2, roughness=0.5, emissive_rgba=None, emit_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = base_rgba
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emissive_rgba and emit_strength > 0.0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emissive_rgba
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emit_strength
    return mat


def add_part_box(parts, name, bone_name, mat_idx, size, center, rot=(0, 0, 0), bevel_w=0.012, taper_top=1.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    for v in bm.verts:
        k = taper_top if v.co.z > 0 else 1.0
        v.co.x *= sx * k
        v.co.y *= sy * k
        v.co.z *= sz
    if bevel_w > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel_w, segments=1, affect="EDGES")
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Euler(rot, "XYZ").to_matrix())
    bmesh.ops.translate(bm, verts=bm.verts, vec=center)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.material_index = mat_idx
    parts.append((mesh, bone_name))


def add_part_cyl(parts, name, bone_name, mat_idx, r_bot, r_top, depth, center, rot=(0, 0, 0), segs=10):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r_bot, radius2=r_top, depth=depth
    )
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Euler(rot, "XYZ").to_matrix())
    bmesh.ops.translate(bm, verts=bm.verts, vec=center)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.material_index = mat_idx
    parts.append((mesh, bone_name))


def build_armature():
    arm_data = bpy.data.armatures.new("VFXHeroArmature")
    arm_obj = bpy.data.objects.new("VFXHeroRig", arm_data)
    bpy.context.scene.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")

    eb = arm_data.edit_bones
    specs = [
        ("Hips",       None,         (0.0,   0.0,  0.90), (0.0,   0.0,  1.05), (0, -1, 0)),
        ("Spine",      "Hips",       (0.0,   0.0,  1.05), (0.0,   0.0,  1.22), (0, -1, 0)),
        ("Chest",      "Spine",      (0.0,   0.0,  1.22), (0.0,   0.0,  1.43), (0, -1, 0)),
        ("Neck",       "Chest",      (0.0,   0.0,  1.43), (0.0,   0.0,  1.51), (0, -1, 0)),
        ("Head",       "Neck",       (0.0,   0.0,  1.51), (0.0,   0.0,  1.83), (0, -1, 0)),
        ("Shoulder_L", "Chest",      (0.14,  0.0,  1.38), (0.26,  0.0,  1.38), (0, -1, 0)),
        ("UpperArm_L", "Shoulder_L", (0.26,  0.0,  1.38), (0.28,  0.0,  1.12), (0, -1, 0)),
        ("ForeArm_L",  "UpperArm_L", (0.28,  0.0,  1.12), (0.29, -0.04, 0.85), (0, -1, 0)),
        ("Shoulder_R", "Chest",      (-0.14, 0.0,  1.38), (-0.26, 0.0,  1.38), (0, -1, 0)),
        ("UpperArm_R", "Shoulder_R", (-0.26, 0.0,  1.38), (-0.28, 0.0,  1.12), (0, -1, 0)),
        ("ForeArm_R",  "UpperArm_R", (-0.28, 0.0,  1.12), (-0.29,-0.04, 0.85), (0, -1, 0)),
        ("Thigh_L",    "Hips",       (0.11,  0.0,  0.90), (0.12,  0.0,  0.48), (0, -1, 0)),
        ("Shin_L",     "Thigh_L",    (0.12,  0.0,  0.48), (0.12,  0.0,  0.04), (0, -1, 0)),
        ("Thigh_R",    "Hips",       (-0.11, 0.0,  0.90), (-0.12, 0.0,  0.48), (0, -1, 0)),
        ("Shin_R",     "Thigh_R",    (-0.12, 0.0,  0.48), (-0.12, 0.0,  0.04), (0, -1, 0)),
        ("Cape_1",     "Chest",      (0.0,   0.14, 1.38), (0.0,   0.22, 0.88), (0,  1, 0)),
        ("Cape_2",     "Cape_1",     (0.0,   0.22, 0.88), (0.0,   0.30, 0.36), (0,  1, 0)),
    ]

    bones = {}
    for bname, parent, head, tail, roll_vec in specs:
        b = eb.new(bname)
        b.head = head
        b.tail = tail
        b.align_roll(Vector(roll_vec))
        if parent:
            b.parent = bones[parent]
        bones[bname] = b

    bpy.ops.object.mode_set(mode="POSE")
    for pb in arm_obj.pose.bones:
        pb.rotation_mode = "XYZ"
    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def build_hero_mesh(arm_obj):
    mats = [
        make_mat("ArmorDark",    (0.09, 0.13, 0.22, 1.0), metallic=0.55, roughness=0.38),                 # 0
        make_mat("ArmorTrim",    (0.68, 0.76, 0.88, 1.0), metallic=0.85, roughness=0.25),                 # 1
        make_mat("EmissiveCore", (0.12, 0.88, 1.00, 1.0), metallic=0.1, roughness=0.2,
                 emissive_rgba=(0.15, 0.92, 1.0, 1.0), emit_strength=2.6),                                # 2
        make_mat("VisorGold",    (1.00, 0.72, 0.18, 1.0), metallic=0.65, roughness=0.24,
                 emissive_rgba=(1.0, 0.65, 0.12, 1.0), emit_strength=1.5),                                # 3
        make_mat("HeroCape",     (0.62, 0.08, 0.18, 1.0), metallic=0.05, roughness=0.62),                 # 4
    ]

    parts = []
    # Pelvis & Belt (Hips)
    add_part_box(parts, "Pelvis", "Hips", 0, (0.28, 0.19, 0.16), (0, 0, 0.92), bevel_w=0.018, taper_top=1.05)
    add_part_box(parts, "Belt", "Hips", 1, (0.31, 0.22, 0.055), (0, 0, 0.98), bevel_w=0.008)
    add_part_box(parts, "Buckle", "Hips", 3, (0.09, 0.04, 0.06), (0, -0.115, 0.98), bevel_w=0.006)
    add_part_box(parts, "Tasset_L", "Hips", 0, (0.09, 0.15, 0.18), (0.16, 0.0, 0.84), rot=(0, -0.18, 0), bevel_w=0.01)
    add_part_box(parts, "Tasset_R", "Hips", 0, (0.09, 0.15, 0.18), (-0.16, 0.0, 0.84), rot=(0, 0.18, 0), bevel_w=0.01)

    # Abdomen (Spine)
    add_part_box(parts, "Abdomen", "Spine", 0, (0.26, 0.18, 0.19), (0, 0, 1.12), bevel_w=0.015, taper_top=1.10)

    # Chest & Glowing Emblem (Chest)
    add_part_box(parts, "Torso", "Chest", 0, (0.36, 0.23, 0.24), (0, 0, 1.32), bevel_w=0.022, taper_top=1.16)
    add_part_box(parts, "ChestPlate", "Chest", 1, (0.32, 0.07, 0.18), (0, -0.105, 1.34), bevel_w=0.012, taper_top=1.12)
    add_part_box(parts, "ChestCore", "Chest", 2, (0.08, 0.03, 0.10), (0, -0.14, 1.34), rot=(0, math.pi * 0.25, 0), bevel_w=0.005)
    add_part_box(parts, "Collar", "Chest", 1, (0.22, 0.20, 0.06), (0, 0.0, 1.44), bevel_w=0.01)

    # Neck & Stylized Helmeted Head (Head)
    add_part_cyl(parts, "NeckCol", "Neck", 0, 0.065, 0.06, 0.10, (0, 0, 1.47))
    add_part_box(parts, "Helmet", "Head", 0, (0.24, 0.25, 0.25), (0, 0, 1.66), bevel_w=0.032, taper_top=0.92)
    add_part_box(parts, "FaceMask", "Head", 1, (0.18, 0.05, 0.14), (0, -0.115, 1.63), bevel_w=0.008)
    add_part_box(parts, "Visor", "Head", 2, (0.17, 0.04, 0.055), (0, -0.135, 1.66), bevel_w=0.005)
    # V-fin / Crest horns for unmistakable heroic silhouette
    add_part_box(parts, "CrestCenter", "Head", 3, (0.035, 0.18, 0.09), (0, -0.04, 1.82), rot=(-0.2, 0, 0), bevel_w=0.005, taper_top=0.55)
    add_part_box(parts, "Horn_L", "Head", 3, (0.03, 0.04, 0.16), (0.09, -0.12, 1.79), rot=(-0.35, 0.65, 0), bevel_w=0.004, taper_top=0.3)
    add_part_box(parts, "Horn_R", "Head", 3, (0.03, 0.04, 0.16), (-0.09, -0.12, 1.79), rot=(-0.35, -0.65, 0), bevel_w=0.004, taper_top=0.3)

    # Shoulders, Arms, Gauntlets & Fists
    for side, sgn in (("L", 1.0), ("R", -1.0)):
        add_part_box(parts, f"Pauldron_{side}", f"Shoulder_{side}", 1, (0.16, 0.20, 0.14), (0.25 * sgn, 0.0, 1.42),
                     rot=(0, -0.35 * sgn, 0), bevel_w=0.015, taper_top=0.78)
        add_part_box(parts, f"PauldronSpike_{side}", f"Shoulder_{side}", 2, (0.04, 0.04, 0.10), (0.31 * sgn, 0.0, 1.47),
                     rot=(0, -0.55 * sgn, 0), bevel_w=0.004, taper_top=0.35)
        add_part_cyl(parts, f"UpArm_{side}", f"UpperArm_{side}", 0, 0.06, 0.068, 0.24, (0.27 * sgn, 0.0, 1.25))
        add_part_box(parts, f"Gauntlet_{side}", f"ForeArm_{side}", 1, (0.115, 0.115, 0.23), (0.285 * sgn, -0.02, 0.99), bevel_w=0.014, taper_top=0.88)
        add_part_box(parts, f"Fist_{side}", f"ForeArm_{side}", 0, (0.085, 0.09, 0.08), (0.29 * sgn, -0.04, 0.85), bevel_w=0.012)

    # Thighs, Knee Guards, Shins & Boots
    for side, sgn in (("L", 1.0), ("R", -1.0)):
        add_part_cyl(parts, f"Thigh_{side}", f"Thigh_{side}", 0, 0.075, 0.09, 0.40, (0.115 * sgn, 0.0, 0.69))
        add_part_box(parts, f"Knee_{side}", f"Shin_{side}", 1, (0.11, 0.09, 0.10), (0.12 * sgn, -0.045, 0.48), bevel_w=0.01)
        add_part_cyl(parts, f"Shin_{side}", f"Shin_{side}", 0, 0.068, 0.078, 0.34, (0.12 * sgn, 0.0, 0.29))
        add_part_box(parts, f"Boot_{side}", f"Shin_{side}", 1, (0.12, 0.22, 0.11), (0.12 * sgn, -0.035, 0.055), bevel_w=0.014, taper_top=0.82)

    # Flowing 2-Segment Cape
    add_part_box(parts, "CapeUpper", "Cape_1", 4, (0.42, 0.03, 0.50), (0, 0.17, 1.14), rot=(0.14, 0, 0), bevel_w=0.006, taper_top=0.72)
    add_part_box(parts, "CapeLower", "Cape_2", 4, (0.52, 0.03, 0.54), (0, 0.25, 0.64), rot=(0.16, 0, 0), bevel_w=0.006, taper_top=0.82)

    # Combine into single skinned Mesh Object with per-bone vertex groups
    combined_bm = bmesh.new()
    vert_bone_ranges = []
    for sub_mesh, bname in parts:
        start_idx = len(combined_bm.verts)
        combined_bm.from_mesh(sub_mesh)
        combined_bm.verts.ensure_lookup_table()
        end_idx = len(combined_bm.verts)
        vert_bone_ranges.append((bname, range(start_idx, end_idx)))
        bpy.data.meshes.remove(sub_mesh)

    hero_mesh = bpy.data.meshes.new("VFXHeroMesh")
    combined_bm.to_mesh(hero_mesh)
    combined_bm.free()

    for m in mats:
        hero_mesh.materials.append(m)

    hero_obj = bpy.data.objects.new("VFXHero", hero_mesh)
    bpy.context.scene.collection.objects.link(hero_obj)

    for bname, vrange in vert_bone_ranges:
        vg = hero_obj.vertex_groups.get(bname) or hero_obj.vertex_groups.new(name=bname)
        vg.add(list(vrange), 1.0, "REPLACE")

    mod = hero_obj.modifiers.new(name="Armature", type="ARMATURE")
    mod.object = arm_obj
    hero_obj.parent = arm_obj
    return hero_obj


def bake_action(arm_obj, name, n_frames, pose_fn, interpolation="LINEAR"):
    act = bpy.data.actions.new(name=name)
    arm_obj.animation_data_create()
    arm_obj.animation_data.action = act

    for f in range(1, n_frames + 1):
        t = (f - 1) / max(1, n_frames - 1)
        # Clear all poses cleanly each frame
        for pb in arm_obj.pose.bones:
            pb.location = (0.0, 0.0, 0.0)
            pb.rotation_euler = (0.0, 0.0, 0.0)
        pose_fn(arm_obj.pose.bones, t, f)
        for pb in arm_obj.pose.bones:
            pb.keyframe_insert(data_path="rotation_euler", frame=f)
            if pb.name == "Hips":
                pb.keyframe_insert(data_path="location", frame=f)

    # Set interpolation cleanly in Blender 4.x
    if hasattr(act, "fcurves"):
        for fc in act.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = interpolation

    # Push onto NLA track so glTF exports EVERY action distinctly
    track = arm_obj.animation_data.nla_tracks.new()
    track.name = name
    strip = track.strips.new(name, 1, act)
    strip.name = name
    track.mute = True


def create_all_animations(arm_obj):
    # Note bone rotation convention (from align_roll((0, -1, 0))):
    # Torso (pointing +Z): rot.x > 0 bends forward (-Y), rot.x < 0 arches backward (+Y)
    # Limbs (pointing -Z): rot.x < 0 swings limb forward (-Y), rot.x > 0 swings backward (+Y)
    # Shoulder_L (+X): rot.z > 0 lifts arm up/out; Shoulder_R (-X): rot.z < 0 lifts arm up/out

    def anim_idle(pb, t, f):
        a = t * math.pi * 2.0
        s = math.sin(a)
        pb["Hips"].location = (0, 0, -0.025 + s * 0.015)
        pb["Spine"].rotation_euler = (0.06, 0, 0)
        pb["Chest"].rotation_euler = (0.05 + s * 0.02, 0, 0)
        pb["Head"].rotation_euler = (-0.05, 0, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, -0.15)
        pb["Shoulder_R"].rotation_euler = (0, 0, 0.15)
        pb["UpperArm_L"].rotation_euler = (-0.22 + s * 0.04, 0, 0.12)
        pb["UpperArm_R"].rotation_euler = (-0.22 - s * 0.04, 0, -0.12)
        pb["ForeArm_L"].rotation_euler = (-0.52, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.52, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.10, 0, 0.08)
        pb["Thigh_R"].rotation_euler = (0.10, 0, -0.08)
        pb["Shin_L"].rotation_euler = (0.16, 0, 0)
        pb["Shin_R"].rotation_euler = (0.08, 0, 0)
        pb["Cape_1"].rotation_euler = (0.10 + s * 0.06, 0, 0)
        pb["Cape_2"].rotation_euler = (0.12 + math.cos(a) * 0.08, 0, 0)

    def anim_electrocuted(pb, t, f):
        # High-frequency rigid electric shock convulsion
        a = t * math.pi * 10.0
        jit = math.sin(f * 2.35)
        jit2 = math.cos(f * 3.17)
        pb["Hips"].location = (jit * 0.035, jit2 * 0.03, 0.04 + abs(jit) * 0.04)
        pb["Hips"].rotation_euler = (-0.18 + jit * 0.08, jit2 * 0.10, jit * 0.06)
        pb["Spine"].rotation_euler = (-0.22 + jit * 0.12, jit2 * 0.09, 0)
        pb["Chest"].rotation_euler = (-0.25 + jit2 * 0.14, jit * 0.11, jit * 0.08)
        pb["Head"].rotation_euler = (-0.42 + jit * 0.18, jit2 * 0.14, jit * 0.22)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.48 + jit * 0.22)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.48 - jit2 * 0.22)
        pb["UpperArm_L"].rotation_euler = (-0.45 + jit * 0.25, 0, 0.55 + jit2 * 0.15)
        pb["UpperArm_R"].rotation_euler = (-0.45 + jit2 * 0.25, 0, -0.55 - jit * 0.15)
        pb["ForeArm_L"].rotation_euler = (-0.95 + jit2 * 0.30, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.95 + jit * 0.30, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.35 + jit * 0.12, 0, 0.22)
        pb["Thigh_R"].rotation_euler = (-0.25 - jit2 * 0.12, 0, -0.22)
        pb["Shin_L"].rotation_euler = (0.55 + jit2 * 0.15, 0, 0)
        pb["Shin_R"].rotation_euler = (0.45 + jit * 0.15, 0, 0)
        pb["Cape_1"].rotation_euler = (0.62 + math.sin(a) * 0.18, 0, jit * 0.15)
        pb["Cape_2"].rotation_euler = (0.45 + math.cos(a) * 0.22, 0, jit2 * 0.20)

    def anim_burn_panic(pb, t, f):
        a = t * math.pi * 4.0
        hop = abs(math.sin(a))
        pb["Hips"].location = (math.sin(a * 0.5) * 0.06, 0, -0.04 + hop * 0.12)
        pb["Spine"].rotation_euler = (0.14, math.sin(a) * 0.20, math.cos(a) * 0.14)
        pb["Chest"].rotation_euler = (0.12, math.cos(a) * 0.22, math.sin(a) * 0.16)
        pb["Head"].rotation_euler = (-0.18, math.sin(a * 1.5) * 0.25, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.62 + math.sin(a * 2.0) * 0.35)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.62 + math.cos(a * 2.0) * 0.35)
        pb["UpperArm_L"].rotation_euler = (-1.15 + math.sin(a * 2.0) * 0.55, 0, 0.45)
        pb["UpperArm_R"].rotation_euler = (-1.15 - math.sin(a * 2.0) * 0.55, 0, -0.45)
        pb["ForeArm_L"].rotation_euler = (-0.85 + math.cos(a * 2.0) * 0.4, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.85 - math.cos(a * 2.0) * 0.4, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.55 * max(0, math.sin(a)), 0, 0.12)
        pb["Thigh_R"].rotation_euler = (-0.55 * max(0, -math.sin(a)), 0, -0.12)
        pb["Shin_L"].rotation_euler = (0.65 * max(0, math.sin(a)) + 0.15, 0, 0)
        pb["Shin_R"].rotation_euler = (0.65 * max(0, -math.sin(a)) + 0.15, 0, 0)
        pb["Cape_1"].rotation_euler = (0.48 + math.sin(a) * 0.18, 0, 0)
        pb["Cape_2"].rotation_euler = (0.42 + math.cos(a) * 0.22, 0, 0)

    def anim_frozen(pb, t, f):
        # Locked hunched ice block guard with subtle chill shiver
        sh = math.sin(f * 1.9) * 0.015
        pb["Hips"].location = (0, 0, -0.14)
        pb["Spine"].rotation_euler = (0.28 + sh, 0, 0)
        pb["Chest"].rotation_euler = (0.24, sh, 0)
        pb["Head"].rotation_euler = (0.22, 0, sh * 1.4)
        pb["Shoulder_L"].rotation_euler = (-0.25, 0, -0.15)
        pb["Shoulder_R"].rotation_euler = (-0.25, 0, 0.15)
        pb["UpperArm_L"].rotation_euler = (-0.95, 0, -0.28)
        pb["UpperArm_R"].rotation_euler = (-0.95, 0, 0.28)
        pb["ForeArm_L"].rotation_euler = (-1.15, 0, -0.45)
        pb["ForeArm_R"].rotation_euler = (-1.15, 0, 0.45)
        pb["Thigh_L"].rotation_euler = (-0.42, 0, 0.14)
        pb["Thigh_R"].rotation_euler = (-0.32, 0, -0.14)
        pb["Shin_L"].rotation_euler = (0.58, 0, 0)
        pb["Shin_R"].rotation_euler = (0.48, 0, 0)
        pb["Cape_1"].rotation_euler = (0.14, 0, 0)
        pb["Cape_2"].rotation_euler = (0.10, 0, 0)

    def anim_knockback(pb, t, f):
        # Sharp backward launch peaking at t=0.35 then landing and recovering at t=1.0
        arc = math.sin(min(1.0, t * 1.25) * math.pi)
        rec = max(0.0, (t - 0.65) / 0.35)
        k = (1.0 - rec)
        pb["Hips"].location = (0, arc * 0.42 * k, arc * 0.34 - rec * 0.05)
        pb["Hips"].rotation_euler = (-0.52 * arc * k, 0, 0)
        pb["Spine"].rotation_euler = (-0.35 * arc * k + 0.15 * rec, 0, 0)
        pb["Chest"].rotation_euler = (-0.30 * arc * k, 0, 0)
        pb["Head"].rotation_euler = (-0.25 * k, 0, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.55 * k)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.55 * k)
        pb["UpperArm_L"].rotation_euler = (-0.75 * k - 0.2 * rec, 0, 0.45 * k)
        pb["UpperArm_R"].rotation_euler = (-0.75 * k - 0.2 * rec, 0, -0.45 * k)
        pb["ForeArm_L"].rotation_euler = (-0.45, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.45, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.65 * arc - 0.15 * rec, 0, 0.15)
        pb["Thigh_R"].rotation_euler = (-0.35 * arc + 0.10 * rec, 0, -0.15)
        pb["Shin_L"].rotation_euler = (0.75 * arc + 0.2, 0, 0)
        pb["Shin_R"].rotation_euler = (0.45 * arc + 0.1, 0, 0)
        pb["Cape_1"].rotation_euler = (-0.15 * k + 0.12 * rec, 0, 0)
        pb["Cape_2"].rotation_euler = (-0.12 * k + 0.12 * rec, 0, 0)

    def anim_void_lift(pb, t, f):
        a = t * math.pi * 2.0
        pb["Hips"].location = (math.sin(a) * 0.06, math.cos(a) * 0.04, 0.92 + math.sin(a * 2.0) * 0.12)
        pb["Hips"].rotation_euler = (0.28 + math.sin(a) * 0.12, math.cos(a) * 0.16, math.sin(a) * 0.10)
        pb["Spine"].rotation_euler = (-0.18, math.cos(a) * 0.12, 0)
        pb["Chest"].rotation_euler = (-0.18, 0, 0)
        pb["Head"].rotation_euler = (-0.32 + math.sin(a) * 0.12, 0, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.65)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.65)
        pb["UpperArm_L"].rotation_euler = (-1.15 + math.sin(a * 2.0) * 0.25, 0, 0.35)
        pb["UpperArm_R"].rotation_euler = (-1.05 - math.sin(a * 2.0) * 0.25, 0, -0.35)
        pb["ForeArm_L"].rotation_euler = (-0.45, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.45, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.35 + math.sin(a * 2.0) * 0.25, 0, 0.18)
        pb["Thigh_R"].rotation_euler = (0.15 - math.sin(a * 2.0) * 0.25, 0, -0.18)
        pb["Shin_L"].rotation_euler = (0.55 + math.cos(a * 2.0) * 0.22, 0, 0)
        pb["Shin_R"].rotation_euler = (0.35 - math.cos(a * 2.0) * 0.22, 0, 0)
        pb["Cape_1"].rotation_euler = (0.85 + math.sin(a * 2.0) * 0.18, 0, 0)
        pb["Cape_2"].rotation_euler = (0.65 + math.cos(a * 2.0) * 0.22, 0, 0)

    def anim_hit_stagger(pb, t, f):
        hit = math.sin(min(1.0, t * 1.35) * math.pi)
        pb["Hips"].location = (0, hit * 0.16, -0.08 * hit)
        pb["Hips"].rotation_euler = (-0.18 * hit, 0.18 * hit, 0)
        pb["Spine"].rotation_euler = (-0.22 * hit, -0.25 * hit, 0)
        pb["Chest"].rotation_euler = (-0.18 * hit, -0.28 * hit, 0)
        pb["Head"].rotation_euler = (-0.28 * hit, 0.22 * hit, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.25 * hit)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.45 * hit)
        pb["UpperArm_L"].rotation_euler = (-0.85 * hit - 0.22, 0, -0.20 * hit)
        pb["UpperArm_R"].rotation_euler = (0.35 * hit - 0.22, 0, -0.35 * hit)
        pb["ForeArm_L"].rotation_euler = (-1.05 * hit - 0.45, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.45, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.25 * hit - 0.1, 0, 0.12)
        pb["Thigh_R"].rotation_euler = (0.28 * hit + 0.1, 0, -0.12)
        pb["Shin_L"].rotation_euler = (0.45 * hit + 0.15, 0, 0)
        pb["Shin_R"].rotation_euler = (0.25 * hit + 0.1, 0, 0)
        pb["Cape_1"].rotation_euler = (0.35 * hit + 0.1, 0, 0)
        pb["Cape_2"].rotation_euler = (0.28 * hit + 0.1, 0, 0)

    def anim_wind_blown(pb, t, f):
        a = t * math.pi * 6.0
        gust = math.sin(a)
        pb["Hips"].location = (0, 0.06 + gust * 0.02, -0.10)
        pb["Hips"].rotation_euler = (0.26 + gust * 0.04, 0, 0)
        pb["Spine"].rotation_euler = (0.22, 0.18, 0)
        pb["Chest"].rotation_euler = (0.18, 0.22, 0)
        pb["Head"].rotation_euler = (-0.18, -0.22, 0)
        pb["Shoulder_L"].rotation_euler = (-0.2, 0, 0.18)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.25)
        pb["UpperArm_L"].rotation_euler = (-1.15, 0, -0.32)
        pb["UpperArm_R"].rotation_euler = (0.35 + gust * 0.08, 0, -0.22)
        pb["ForeArm_L"].rotation_euler = (-1.15, 0, -0.25)
        pb["ForeArm_R"].rotation_euler = (-0.42, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.45, 0, 0.10)
        pb["Thigh_R"].rotation_euler = (0.28, 0, -0.10)
        pb["Shin_L"].rotation_euler = (0.58, 0, 0)
        pb["Shin_R"].rotation_euler = (0.18, 0, 0)
        pb["Cape_1"].rotation_euler = (1.10 + gust * 0.14, 0, 0)
        pb["Cape_2"].rotation_euler = (0.42 + math.cos(a) * 0.22, 0, 0)

    def anim_blessed(pb, t, f):
        a = t * math.pi * 2.0
        s = math.sin(a)
        pb["Hips"].location = (0, 0, 0.34 + s * 0.07)
        pb["Spine"].rotation_euler = (-0.12, 0, 0)
        pb["Chest"].rotation_euler = (-0.18 + s * 0.03, 0, 0)
        pb["Head"].rotation_euler = (-0.28 + s * 0.04, 0, 0)
        pb["Shoulder_L"].rotation_euler = (0, 0, 0.32 + s * 0.05)
        pb["Shoulder_R"].rotation_euler = (0, 0, -0.32 - s * 0.05)
        pb["UpperArm_L"].rotation_euler = (-0.25, 0, 0.58)
        pb["UpperArm_R"].rotation_euler = (-0.25, 0, -0.58)
        pb["ForeArm_L"].rotation_euler = (-0.32, 0, 0)
        pb["ForeArm_R"].rotation_euler = (-0.32, 0, 0)
        pb["Thigh_L"].rotation_euler = (-0.14 + s * 0.04, 0, 0.06)
        pb["Thigh_R"].rotation_euler = (0.08 - s * 0.04, 0, -0.06)
        pb["Shin_L"].rotation_euler = (0.26, 0, 0)
        pb["Shin_R"].rotation_euler = (0.18, 0, 0)
        pb["Cape_1"].rotation_euler = (0.28 + s * 0.08, 0, 0)
        pb["Cape_2"].rotation_euler = (0.22 + math.cos(a) * 0.10, 0, 0)

    specs = [
        ("Idle",         60, anim_idle,         "LINEAR"),
        ("Electrocuted", 24, anim_electrocuted, "LINEAR"),
        ("BurnPanic",    36, anim_burn_panic,   "LINEAR"),
        ("Frozen",       30, anim_frozen,       "LINEAR"),
        ("Knockback",    36, anim_knockback,    "LINEAR"),
        ("VoidLift",     48, anim_void_lift,    "LINEAR"),
        ("HitStagger",   28, anim_hit_stagger,  "LINEAR"),
        ("WindBlown",    36, anim_wind_blown,   "LINEAR"),
        ("Blessed",      48, anim_blessed,      "LINEAR"),
    ]
    for name, nf, fn, interp in specs:
        bake_action(arm_obj, name, nf, fn, interp)

    # Clear active action so only clean NLA tracks drive export
    arm_obj.animation_data.action = None
    bpy.context.scene.render.fps = 30


def export_glb(arm_obj, hero_obj):
    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    arm_obj.select_set(True)
    hero_obj.select_set(True)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=False,
        export_animations=True,
        export_nla_strips=True,
        export_animation_mode="NLA_TRACKS",
        export_skins=True,
        export_def_bones=True,
        export_lights=False,
        export_cameras=False,
        export_materials="EXPORT",
    )


def main():
    clear_scene()
    arm_obj = build_armature()
    hero_obj = build_hero_mesh(arm_obj)
    create_all_animations(arm_obj)
    export_glb(arm_obj, hero_obj)
    print(f"EXPORTED_OK: {OUT_GLB} ({os.path.getsize(OUT_GLB)} bytes)")


if __name__ == "__main__":
    main()
