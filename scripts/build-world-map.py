"""Build a small local SVG-path atlas from World Atlas 2 / Natural Earth TopoJSON.
Usage: python3 scripts/build-world-map.py /path/to/countries-110m.json
Geographic outlines remain faithful; the website supplies the hand-drawn styling.
"""
import json,sys,math
from pathlib import Path
world=json.load(open(sys.argv[1])); tr=world['transform']
arcs=[]
for arc in world['arcs']:
 x=y=0; points=[]
 for dx,dy in arc:
  x+=dx;y+=dy
  points.append((x*tr['scale'][0]+tr['translate'][0],y*tr['scale'][1]+tr['translate'][1]))
 arcs.append(points)
def project(p):return ((p[0]+180)*2.5+50,(85-p[1])*2.8+30)
def simplify(points,epsilon=.45):
 if len(points)<3:return points
 a,b=points[0],points[-1];vx=b[0]-a[0];vy=b[1]-a[1];den=vx*vx+vy*vy
 best=0;idx=0
 for i,p in enumerate(points[1:-1],1):
  t=max(0,min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/den)) if den else 0
  distance=math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy)
  if distance>best:best=distance;idx=i
 if best>epsilon:return simplify(points[:idx+1],epsilon)[:-1]+simplify(points[idx:],epsilon)
 return [a,b]
def clip_longitude(points, boundary, keep_greater):
 result=[]
 if not points:return result
 previous=points[-1];previous_inside=previous[0]>=boundary if keep_greater else previous[0]<=boundary
 for point in points:
  inside=point[0]>=boundary if keep_greater else point[0]<=boundary
  if inside!=previous_inside:
   t=(boundary-previous[0])/(point[0]-previous[0])
   result.append((boundary,previous[1]+t*(point[1]-previous[1])))
  if inside:result.append(point)
  previous=point;previous_inside=inside
 return result

def split_dateline(points):
 unwrapped=[]
 for lng,lat in points:
  if unwrapped:
   while lng-unwrapped[-1][0]>180:lng-=360
   while lng-unwrapped[-1][0]<-180:lng+=360
  unwrapped.append((lng,lat))
 pieces=[]
 for shift in [-360,0,360]:
  candidate=[(lng+shift,lat) for lng,lat in unwrapped]
  clipped=clip_longitude(clip_longitude(candidate,-180,True),180,False)
  if len(clipped)>2:pieces.append(clipped)
 return pieces

features=[]
for item in world['objects']['countries']['geometries']:
 if str(item.get('id'))=='010':continue
 polygons=item['arcs'] if item['type']=='MultiPolygon' else [item['arcs']]
 paths=[]
 for polygon in polygons:
  for ring in polygon:
   points=[]
   for index in ring:
    segment=arcs[index if index>=0 else ~index]
    if index<0:segment=segment[::-1]
    points.extend(segment if not points else segment[1:])
   for piece in split_dateline(points):
    projected=[project(p) for p in piece]
    if projected[0]!=projected[-1]:projected.append(projected[0])
    projected=simplify(projected)
    if len(projected)>2:paths.append('M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in projected)+'Z')
 features.append({'id':str(item.get('id','')).zfill(3),'name':item['properties']['name'],'d':''.join(paths)})
output=Path(__file__).resolve().parents[1]/'src/data/world-map.json'
output.write_text(json.dumps(features,separators=(',',':')))
print('Wrote',len(features),'country outlines:',output.stat().st_size,'bytes')
