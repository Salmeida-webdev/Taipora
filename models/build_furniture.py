"""Build the concept dining chair for Casa Itú with Blender's Python runtime."""
import bpy
from math import radians
from pathlib import Path
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
def material(name, color, roughness):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=roughness
    return m
wood=material('Carvalho',(.30,.15,.07),.55)
fabric=material('Linho',(.62,.52,.39),.9)
def part(name, loc, dims, mat, radius):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object
    o.name=name
    o.dimensions=dims
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(mat)
    bevel=o.modifiers.new('Arestas','BEVEL')
    bevel.width=radius
    bevel.segments=3
    bpy.ops.object.modifier_apply(modifier=bevel.name)
    o.modifiers.new('Normals','WEIGHTED_NORMAL')
part('Assento', (0,0,.43),(.54,.54,.09),wood,.035)
part('Estofado', (0,0,.49),(.49,.49,.08),fabric,.035)
for x in [-.21,.21]:
    for y in [-.21,.21]:
        part('Pé', (x,y,.22),(.055,.055,.44),wood,.018)
    part('Montante', (x,.22,.69),(.055,.055,.48),wood,.018)
part('Encosto', (0,.22,.86),(.49,.07,.21),wood,.025)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(Path(__file__).resolve().parents[1]/'assets'/'cadeira-jantar.glb'),export_format='GLB',export_apply=True)
