"""Bake the rotatable Burak bust from the approved character reference.
Usage: python tools/bake_bust.py reference.png public/models/burak.glb
"""
import io
import json
import struct
import sys
from pathlib import Path
import numpy as np
from PIL import Image

source = np.asarray(Image.open(sys.argv[1]).convert("RGBA"), dtype=np.float32)
rng = np.random.default_rng(330)
parts = []
blob = bytearray()
views, accessors, meshes, materials, images, textures = [], [], [], [], [], []

def smooth(a, b, x):
    t = np.clip((x-a)/(b-a), 0, 1)
    return t*t*(3-2*t)

def mix(a, b, t):
    return a*(1-t[..., None])+b*t[..., None]

def sample(x,y):
    px = np.clip(x*source.shape[1]/750,0,source.shape[1]-1)
    py = np.clip(y*source.shape[1]/750,0,source.shape[0]-1)
    ix,iy=px.astype(int),py.astype(int)
    jx,jy=np.minimum(ix+1,source.shape[1]-1),np.minimum(iy+1,source.shape[0]-1)
    return mix(mix(source[iy,ix],source[iy,jx],px-ix),mix(source[jy,ix],source[jy,jx],px-ix),py-iy)

def contour(y, table):
    # Monotone cubic sections keep the temple and cheek highlights continuous.
    knots,values=np.asarray(table,dtype=float).T
    spans=np.diff(knots)
    slopes=np.diff(values)/spans
    tangents=np.zeros(len(knots))
    tangents[0],tangents[-1]=slopes[0],slopes[-1]
    for j in range(1,len(knots)-1):
        if slopes[j-1]*slopes[j]>0:
            tangents[j]=(spans[j-1]+spans[j])/(spans[j-1]/slopes[j-1]+spans[j]/slopes[j])
    i=np.clip(np.searchsorted(knots,y,side='right')-1,0,len(knots)-2)
    t=np.clip((y-knots[i])/spans[i],0,1)
    return ((2*t**3-3*t**2+1)*values[i]+(t**3-2*t**2+t)*spans[i]*tangents[i]
            +(-2*t**3+3*t**2)*values[i+1]+(t**3-t**2)*spans[i]*tangents[i+1])

def gauss(x,y,cx,cy,sx,sy):
    return np.exp(-((x-cx)/sx)**2-((y-cy)/sy)**2)

def head(u,v):
    theta=(u-.5)*2*np.pi
    c,s=np.cos(theta),np.sin(theta)
    y=25+350*v
    # Front silhouette, fitted from crown to chin. The occiput sits higher than the jaw.
    rx=contour(y,[(25,1),(29,29),(36,53),(52,74),(75,92),(97,103),(124,111),(154,112),(180,105),(210,104),(245,101),(272,96),(299,86),(325,72),(346,55),(363,39),(371,24),(374,12),(375,.25)])
    depth=contour(y,[(25,2),(38,64),(72,99),(126,110),(168,109),(204,105),(259,100),(296,97),(327,90),(348,77),(365,50),(372,25),(375,.4)])
    center=contour(y,[(25,370),(96,374),(170,375),(245,377),(375,378)])
    x=rx*s
    y3=y-35*smooth(232,345,y)*(1-smooth(347,375,y))*(1-c)*.5
    ax=np.abs(x)
    face=(14*gauss(x,y,0,194,11,39)+32*gauss(x,y,0,230,15,13)
         +10*gauss(ax,y,17,237,8,7)-5*gauss(ax,y,12,245,5,4)
         -10*gauss(ax,y,45,181,27,13)+8*gauss(ax,y,46,156,38,12)
         +10*gauss(ax,y,62,209,25,21)+7*gauss(x,y,0,271,43,19)
         +5*gauss(x,y,0,288,29,6)+11*gauss(x,y,0,332,34,19))
    z=depth*np.sign(c)*np.abs(c)**.82+face*smooth(.08,.68,c)
    # Extend the chin bone forwards under the beard.
    z+=71*smooth(310,375,y)
    pic=sample(center+x*(1-.052*smooth(.76,1,np.abs(s))), y)
    grain=rng.normal(0,2.4,u.shape)
    sidebase=np.broadcast_to([160,107,78],u.shape+(3,)).copy()
    hair_y=106+146*(1-c)/2
    coverage=np.maximum(1-smooth(hair_y-10,hair_y+12,y3),smooth(230,313,y3)*smooth(.24,.92,c))
    side=mix(sidebase,np.array([38,30,25]),coverage)
    side+=grain[...,None]*(1+.7*coverage[...,None])
    color=mix(side,pic[...,:3],smooth(-.04,.50,c)*smooth(90,247,pic[...,3]))
    return x,y3,z,color

def ear(sign):
    def geometry(u,v):
        a=(u-.5)*2*np.pi
        phi=(v-.5)*np.pi
        t=np.sin(phi)
        f=np.cos(phi)
        x=sign*(109+10.8*np.sin(a)*f-3.8*t)
        y=219+41*t
        z=2+15*np.cos(a)*f+4*(t+.15)
        xpic=375+x
        p=sample(xpic,y)
        color=mix(np.array([148,92,69]),p[...,:3],smooth(-.25,.65,np.cos(a))*smooth(110,240,p[...,3]))
        return x,y,z,color
    return geometry

def neck(u,v):
    a=(u-.5)*2*np.pi;c=np.cos(a)
    y=280+181*v
    rx=76+11*(1-v)**2+10*v**3
    x=rx*np.sin(a)
    z=-13+(62+7*v)*c+3*gauss(np.abs(x),y,45-25*v,370,9,72)*np.maximum(c,0)
    p=sample(378+x*.79,382+48*v)
    color=mix(np.array([142,92,67]),p[...,:3],smooth(-.3,.72,c))
    color*= (.79+.21*smooth(346,423,y))[...,None]
    return x,y,z,color

def jacket(u,v):
    a=(u-.5)*2*np.pi;c=np.cos(a);s=np.sin(a)
    radius=np.interp(v,[0,.06,.13,.28,.44,.65,.99,1],[96,104,126,200,285,335,369,.1])
    yside=np.interp(v,[0,.06,.13,.28,.44,.65,.99,1],[338,350,378,418,467,520,659,659])
    front=np.interp(v,[0,.06,.13,.28,.44,.65,.99,1],[113,106,94,70,42,23,0,0])
    y=yside+front*np.maximum(c,0)**.54
    x=radius*s
    dz=np.interp(v,[0,.13,.44,.65,.99,1],[73,84,113,124,124,.1])
    z=-9+dz*c+2*np.cos(13*a+8*v)*np.sin(v*np.pi)
    p=sample(375+x,y)
    # Keep the inside of the collar fabric even where the reference shows skin.
    skin_at_collar=(v<.17)&(p[...,0]>95)&(p[...,0]>p[...,2]*1.50)
    fabric=sample(375+x+np.sign(x)*18,y+20)
    p[...,:3]=np.where(skin_at_collar[...,None],np.minimum(fabric[...,:3],[60,59,58]),p[...,:3])
    weave=1.1*np.cos(880*u)*np.sin(790*v)+rng.normal(0,1.5,u.shape)
    yoke=np.exp(-((v-.30-.04*np.cos(a))/.009)**2)
    back=np.array([48,49,52])+weave[...,None]-9*yoke[...,None]
    color=mix(back,p[...,:3],smooth(.02,.51,c)*smooth(100,240,p[...,3]))
    return x,y,z,color

def collar_lining(u,v):
    a=(u-.5)*2*np.pi;c=np.cos(a)
    x=(96-22*v)*np.sin(a)
    y=338+113*np.maximum(c,0)**.54+9*v
    z=-9+(73-20*v)*c
    fiber=rng.normal(0,1.35,u.shape)
    color=np.array([44,48,48])+fiber[...,None]
    return x,y,z,color

def add_buffer(data,target=None):
    while len(blob)%4:blob.append(0)
    off=len(blob);blob.extend(data)
    view=dict(buffer=0,byteOffset=off,byteLength=len(data))
    if target:view["target"]=target
    views.append(view);return len(views)-1

def accessor(a,kind,component,target,bounds=False):
    entry=dict(bufferView=add_buffer(a.tobytes(),target),componentType=component,count=len(a),type=kind)
    if bounds:entry.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
    accessors.append(entry);return len(accessors)-1

def grid(w,h):
    return np.meshgrid(np.linspace(0,1,w,dtype=np.float32),np.linspace(0,1,h,dtype=np.float32))

def part(name,geometry,segments,atlas,roughness,flip=False):
    w,h=segments;u,v=grid(w,h);x,y,z,_=geometry(u,v)
    pos=np.stack((x/110,(202-y)/110,z/110),axis=-1)
    normals=np.cross(np.gradient(pos,axis=0),np.gradient(pos,axis=1))
    if flip:normals=-normals
    normals[:,0]=normals[:,-1]=(normals[:,0]+normals[:,-1])*.5
    normals/=np.maximum(np.linalg.norm(normals,axis=2,keepdims=True),1e-8)
    uv=np.stack((u,v),axis=-1)
    base=np.arange(w*(h-1)).reshape(-1,w)[:,:-1].ravel()
    triangles=np.stack((base,base+w,base+1,base+1,base+w,base+w+1),axis=1).reshape(-1,3)
    if flip:triangles=triangles[:,::-1]
    image=Image.fromarray(np.clip(geometry(*grid(*atlas))[3],0,255).astype('uint8'))
    buf=io.BytesIO();image.save(buf,format='JPEG',quality=94,subsampling=0,optimize=True)
    images.append(dict(bufferView=add_buffer(buf.getvalue()),mimeType="image/jpeg",name=name+" albedo"))
    i=len(materials);textures.append(dict(source=i,sampler=0))
    materials.append(dict(name=name,pbrMetallicRoughness=dict(baseColorTexture=dict(index=i),metallicFactor=0,roughnessFactor=roughness),doubleSided=True))
    attr=dict(POSITION=accessor(pos.reshape(-1,3).astype('<f4'),'VEC3',5126,34962,True),
              NORMAL=accessor(normals.reshape(-1,3).astype('<f4'),'VEC3',5126,34962),
              TEXCOORD_0=accessor(uv.reshape(-1,2).astype('<f4'),'VEC2',5126,34962))
    idx=accessor(triangles.ravel().astype('<u2'),'SCALAR',5123,34963)
    meshes.append(dict(name=name,primitives=[dict(attributes=attr,indices=idx,material=i)]))
    parts.append(dict(name=name,mesh=i))

part("Yüz",head,(137,107),(1792,900),.72)
part("Sağ kulak",ear(1),(49,34),(190,210),.74)
part("Sol kulak",ear(-1),(49,34),(190,210),.74,True)
part("Boyun",neck,(65,22),(320,200),.78)
part("Ceket",jacket,(141,64),(1440,680),.85)
part("Yaka astarı",collar_lining,(109,8),(360,32),.94)
gltf=dict(asset=dict(version="2.0",generator="Burak portrait atelier"),scene=0,scenes=[dict(nodes=list(range(len(parts))))],
          nodes=parts,meshes=meshes,materials=materials,images=images,textures=textures,samplers=[dict(wrapS=10497,wrapT=33071)],
          bufferViews=views,accessors=accessors,buffers=[dict(byteLength=len(blob))])
meta=json.dumps(gltf,ensure_ascii=False,separators=(',',':')).encode()
meta+=b' '*(-len(meta)%4);blob.extend(b'\0'*(-len(blob)%4))
out=struct.pack('<4sII',b'glTF',2,28+len(meta)+len(blob))+struct.pack('<I4s',len(meta),b'JSON')+meta+struct.pack('<I4s',len(blob),b'BIN\0')+blob
Path(sys.argv[2]).write_bytes(out)
print(f'{len(meshes)} meshes, {len(out):,} bytes')
