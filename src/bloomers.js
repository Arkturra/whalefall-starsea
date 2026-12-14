import { gunzipSync } from 'fflate'
import { T } from './math.js'
import asset from './bloomers.json' with { type: 'json' }

export function makeBloomers() {
  const { vertices: count, data } = asset
  const buf = gunzipSync(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)))
  const bytes = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const geometry = new T.BufferGeometry()
  const positions = new Float32Array(count * 3)
  const joints = new Uint16Array(count * 4)
  const weights = new Uint8Array(count * 4)
  const trim = new Uint8Array(count * 2)
  for (let i = 0; i < positions.length; i++) positions[i] = bytes.getInt16(2 * i, true) / 2000
  for (let i = 0; i < count; i++) {
    const off = count * 6 + i * 4
    const l = buf[off],
      r = buf[off + 1]
    joints.set([4, 67, 76, 0], i * 4)
    weights.set([255 - l - r, l, r, 0], i * 4)
    trim.set([buf[off + 2], buf[off + 3]], i * 2)
  }
  const start = count * 10
  const triangles = new Uint16Array((bytes.byteLength - start) / 2)
  let index = 0
  for (let i = 0; i < triangles.length; i++) {
    index += bytes.getInt16(start + 2 * i, true)
    triangles[i] = index
  }
  geometry.setIndex(new T.BufferAttribute(triangles, 1))
  geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
  geometry.setAttribute('skinIndex', new T.BufferAttribute(joints, 4))
  geometry.setAttribute('skinWeight', new T.BufferAttribute(weights, 4, true))
  geometry.setAttribute('trim', new T.BufferAttribute(trim, 2, true))
  geometry.computeVertexNormals()
  return geometry
}

const vertex = `
#include <common>
#include <skinning_pars_vertex>
attribute vec2 trim;
varying vec3 pt,nor;
varying vec2 detail;
void main(){
  vec3 transformed=position,objectNormal=normal;
  // The two gathered hems are free below the stitched bands.
  float wave=sin(2.2*tm+4.7*position.x-2.3*position.z);
  transformed.y+=.034*wave*trim.y;
  transformed.z+=.018*sin(2.6*tm+position.x*3.3)*trim.y;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  pt=(modelMatrix*vec4(transformed,1.)).xyz;
  nor=normalize(mat3(modelMatrix)*objectNormal);
  detail=vec2(trim.x,curve(11.65,9.16,position.y));
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`
const fragment = `
varying vec3 pt,nor;
varying vec2 detail;
void main(){
  vec3 n=normalize(nor);
  if(dot(n,cameraPosition-pt)<0.)n=-n;
  float k=curve(-.46,.67,dot(n,normalize(vec3(.37,.85,.35))));
  float seam=curve(.71,.99,detail.x);
  // White cloth in the skirt's shadow, with more bounce light near the hem.
  vec3 light=mix(vec3(.43,.54,.73)+sky*.17,mix(vec3(.97,.98,1.),glint,.19),k);
  vec3 c=light*(.53+.28*detail.y)*(1.-.095*seam);
  c+=glint*water(pt*1.4)*(.04+.08*k)*detail.y;
  gl_FragColor=vec4(fogSea(c,pt,distance(cameraPosition,pt)-6.),1.);
}`

export function attachBloomers(body, shader) {
  const pants = new T.SkinnedMesh(makeBloomers(), shader(vertex, fragment, { side: T.DoubleSide }))
  pants.name = 'Bloomers'
  // Share the existing PMX bone palette and bind pose without rebinding the body.
  pants.bind(body.skeleton, body.bindMatrix)
  pants.frustumCulled = false
  body.add(pants)
}
