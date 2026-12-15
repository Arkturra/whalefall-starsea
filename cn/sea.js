if (!window.dive.stopped && !window.dive.started) {window.dive.started=true;
(()=>{var ey=Object.defineProperty;var ty=(r,e)=>{for(var t in e)ey(r,t,{get:e[t],enumerable:!0})};var Dt={url:"./assets/whale-d0227ee32c1c.bin",hash:"d0227ee32c1c3020fd684fba847a0d6ebde06ed8db7c487dcb19493078c8a8eb",size:2895275};var Lt=["https://cdn.osyb.cn/gh/Arkturra/whalefall-starsea@69ffea7401605446fe7545f93aedaf6c510f95cc/assets/whale-d0227ee32c1c.bin","https://cdn.jsdmirror.cn/gh/Arkturra/whalefall-starsea@69ffea7401605446fe7545f93aedaf6c510f95cc/assets/whale-d0227ee32c1c.bin","./assets/whale-d0227ee32c1c.bin"];var Ot=[{url:"./assets/model-00.bin",hash:"f3ebada943af",size:458752},{url:"./assets/model-01.bin",hash:"4f91eb45ba24",size:458752},{url:"./assets/model-02.bin",hash:"46cfeef90505",size:458752},{url:"./assets/model-03.bin",hash:"818cbdfc26d6",size:458752},{url:"./assets/model-04.bin",hash:"12b77d2cbb6c",size:458752},{url:"./assets/model-05.bin",hash:"b40f69c5a06e",size:458752},{url:"./assets/model-06.bin",hash:"48c527359f18",size:458752},{url:"./assets/model-07.bin",hash:"17052681cbfe",size:458752},{url:"./assets/model-08.bin",hash:"5fe51c51d472",size:458752},{url:"./assets/model-09.bin",hash:"ec1ae2eca076",size:18781}];var Bt={ocean:"./assets/ocean.wav?v=5c73ae575d44",call0:"./assets/call0.wav?v=dc06ec6deed8",call1:"./assets/call1.wav?v=7d80799105a3",call2:"./assets/call2.wav?v=cc8155563796"};var yd=(r,e)=>Math.max(-e,Math.min(e,r)),M0=(r,e)=>Math.sign(r)*Math.max(0,Math.abs(r)-e);function b0(r,e,t,n){return{id:r.pointerId,x:r.clientX,y:r.clientY,yaw:t,pitch:n,at:e,slop:r.pointerType==="touch"?13:5,mode:"waiting"}}function Md(r,e,t,n){r.mode!=="waiting"||e-r.at<315||(r.mode="swim",r.heading=t.heading,r.height=t.height,r.span=Math.max(280,Math.min(n,610)),r.targetHeading=r.heading,r.targetHeight=r.height)}function S0(r,e,t,n,i){if(r.id!==e.pointerId)return;Md(r,t,n,i);let s=e.clientX-r.x,a=e.clientY-r.y;r.mode==="waiting"&&Math.hypot(s,a)>r.slop&&(r.mode="orbit"),r.mode==="swim"&&(r.targetHeading=r.heading+yd(M0(s,r.slop)*3.7/r.span,Math.PI*.79),r.targetHeight=Math.max(-.67,Math.min(2.53,r.height-M0(a,r.slop)*5.4/r.span)))}function w0(r,e){return{turn:yd((r.targetHeading-e.heading)*2.1,1),dive:yd((r.targetHeight-e.height)*1.85,1)}}var le={};ty(le,{ACESFilmicToneMapping:()=>Xp,AddEquation:()=>$i,AddOperation:()=>Vp,AdditiveAnimationBlendMode:()=>Af,AdditiveBlending:()=>gf,AgXToneMapping:()=>Yp,AlphaFormat:()=>wf,AlwaysCompare:()=>lm,AlwaysDepth:()=>sc,AlwaysStencilFunc:()=>au,AmbientLight:()=>ql,AnimationAction:()=>ic,AnimationClip:()=>Ir,AnimationLoader:()=>Tu,AnimationMixer:()=>Bu,AnimationObjectGroup:()=>Ou,AnimationUtils:()=>wu,ArcCurve:()=>ul,ArrayCamera:()=>Ql,ArrowHelper:()=>cf,AttachedBindMode:()=>su,Audio:()=>tc,AudioAnalyser:()=>Nu,AudioContext:()=>Ya,AudioListener:()=>Uu,AudioLoader:()=>Du,AxesHelper:()=>hf,BackSide:()=>dn,BasicDepthPacking:()=>Qp,BasicShadowMap:()=>Fg,BatchedMesh:()=>il,Bone:()=>Ea,BooleanKeyframeTrack:()=>Ti,Box2:()=>Ju,Box3:()=>Jt,Box3Helper:()=>of,BoxGeometry:()=>Sr,BoxHelper:()=>af,BufferAttribute:()=>xt,BufferGeometry:()=>rt,BufferGeometryLoader:()=>jl,ByteType:()=>yf,Cache:()=>hi,Camera:()=>cs,CameraHelper:()=>sf,CanvasTexture:()=>bu,CapsuleGeometry:()=>ol,CatmullRomCurve3:()=>fl,CineonToneMapping:()=>Wp,CircleGeometry:()=>ll,ClampToEdgeWrapping:()=>On,Clock:()=>ec,Color:()=>Re,ColorKeyframeTrack:()=>Wa,ColorManagement:()=>ft,CompressedArrayTexture:()=>yu,CompressedCubeTexture:()=>Mu,CompressedTexture:()=>fs,CompressedTextureLoader:()=>Eu,ConeGeometry:()=>Pa,ConstantAlphaFactor:()=>Bp,ConstantColorFactor:()=>Np,Controls:()=>ff,CubeCamera:()=>qo,CubeReflectionMapping:()=>Ri,CubeRefractionMapping:()=>tr,CubeTexture:()=>wr,CubeTextureLoader:()=>Au,CubeUVReflectionMapping:()=>xs,CubicBezierCurve:()=>Da,CubicBezierCurve3:()=>dl,CubicInterpolant:()=>Bl,CullFaceBack:()=>pf,CullFaceFront:()=>yp,CullFaceFrontBack:()=>Ug,CullFaceNone:()=>_p,Curve:()=>Cn,CurvePath:()=>ml,CustomBlending:()=>bp,CustomToneMapping:()=>qp,CylinderGeometry:()=>Ia,Cylindrical:()=>Yu,Data3DTexture:()=>os,DataArrayTexture:()=>as,DataTexture:()=>zn,DataTextureLoader:()=>Cu,DataUtils:()=>cu,DecrementStencilOp:()=>Jg,DecrementWrapStencilOp:()=>Kg,DefaultLoadingManager:()=>gm,DepthFormat:()=>is,DepthStencilFormat:()=>Ss,DepthTexture:()=>Ca,DetachedBindMode:()=>Jp,DirectionalLight:()=>Xl,DirectionalLightHelper:()=>rf,DiscreteInterpolant:()=>zl,DodecahedronGeometry:()=>cl,DoubleSide:()=>mi,DstAlphaFactor:()=>Pp,DstColorFactor:()=>Lp,DynamicCopyUsage:()=>fv,DynamicDrawUsage:()=>av,DynamicReadUsage:()=>cv,EdgesGeometry:()=>hl,EllipseCurve:()=>ds,EqualCompare:()=>rm,EqualDepth:()=>oc,EqualStencilFunc:()=>tv,EquirectangularReflectionMapping:()=>Ja,EquirectangularRefractionMapping:()=>$a,Euler:()=>En,EventDispatcher:()=>kn,ExternalTexture:()=>Ra,ExtrudeGeometry:()=>_l,FileLoader:()=>Qn,Float16BufferAttribute:()=>mu,Float32BufferAttribute:()=>De,FloatType:()=>_n,Fog:()=>Jo,FogExp2:()=>Zo,FramebufferTexture:()=>_u,FrontSide:()=>wi,Frustum:()=>Qi,FrustumArray:()=>nl,GLBufferAttribute:()=>Gu,GLSL1:()=>pv,GLSL3:()=>Rf,GreaterCompare:()=>sm,GreaterDepth:()=>cc,GreaterEqualCompare:()=>om,GreaterEqualDepth:()=>lc,GreaterEqualStencilFunc:()=>sv,GreaterStencilFunc:()=>iv,GridHelper:()=>tf,Group:()=>Zi,HalfFloatType:()=>Ms,HemisphereLight:()=>Vl,HemisphereLightHelper:()=>ef,IcosahedronGeometry:()=>yl,ImageBitmapLoader:()=>Pu,ImageLoader:()=>Pr,ImageUtils:()=>Xo,IncrementStencilOp:()=>Zg,IncrementWrapStencilOp:()=>$g,InstancedBufferAttribute:()=>ji,InstancedBufferGeometry:()=>Kl,InstancedInterleavedBuffer:()=>Hu,InstancedMesh:()=>tl,Int16BufferAttribute:()=>du,Int32BufferAttribute:()=>pu,Int8BufferAttribute:()=>hu,IntType:()=>fc,InterleavedBuffer:()=>us,InterleavedBufferAttribute:()=>Tr,Interpolant:()=>Er,InterpolateDiscrete:()=>ga,InterpolateLinear:()=>Wo,InterpolateSmooth:()=>Bo,InterpolationSamplingMode:()=>vv,InterpolationSamplingType:()=>gv,InvertStencilOp:()=>jg,KeepStencilOp:()=>vr,KeyframeTrack:()=>yn,LOD:()=>jo,LatheGeometry:()=>Ml,Layers:()=>ls,LessCompare:()=>im,LessDepth:()=>ac,LessEqualCompare:()=>Cf,LessEqualDepth:()=>Mr,LessEqualStencilFunc:()=>nv,LessStencilFunc:()=>ev,Light:()=>di,LightProbe:()=>Jl,Line:()=>fi,Line3:()=>$u,LineBasicMaterial:()=>nn,LineCurve:()=>La,LineCurve3:()=>pl,LineDashedMaterial:()=>Ol,LineLoop:()=>rl,LineSegments:()=>Hn,LinearFilter:()=>Yt,LinearInterpolant:()=>Ga,LinearMipMapLinearFilter:()=>zg,LinearMipMapNearestFilter:()=>Bg,LinearMipmapLinearFilter:()=>gi,LinearMipmapNearestFilter:()=>Ka,LinearSRGBColorSpace:()=>br,LinearToneMapping:()=>Hp,LinearTransfer:()=>xa,Loader:()=>an,LoaderUtils:()=>qa,LoadingManager:()=>Xa,LoopOnce:()=>$p,LoopPingPong:()=>jp,LoopRepeat:()=>Kp,MOUSE:()=>Dg,Material:()=>$t,MaterialLoader:()=>$l,MathUtils:()=>xv,Matrix2:()=>Zu,Matrix3:()=>nt,Matrix4:()=>Je,MaxEquation:()=>Ep,Mesh:()=>Ft,MeshBasicMaterial:()=>ui,MeshDepthMaterial:()=>Va,MeshDistanceMaterial:()=>Ha,MeshLambertMaterial:()=>Fl,MeshMatcapMaterial:()=>Nl,MeshNormalMaterial:()=>Ul,MeshPhongMaterial:()=>Dl,MeshPhysicalMaterial:()=>Pl,MeshStandardMaterial:()=>ka,MeshToonMaterial:()=>Ll,MinEquation:()=>Tp,MirroredRepeatWrapping:()=>ma,MixOperation:()=>kp,MultiplyBlending:()=>xf,MultiplyOperation:()=>Za,NearestFilter:()=>tn,NearestMipMapLinearFilter:()=>Og,NearestMipMapNearestFilter:()=>Ng,NearestMipmapLinearFilter:()=>_s,NearestMipmapNearestFilter:()=>_f,NeutralToneMapping:()=>Zp,NeverCompare:()=>nm,NeverDepth:()=>rc,NeverStencilFunc:()=>Qg,NoBlending:()=>Ai,NoColorSpace:()=>Pi,NoToneMapping:()=>Ci,NormalAnimationBlendMode:()=>qc,NormalBlending:()=>yr,NotEqualCompare:()=>am,NotEqualDepth:()=>hc,NotEqualStencilFunc:()=>rv,NumberKeyframeTrack:()=>Ar,Object3D:()=>vt,ObjectLoader:()=>Iu,ObjectSpaceNormalMap:()=>tm,OctahedronGeometry:()=>Ba,OneFactor:()=>Cp,OneMinusConstantAlphaFactor:()=>zp,OneMinusConstantColorFactor:()=>Op,OneMinusDstAlphaFactor:()=>Dp,OneMinusDstColorFactor:()=>Up,OneMinusSrcAlphaFactor:()=>Go,OneMinusSrcColorFactor:()=>Ip,OrthographicCamera:()=>vs,PCFShadowMap:()=>mf,PCFSoftShadowMap:()=>Mp,PMREMGenerator:()=>Zc,Path:()=>ps,PerspectiveCamera:()=>qt,Plane:()=>oi,PlaneGeometry:()=>gs,PlaneHelper:()=>lf,PointLight:()=>Wl,PointLightHelper:()=>Qu,Points:()=>sl,PointsMaterial:()=>Aa,PolarGridHelper:()=>nf,PolyhedronGeometry:()=>er,PositionalAudio:()=>Fu,PropertyBinding:()=>Mt,PropertyMixer:()=>nc,QuadraticBezierCurve:()=>Ua,QuadraticBezierCurve3:()=>Fa,Quaternion:()=>sn,QuaternionKeyframeTrack:()=>Cr,QuaternionLinearInterpolant:()=>kl,RED_GREEN_RGTC2_Format:()=>Wc,RED_RGTC1_Format:()=>Hc,REVISION:()=>xp,RGBADepthPacking:()=>em,RGBAFormat:()=>fn,RGBAIntegerFormat:()=>vc,RGBA_ASTC_10x10_Format:()=>Nc,RGBA_ASTC_10x5_Format:()=>Lc,RGBA_ASTC_10x6_Format:()=>Uc,RGBA_ASTC_10x8_Format:()=>Fc,RGBA_ASTC_12x10_Format:()=>Oc,RGBA_ASTC_12x12_Format:()=>Bc,RGBA_ASTC_4x4_Format:()=>Tc,RGBA_ASTC_5x4_Format:()=>Ec,RGBA_ASTC_5x5_Format:()=>Ac,RGBA_ASTC_6x5_Format:()=>Cc,RGBA_ASTC_6x6_Format:()=>Rc,RGBA_ASTC_8x5_Format:()=>Ic,RGBA_ASTC_8x6_Format:()=>Pc,RGBA_ASTC_8x8_Format:()=>Dc,RGBA_BPTC_Format:()=>zc,RGBA_ETC2_EAC_Format:()=>wc,RGBA_PVRTC_2BPPV1_Format:()=>Mc,RGBA_PVRTC_4BPPV1_Format:()=>yc,RGBA_S3TC_DXT1_Format:()=>eo,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>no,RGBDepthPacking:()=>Wg,RGBFormat:()=>Tf,RGBIntegerFormat:()=>kg,RGB_BPTC_SIGNED_Format:()=>kc,RGB_BPTC_UNSIGNED_Format:()=>Vc,RGB_ETC1_Format:()=>bc,RGB_ETC2_Format:()=>Sc,RGB_PVRTC_2BPPV1_Format:()=>_c,RGB_PVRTC_4BPPV1_Format:()=>xc,RGB_S3TC_DXT1_Format:()=>Qa,RGDepthPacking:()=>Xg,RGFormat:()=>Ef,RGIntegerFormat:()=>gc,RawShaderMaterial:()=>Il,Ray:()=>Ki,Raycaster:()=>Wu,RectAreaLight:()=>Yl,RedFormat:()=>mc,RedIntegerFormat:()=>ja,ReinhardToneMapping:()=>Gp,RenderTarget:()=>ba,RenderTarget3D:()=>zu,RepeatWrapping:()=>pa,ReplaceStencilOp:()=>Yg,ReverseSubtractEquation:()=>wp,RingGeometry:()=>bl,SIGNED_RED_GREEN_RGTC2_Format:()=>Xc,SIGNED_RED_RGTC1_Format:()=>Gc,SRGBColorSpace:()=>vn,SRGBTransfer:()=>bt,Scene:()=>$o,ShaderChunk:()=>ct,ShaderLib:()=>vi,ShaderMaterial:()=>An,ShadowMaterial:()=>Rl,Shape:()=>Si,ShapeGeometry:()=>Sl,ShapePath:()=>uf,ShapeUtils:()=>jn,ShortType:()=>Mf,Skeleton:()=>el,SkeletonHelper:()=>ju,SkinnedMesh:()=>Qo,Source:()=>ci,Sphere:()=>Zt,SphereGeometry:()=>za,Spherical:()=>qu,SphericalHarmonics3:()=>Zl,SplineCurve:()=>Na,SpotLight:()=>Gl,SpotLightHelper:()=>Ku,Sprite:()=>Ko,SpriteMaterial:()=>Ta,SrcAlphaFactor:()=>Ho,SrcAlphaSaturateFactor:()=>Fp,SrcColorFactor:()=>Rp,StaticCopyUsage:()=>uv,StaticDrawUsage:()=>_a,StaticReadUsage:()=>lv,StereoCamera:()=>Lu,StreamCopyUsage:()=>dv,StreamDrawUsage:()=>ov,StreamReadUsage:()=>hv,StringKeyframeTrack:()=>Ei,SubtractEquation:()=>Sp,SubtractiveBlending:()=>vf,TOUCH:()=>Lg,TangentSpaceNormalMap:()=>nr,TetrahedronGeometry:()=>wl,Texture:()=>Gt,TextureLoader:()=>Ru,TextureUtils:()=>df,Timer:()=>Xu,TimestampQuery:()=>mv,TorusGeometry:()=>Tl,TorusKnotGeometry:()=>El,Triangle:()=>li,TriangleFanDrawMode:()=>Gg,TriangleStripDrawMode:()=>Hg,TrianglesDrawMode:()=>Vg,TubeGeometry:()=>Al,UVMapping:()=>uc,Uint16BufferAttribute:()=>Sa,Uint32BufferAttribute:()=>wa,Uint8BufferAttribute:()=>uu,Uint8ClampedBufferAttribute:()=>fu,Uniform:()=>ku,UniformsGroup:()=>Vu,UniformsLib:()=>we,UniformsUtils:()=>dm,UnsignedByteType:()=>ei,UnsignedInt101111Type:()=>Sf,UnsignedInt248Type:()=>bs,UnsignedInt5999Type:()=>bf,UnsignedIntType:()=>Ii,UnsignedShort4444Type:()=>dc,UnsignedShort5551Type:()=>pc,UnsignedShortType:()=>ys,VSMShadowMap:()=>pi,Vector2:()=>se,Vector3:()=>D,Vector4:()=>pt,VectorKeyframeTrack:()=>Rr,VideoFrameTexture:()=>xu,VideoTexture:()=>al,WebGL3DRenderTarget:()=>lu,WebGLArrayRenderTarget:()=>ou,WebGLCoordinateSystem:()=>Tn,WebGLCubeRenderTarget:()=>Yo,WebGLRenderTarget:()=>Vn,WebGLRenderer:()=>Lm,WebGLUtils:()=>ix,WebGPUCoordinateSystem:()=>rs,WebXRController:()=>hs,WireframeGeometry:()=>Cl,WrapAroundEnding:()=>va,ZeroCurvatureEnding:()=>xr,ZeroFactor:()=>Ap,ZeroSlopeEnding:()=>_r,ZeroStencilOp:()=>qg,createCanvasElement:()=>um});var xp="180",Dg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_p=0,pf=1,yp=2,Ug=3,Fg=0,mf=1,Mp=2,pi=3,wi=0,dn=1,mi=2,Ai=0,yr=1,gf=2,vf=3,xf=4,bp=5,$i=100,Sp=101,wp=102,Tp=103,Ep=104,Ap=200,Cp=201,Rp=202,Ip=203,Ho=204,Go=205,Pp=206,Dp=207,Lp=208,Up=209,Fp=210,Np=211,Op=212,Bp=213,zp=214,rc=0,sc=1,ac=2,Mr=3,oc=4,lc=5,cc=6,hc=7,Za=0,kp=1,Vp=2,Ci=0,Hp=1,Gp=2,Wp=3,Xp=4,qp=5,Yp=6,Zp=7,su="attached",Jp="detached",uc=300,Ri=301,tr=302,Ja=303,$a=304,xs=306,pa=1e3,On=1001,ma=1002,tn=1003,_f=1004,Ng=1004,_s=1005,Og=1005,Yt=1006,Ka=1007,Bg=1007,gi=1008,zg=1008,ei=1009,yf=1010,Mf=1011,ys=1012,fc=1013,Ii=1014,_n=1015,Ms=1016,dc=1017,pc=1018,bs=1020,bf=35902,Sf=35899,wf=1021,Tf=1022,fn=1023,is=1026,Ss=1027,mc=1028,ja=1029,Ef=1030,gc=1031,kg=1032,vc=1033,Qa=33776,eo=33777,to=33778,no=33779,xc=35840,_c=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Dc=37815,Lc=37816,Uc=37817,Fc=37818,Nc=37819,Oc=37820,Bc=37821,zc=36492,kc=36494,Vc=36495,Hc=36283,Gc=36284,Wc=36285,Xc=36286,$p=2200,Kp=2201,jp=2202,ga=2300,Wo=2301,Bo=2302,xr=2400,_r=2401,va=2402,qc=2500,Af=2501,Vg=0,Hg=1,Gg=2,Qp=3200,em=3201,Wg=3202,Xg=3203,nr=0,tm=1,Pi="",vn="srgb",br="srgb-linear",xa="linear",bt="srgb",qg=0,vr=7680,Yg=7681,Zg=7682,Jg=7683,$g=34055,Kg=34056,jg=5386,Qg=512,ev=513,tv=514,nv=515,iv=516,rv=517,sv=518,au=519,nm=512,im=513,rm=514,Cf=515,sm=516,am=517,om=518,lm=519,_a=35044,av=35048,ov=35040,lv=35045,cv=35049,hv=35041,uv=35046,fv=35050,dv=35042,pv="100",Rf="300 es",Tn=2e3,rs=2001,mv={COMPUTE:"compute",RENDER:"render"},gv={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},vv={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T0=1234567,ns=Math.PI/180,ss=180/Math.PI;function Bn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Ye(r,e,t){return Math.max(e,Math.min(t,r))}function cm(r,e){return(r%e+e)%e}function ay(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function oy(r,e,t){return r!==e?(t-r)/(e-r):0}function zo(r,e,t){return(1-t)*r+t*e}function ly(r,e,t,n){return zo(r,e,1-Math.exp(-t*n))}function cy(r,e=1){return e-Math.abs(cm(r,e*2)-e)}function hy(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function uy(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function fy(r,e){return r+Math.floor(Math.random()*(e-r+1))}function dy(r,e){return r+Math.random()*(e-r)}function py(r){return r*(.5-Math.random())}function my(r){r!==void 0&&(T0=r);let e=T0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gy(r){return r*ns}function vy(r){return r*ss}function xy(r){return(r&r-1)===0&&r!==0}function _y(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function yy(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function My(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*u,l*h,l*f,o*c);break;case"YZY":r.set(l*f,o*u,l*h,o*c);break;case"ZXZ":r.set(l*h,l*f,o*u,o*c);break;case"XZX":r.set(o*u,l*m,l*d,o*c);break;case"YXY":r.set(l*d,o*u,l*m,o*c);break;case"ZYZ":r.set(l*m,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ot(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var xv={DEG2RAD:ns,RAD2DEG:ss,generateUUID:Bn,clamp:Ye,euclideanModulo:cm,mapLinear:ay,inverseLerp:oy,lerp:zo,damp:ly,pingpong:cy,smoothstep:hy,smootherstep:uy,randInt:fy,randFloat:dy,randFloatSpread:py,seededRandom:my,degToRad:gy,radToDeg:vy,isPowerOfTwo:xy,ceilPowerOfTwo:_y,floorPowerOfTwo:yy,setQuaternionFromProperEuler:My,normalize:ot,denormalize:xn},se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let g=1-o,p=l*f+c*d+u*m+h*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,p*_);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w}let x=o*_;if(l=l*g+f*x,c=c*g+d*x,u=u*g+m*x,h=h*g+v*x,g===1-o){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(E0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(E0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=i+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bd=new D,E0=new sn,nt=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],y=i[4],x=i[7],w=i[2],S=i[5],A=i[8];return s[0]=a*v+o*_+l*w,s[3]=a*g+o*y+l*S,s[6]=a*p+o*x+l*A,s[1]=c*v+u*_+h*w,s[4]=c*g+u*y+h*S,s[7]=c*p+u*x+h*A,s[2]=f*v+d*_+m*w,s[5]=f*g+d*y+m*S,s[8]=f*p+d*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new nt;function hm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var by={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function fa(r,e){return new by[r](e)}function ya(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function um(){let r=ya("canvas");return r.style.display="block",r}var A0={};function Ma(r){r in A0||(A0[r]=!0,console.warn(r))}function _v(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var C0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sy(){let r={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=da(i.r),i.g=da(i.g),i.b=da(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ma("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ma("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[br]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:C0,fromXYZ:R0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:C0,fromXYZ:R0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),r}var ft=Sy();function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function da(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var qs,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=ya("canvas")),qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wy=0,ci=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(wd(i[a].image)):s.push(wd(i[a]))}else s=wd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function wd(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Xo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ty=0,Td=new D,Gt=class r extends kn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=On,i=On,s=Yt,a=gi,o=fn,l=ei,c=r.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=Bn(),this.name="",this.source=new ci(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=uc;Gt.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,w=(p+1)/2,S=(u+f)/4,A=(h+v)/4,C=(m+g)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=A/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=C/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Gt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ci(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},as=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ou=class extends Vn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new as(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},os=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lu=class extends Vn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new os(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Jt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(s,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vh.copy(n.boundingBox)),vh.applyMatrix4(e.matrixWorld),this.union(vh)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),xh.subVectors(this.max,wo),Ys.subVectors(e.a,wo),Zs.subVectors(e.b,wo),Js.subVectors(e.c,wo),hr.subVectors(Zs,Ys),ur.subVectors(Js,Zs),Gr.subVectors(Ys,Js);let t=[0,-hr.z,hr.y,0,-ur.z,ur.y,0,-Gr.z,Gr.y,hr.z,0,-hr.x,ur.z,0,-ur.x,Gr.z,0,-Gr.x,-hr.y,hr.x,0,-ur.y,ur.x,0,-Gr.y,Gr.x,0];return!Ed(t,Ys,Zs,Js,xh)||(t=[1,0,0,0,1,0,0,0,1],!Ed(t,Ys,Zs,Js,xh))?!1:(_h.crossVectors(hr,ur),t=[_h.x,_h.y,_h.z],Ed(t,Ys,Zs,Js,xh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,vh=new Jt,Ys=new D,Zs=new D,Js=new D,hr=new D,ur=new D,Gr=new D,wo=new D,xh=new D,_h=new D,Wr=new D;function Ed(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Wr.fromArray(r,s);let o=i.x*Math.abs(Wr.x)+i.y*Math.abs(Wr.y)+i.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ey=new Jt,To=new D,Ad=new D,Zt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ey.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(To,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Ad)),this.expandByPoint(To.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new D,Cd=new D,yh=new D,fr=new D,Rd=new D,Mh=new D,Id=new D,Ki=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cd.copy(e).add(t).multiplyScalar(.5),yh.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(Cd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(yh),o=fr.dot(this.direction),l=-fr.dot(yh),c=fr.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cd).addScaledVector(yh,f),d}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,i,s){Rd.subVectors(t,e),Mh.subVectors(n,e),Id.crossVectors(Rd,Mh);let a=this.direction.dot(Id),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fr.subVectors(this.origin,e);let l=o*this.direction.dot(Mh.crossVectors(fr,Mh));if(l<0)return null;let c=o*this.direction.dot(Rd.cross(fr));if(c<0||l+c>a)return null;let u=-o*fr.dot(Id);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class r{constructor(e,t,n,i,s,a,o,l,c,u,h,f,d,m,v,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,v,g)}set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,v=c*h;t[0]=f+v*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Cy)}lookAt(e,t,n){let i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),dr.crossVectors(n,Fn),dr.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),dr.crossVectors(n,Fn)),dr.normalize(),bh.crossVectors(Fn,dr),i[0]=dr.x,i[4]=bh.x,i[8]=Fn.x,i[1]=dr.y,i[5]=bh.y,i[9]=Fn.y,i[2]=dr.z,i[6]=bh.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],w=n[15],S=i[0],A=i[4],C=i[8],M=i[12],b=i[1],I=i[5],U=i[9],O=i[13],B=i[2],G=i[6],V=i[10],Q=i[14],W=i[3],ne=i[7],_e=i[11],Se=i[15];return s[0]=a*S+o*b+l*B+c*W,s[4]=a*A+o*I+l*G+c*ne,s[8]=a*C+o*U+l*V+c*_e,s[12]=a*M+o*O+l*Q+c*Se,s[1]=u*S+h*b+f*B+d*W,s[5]=u*A+h*I+f*G+d*ne,s[9]=u*C+h*U+f*V+d*_e,s[13]=u*M+h*O+f*Q+d*Se,s[2]=m*S+v*b+g*B+p*W,s[6]=m*A+v*I+g*G+p*ne,s[10]=m*C+v*U+g*V+p*_e,s[14]=m*M+v*O+g*Q+p*Se,s[3]=_*S+y*b+x*B+w*W,s[7]=_*A+y*I+x*G+w*ne,s[11]=_*C+y*U+x*V+w*_e,s[15]=_*M+y*O+x*Q+w*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*h-i*c*h-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+t*l*d-t*c*f+s*a*f-i*a*d+i*c*u-s*l*u)+g*(+t*c*h-t*o*d-s*a*h+n*a*d+s*o*u-n*c*u)+p*(-i*o*u-t*l*h+t*o*f+i*a*h-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=h*g*c-v*f*c+v*l*d-o*g*d-h*l*p+o*f*p,y=m*f*c-u*g*c-m*l*d+a*g*d+u*l*p-a*f*p,x=u*v*c-m*h*c+m*o*d-a*v*d-u*o*p+a*h*p,w=m*h*l-u*v*l-m*o*f+a*v*f+u*o*g-a*h*g,S=t*_+n*y+i*x+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(v*f*s-h*g*s-v*i*d+n*g*d+h*i*p-n*f*p)*A,e[2]=(o*g*s-v*l*s+v*i*c-n*g*c-o*i*p+n*l*p)*A,e[3]=(h*l*s-o*f*s-h*i*c+n*f*c+o*i*d-n*l*d)*A,e[4]=y*A,e[5]=(u*g*s-m*f*s+m*i*d-t*g*d-u*i*p+t*f*p)*A,e[6]=(m*l*s-a*g*s-m*i*c+t*g*c+a*i*p-t*l*p)*A,e[7]=(a*f*s-u*l*s+u*i*c-t*f*c-a*i*d+t*l*d)*A,e[8]=x*A,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*A,e[10]=(a*v*s-m*o*s+m*n*c-t*v*c-a*n*p+t*o*p)*A,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*d-t*o*d)*A,e[12]=w*A,e[13]=(u*v*i-m*h*i+m*n*f-t*v*f-u*n*g+t*h*g)*A,e[14]=(m*o*i-a*v*i-m*n*l+t*v*l+a*n*g-t*o*g)*A,e[15]=(a*h*i-u*o*i+u*n*l-t*h*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,m=s*h,v=a*u,g=a*h,p=o*h,_=l*c,y=l*u,x=l*h,w=n.x,S=n.y,A=n.z;return i[0]=(1-(v+p))*w,i[1]=(d+x)*w,i[2]=(m-y)*w,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+p))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(m+y)*A,i[9]=(g-_)*A,i[10]=(1-(f+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),o=$s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],si.copy(this);let c=1/s,u=1/a,h=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Tn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===Tn)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===rs)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Tn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===Tn)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===rs)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new D,si=new Je,Ay=new D(0,0,0),Cy=new D(1,1,1),dr=new D,bh=new D,Fn=new D,I0=new Je,P0=new sn,En=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return I0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P0.setFromEuler(this),this.setFromQuaternion(P0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ry=0,D0=new D,Ks=new sn,Gi=new Je,Sh=new D,Eo=new D,Iy=new D,Py=new sn,L0=new D(1,0,0),U0=new D(0,1,0),F0=new D(0,0,1),N0={type:"added"},Dy={type:"removed"},js={type:"childadded",child:null},Pd={type:"childremoved",child:null},vt=class r extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new En,n=new sn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new nt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(L0,e)}rotateY(e){return this.rotateOnAxis(U0,e)}rotateZ(e){return this.rotateOnAxis(F0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(L0,e)}translateY(e){return this.translateOnAxis(U0,e)}translateZ(e){return this.translateOnAxis(F0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sh.copy(e):Sh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Eo,Sh,this.up):Gi.lookAt(Sh,Eo,this.up),this.quaternion.setFromRotationMatrix(Gi),i&&(Gi.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N0),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dy),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N0),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new D,Wi=new D,Dd=new D,Xi=new D,Qs=new D,ea=new D,O0=new D,Ld=new D,Ud=new D,Fd=new D,Nd=new pt,Od=new pt,Bd=new pt,li=class r{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ai.subVectors(i,t),Wi.subVectors(n,t),Dd.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Wi),l=ai.dot(Dd),c=Wi.dot(Wi),u=Wi.dot(Dd),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Nd.setScalar(0),Od.setScalar(0),Bd.setScalar(0),Nd.fromBufferAttribute(e,t),Od.fromBufferAttribute(e,n),Bd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Nd,s.x),a.addScaledVector(Od,s.y),a.addScaledVector(Bd,s.z),a}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),Wi.subVectors(e,t),ai.cross(Wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ai.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Qs.subVectors(i,n),ea.subVectors(s,n),Ld.subVectors(e,n);let l=Qs.dot(Ld),c=ea.dot(Ld);if(l<=0&&c<=0)return t.copy(n);Ud.subVectors(e,i);let u=Qs.dot(Ud),h=ea.dot(Ud);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Qs,a);Fd.subVectors(e,s);let d=Qs.dot(Fd),m=ea.dot(Fd);if(m>=0&&d<=m)return t.copy(s);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ea,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return O0.subVectors(s,i),o=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(O0,o);let p=1/(g+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(Qs,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},wh={h:0,s:0,l:0};function zd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=cm(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=zd(a,s,e+1/3),this.g=zd(a,s,e),this.b=zd(a,s,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=vn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=yv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ft.workingToColorSpace(hn.copy(this),e),Math.round(Ye(hn.r*255,0,255))*65536+Math.round(Ye(hn.g*255,0,255))*256+Math.round(Ye(hn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,s=hn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=vn){ft.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(wh);let n=zo(pr.h,wh.h,t),i=zo(pr.s,wh.s,t),s=zo(pr.l,wh.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Re;Re.NAMES=yv;var Ly=0,$t=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=yr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yi=Uy();function Uy(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function wn(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ye(r,-65504,65504),Yi.floatView[0]=r;let e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function No(r){let e=r>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(r&1023)]+Yi.exponentTable[e],Yi.floatView[0]}var cu=class{static toHalfFloat(e){return wn(e)}static fromHalfFloat(e){return No(e)}},Xt=new D,Th=new se,Fy=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_a,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Th.fromBufferAttribute(this,t),Th.applyMatrix3(e),this.setXY(t,Th.x,Th.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_a&&(e.usage=this.usage),e}},hu=class extends xt{constructor(e,t,n){super(new Int8Array(e),t,n)}},uu=class extends xt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},fu=class extends xt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},du=class extends xt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Sa=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pu=class extends xt{constructor(e,t,n){super(new Int32Array(e),t,n)}},wa=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mu=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=No(this.array[e*this.itemSize]);return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=wn(t),this}getY(e){let t=No(this.array[e*this.itemSize+1]);return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=wn(t),this}getZ(e){let t=No(this.array[e*this.itemSize+2]);return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=wn(t),this}getW(e){let t=No(this.array[e*this.itemSize+3]);return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=wn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this.array[e+2]=wn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this.array[e+2]=wn(i),this.array[e+3]=wn(s),this}},De=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ny=0,Kn=new Je,kd=new vt,ta=new D,Nn=new Jt,Ao=new Jt,en=new D,rt=class r extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?wa:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ao.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,Ao.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Ao.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Ao.min),Nn.expandByPoint(Ao.max))}Nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(e,c),en.add(ta)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let c=new D,u=new D,h=new D,f=new se,d=new se,m=new se,v=new D,g=new D;function p(C,M,b){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,b),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),o[C].add(v),o[M].add(v),o[b].add(v),l[C].add(g),l[M].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let b=_[C],I=b.start,U=b.count;for(let O=I,B=I+U;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new D,x=new D,w=new D,S=new D;function A(C){w.fromBufferAttribute(i,C),S.copy(w);let M=o[C];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(S,M);let I=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,M=_.length;C<M;++C){let b=_[C],I=b.start,U=b.count;for(let O=I,B=I+U;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},B0=new Je,Xr=new Ki,Eh=new Zt,z0=new D,Ah=new D,Ch=new D,Rh=new D,Vd=new D,Ih=new D,k0=new D,Ph=new D,Ft=class extends vt{constructor(e=new rt,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ih.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Vd.fromBufferAttribute(h,e),a?Ih.addScaledVector(Vd,u):Ih.addScaledVector(Vd.sub(t),u))}t.add(Ih)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(s),Xr.copy(e.ray).recast(e.near),!(Eh.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Eh,z0)===null||Xr.origin.distanceToSquared(z0)>(e.far-e.near)**2))&&(B0.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(B0),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let S=o.getX(x),A=o.getX(x+1),C=o.getX(x+2);i=Dh(this,p,e,n,c,u,h,S,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);i=Dh(this,a,e,n,c,u,h,_,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let S=x,A=x+1,C=x+2;i=Dh(this,p,e,n,c,u,h,S,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,x=g+2;i=Dh(this,a,e,n,c,u,h,_,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Oy(r,e,t,n,i,s,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===wi,o),l===null)return null;Ph.copy(o),Ph.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ph);return c<t.near||c>t.far?null:{distance:c,point:Ph.clone(),object:r}}function Dh(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ah),r.getVertexPosition(l,Ch),r.getVertexPosition(c,Rh);let u=Oy(r,e,t,n,Ah,Ch,Rh,k0);if(u){let h=new D;li.getBarycoord(k0,Ah,Ch,Rh,h),i&&(u.uv=li.getInterpolatedAttribute(i,o,l,c,h,new se)),s&&(u.uv1=li.getInterpolatedAttribute(s,o,l,c,h,new se)),a&&(u.normal=li.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};li.getNormal(Ah,Ch,Rh,f.normal),u.face=f,u.barycoord=h}return u}var Sr=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function m(v,g,p,_,y,x,w,S,A,C,M){let b=x/A,I=w/C,U=x/2,O=w/2,B=S/2,G=A+1,V=C+1,Q=0,W=0,ne=new D;for(let _e=0;_e<V;_e++){let Se=_e*I-O;for(let Ie=0;Ie<G;Ie++){let $e=Ie*b-U;ne[v]=$e*_,ne[g]=Se*y,ne[p]=B,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[g]=0,ne[p]=S>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Ie/A),h.push(1-_e/C),Q+=1}}for(let _e=0;_e<C;_e++)for(let Se=0;Se<A;Se++){let Ie=f+Se+G*_e,$e=f+Se+G*(_e+1),at=f+(Se+1)+G*(_e+1),et=f+(Se+1)+G*_e;l.push(Ie,$e,et),l.push($e,at,et),W+=6}o.addGroup(d,W,M),d+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(r){let e={};for(let t=0;t<r.length;t++){let n=ws(r[t]);for(let i in n)e[i]=n[i]}return e}function By(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function fm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var dm={clone:ws,merge:pn},zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zy,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=By(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cs=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mr=new D,V0=new se,H0=new se,qt=class extends cs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,V0,H0),t.subVectors(H0,V0)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},na=-90,ia=1,qo=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(na,ia,e,t);i.layers=this.layers,this.add(i);let s=new qt(na,ia,e,t);s.layers=this.layers,this.add(s);let a=new qt(na,ia,e,t);a.layers=this.layers,this.add(a);let o=new qt(na,ia,e,t);o.layers=this.layers,this.add(o);let l=new qt(na,ia,e,t);l.layers=this.layers,this.add(l);let c=new qt(na,ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wr=class extends Gt{constructor(e=[],t=Ri,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Sr(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ai});s.uniforms.tEquirect.value=t;let a=new Ft(i,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=Yt),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Zi=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vy={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zo=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Jo=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$o=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_a,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new D,Tr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ta=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ra,Co=new D,sa=new D,aa=new D,oa=new se,Ro=new se,Mv=new Je,Lh=new D,Io=new D,Uh=new D,G0=new se,Hd=new se,W0=new se,Ko=class extends vt{constructor(e=new Ta){if(super(),this.isSprite=!0,this.type="Sprite",ra===void 0){ra=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new us(t,5);ra.setIndex([0,1,2,0,2,3]),ra.setAttribute("position",new Tr(n,3,0,!1)),ra.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=ra,this.material=e,this.center=new se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Mv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-aa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Fh(Lh.set(-.5,-.5,0),aa,a,sa,i,s),Fh(Io.set(.5,-.5,0),aa,a,sa,i,s),Fh(Uh.set(.5,.5,0),aa,a,sa,i,s),G0.set(0,0),Hd.set(1,0),W0.set(1,1);let o=e.ray.intersectTriangle(Lh,Io,Uh,!1,Co);if(o===null&&(Fh(Io.set(-.5,.5,0),aa,a,sa,i,s),Hd.set(0,1),o=e.ray.intersectTriangle(Lh,Uh,Io,!1,Co),o===null))return;let l=e.ray.origin.distanceTo(Co);l<e.near||l>e.far||t.push({distance:l,point:Co.clone(),uv:li.getInterpolation(Co,Lh,Io,Uh,G0,Hd,W0,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fh(r,e,t,n,i,s){oa.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ro.x=s*oa.x-i*oa.y,Ro.y=i*oa.x+s*oa.y):Ro.copy(oa),r.copy(e),r.x+=Ro.x,r.y+=Ro.y,r.applyMatrix4(Mv)}var Nh=new D,X0=new D,jo=class extends vt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Nh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Nh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Nh.setFromMatrixPosition(e.matrixWorld),X0.setFromMatrixPosition(this.matrixWorld);let n=Nh.distanceTo(X0)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},q0=new D,Y0=new pt,Z0=new pt,Hy=new D,J0=new Je,Oh=new D,Gd=new Zt,$0=new Je,Wd=new Ki,Qo=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oh),this.boundingBox.expandByPoint(Oh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oh),this.boundingSphere.expandByPoint(Oh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gd.copy(this.boundingSphere),Gd.applyMatrix4(i),e.ray.intersectsSphere(Gd)!==!1&&($0.copy(i).invert(),Wd.copy(e.ray).applyMatrix4($0),!(this.boundingBox!==null&&Wd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Y0.fromBufferAttribute(i.attributes.skinIndex,e),Z0.fromBufferAttribute(i.attributes.skinWeight,e),q0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Z0.getComponent(s);if(a!==0){let o=Y0.getComponent(s);J0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hy.copy(q0).applyMatrix4(J0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends Gt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=tn,u=tn,h,f){super(null,a,o,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},K0=new Je,Gy=new Je,el=class r{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Gy;K0.multiplyMatrices(o,t[s]),K0.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zn(t,e,e,fn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ea),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ji=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new Je,j0=new Je,Bh=[],Q0=new Jt,Wy=new Je,Po=new Ft,Do=new Zt,tl=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),Q0.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(Q0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),Do.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),e.ray.intersectsSphere(Do)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,la),j0.multiplyMatrices(n,la),Po.matrixWorld=j0,Po.raycast(e,Bh);for(let a=0,o=Bh.length;a<o;a++){let l=Bh[a];l.instanceId=s,l.object=this,t.push(l)}Bh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(i*this.count),i,this.count,mc,_n));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xd=new D,Xy=new D,qy=new nt,oi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xd.subVectors(n,t).cross(Xy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qy.getNormalMatrix(e),i=this.coplanarPoint(Xd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Zt,Yy=new se(.5,.5),zh=new D,Qi=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,a=new oi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],_=s[12],y=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-a,d-u,p-m,w-_).normalize(),i[1].setComponents(c+a,d+u,p+m,w+_).normalize(),i[2].setComponents(c+o,d+h,p+v,w+y).normalize(),i[3].setComponents(c-o,d-h,p-v,w-y).normalize(),n)i[4].setComponents(l,f,g,x).normalize(),i[5].setComponents(c-l,d-f,p-g,w-x).normalize();else if(i[4].setComponents(c-l,d-f,p-g,w-x).normalize(),t===Tn)i[5].setComponents(c+l,d+f,p+g,w+x).normalize();else if(t===rs)i[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=Yy.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zh.x=i.normal.x>0?e.max.x:e.min.x,zh.y=i.normal.y>0?e.max.y:e.min.y,zh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=new Je,bi=new Qi,nl=class r{constructor(){this.coordinateSystem=Tn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.containsPoint(e))return!0}return!1}clone(){return new r}};function qd(r,e){return r-e}function Zy(r,e){return r.z-e.z}function Jy(r,e){return e.z-r.z}var ap=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Sn=new Je,$y=new Re(1,1,1),eg=new Qi,Ky=new nl,kh=new Jt,Yr=new Zt,Lo=new D,tg=new D,jy=new D,Yd=new ap,un=new Ft,Vh=[];function Qy(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Zr(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var il=class extends Ft{constructor(e,t,n=t*2,i){super(new rt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new zn(t,e,e,fn,_n);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new zn(t,e,e,ja,Ii);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new zn(t,e,e,fn,_n);n.colorSpace=ft.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),h=new xt(u,l,c);t.setAttribute(s,h)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new xt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingBoxAt(s,kh).applyMatrix4(Sn),e.union(kh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingSphereAt(s,Yr).applyMatrix4(Sn),e.union(Yr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(qd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;Sn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let a=this._colorsTexture;return a&&($y.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(qd),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),f=n.getAttribute(u);Qy(h,f,l);let d=h.itemSize;for(let m=h.count,v=c;m<v;m++){let g=l+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let u=o.indexStart,h=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)s.setX(u+f,l+a.getX(f));for(let f=a.count,d=h;f<d;f++)s.setX(u+f,l);s.needsUpdate=!0,s.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=c,d=s.index,m=d.array,v=e-h;for(let g=u;g<u+f;g++)m[g]=m[g]+v;d.array.copyWithin(t,u,u+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,f=s.attributes;for(let d in f){let m=f[d],{array:v,itemSize:g}=m;v.copyWithin(e*g,u*g,(u+h)*g),m.addUpdateRange(e*g,h*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Jt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;a&&(u=a.getX(u)),s.expandByPoint(Lo.fromBufferAttribute(o,u))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Zt;this.getBoundingBoxAt(e,kh),kh.getCenter(s.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let h=c;a&&(h=a.getX(h)),Lo.fromBufferAttribute(o,h),l=Math.max(l,s.center.distanceToSquared(Lo))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(qd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);Zr(this._multiDrawCounts,i),Zr(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Zr(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Zr(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Zr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new rt,this._initializeGeometry(s));let a=this.geometry;s.index&&Zr(s.index.array,a.index.array);for(let o in s.attributes)Zr(s.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;un.material=this.material,un.geometry.index=a.index,un.geometry.attributes=a.attributes,un.geometry.boundingBox===null&&(un.geometry.boundingBox=new Jt),un.geometry.boundingSphere===null&&(un.geometry.boundingSphere=new Zt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=i[c];un.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,un.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,un.geometry.boundingBox),this.getBoundingSphereAt(c,un.geometry.boundingSphere),un.raycast(e,Vh);for(let h=0,f=Vh.length;h<f;h++){let d=Vh[h];d.object=this,d.batchId=o,t.push(d)}Vh.length=0}un.material=null,un.geometry.index=null,un.geometry.attributes={},un.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,v=n.isArrayCamera?Ky:eg;f&&!n.isArrayCamera&&(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),eg.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){Sn.copy(this.matrixWorld).invert(),Lo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Sn),tg.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Sn);for(let y=0,x=l.length;y<x;y++)if(l[y].visible&&l[y].active){let w=l[y].geometryIndex;this.getMatrixAt(y,Sn),this.getBoundingSphereAt(w,Yr).applyMatrix4(Sn);let S=!1;if(f&&(S=!v.intersectsSphere(Yr,n)),!S){let A=h[w],C=jy.subVectors(Yr.center,Lo).dot(tg);Yd.push(A.start,A.count,C,y)}}let p=Yd.list,_=this.customSort;_===null?p.sort(s.transparent?Jy:Zy):_.call(this,p,n);for(let y=0,x=p.length;y<x;y++){let w=p[y];c[g]=w.start*o,u[g]=w.count,m[g]=w.index,g++}Yd.reset()}else for(let p=0,_=l.length;p<_;p++)if(l[p].visible&&l[p].active){let y=l[p].geometryIndex,x=!1;if(f&&(this.getMatrixAt(p,Sn),this.getBoundingSphereAt(y,Yr).applyMatrix4(Sn),x=!v.intersectsSphere(Yr,n)),!x){let w=h[y];c[g]=w.start*o,u[g]=w.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}},nn=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gu=new D,vu=new D,ng=new Je,Uo=new Ki,Hh=new Zt,Zd=new D,ig=new D,fi=class extends vt{constructor(e=new rt,t=new nn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gu.fromBufferAttribute(t,i-1),vu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gu.distanceTo(vu);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hh.copy(n.boundingSphere),Hh.applyMatrix4(i),Hh.radius+=s,e.ray.intersectsSphere(Hh)===!1)return;ng.copy(i).invert(),Uo.copy(e.ray).applyMatrix4(ng);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=u.getX(v),_=u.getX(v+1),y=Gh(this,e,Uo,l,p,_,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=Gh(this,e,Uo,l,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=Gh(this,e,Uo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Gh(this,e,Uo,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Gh(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(gu.fromBufferAttribute(o,i),vu.fromBufferAttribute(o,s),t.distanceSqToSegment(gu,vu,Zd,ig)>n)return;Zd.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Zd);if(!(c<e.near||c>e.far))return{distance:c,point:ig.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var rg=new D,sg=new D,Hn=class extends fi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)rg.fromBufferAttribute(t,i),sg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rg.distanceTo(sg);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rl=class extends fi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Aa=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ag=new Je,op=new Ki,Wh=new Zt,Xh=new D,sl=class extends vt{constructor(e=new rt,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wh.copy(n.boundingSphere),Wh.applyMatrix4(i),Wh.radius+=s,e.ray.intersectsSphere(Wh)===!1)return;ag.copy(i).invert(),op.copy(e.ray).applyMatrix4(ag);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);Xh.fromBufferAttribute(h,g),og(Xh,g,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,v=d;m<v;m++)Xh.fromBufferAttribute(h,m),og(Xh,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function og(r,e,t,n,i,s,a){let o=op.distanceSqToPoint(r);if(o<t){let l=new D;op.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var al=class extends Gt{constructor(e,t,n,i,s=Yt,a=Yt,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},xu=class extends al{constructor(e,t,n,i,s,a,o,l){super({},e,t,n,i,s,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},_u=class extends Gt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=tn,this.minFilter=tn,this.generateMipmaps=!1,this.needsUpdate=!0}},fs=class extends Gt{constructor(e,t,n,i,s,a,o,l,c,u,h,f){super(null,a,o,l,c,u,i,s,h,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},yu=class extends fs{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=On,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mu=class extends fs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ri),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},bu=class extends Gt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ca=class extends Gt{constructor(e,t,n=Ii,i,s,a,o=tn,l=tn,c,u=is,h=1){if(u!==is&&u!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ci(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ra=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ol=class r extends rt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+s,v=i+1,g=new D,p=new D;for(let _=0;_<=m;_++){let y=0,x=0,w=0,S=0;if(_<=n){let M=_/n,b=M*Math.PI/2;x=-u-e*Math.cos(b),w=e*Math.sin(b),S=-e*Math.cos(b),y=M*h}else if(_<=n+s){let M=(_-n)/s;x=-u+M*t,w=e,S=0,y=h+M*f}else{let M=(_-n-s)/n,b=M*Math.PI/2;x=u+e*Math.sin(b),w=e*Math.cos(b),S=e*Math.sin(b),y=h+f+M*h}let A=Math.max(0,Math.min(1,y/d)),C=0;_===0?C=.5/i:_===m&&(C=-.5/i);for(let M=0;M<=i;M++){let b=M/i,I=b*Math.PI*2,U=Math.sin(I),O=Math.cos(I);p.x=-w*O,p.y=x,p.z=w*U,o.push(p.x,p.y,p.z),g.set(-w*O,S,w*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+C,A)}if(_>0){let M=(_-1)*v;for(let b=0;b<i;b++){let I=M+b,U=M+b+1,O=_*v+b,B=_*v+b+1;a.push(I,U,O),a.push(U,B,O)}}}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ll=class r extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new D,u=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ia=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function _(){let x=new D,w=new D,S=0,A=(t-e)/n;for(let C=0;C<=s;C++){let M=[],b=C/s,I=b*(t-e)+e;for(let U=0;U<=i;U++){let O=U/i,B=O*l+o,G=Math.sin(B),V=Math.cos(B);w.x=I*G,w.y=-b*n+g,w.z=I*V,h.push(w.x,w.y,w.z),x.set(G,A,V).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-b),M.push(m++)}v.push(M)}for(let C=0;C<i;C++)for(let M=0;M<s;M++){let b=v[M][C],I=v[M+1][C],U=v[M+1][C+1],O=v[M][C+1];(e>0||M!==0)&&(u.push(b,I,O),S+=3),(t>0||M!==s-1)&&(u.push(I,U,O),S+=3)}c.addGroup(p,S,0),p+=S}function y(x){let w=m,S=new se,A=new D,C=0,M=x===!0?e:t,b=x===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let I=m;for(let U=0;U<=i;U++){let B=U/i*l+o,G=Math.cos(B),V=Math.sin(B);A.x=M*V,A.y=g*b,A.z=M*G,h.push(A.x,A.y,A.z),f.push(0,b,0),S.x=G*.5+.5,S.y=V*.5*b+.5,d.push(S.x,S.y),m++}for(let U=0;U<i;U++){let O=w+U,B=I+U;x===!0?u.push(B,B+1,O):u.push(B+1,B,O),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class r extends Ia{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},er=class r extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),u(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,x=new D,w=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],x),d(t[S+2],w),l(y,x,w,_)}function l(_,y,x,w){let S=w+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let M=_.clone().lerp(x,C/S),b=y.clone().lerp(x,C/S),I=S-C;for(let U=0;U<=I;U++)U===0&&C===S?A[C][U]=M:A[C][U]=M.clone().lerp(b,U/I)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){let b=Math.floor(M/2);M%2===0?(f(A[C][b+1]),f(A[C+1][b]),f(A[C][b])):(f(A[C][b+1]),f(A[C+1][b+1]),f(A[C+1][b]))}}function c(_){let y=new D;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){let _=new D;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=g(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(x,1-w)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],x=a[_+2],w=a[_+4],S=Math.max(y,x,w),A=Math.min(y,x,w);S>.9&&A<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let _=new D,y=new D,x=new D,w=new D,S=new se,A=new se,C=new se;for(let M=0,b=0;M<s.length;M+=9,b+=6){_.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),S.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),w.copy(_).add(y).add(x).divideScalar(3);let I=g(w);v(S,b+0,_,I),v(A,b+2,y,I),v(C,b+4,x,I)}}function v(_,y,x,w){w<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},cl=class r extends er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},qh=new D,Yh=new D,Jd=new D,Zh=new li,hl=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ns*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:p}=Zh;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Zh.getNormal(Jd),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,x=h[_],w=h[y],S=Zh[u[_]],A=Zh[u[y]],C=`${x}_${w}`,M=`${w}_${x}`;M in f&&f[M]?(Jd.dot(f[M].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(A.x,A.y,A.z)),f[M]=null):C in f||(f[C]={index0:c[_],index1:c[y],normal:Jd.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];qh.fromBufferAttribute(o,v),Yh.fromBufferAttribute(o,g),d.push(qh.x,qh.y,qh.z),d.push(Yh.x,Yh.y,Yh.z)}this.setAttribute("position",new De(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new se:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],a=[],o=new D,l=new Je;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Ye(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends Cn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends ds{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pm(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Jh=new D,$d=new pm,Kd=new pm,jd=new pm,fl=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(Jh.subVectors(i[0],i[1]).add(i[0]),c=Jh);let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Jh.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),$d.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,g),Kd.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,g),jd.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&($d.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Kd.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jd.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set($d.calc(l),Kd.calc(l),jd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lg(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function e1(r,e){let t=1-r;return t*t*e}function t1(r,e){return 2*(1-r)*r*e}function n1(r,e){return r*r*e}function ko(r,e,t,n){return e1(r,e)+t1(r,t)+n1(r,n)}function i1(r,e){let t=1-r;return t*t*t*e}function r1(r,e){let t=1-r;return 3*t*t*r*e}function s1(r,e){return 3*(1-r)*r*r*e}function a1(r,e){return r*r*r*e}function Vo(r,e,t,n,i){return i1(r,e)+r1(r,t)+s1(r,n)+a1(r,i)}var Da=class extends Cn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vo(e,i.x,s.x,a.x,o.x),Vo(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Cn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vo(e,i.x,s.x,a.x,o.x),Vo(e,i.y,s.y,a.y,o.y),Vo(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends Cn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Cn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Cn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ko(e,i.x,s.x,a.x),ko(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Cn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ko(e,i.x,s.x,a.x),ko(e,i.y,s.y,a.y),ko(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(lg(o,l.x,c.x,u.x,h.x),lg(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Da,CubicBezierCurve3:dl,EllipseCurve:ds,LineCurve:La,LineCurve3:pl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Na}),ml=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Su[i.type]().fromJSON(i))}return this}},ps=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ua(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Da(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new ds(e,t,n,i,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends ps{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ps().fromJSON(i))}return this}};function o1(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=bv(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=f1(r,e,s,t)),r.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=r[f],m=r[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return gl(s,a,t,o,l,c,0),a}function bv(r,e,t,n,i){let s;if(i===S1(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=cg(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=cg(a/n|0,r[a],r[a+1],s);return s&&Oa(s,s.next)&&(xl(s),s=s.next),s}function ms(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||Ut(t.prev,t,t.next)===0)){if(xl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gl(r,e,t,n,i,s,a){if(!r)return;!a&&s&&v1(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?c1(r,n,i,s):l1(r)){e.push(l.i,r.i,c.i),xl(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=h1(ms(r),e),gl(r,e,t,n,i,s,2)):a===2&&u1(r,e,t,n,i,s):gl(ms(r),e,t,n,i,s,1);break}}}function l1(r){let e=r.prev,t=r,n=r.next;if(Ut(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,s,a),h=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Oo(i,o,s,l,a,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function c1(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Ut(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,u=i.y,h=s.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),p=lp(d,m,e,t,n),_=lp(v,g,e,t,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Oo(o,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Oo(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Oo(o,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Oo(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function h1(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Oa(n,i)&&wv(n,t,t.next,i)&&vl(n,i)&&vl(i,n)&&(e.push(n.i,t.i,i.i),xl(t),xl(t.next),t=r=i),t=t.next}while(t!==r);return ms(t)}function u1(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y1(a,o)){let l=Tv(a,o);a=ms(a,a.next),l=ms(l,l.next),gl(a,e,t,n,i,s,0),gl(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function f1(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=bv(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(_1(c))}i.sort(d1);for(let s=0;s<i.length;s++)t=p1(i[s],t);return t}function d1(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function p1(r,e){let t=m1(r,e);if(!t)return e;let n=Tv(t,r);return ms(n,n.next),ms(t,t.next)}function m1(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Oa(r,t))return t;do{if(Oa(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sv(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);vl(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&g1(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function g1(r,e){return Ut(r.prev,r,e.prev)<0&&Ut(e.next,r,r.next)<0}function v1(r,e,t,n){let i=r;do i.z===0&&(i.z=lp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,x1(i)}function x1(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function lp(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function _1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Sv(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Oo(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Sv(r,e,t,n,i,s,a,o)}function y1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!M1(r,e)&&(vl(r,e)&&vl(e,r)&&b1(r,e)&&(Ut(r.prev,r,e.prev)||Ut(r,e.prev,e))||Oa(r,e)&&Ut(r.prev,r,r.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Oa(r,e){return r.x===e.x&&r.y===e.y}function wv(r,e,t,n){let i=Kh(Ut(r,e,t)),s=Kh(Ut(r,e,n)),a=Kh(Ut(t,n,r)),o=Kh(Ut(t,n,e));return!!(i!==s&&a!==o||i===0&&$h(r,t,e)||s===0&&$h(r,n,e)||a===0&&$h(t,r,n)||o===0&&$h(t,e,n))}function $h(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Kh(r){return r>0?1:r<0?-1:0}function M1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&wv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function vl(r,e){return Ut(r.prev,r,r.next)<0?Ut(r,e,r.next)>=0&&Ut(r,r.prev,e)>=0:Ut(r,e,r.prev)<0||Ut(r,r.next,e)<0}function b1(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Tv(r,e){let t=cp(r.i,r.x,r.y),n=cp(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function cg(r,e,t,n){let i=cp(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function cp(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var hp=class{static triangulate(e,t,n=2){return o1(e,t,n)}},jn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];hg(e),ug(n,e);let a=e.length;t.forEach(hg);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,ug(n,t[l]);let o=hp.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hg(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function ug(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var _l=class r extends rt{constructor(e=new Si([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:w1,y,x=!1,w,S,A,C;p&&(y=p.getSpacedPoints(u),x=!0,f=!1,w=p.computeFrenetFrames(u,!1),S=new D,A=new D,C=new D),f||(g=0,d=0,m=0,v=0);let M=o.extractPoints(c),b=M.shape,I=M.holes;if(!jn.isClockWise(b)){b=b.reverse();for(let ae=0,te=I.length;ae<te;ae++){let ee=I[ae];jn.isClockWise(ee)&&(I[ae]=ee.reverse())}}function O(ae){let ee=10000000000000001e-36,j=ae[0];for(let ve=1;ve<=ae.length;ve++){let ce=ve%ae.length,xe=ae[ce],je=xe.x-j.x,Me=xe.y-j.y,P=je*je+Me*Me,T=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(j.x),Math.abs(j.y)),H=ee*T*T;if(P<=H){ae.splice(ce,1),ve--;continue}j=xe}}O(b),I.forEach(O);let B=I.length,G=b;for(let ae=0;ae<B;ae++){let te=I[ae];b=b.concat(te)}function V(ae,te,ee){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(te,ee)}let Q=b.length;function W(ae,te,ee){let j,ve,ce,xe=ae.x-te.x,je=ae.y-te.y,Me=ee.x-ae.x,P=ee.y-ae.y,T=xe*xe+je*je,H=xe*P-je*Me;if(Math.abs(H)>Number.EPSILON){let Z=Math.sqrt(T),oe=Math.sqrt(Me*Me+P*P),K=te.x-je/Z,ze=te.y+xe/Z,ge=ee.x-P/oe,Ne=ee.y+Me/oe,Oe=((ge-K)*P-(Ne-ze)*Me)/(xe*P-je*Me);j=K+xe*Oe-ae.x,ve=ze+je*Oe-ae.y;let he=j*j+ve*ve;if(he<=2)return new se(j,ve);ce=Math.sqrt(he/2)}else{let Z=!1;xe>Number.EPSILON?Me>Number.EPSILON&&(Z=!0):xe<-Number.EPSILON?Me<-Number.EPSILON&&(Z=!0):Math.sign(je)===Math.sign(P)&&(Z=!0),Z?(j=-je,ve=xe,ce=Math.sqrt(T)):(j=xe,ve=je,ce=Math.sqrt(T/2))}return new se(j/ce,ve/ce)}let ne=[];for(let ae=0,te=G.length,ee=te-1,j=ae+1;ae<te;ae++,ee++,j++)ee===te&&(ee=0),j===te&&(j=0),ne[ae]=W(G[ae],G[ee],G[j]);let _e=[],Se,Ie=ne.concat();for(let ae=0,te=B;ae<te;ae++){let ee=I[ae];Se=[];for(let j=0,ve=ee.length,ce=ve-1,xe=j+1;j<ve;j++,ce++,xe++)ce===ve&&(ce=0),xe===ve&&(xe=0),Se[j]=W(ee[j],ee[ce],ee[xe]);_e.push(Se),Ie=Ie.concat(Se)}let $e;if(g===0)$e=jn.triangulateShape(G,I);else{let ae=[],te=[];for(let ee=0;ee<g;ee++){let j=ee/g,ve=d*Math.cos(j*Math.PI/2),ce=m*Math.sin(j*Math.PI/2)+v;for(let xe=0,je=G.length;xe<je;xe++){let Me=V(G[xe],ne[xe],ce);ye(Me.x,Me.y,-ve),j===0&&ae.push(Me)}for(let xe=0,je=B;xe<je;xe++){let Me=I[xe];Se=_e[xe];let P=[];for(let T=0,H=Me.length;T<H;T++){let Z=V(Me[T],Se[T],ce);ye(Z.x,Z.y,-ve),j===0&&P.push(Z)}j===0&&te.push(P)}}$e=jn.triangulateShape(ae,te)}let at=$e.length,et=m+v;for(let ae=0;ae<Q;ae++){let te=f?V(b[ae],Ie[ae],et):b[ae];x?(A.copy(w.normals[0]).multiplyScalar(te.x),S.copy(w.binormals[0]).multiplyScalar(te.y),C.copy(y[0]).add(A).add(S),ye(C.x,C.y,C.z)):ye(te.x,te.y,0)}for(let ae=1;ae<=u;ae++)for(let te=0;te<Q;te++){let ee=f?V(b[te],Ie[te],et):b[te];x?(A.copy(w.normals[ae]).multiplyScalar(ee.x),S.copy(w.binormals[ae]).multiplyScalar(ee.y),C.copy(y[ae]).add(A).add(S),ye(C.x,C.y,C.z)):ye(ee.x,ee.y,h/u*ae)}for(let ae=g-1;ae>=0;ae--){let te=ae/g,ee=d*Math.cos(te*Math.PI/2),j=m*Math.sin(te*Math.PI/2)+v;for(let ve=0,ce=G.length;ve<ce;ve++){let xe=V(G[ve],ne[ve],j);ye(xe.x,xe.y,h+ee)}for(let ve=0,ce=I.length;ve<ce;ve++){let xe=I[ve];Se=_e[ve];for(let je=0,Me=xe.length;je<Me;je++){let P=V(xe[je],Se[je],j);x?ye(P.x,P.y+y[u-1].y,y[u-1].x+ee):ye(P.x,P.y,h+ee)}}}$(),ie();function $(){let ae=i.length/3;if(f){let te=0,ee=Q*te;for(let j=0;j<at;j++){let ve=$e[j];me(ve[2]+ee,ve[1]+ee,ve[0]+ee)}te=u+g*2,ee=Q*te;for(let j=0;j<at;j++){let ve=$e[j];me(ve[0]+ee,ve[1]+ee,ve[2]+ee)}}else{for(let te=0;te<at;te++){let ee=$e[te];me(ee[2],ee[1],ee[0])}for(let te=0;te<at;te++){let ee=$e[te];me(ee[0]+Q*u,ee[1]+Q*u,ee[2]+Q*u)}}n.addGroup(ae,i.length/3-ae,0)}function ie(){let ae=i.length/3,te=0;Ae(G,te),te+=G.length;for(let ee=0,j=I.length;ee<j;ee++){let ve=I[ee];Ae(ve,te),te+=ve.length}n.addGroup(ae,i.length/3-ae,1)}function Ae(ae,te){let ee=ae.length;for(;--ee>=0;){let j=ee,ve=ee-1;ve<0&&(ve=ae.length-1);for(let ce=0,xe=u+g*2;ce<xe;ce++){let je=Q*ce,Me=Q*(ce+1),P=te+j+je,T=te+ve+je,H=te+ve+Me,Z=te+j+Me;tt(P,T,H,Z)}}}function ye(ae,te,ee){l.push(ae),l.push(te),l.push(ee)}function me(ae,te,ee){dt(ae),dt(te),dt(ee);let j=i.length/3,ve=_.generateTopUV(n,i,j-3,j-2,j-1);L(ve[0]),L(ve[1]),L(ve[2])}function tt(ae,te,ee,j){dt(ae),dt(te),dt(j),dt(te),dt(ee),dt(j);let ve=i.length/3,ce=_.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);L(ce[0]),L(ce[1]),L(ce[3]),L(ce[1]),L(ce[2]),L(ce[3])}function dt(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function L(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return T1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Su[i.type]().fromJSON(i)),new r(n,e.options)}},w1={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new se(s,a),new se(o,l),new se(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-h),new se(f,1-m),new se(v,1-p)]:[new se(o,1-l),new se(u,1-h),new se(d,1-m),new se(g,1-p)]}};function T1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yl=class r extends er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ml=class r extends rt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,h=new D,f=new se,d=new D,m=new D,v=new D,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let y=n+_*u*i,x=Math.sin(y),w=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*w,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let A=l[3*S+0]*x,C=l[3*S+1],M=l[3*S+0]*w;c.push(A,C,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,w=x,S=x+e.length,A=x+e.length+1,C=x+1;s.push(w,S,C),s.push(A,C,S)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ba=class r extends er{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},gs=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let _=p*f-a;for(let y=0;y<c;y++){let x=y*h-s;m.push(x,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,x=_+c*(p+1),w=_+1+c*(p+1),S=_+1+c*p;d.push(y,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},bl=class r extends rt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new D,m=new se;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=s+g/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,x=_+n+1,w=_+n+2,S=_+1;o.push(y,x,S),o.push(x,w,S)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sl=class r extends rt{constructor(e=new Si([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2));function c(u){let h=i.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;jn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];jn.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=jn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],y=_[0]+h,x=_[1]+h,w=_[2]+h;n.push(y,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return E1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}};function E1(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var za=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,f=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(i+S*s)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(i+S*s)*Math.sin(a+y*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+x,1-y),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=u[p][_+1],x=u[p][_],w=u[p+1][_],S=u[p+1][_+1];(p!==0||a>0)&&d.push(y,x,S),(p!==n-1||l<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wl=class r extends er{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tl=class r extends rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},El=class r extends rt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],h=new D,f=new D,d=new D,m=new D,v=new D,g=new D,p=new D;for(let y=0;y<=n;++y){let x=y/n*s*Math.PI*2;_(x,s,a,e,d),_(x+.01,s,a,e,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let w=0;w<=i;++w){let S=w/i*Math.PI*2,A=-t*Math.cos(S),C=t*Math.sin(S);h.x=d.x+(A*p.x+C*v.x),h.y=d.y+(A*p.y+C*v.y),h.z=d.z+(A*p.z+C*v.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(y/n),u.push(w/i)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){let w=(i+1)*(y-1)+(x-1),S=(i+1)*y+(x-1),A=(i+1)*y+x,C=(i+1)*(y-1)+x;o.push(w,S,C),o.push(S,A,C)}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2));function _(y,x,w,S,A){let C=Math.cos(y),M=Math.sin(y),b=w/x*y,I=Math.cos(b);A.x=S*(2+I)*.5*C,A.y=S*(2+I)*M*.5,A.z=S*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Al=class r extends rt{constructor(e=new Fa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new se,u=new D,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function v(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);let x=a.normals[y],w=a.binormals[y];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,C=Math.sin(A),M=-Math.cos(A);l.x=M*x.x+C*w.x,l.y=M*x.y+C*w.y,l.z=M*x.z+C*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let w=(i+1)*(y-1)+(x-1),S=(i+1)*y+(x-1),A=(i+1)*y+x,C=(i+1)*(y-1)+x;m.push(w,S,C),m.push(S,A,C)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)c.x=y/t,c.y=x/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Su[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Cl=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,s=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start,d=h.count;for(let m=f,v=f+d;m<v;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),_=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),s.fromBufferAttribute(a,_),fg(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,h),fg(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fg(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var dg=Object.freeze({__proto__:null,BoxGeometry:Sr,CapsuleGeometry:ol,CircleGeometry:ll,ConeGeometry:Pa,CylinderGeometry:Ia,DodecahedronGeometry:cl,EdgesGeometry:hl,ExtrudeGeometry:_l,IcosahedronGeometry:yl,LatheGeometry:Ml,OctahedronGeometry:Ba,PlaneGeometry:gs,PolyhedronGeometry:er,RingGeometry:bl,ShapeGeometry:Sl,SphereGeometry:za,TetrahedronGeometry:wl,TorusGeometry:Tl,TorusKnotGeometry:El,TubeGeometry:Al,WireframeGeometry:Cl}),Rl=class extends $t{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Il=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ka=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pl=class extends ka{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Dl=class extends $t{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends $t{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ul=class extends $t{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Fl=class extends $t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Va=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Nl=class extends $t{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Re(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ol=class extends nn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ts(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ev(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Av(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function up(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function mm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function A1(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],u=c.getValueSize(),h=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<t||m>=n)){h.push(c.times[d]);for(let v=0;v<u;++v)f.push(c.values[d*u+v])}}h.length!==0&&(c.times=ts(h,c.times.constructor),c.values=ts(f,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s}function C1(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let u=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=o.times.length-1,v;if(s<=o.times[0]){let p=u,_=h-u;v=o.values.slice(p,_)}else if(s>=o.times[m]){let p=m*h+u,_=p+h-u;v=o.values.slice(p,_)}else{let p=o.createInterpolant(),_=u,y=h-u;p.evaluate(s),v=p.resultBuffer.slice(_,y)}l==="quaternion"&&new sn().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let p=0;p<g;++p){let _=p*d+f;if(l==="quaternion")sn.multiplyQuaternionsFlat(c.values,_,v,0,c.values,_);else{let y=d-f*2;for(let x=0;x<y;++x)c.values[_+x]-=v[x]}}}return r.blendMode=Af,r}var wu=class{static convertArray(e,t){return ts(e,t)}static isTypedArray(e){return Ev(e)}static getKeyframeOrder(e){return Av(e)}static sortedArray(e,t,n){return up(e,t,n)}static flattenJSON(e,t,n,i){mm(e,t,n,i)}static subclip(e,t,n,i,s=30){return A1(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return C1(e,t,n,i)}},Er=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xr,endingEnd:xr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case _r:s=e,o=2*t-n;break;case va:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _r:a=e,l=2*n-t;break;case va:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let w=0;w!==o;++w)s[w]=p*a[u+w]+_*a[c+w]+y*a[l+w]+x*a[h+w];return s}},Ga=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},zl=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Ev(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Wo;var Ti=class extends yn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ga;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Wa.prototype.ValueTypeName="color";var Ar=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Ar.prototype.ValueTypeName="number";var kl=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Cr=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends yn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ga;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Rr.prototype.ValueTypeName="vector";var Ir=class{constructor(e="",t=-1,n=[],i=qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(I1(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(yn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Av(l);l=up(l,1,u),c=up(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ar(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];mm(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let y=f[m];g.push(y.time),p.push(y.morphTarget===v?1:0)}i.push(new Ar(".morphTargetInfluence["+v+"]",g,p))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Rr,d+".position",f,"pos",i),n(Cr,d+".quaternion",f,"rot",i),n(Rr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function R1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ar;case"vector":case"vector2":case"vector3":case"vector4":return Rr;case"color":return Wa;case"quaternion":return Cr;case"bool":case"boolean":return Ti;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function I1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R1(r.type);if(r.times===void 0){let t=[],n=[];mm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var hi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Xa=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gm=new Xa,an=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},fp=class extends Error{constructor(e,t){super(e),this.response=t}},Qn=class extends an{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=hi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:i});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=qi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let S=0,A=u.length;S<A;S++){let C=u[S];C.onProgress&&C.onProgress(w)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new fp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{hi.add(`file:${e}`,c);let u=qi[e];delete qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=qi[e];if(u===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Tu=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Qn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Ir.parse(e[n]);t.push(i)}return t}},Eu=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=[],o=new fs,l=new Qn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function u(h){l.load(e[h],function(f){let d=s.parse(f,!0);a[h]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Yt),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let h=0,f=e.length;h<f;++h)u(h);else l.load(e,function(h){let f=s.parse(h,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){a[m]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+v]),a[m].format=f.format,a[m].width=f.width,a[m].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Yt),o.format=f.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},ca=new WeakMap,Pr=class extends an{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=ca.get(a);h===void 0&&(h=[],ca.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ya("img");function l(){u(),t&&t(this);let h=ca.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ca.delete(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),hi.remove(`image:${e}`);let f=ca.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}ca.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},Au=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=new wr;s.colorSpace=vn;let a=new Pr(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(u){s.images[c]=u,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}},Cu=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new zn,o=new Qn(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:On,a.wrapT=c.wrapT!==void 0?c.wrapT:On,a.magFilter=c.magFilter!==void 0?c.magFilter:Yt,a.minFilter=c.minFilter!==void 0?c.minFilter:Yt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=gi),c.mipmapCount===1&&(a.minFilter=Yt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}},Ru=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=new Gt,a=new Pr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},di=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vl=class extends di{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qd=new Je,pg=new D,mg=new D,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pg.setFromMatrixPosition(e.matrixWorld),t.position.copy(pg),mg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mg),t.updateMatrixWorld(),Qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dp=class extends Hl{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gl=class extends di{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gg=new Je,Fo=new D,ep=new D,pp=class extends Hl{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fo),ep.copy(n.position),ep.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ep),n.updateMatrixWorld(),i.makeTranslation(-Fo.x,-Fo.y,-Fo.z),gg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gg,n.coordinateSystem,n.reversedDepth)}},Wl=class extends di{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vs=class extends cs{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mp=class extends Hl{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xl=class extends di{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new mp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ql=class extends di{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Yl=class extends di{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Zl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Jl=class extends di{constructor(e=new Zl,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},$l=class r extends an{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,a=new Qn(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(i.uniforms[s]={},a.type){case"t":i.uniforms[s].value=n(a.value);break;case"c":i.uniforms[s].value=new Re().setHex(a.value);break;case"v2":i.uniforms[s].value=new se().fromArray(a.value);break;case"v3":i.uniforms[s].value=new D().fromArray(a.value);break;case"v4":i.uniforms[s].value=new pt().fromArray(a.value);break;case"m3":i.uniforms[s].value=new nt().fromArray(a.value);break;case"m4":i.uniforms[s].value=new Je().fromArray(a.value);break;default:i.uniforms[s].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new se().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:Rl,SpriteMaterial:Ta,RawShaderMaterial:Il,ShaderMaterial:An,PointsMaterial:Aa,MeshPhysicalMaterial:Pl,MeshStandardMaterial:ka,MeshPhongMaterial:Dl,MeshToonMaterial:Ll,MeshNormalMaterial:Ul,MeshLambertMaterial:Fl,MeshDepthMaterial:Va,MeshDistanceMaterial:Ha,MeshBasicMaterial:ui,MeshMatcapMaterial:Nl,LineDashedMaterial:Ol,LineBasicMaterial:nn,Material:$t};return new t[e]}},qa=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Kl=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},jl=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Qn(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=s(d,g.buffer),_=fa(g.type,p),y=new us(_,g.stride);return y.uuid=g.uuid,t[m]=y,y}function s(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let a=e.isInstancedBufferGeometry?new Kl:new rt,o=e.data.index;if(o!==void 0){let d=fa(o.type,o.array);a.setIndex(new xt(d,1))}let l=e.data.attributes;for(let d in l){let m=l[d],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new Tr(g,m.itemSize,m.offset,m.normalized)}else{let g=fa(m.type,m.array),p=m.isInstancedBufferAttribute?ji:xt;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let m=c[d],v=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],y;if(_.isInterleavedBufferAttribute){let x=i(e.data,_.data);y=new Tr(x,_.itemSize,_.offset,_.normalized)}else{let x=fa(_.type,_.array);y=new xt(x,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),v.push(y)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let d=0,m=h.length;d!==m;++d){let v=h[d];a.addGroup(v.start,v.count,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Zt().fromJSON(f)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Iu=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=this.path===""?qa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Qn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?qa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new Qn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let a=await s.loadAsync(e,t),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,s,l,o,n),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),t!==void 0){let h=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Si().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new el().fromJSON(e[s],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new jl;for(let s=0,a=e.length;s<a;s++){let o,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in dg?o=dg[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new $l;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=Ir.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function a(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(u)}else return l.data?{data:fa(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Xa(t);s=new Pr(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){let h=e[c],f=h.url;if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new zn(p.data,p.width,p.height)))}i[h.uuid]=new ci(d)}else{let d=o(h.url);i[h.uuid]=new ci(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:fa(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new Pr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=await s(d);m!==null&&(m instanceof HTMLImageElement?u.push(m):u.push(new zn(m.data,m.width,m.height)))}n[l.uuid]=new ci(u)}else{let u=await s(l.url);n[l.uuid]=new ci(u)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,u;Array.isArray(c)?(u=new wr,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new zn:u=new Gt,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,P1)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],vg),u.wrapT=n(o.wrap[1],vg)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,xg)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,xg)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.userData!==void 0&&(u.userData=o.userData),i[o.uuid]=u}return i}parseObject(e,t,n,i,s){let a;function o(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let u,h;switch(e.type){case"Scene":a=new $o,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Re(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Jo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Zo(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new qt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new vs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new ql(e.color,e.intensity);break;case"DirectionalLight":a=new Xl(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Wl(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Yl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Gl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new Vl(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Jl().fromJSON(e);break;case"SkinnedMesh":u=o(e.geometry),h=l(e.material),a=new Qo(u,h),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),h=l(e.material),a=new Ft(u,h);break;case"InstancedMesh":u=o(e.geometry),h=l(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;a=new tl(u,h,f),a.instanceMatrix=new ji(new Float32Array(d.array),16),m!==void 0&&(a.instanceColor=new ji(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":u=o(e.geometry),h=l(e.material),a=new il(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(v=>{let g=null,p=null;return v.boundingBox!==void 0&&(g=new Jt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(p=new Zt().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:p}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Zt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Jt().fromJSON(e.boundingBox));break;case"LOD":a=new jo;break;case"Line":a=new fi(o(e.geometry),l(e.material));break;case"LineLoop":a=new rl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Hn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new sl(o(e.geometry),l(e.material));break;case"Sprite":a=new Ko(l(e.material));break;case"Group":a=new Zi;break;case"Bone":a=new Ea;break;default:a=new vt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],t,n,i,s))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];a.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],v=a.getObjectByProperty("uuid",m.object);v!==void 0&&a.addLevel(v,m.distance,m.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new vt}})}},P1={UVMapping:uc,CubeReflectionMapping:Ri,CubeRefractionMapping:tr,EquirectangularReflectionMapping:Ja,EquirectangularRefractionMapping:$a,CubeUVReflectionMapping:xs},vg={RepeatWrapping:pa,ClampToEdgeWrapping:On,MirroredRepeatWrapping:ma},xg={NearestFilter:tn,NearestMipmapNearestFilter:_f,NearestMipmapLinearFilter:_s,LinearFilter:Yt,LinearMipmapNearestFilter:Ka,LinearMipmapLinearFilter:gi},tp=new WeakMap,Pu=class extends an{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=hi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(tp.has(a)===!0)i&&i(tp.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return hi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),tp.set(l,c),hi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});hi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jh,Ya=class{static getContext(){return jh===void 0&&(jh=new(window.AudioContext||window.webkitAudioContext)),jh}static setContext(e){jh=e}},Du=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Qn(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0);Ya.getContext().decodeAudioData(c,function(h){t(h)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),s.manager.itemError(e)}}},_g=new Je,yg=new Je,Jr=new Je,Lu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new qt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new qt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Jr.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,a=t.near*Math.tan(ns*t.fov*.5)/t.zoom,o,l;yg.elements[12]=-i,_g.elements[12]=i,o=-a*t.aspect+s,l=a*t.aspect+s,Jr.elements[0]=2*t.near/(l-o),Jr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Jr),o=-a*t.aspect-s,l=a*t.aspect-s,Jr.elements[0]=2*t.near/(l-o),Jr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Jr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(yg),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(_g)}},Ql=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ec=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},$r=new D,np=new sn,D1=new D,Kr=new D,jr=new D,Uu=class extends vt{constructor(){super(),this.type="AudioListener",this.context=Ya.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new ec}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose($r,np,D1),Kr.set(0,0,-1).applyQuaternion(np),jr.set(0,1,0).applyQuaternion(np),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime($r.x,n),t.positionY.linearRampToValueAtTime($r.y,n),t.positionZ.linearRampToValueAtTime($r.z,n),t.forwardX.linearRampToValueAtTime(Kr.x,n),t.forwardY.linearRampToValueAtTime(Kr.y,n),t.forwardZ.linearRampToValueAtTime(Kr.z,n),t.upX.linearRampToValueAtTime(jr.x,n),t.upY.linearRampToValueAtTime(jr.y,n),t.upZ.linearRampToValueAtTime(jr.z,n)}else t.setPosition($r.x,$r.y,$r.z),t.setOrientation(Kr.x,Kr.y,Kr.z,jr.x,jr.y,jr.z)}},tc=class extends vt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Qr=new D,Mg=new sn,L1=new D,es=new D,Fu=class extends tc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Qr,Mg,L1),es.set(0,0,1).applyQuaternion(Mg);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Qr.x,n),t.positionY.linearRampToValueAtTime(Qr.y,n),t.positionZ.linearRampToValueAtTime(Qr.z,n),t.orientationX.linearRampToValueAtTime(es.x,n),t.orientationY.linearRampToValueAtTime(es.y,n),t.orientationZ.linearRampToValueAtTime(es.z,n)}else t.setPosition(Qr.x,Qr.y,Qr.z),t.setOrientation(es.x,es.y,es.z)}},Nu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},nc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;sn.multiplyQuaternionsFlat(e,a,e,t,e,n),sn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},vm="\\[\\]\\.:\\/",U1=new RegExp("["+vm+"]","g"),xm="[^"+vm+"]",F1="[^"+vm.replace("\\.","")+"]",N1=/((?:WC+[\/:])*)/.source.replace("WC",xm),O1=/(WCOD+)?/.source.replace("WCOD",F1),B1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xm),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xm),k1=new RegExp("^"+N1+O1+B1+z1+"$"),V1=["material","materials","bones","map"],gp=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U1,"")}static parseTrackName(e){let t=k1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);V1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=gp;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ou=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Bn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,l=e.length,c=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let f=arguments[u],d=f.uuid,m=t[d];if(m===void 0){m=l++,t[d]=m,e.push(f);for(let v=0,g=a;v!==g;++v)s[v].push(new Mt(f,n[v],i[v]))}else if(m<c){o=e[m];let v=--c,g=e[v];t[g.uuid]=m,e[m]=g,t[d]=v,e[v]=f;for(let p=0,_=a;p!==_;++p){let y=s[p],x=y[v],w=y[m];y[m]=x,w===void 0&&(w=new Mt(f,n[p],i[p])),y[v]=w}}else e[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=t[c];if(u!==void 0&&u>=s){let h=s++,f=e[h];t[f.uuid]=u,e[u]=f,t[c]=h,e[h]=l;for(let d=0,m=i;d!==m;++d){let v=n[d],g=v[h],p=v[u];v[u]=g,v[h]=p}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<s){let f=--s,d=e[f],m=--a,v=e[m];t[d.uuid]=h,e[h]=d,t[v.uuid]=f,e[f]=v,e.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],y=_[f],x=_[m];_[h]=y,_[f]=x,_.pop()}}else{let f=--a,d=e[f];f>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[h]=g[f],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,h=new Array(c);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(h);for(let f=u,d=l.length;f!==d;++f){let m=l[f];h[f]=new Mt(m,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=e[o];t[c]=n,a[n]=l,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}},ic=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:xr,endingEnd:xr};for(let c=0;c!==a;++c){let u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Kp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Af:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case qc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===jp;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===$p){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=_r,i.endingEnd=_r):(e?i.endingStart=this.zeroSlopeAtStart?_r:xr:i.endingStart=va,t?i.endingEnd=this.zeroSlopeAtEnd?_r:xr:i.endingEnd=va)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},H1=new Float32Array(1),Bu=class extends kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=i[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;m=new nc(Mt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ga(new Float32Array(2),new Float32Array(2),1,H1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Ir.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=qc),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new ic(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ir.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},zu=class extends ba{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new os(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ku=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},G1=0,Vu=class extends kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:G1++}),this.name="",this.usage=_a,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},Hu=class extends us{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Gu=class{constructor(e,t,n,i,s,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},bg=new Je,Wu=class{constructor(e,t,n=0,i=1/0){this.ray=new Ki(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bg),this}intersectObject(e,t=!0,n=[]){return vp(e,this,n,t),n.sort(Sg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)vp(e[i],this,n,t);return n.sort(Sg),n}};function Sg(r,e){return r.distance-e.distance}function vp(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)vp(s[a],e,t,!0)}}var Xu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=W1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function W1(){this._document.hidden===!1&&this.reset()}var qu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Yu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Zu=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},wg=new se,Ju=class{constructor(e=new se(1/0,1/0),t=new se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Tg=new D,Qh=new D,ha=new D,ua=new D,ip=new D,X1=new D,q1=new D,$u=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Tg.subVectors(e,this.start),Qh.subVectors(this.end,this.start);let n=Qh.dot(Qh),s=Qh.dot(Tg)/n;return t&&(s=Ye(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=X1,n=q1){let i=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,u=e.end;ha.subVectors(c,o),ua.subVectors(u,l),ip.subVectors(o,l);let h=ha.dot(ha),f=ua.dot(ua),d=ua.dot(ip);if(h<=i&&f<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(h<=i)s=0,a=d/f,a=Ye(a,0,1);else{let m=ha.dot(ip);if(f<=i)a=0,s=Ye(-m/h,0,1);else{let v=ha.dot(ua),g=h*f-v*v;g!==0?s=Ye((v*d-m*f)/g,0,1):s=0,a=(v*s+d)/f,a<0?(a=0,s=Ye(-m/h,0,1)):a>1&&(a=1,s=Ye((v-m)/h,0,1))}}return t.copy(o).add(ha.multiplyScalar(s)),n.copy(l).add(ua.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Eg=new D,Ku=class extends vt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new rt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new De(i,3));let s=new nn({fog:!1,toneMapped:!1});this.cone=new Hn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Eg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Eg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},gr=new D,eu=new Je,rp=new Je,ju=class extends Hn{constructor(e){let t=Cv(e),n=new rt,i=[],s=[];for(let c=0;c<t.length;c++){let u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new De(i,3)),n.setAttribute("color",new De(s,3));let a=new nn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Re(255),l=new Re(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");rp.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(eu.multiplyMatrices(rp,o.matrixWorld),gr.setFromMatrixPosition(eu),i.setXYZ(a,gr.x,gr.y,gr.z),eu.multiplyMatrices(rp,o.parent.matrixWorld),gr.setFromMatrixPosition(eu),i.setXYZ(a+1,gr.x,gr.y,gr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Cv(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...Cv(r.children[t]));return e}var Qu=class extends Ft{constructor(e,t,n){let i=new za(t,4,2),s=new ui({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Y1=new D,Ag=new Re,Cg=new Re,ef=class extends vt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ba(t);i.rotateY(Math.PI*.5),this.material=new ui({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),a=new Float32Array(s.count*3);i.setAttribute("color",new xt(a,3)),this.add(new Ft(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Ag.copy(this.light.color),Cg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Ag:Cg;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Y1.setFromMatrixPosition(this.light.matrixWorld).negate())}},tf=class extends Hn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Re(n),i=new Re(i);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,d=0,m=-o;f<=t;f++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let v=f===s?n:i;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let u=new rt;u.setAttribute("position",new De(l,3)),u.setAttribute("color",new De(c,3));let h=new nn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},nf=class extends Hn{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new Re(s),a=new Re(a);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let f=h/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;o.push(0,0,0),o.push(d,0,m);let v=h&1?s:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let h=0;h<n;h++){let f=h&1?s:a,d=e-e/n*h;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d;o.push(g,0,p),l.push(f.r,f.g,f.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d,o.push(g,0,p),l.push(f.r,f.g,f.b)}}let c=new rt;c.setAttribute("position",new De(o,3)),c.setAttribute("color",new De(l,3));let u=new nn({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Rg=new D,tu=new D,Ig=new D,rf=class extends vt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new rt;i.setAttribute("position",new De([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new nn({fog:!1,toneMapped:!1});this.lightPlane=new fi(i,s),this.add(this.lightPlane),i=new rt,i.setAttribute("position",new De([0,0,0,0,0,1],3)),this.targetLine=new fi(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Rg.setFromMatrixPosition(this.light.matrixWorld),tu.setFromMatrixPosition(this.light.target.matrixWorld),Ig.subVectors(tu,Rg),this.lightPlane.lookAt(tu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(tu),this.targetLine.scale.z=Ig.length()}},nu=new D,zt=new cs,sf=class extends Hn{constructor(e){let t=new rt,n=new nn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,v){l(m),l(v)}function l(m){i.push(0,0,0),s.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}t.setAttribute("position",new De(i,3)),t.setAttribute("color",new De(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Re(16755200),u=new Re(16711680),h=new Re(43775),f=new Re(16777215),d=new Re(3355443);this.setColors(c,u,h,f,d)}setColors(e,t,n,i,s){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,s.r,s.g,s.b),o.setXYZ(41,s.r,s.g,s.b),o.setXYZ(42,s.r,s.g,s.b),o.setXYZ(43,s.r,s.g,s.b),o.setXYZ(44,s.r,s.g,s.b),o.setXYZ(45,s.r,s.g,s.b),o.setXYZ(46,s.r,s.g,s.b),o.setXYZ(47,s.r,s.g,s.b),o.setXYZ(48,s.r,s.g,s.b),o.setXYZ(49,s.r,s.g,s.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,a;if(zt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,a=0;else if(this.camera.coordinateSystem===Tn)s=-1,a=1;else if(this.camera.coordinateSystem===rs)s=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ht("c",t,e,zt,0,0,s),Ht("t",t,e,zt,0,0,a),Ht("n1",t,e,zt,-n,-i,s),Ht("n2",t,e,zt,n,-i,s),Ht("n3",t,e,zt,-n,i,s),Ht("n4",t,e,zt,n,i,s),Ht("f1",t,e,zt,-n,-i,a),Ht("f2",t,e,zt,n,-i,a),Ht("f3",t,e,zt,-n,i,a),Ht("f4",t,e,zt,n,i,a),Ht("u1",t,e,zt,n*.7,i*1.1,s),Ht("u2",t,e,zt,-n*.7,i*1.1,s),Ht("u3",t,e,zt,0,i*2,s),Ht("cf1",t,e,zt,-n,0,a),Ht("cf2",t,e,zt,n,0,a),Ht("cf3",t,e,zt,0,-i,a),Ht("cf4",t,e,zt,0,i,a),Ht("cn1",t,e,zt,-n,0,s),Ht("cn2",t,e,zt,n,0,s),Ht("cn3",t,e,zt,0,-i,s),Ht("cn4",t,e,zt,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ht(r,e,t,n,i,s,a){nu.set(i,s,a).unproject(n);let o=e[r];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],nu.x,nu.y,nu.z)}}var iu=new Jt,af=class extends Hn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new rt;s.setIndex(new xt(n,1)),s.setAttribute("position",new xt(i,3)),super(s,new nn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&iu.setFromObject(this.object),iu.isEmpty())return;let e=iu.min,t=iu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},of=class extends Hn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new rt;s.setIndex(new xt(n,1)),s.setAttribute("position",new De(i,3)),super(s,new nn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},lf=class extends fi{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new rt;a.setAttribute("position",new De(s,3)),a.computeBoundingSphere(),super(a,new nn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new rt;l.setAttribute("position",new De(o,3)),l.computeBoundingSphere(),this.add(new Ft(l,new ui({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Pg=new D,ru,sp,cf=class extends vt{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,s=n*.2,a=s*.2){super(),this.type="ArrowHelper",ru===void 0&&(ru=new rt,ru.setAttribute("position",new De([0,0,0,0,1,0],3)),sp=new Pa(.5,1,5,1),sp.translate(0,-.5,0)),this.position.copy(t),this.line=new fi(ru,new nn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ft(sp,new ui({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Pg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Pg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},hf=class extends Hn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new rt;i.setAttribute("position",new De(t,3)),i.setAttribute("color",new De(n,3));let s=new nn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new Re,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},uf=class{constructor(){this.type="ShapePath",this.color=new Re,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let _=[];for(let y=0,x=p.length;y<x;y++){let w=p[y],S=new Si;S.curves=w.curves,_.push(S)}return _}function n(p,_){let y=_.length,x=!1;for(let w=y-1,S=0;S<y;w=S++){let A=_[w],C=_[S],M=C.x-A.x,b=C.y-A.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(A=_[S],M=-M,C=_[w],b=-b),p.y<A.y||p.y>C.y)continue;if(p.y===A.y){if(p.x===A.x)return!0}else{let I=b*(p.x-A.x)-M*(p.y-A.y);if(I===0)return!0;if(I<0)continue;x=!x}}else{if(p.y!==A.y)continue;if(C.x<=p.x&&p.x<=A.x||A.x<=p.x&&p.x<=C.x)return!0}}return x}let i=jn.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l,c=[];if(s.length===1)return o=s[0],l=new Si,l.curves=o.curves,c.push(l),c;let u=!i(s[0].getPoints());u=e?!u:u;let h=[],f=[],d=[],m=0,v;f[m]=void 0,d[m]=[];for(let p=0,_=s.length;p<_;p++)o=s[p],v=o.getPoints(),a=i(v),a=e?!a:a,a?(!u&&f[m]&&m++,f[m]={s:new Si,p:v},f[m].s.curves=o.curves,u&&m++,d[m]=[]):d[m].push({h:o,p:v[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,_=0;for(let y=0,x=f.length;y<x;y++)h[y]=[];for(let y=0,x=f.length;y<x;y++){let w=d[y];for(let S=0;S<w.length;S++){let A=w[S],C=!0;for(let M=0;M<f.length;M++)n(A.p,f[M].p)&&(y!==M&&_++,C?(C=!1,h[M].push(A)):p=!0);C&&h[y].push(A)}}_>0&&p===!1&&(d=h)}let g;for(let p=0,_=f.length;p<_;p++){l=f[p].s,c.push(l),g=d[p];for(let y=0,x=g.length;y<x;y++)l.holes.push(g[y].h)}return c}},ff=class extends kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Z1(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function J1(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function $1(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function If(r,e,t,n){let i=K1(n);switch(t){case wf:return r*e;case mc:return r*e/i.components*i.byteLength;case ja:return r*e/i.components*i.byteLength;case Ef:return r*e*2/i.components*i.byteLength;case gc:return r*e*2/i.components*i.byteLength;case Tf:return r*e*3/i.components*i.byteLength;case fn:return r*e*4/i.components*i.byteLength;case vc:return r*e*4/i.components*i.byteLength;case Qa:case eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _c:case Mc:return Math.max(r,16)*Math.max(e,8)/4;case xc:case yc:return Math.max(r,8)*Math.max(e,8)/2;case bc:case Sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Vc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Hc:case Gc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K1(r){switch(r){case ei:case yf:return{byteLength:1,components:1};case ys:case Mf:case Ms:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Ii:case fc:case _n:return{byteLength:4,components:1};case bf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var df=class{static contain(e,t){return Z1(e,t)}static cover(e,t){return J1(e,t)}static fill(e){return $1(e)}static getByteLength(e,t,n,i){return If(e,t,n,i)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jv(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function j1(r){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];r.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,SM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,TM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RM="gl_FragColor = linearToOutputTexel( gl_FragColor );",IM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,LM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,UM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,VM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,XM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$M=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,KM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ab=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ob=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_S=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,SS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ES=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,AS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,IS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:Q1,alphahash_pars_fragment:eM,alphamap_fragment:tM,alphamap_pars_fragment:nM,alphatest_fragment:iM,alphatest_pars_fragment:rM,aomap_fragment:sM,aomap_pars_fragment:aM,batching_pars_vertex:oM,batching_vertex:lM,begin_vertex:cM,beginnormal_vertex:hM,bsdfs:uM,iridescence_fragment:fM,bumpmap_pars_fragment:dM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:mM,clipping_planes_pars_vertex:gM,clipping_planes_vertex:vM,color_fragment:xM,color_pars_fragment:_M,color_pars_vertex:yM,color_vertex:MM,common:bM,cube_uv_reflection_fragment:SM,defaultnormal_vertex:wM,displacementmap_pars_vertex:TM,displacementmap_vertex:EM,emissivemap_fragment:AM,emissivemap_pars_fragment:CM,colorspace_fragment:RM,colorspace_pars_fragment:IM,envmap_fragment:PM,envmap_common_pars_fragment:DM,envmap_pars_fragment:LM,envmap_pars_vertex:UM,envmap_physical_pars_fragment:XM,envmap_vertex:FM,fog_vertex:NM,fog_pars_vertex:OM,fog_fragment:BM,fog_pars_fragment:zM,gradientmap_pars_fragment:kM,lightmap_pars_fragment:VM,lights_lambert_fragment:HM,lights_lambert_pars_fragment:GM,lights_pars_begin:WM,lights_toon_fragment:qM,lights_toon_pars_fragment:YM,lights_phong_fragment:ZM,lights_phong_pars_fragment:JM,lights_physical_fragment:$M,lights_physical_pars_fragment:KM,lights_fragment_begin:jM,lights_fragment_maps:QM,lights_fragment_end:eb,logdepthbuf_fragment:tb,logdepthbuf_pars_fragment:nb,logdepthbuf_pars_vertex:ib,logdepthbuf_vertex:rb,map_fragment:sb,map_pars_fragment:ab,map_particle_fragment:ob,map_particle_pars_fragment:lb,metalnessmap_fragment:cb,metalnessmap_pars_fragment:hb,morphinstance_vertex:ub,morphcolor_vertex:fb,morphnormal_vertex:db,morphtarget_pars_vertex:pb,morphtarget_vertex:mb,normal_fragment_begin:gb,normal_fragment_maps:vb,normal_pars_fragment:xb,normal_pars_vertex:_b,normal_vertex:yb,normalmap_pars_fragment:Mb,clearcoat_normal_fragment_begin:bb,clearcoat_normal_fragment_maps:Sb,clearcoat_pars_fragment:wb,iridescence_pars_fragment:Tb,opaque_fragment:Eb,packing:Ab,premultiplied_alpha_fragment:Cb,project_vertex:Rb,dithering_fragment:Ib,dithering_pars_fragment:Pb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:Fb,shadowmap_vertex:Nb,shadowmask_pars_fragment:Ob,skinbase_vertex:Bb,skinning_pars_vertex:zb,skinning_vertex:kb,skinnormal_vertex:Vb,specularmap_fragment:Hb,specularmap_pars_fragment:Gb,tonemapping_fragment:Wb,tonemapping_pars_fragment:Xb,transmission_fragment:qb,transmission_pars_fragment:Yb,uv_pars_fragment:Zb,uv_pars_vertex:Jb,uv_vertex:$b,worldpos_vertex:Kb,background_vert:jb,background_frag:Qb,backgroundCube_vert:eS,backgroundCube_frag:tS,cube_vert:nS,cube_frag:iS,depth_vert:rS,depth_frag:sS,distanceRGBA_vert:aS,distanceRGBA_frag:oS,equirect_vert:lS,equirect_frag:cS,linedashed_vert:hS,linedashed_frag:uS,meshbasic_vert:fS,meshbasic_frag:dS,meshlambert_vert:pS,meshlambert_frag:mS,meshmatcap_vert:gS,meshmatcap_frag:vS,meshnormal_vert:xS,meshnormal_frag:_S,meshphong_vert:yS,meshphong_frag:MS,meshphysical_vert:bS,meshphysical_frag:SS,meshtoon_vert:wS,meshtoon_frag:TS,points_vert:ES,points_frag:AS,shadow_vert:CS,shadow_frag:RS,sprite_vert:IS,sprite_frag:PS},we={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vi={basic:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:pn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:pn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:pn([we.points,we.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:pn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:pn([we.common,we.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:pn([we.sprite,we.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:pn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:pn([we.lights,we.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pf={r:0,b:0,g:0},Ts=new En,DS=new Je;function LS(r,e,t,n,i,s,a){let o=new Re(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,w=m(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),x=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,x){let w=m(x);w&&(w.isCubeTexture||w.mapping===xs)?(u===void 0&&(u=new Ft(new Sr(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ws(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ts.copy(x.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(DS.makeRotationFromEuler(Ts)),u.material.toneMapped=ft.getTransfer(w.colorSpace)!==bt,(h!==w||f!==w.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ft(new gs(2,2),new An({name:"BackgroundMaterial",uniforms:ws(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Pf,fm(r)),n.buffers.color.setClear(Pf.r,Pf.g,Pf.b,x,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g,dispose:_}}function US(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(b,I,U,O,B){let G=!1,V=h(O,U,I);s!==V&&(s=V,c(s.object)),G=d(b,O,U,B),G&&m(b,O,U,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(b,I,U,O),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function u(b){return r.deleteVertexArray(b)}function h(b,I,U){let O=U.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let G=B[I.id];G===void 0&&(G={},B[I.id]=G);let V=G[O];return V===void 0&&(V=f(l()),G[O]=V),V}function f(b){let I=[],U=[],O=[];for(let B=0;B<t;B++)I[B]=0,U[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,I,U,O){let B=s.attributes,G=I.attributes,V=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let _e=B[W],Se=G[W];if(Se===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),_e===void 0||_e.attribute!==Se||Se&&_e.data!==Se.data)return!0;V++}return s.attributesNum!==V||s.index!==O}function m(b,I,U,O){let B={},G=I.attributes,V=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let _e=G[W];_e===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));let Se={};Se.attribute=_e,_e&&_e.data&&(Se.data=_e.data),B[W]=Se,V++}s.attributes=B,s.attributesNum=V,s.index=O}function v(){let b=s.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){let U=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;U[b]=1,O[b]===0&&(r.enableVertexAttribArray(b),O[b]=1),B[b]!==I&&(r.vertexAttribDivisor(b,I),B[b]=I)}function _(){let b=s.newAttributes,I=s.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==b[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function y(b,I,U,O,B,G,V){V===!0?r.vertexAttribIPointer(b,I,U,B,G):r.vertexAttribPointer(b,I,U,O,B,G)}function x(b,I,U,O){v();let B=O.attributes,G=U.getAttributes(),V=I.defaultAttributeValues;for(let Q in G){let W=G[Q];if(W.location>=0){let ne=B[Q];if(ne===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let _e=ne.normalized,Se=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;let $e=Ie.buffer,at=Ie.type,et=Ie.bytesPerElement,$=at===r.INT||at===r.UNSIGNED_INT||ne.gpuType===fc;if(ne.isInterleavedBufferAttribute){let ie=ne.data,Ae=ie.stride,ye=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let me=0;me<W.locationSize;me++)p(W.location+me,ie.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);r.bindBuffer(r.ARRAY_BUFFER,$e);for(let me=0;me<W.locationSize;me++)y(W.location+me,Se/W.locationSize,at,_e,Ae*et,(ye+Se/W.locationSize*me)*et,$)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,ne.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);r.bindBuffer(r.ARRAY_BUFFER,$e);for(let ie=0;ie<W.locationSize;ie++)y(W.location+ie,Se/W.locationSize,at,_e,Se*et,Se/W.locationSize*ie*et,$)}}else if(V!==void 0){let _e=V[Q];if(_e!==void 0)switch(_e.length){case 2:r.vertexAttrib2fv(W.location,_e);break;case 3:r.vertexAttrib3fv(W.location,_e);break;case 4:r.vertexAttrib4fv(W.location,_e);break;default:r.vertexAttrib1fv(W.location,_e)}}}}_()}function w(){C();for(let b in n){let I=n[b];for(let U in I){let O=I[U];for(let B in O)u(O[B].object),delete O[B];delete I[U]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let U in I){let O=I[U];for(let B in O)u(O[B].object),delete O[B];delete I[U]}delete n[b.id]}function A(b){for(let I in n){let U=n[I];if(U[b.id]===void 0)continue;let O=U[b.id];for(let B in O)u(O[B].object),delete O[B];delete U[b.id]}}function C(){M(),a=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function FS(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function NS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==fn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function OS(r){let e=this,t=null,n=0,i=!1,s=!1,a=new oi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=r.get(h);if(!i||m===null||m.length===0||s&&!g)s?u(null):c();else{let _=s?0:n,y=_*4,x=p.clippingState||null;l.value=x,x=u(m,f,y,d);for(let w=0;w!==y;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function BS(r){let e=new WeakMap;function t(a,o){return o===Ja?a.mapping=Ri:o===$a&&(a.mapping=tr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ja||o===$a)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Yo(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ro=4,Rv=[.125,.215,.35,.446,.526,.582],Cs=20,_m=new vs,Iv=new Re,ym=null,Mm=0,bm=0,Sm=!1,As=(1+Math.sqrt(5))/2,io=1/As,Pv=[new D(-As,io,0),new D(As,io,0),new D(-io,0,As),new D(io,0,As),new D(0,As,-io),new D(0,As,io),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],zS=new D,Zc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=zS}=s;ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ym,Mm,bm),this._renderer.xr.enabled=Sm,e.scissorTest=!1,Df(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ms,format:fn,colorSpace:br,depthBuffer:!1},i=Dv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kS(s)),this._blurMaterial=VS(s,e,t)}return i}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,_m)}_sceneToCubeUV(e,t,n,i,s){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Iv),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let v=new ui({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Ft(new Sr,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Iv),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));let w=this._cubeSize;Df(i,x*w,y>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ri||e.mapping===tr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lv());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Df(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_m)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pv[(i-s-1)%Pv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ft(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):Cs;g>Cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let p=[],_=0;for(let A=0;A<Cs;++A){let C=A/v,M=Math.exp(-C*C/2);p.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let x=this._sizeLods[i],w=3*x*(i>y-ro?i-y+ro:0),S=4*(this._cubeSize-x);Df(t,w,S,3*x,2*x),l.setRenderTarget(t),l.render(h,_m)}};function kS(r){let e=[],t=[],n=[],i=r,s=r-ro+1+Rv.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>r-ro?l=Rv[a-r+ro-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),y=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,C=S>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(M,v*m*S),y.set(f,g*m*S);let b=[S,S,S,S,S,S];x.set(b,p*m*S)}let w=new rt;w.setAttribute("position",new xt(_,v)),w.setAttribute("uv",new xt(y,g)),w.setAttribute("faceIndex",new xt(x,p)),e.push(w),i>ro&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dv(r,e,t){let n=new Vn(r,e,t);return n.texture.mapping=xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Df(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function VS(r,e,t){let n=new Float32Array(Cs),i=new D(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Lv(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Uv(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Um(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function HS(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ja||l===$a,u=l===Ri||l===tr;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Zc(r)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Zc(r)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function GS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ma("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function WS(r,e,t,n){let i={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){let w=_[y+0],S=_[y+1],A=_[y+2];f.push(w,S,S,A,A,w)}}else if(m!==void 0){let _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let w=y+0,S=y+1,A=y+2;f.push(w,S,S,A,A,w)}}else return;let g=new(hm(f)?wa:Sa)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function XS(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function YS(r,e,t){let n=new WeakMap,i=new pt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*h),A=new as(S,x,w,h);A.type=_n,A.needsUpdate=!0;let C=y*4;for(let b=0;b<h;b++){let I=g[b],U=p[b],O=_[b],B=x*w*4*b;for(let G=0;G<I.count;G++){let V=G*C;d===!0&&(i.fromBufferAttribute(I,G),S[B+V+0]=i.x,S[B+V+1]=i.y,S[B+V+2]=i.z,S[B+V+3]=0),m===!0&&(i.fromBufferAttribute(U,G),S[B+V+4]=i.x,S[B+V+5]=i.y,S[B+V+6]=i.z,S[B+V+7]=0),v===!0&&(i.fromBufferAttribute(O,G),S[B+V+8]=i.x,S[B+V+9]=i.y,S[B+V+10]=i.z,S[B+V+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new se(x,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ZS(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Qv=new Gt,Fv=new Ca(1,1),ex=new as,tx=new os,nx=new wr,Nv=[],Ov=[],Bv=new Float32Array(16),zv=new Float32Array(9),kv=new Float32Array(4);function ao(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Nv[i];if(s===void 0&&(s=new Float32Array(i),Nv[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Kt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function jt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Uf(r,e){let t=Ov[e];t===void 0&&(t=new Int32Array(e),Ov[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function JS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function $S(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;r.uniform2fv(this.addr,e),jt(t,e)}}function KS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;r.uniform3fv(this.addr,e),jt(t,e)}}function jS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;r.uniform4fv(this.addr,e),jt(t,e)}}function QS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;kv.set(n),r.uniformMatrix2fv(this.addr,!1,kv),jt(t,n)}}function ew(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;zv.set(n),r.uniformMatrix3fv(this.addr,!1,zv),jt(t,n)}}function tw(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Bv.set(n),r.uniformMatrix4fv(this.addr,!1,Bv),jt(t,n)}}function nw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function iw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;r.uniform2iv(this.addr,e),jt(t,e)}}function rw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;r.uniform3iv(this.addr,e),jt(t,e)}}function sw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;r.uniform4iv(this.addr,e),jt(t,e)}}function aw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ow(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;r.uniform2uiv(this.addr,e),jt(t,e)}}function lw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;r.uniform3uiv(this.addr,e),jt(t,e)}}function cw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;r.uniform4uiv(this.addr,e),jt(t,e)}}function hw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Fv.compareFunction=Cf,s=Fv):s=Qv,t.setTexture2D(e||s,i)}function uw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tx,i)}function fw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nx,i)}function dw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ex,i)}function pw(r){switch(r){case 5126:return JS;case 35664:return $S;case 35665:return KS;case 35666:return jS;case 35674:return QS;case 35675:return ew;case 35676:return tw;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return rw;case 35669:case 35673:return sw;case 5125:return aw;case 36294:return ow;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}function mw(r,e){r.uniform1fv(this.addr,e)}function gw(r,e){let t=ao(e,this.size,2);r.uniform2fv(this.addr,t)}function vw(r,e){let t=ao(e,this.size,3);r.uniform3fv(this.addr,t)}function xw(r,e){let t=ao(e,this.size,4);r.uniform4fv(this.addr,t)}function _w(r,e){let t=ao(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yw(r,e){let t=ao(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mw(r,e){let t=ao(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bw(r,e){r.uniform1iv(this.addr,e)}function Sw(r,e){r.uniform2iv(this.addr,e)}function ww(r,e){r.uniform3iv(this.addr,e)}function Tw(r,e){r.uniform4iv(this.addr,e)}function Ew(r,e){r.uniform1uiv(this.addr,e)}function Aw(r,e){r.uniform2uiv(this.addr,e)}function Cw(r,e){r.uniform3uiv(this.addr,e)}function Rw(r,e){r.uniform4uiv(this.addr,e)}function Iw(r,e,t){let n=this.cache,i=e.length,s=Uf(t,i);Kt(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Qv,s[a])}function Pw(r,e,t){let n=this.cache,i=e.length,s=Uf(t,i);Kt(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tx,s[a])}function Dw(r,e,t){let n=this.cache,i=e.length,s=Uf(t,i);Kt(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||nx,s[a])}function Lw(r,e,t){let n=this.cache,i=e.length,s=Uf(t,i);Kt(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ex,s[a])}function Uw(r){switch(r){case 5126:return mw;case 35664:return gw;case 35665:return vw;case 35666:return xw;case 35674:return _w;case 35675:return yw;case 35676:return Mw;case 5124:case 35670:return bw;case 35667:case 35671:return Sw;case 35668:case 35672:return ww;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return Aw;case 36295:return Cw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Lw}}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pw(t.type)}},Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uw(t.type)}},Am=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},wm=/(\w+)(\])?(\[|\.)?/g;function Vv(r,e){r.seq.push(e),r.map[e.id]=e}function Fw(r,e,t){let n=r.name,i=n.length;for(wm.lastIndex=0;;){let s=wm.exec(n),a=wm.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Vv(t,c===void 0?new Tm(o,r,e):new Em(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new Am(o),Vv(t,h)),t=h}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Fw(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Hv(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nw=37297,Ow=0;function Bw(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gv=new nt;function zw(r){ft._getMatrix(Gv,ft.workingColorSpace,r);let e=`mat3( ${Gv.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(r)){case xa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Wv(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Bw(r.getShaderSource(e),o)}else return s}function kw(r,e){let t=zw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vw(r,e){let t;switch(e){case Hp:t="Linear";break;case Gp:t="Reinhard";break;case Wp:t="Cineon";break;case Xp:t="ACESFilmic";break;case Yp:t="AgX";break;case Zp:t="Neutral";break;case qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lf=new D;function Hw(){ft.getLuminanceCoefficients(Lf);let r=Lf.x.toFixed(4),e=Lf.y.toFixed(4),t=Lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yc).join(`
`)}function Ww(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Yc(r){return r!==""}function Xv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cm(r){return r.replace(qw,Zw)}var Yw=new Map;function Zw(r,e){let t=ct[e];if(t===void 0){let n=Yw.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cm(t)}var Jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yv(r){return r.replace(Jw,$w)}function $w(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Kw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function jw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ri:case tr:e="ENVMAP_TYPE_CUBE";break;case xs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case tr:e="ENVMAP_MODE_REFRACTION";break}return e}function e2(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Za:e="ENVMAP_BLENDING_MULTIPLY";break;case kp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function t2(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function n2(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kw(t),c=jw(t),u=Qw(t),h=e2(t),f=t2(t),d=Gw(t),m=Ww(s),v=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yc).join(`
`),p.length>0&&(p+=`
`)):(g=[Zv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yc).join(`
`),p=[Zv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?ct.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Vw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,kw("linearToOutputTexel",t.outputColorSpace),Hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yc).join(`
`)),a=Cm(a),a=Xv(a,t),a=qv(a,t),o=Cm(o),o=Xv(o,t),o=qv(o,t),a=Yv(a),o=Yv(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+a,x=_+p+o,w=Hv(i,i.VERTEX_SHADER,y),S=Hv(i,i.FRAGMENT_SHADER,x);i.attachShader(v,w),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(I){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(S)||"",G=U.trim(),V=O.trim(),Q=B.trim(),W=!0,ne=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,w,S);else{let _e=Wv(i,w,"vertex"),Se=Wv(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+_e+`
`+Se)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||Q==="")&&(ne=!1);ne&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:g},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(w),i.deleteShader(S),C=new so(i,v),M=Xw(i,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,Nw)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ow++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var i2=0,Rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Im(e),t.set(e,n)),n}},Im=class{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}};function r2(r,e,t,n,i,s,a){let o=new ls,l=new Rm,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,I,U,O){let B=U.fog,G=O.geometry,V=M.isMeshStandardMaterial?U.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),W=Q&&Q.mapping===xs?Q.image.height:null,ne=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let _e=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=_e!==void 0?_e.length:0,Ie=0;G.morphAttributes.position!==void 0&&(Ie=1),G.morphAttributes.normal!==void 0&&(Ie=2),G.morphAttributes.color!==void 0&&(Ie=3);let $e,at,et,$;if(ne){let yt=vi[ne];$e=yt.vertexShader,at=yt.fragmentShader}else $e=M.vertexShader,at=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);let ie=r.getRenderTarget(),Ae=r.state.buffers.depth.getReversed(),ye=O.isInstancedMesh===!0,me=O.isBatchedMesh===!0,tt=!!M.map,dt=!!M.matcap,L=!!Q,ae=!!M.aoMap,te=!!M.lightMap,ee=!!M.bumpMap,j=!!M.normalMap,ve=!!M.displacementMap,ce=!!M.emissiveMap,xe=!!M.metalnessMap,je=!!M.roughnessMap,Me=M.anisotropy>0,P=M.clearcoat>0,T=M.dispersion>0,H=M.iridescence>0,Z=M.sheen>0,oe=M.transmission>0,K=Me&&!!M.anisotropyMap,ze=P&&!!M.clearcoatMap,ge=P&&!!M.clearcoatNormalMap,Ne=P&&!!M.clearcoatRoughnessMap,Oe=H&&!!M.iridescenceMap,he=H&&!!M.iridescenceThicknessMap,Pe=Z&&!!M.sheenColorMap,Ze=Z&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Ee=!!M.specularColorMap,lt=!!M.specularIntensityMap,N=oe&&!!M.transmissionMap,pe=oe&&!!M.thicknessMap,be=!!M.gradientMap,Ue=!!M.alphaMap,ue=M.alphaTest>0,re=!!M.alphaHash,Be=!!M.extensions,it=Ci;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(it=r.toneMapping);let Ct={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:at,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:me,batchingColor:me&&O._colorsTexture!==null,instancing:ye,instancingColor:ye&&O.instanceColor!==null,instancingMorph:ye&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:br,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:dt,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:W,aoMap:ae,lightMap:te,bumpMap:ee,normalMap:j,displacementMap:f&&ve,emissiveMap:ce,normalMapObjectSpace:j&&M.normalMapType===tm,normalMapTangentSpace:j&&M.normalMapType===nr,metalnessMap:xe,roughnessMap:je,anisotropy:Me,anisotropyMap:K,clearcoat:P,clearcoatMap:ze,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ne,dispersion:T,iridescence:H,iridescenceMap:Oe,iridescenceThicknessMap:he,sheen:Z,sheenColorMap:Pe,sheenRoughnessMap:Ze,specularMap:ke,specularColorMap:Ee,specularIntensityMap:lt,transmission:oe,transmissionMap:N,thicknessMap:pe,gradientMap:be,opaque:M.transparent===!1&&M.blending===yr&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ue,alphaHash:re,combine:M.combine,mapUv:tt&&v(M.map.channel),aoMapUv:ae&&v(M.aoMap.channel),lightMapUv:te&&v(M.lightMap.channel),bumpMapUv:ee&&v(M.bumpMap.channel),normalMapUv:j&&v(M.normalMap.channel),displacementMapUv:ve&&v(M.displacementMap.channel),emissiveMapUv:ce&&v(M.emissiveMap.channel),metalnessMapUv:xe&&v(M.metalnessMap.channel),roughnessMapUv:je&&v(M.roughnessMap.channel),anisotropyMapUv:K&&v(M.anisotropyMap.channel),clearcoatMapUv:ze&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&v(M.sheenRoughnessMap.channel),specularMapUv:ke&&v(M.specularMap.channel),specularColorMapUv:Ee&&v(M.specularColorMap.channel),specularIntensityMapUv:lt&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:pe&&v(M.thicknessMap.channel),alphaMapUv:Ue&&v(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(j||Me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(tt||Ue),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:it,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&ft.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mi,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let b=m[M.type],I;if(b){let U=vi[b];I=dm.clone(U.uniforms)}else I=M.uniforms;return I}function w(M,b){let I;for(let U=0,O=u.length;U<O;U++){let B=u[U];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new n2(r,b,M,s),u.push(I)),I}function S(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function s2(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function a2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Jv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function $v(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h,f,d,m,v,g){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},r[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,f,d,m,v,g){let p=a(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,m,v,g){let p=a(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||a2),n.length>1&&n.sort(f||Jv),i.length>1&&i.sort(f||Jv)}function u(){for(let h=e,f=r.length;h<f;h++){let d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function o2(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new $v,r.set(n,[a])):i>=s.length?(a=new $v,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function l2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Re};break;case"SpotLight":t={position:new D,direction:new D,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function c2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var h2=0;function u2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function f2(r){let e=new l2,t=c2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,s=new Je,a=new Je;function o(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,w=0,S=0,A=0;c.sort(u2);for(let M=0,b=c.length;M<b;M++){let I=c[M],U=I.color,O=I.intensity,B=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],O);A++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=V,d++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[v]=V;let Q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=G,x++}v++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(U).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=V,g++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Q=I.shadow,W=t.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=V,m++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=A,n.version=h2++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),h++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Kv(r){let e=new f2(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function d2(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Kv(r),e.set(i,[o])):s>=a.length?(o=new Kv(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g2(r,e,t){let n=new Qi,i=new se,s=new se,a=new pt,o=new Va({depthPacking:em}),l=new Ha,c={},u=t.maxTextureSize,h={[wi]:dn,[dn]:wi,[mi]:mi},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let p=this.type;this.render=function(S,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=r.getRenderTarget(),b=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==pi&&this.type===pi,B=p===pi&&this.type!==pi;for(let G=0,V=S.length;G<V;G++){let Q=S[G],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ne=W.getFrameExtents();if(i.multiply(ne),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ne.x),i.x=s.x*ne.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ne.y),i.y=s.y*ne.y,W.mapSize.y=s.y)),W.map===null||O===!0||B===!0){let Se=this.type!==pi?{minFilter:tn,magFilter:tn}:{};W.map!==null&&W.map.dispose(),W.map=new Vn(i.x,i.y,Se),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let _e=W.getViewportCount();for(let Se=0;Se<_e;Se++){let Ie=W.getViewport(Se);a.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),U.viewport(a),W.updateMatrices(Q,Se),n=W.getFrustum(),x(A,C,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===pi&&_(W,C),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,b,I)};function _(S,A){let C=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(A,null,C,d,v,null)}function y(S,A,C,M){let b=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=b.uuid,O=A.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let G=B[O];G===void 0&&(G=b.clone(),B[O]=G,A.addEventListener("dispose",w)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,M===pi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=r.properties.get(b);U.light=C}return b}function x(S,A,C,M,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=e.update(S),B=S.material;if(Array.isArray(B)){let G=O.groups;for(let V=0,Q=G.length;V<Q;V++){let W=G[V],ne=B[W.materialIndex];if(ne&&ne.visible){let _e=y(S,ne,M,b);S.onBeforeShadow(r,S,A,C,O,_e,W),r.renderBufferDirect(C,null,O,_e,S,W),S.onAfterShadow(r,S,A,C,O,_e,W)}}}else if(B.visible){let G=y(S,B,M,b);S.onBeforeShadow(r,S,A,C,O,G,null),r.renderBufferDirect(C,null,O,G,S,null),S.onAfterShadow(r,S,A,C,O,G,null)}}let U=S.children;for(let O=0,B=U.length;O<B;O++)x(U[O],A,C,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(let C in c){let M=c[C],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var v2={[rc]:sc,[ac]:cc,[oc]:hc,[Mr]:lc,[sc]:rc,[cc]:ac,[hc]:oc,[lc]:Mr};function x2(r,e){function t(){let N=!1,pe=new pt,be=null,Ue=new pt(0,0,0,0);return{setMask:function(ue){be!==ue&&!N&&(r.colorMask(ue,ue,ue,ue),be=ue)},setLocked:function(ue){N=ue},setClear:function(ue,re,Be,it,Ct){Ct===!0&&(ue*=it,re*=it,Be*=it),pe.set(ue,re,Be,it),Ue.equals(pe)===!1&&(r.clearColor(ue,re,Be,it),Ue.copy(pe))},reset:function(){N=!1,be=null,Ue.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,be=null,Ue=null,ue=null;return{setReversed:function(re){if(pe!==re){let Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),pe=re;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return pe},setTest:function(re){re?ie(r.DEPTH_TEST):Ae(r.DEPTH_TEST)},setMask:function(re){be!==re&&!N&&(r.depthMask(re),be=re)},setFunc:function(re){if(pe&&(re=v2[re]),Ue!==re){switch(re){case rc:r.depthFunc(r.NEVER);break;case sc:r.depthFunc(r.ALWAYS);break;case ac:r.depthFunc(r.LESS);break;case Mr:r.depthFunc(r.LEQUAL);break;case oc:r.depthFunc(r.EQUAL);break;case lc:r.depthFunc(r.GEQUAL);break;case cc:r.depthFunc(r.GREATER);break;case hc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ue=re}},setLocked:function(re){N=re},setClear:function(re){ue!==re&&(pe&&(re=1-re),r.clearDepth(re),ue=re)},reset:function(){N=!1,be=null,Ue=null,ue=null,pe=!1}}}function i(){let N=!1,pe=null,be=null,Ue=null,ue=null,re=null,Be=null,it=null,Ct=null;return{setTest:function(yt){N||(yt?ie(r.STENCIL_TEST):Ae(r.STENCIL_TEST))},setMask:function(yt){pe!==yt&&!N&&(r.stencilMask(yt),pe=yt)},setFunc:function(yt,ki,yi){(be!==yt||Ue!==ki||ue!==yi)&&(r.stencilFunc(yt,ki,yi),be=yt,Ue=ki,ue=yi)},setOp:function(yt,ki,yi){(re!==yt||Be!==ki||it!==yi)&&(r.stencilOp(yt,ki,yi),re=yt,Be=ki,it=yi)},setLocked:function(yt){N=yt},setClear:function(yt){Ct!==yt&&(r.clearStencil(yt),Ct=yt)},reset:function(){N=!1,pe=null,be=null,Ue=null,ue=null,re=null,Be=null,it=null,Ct=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,w=null,S=null,A=new Re(0,0,0),C=0,M=!1,b=null,I=null,U=null,O=null,B=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Q>=2);let ne=null,_e={},Se=r.getParameter(r.SCISSOR_BOX),Ie=r.getParameter(r.VIEWPORT),$e=new pt().fromArray(Se),at=new pt().fromArray(Ie);function et(N,pe,be,Ue){let ue=new Uint8Array(4),re=r.createTexture();r.bindTexture(N,re),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<be;Be++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(pe,0,r.RGBA,1,1,Ue,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(pe+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return re}let $={};$[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(r.DEPTH_TEST),a.setFunc(Mr),ee(!1),j(pf),ie(r.CULL_FACE),ae(Ai);function ie(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function Ae(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function ye(N,pe){return h[N]!==pe?(r.bindFramebuffer(N,pe),h[N]=pe,N===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=pe),N===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=pe),!0):!1}function me(N,pe){let be=d,Ue=!1;if(N){be=f.get(pe),be===void 0&&(be=[],f.set(pe,be));let ue=N.textures;if(be.length!==ue.length||be[0]!==r.COLOR_ATTACHMENT0){for(let re=0,Be=ue.length;re<Be;re++)be[re]=r.COLOR_ATTACHMENT0+re;be.length=ue.length,Ue=!0}}else be[0]!==r.BACK&&(be[0]=r.BACK,Ue=!0);Ue&&r.drawBuffers(be)}function tt(N){return m!==N?(r.useProgram(N),m=N,!0):!1}let dt={[$i]:r.FUNC_ADD,[Sp]:r.FUNC_SUBTRACT,[wp]:r.FUNC_REVERSE_SUBTRACT};dt[Tp]=r.MIN,dt[Ep]=r.MAX;let L={[Ap]:r.ZERO,[Cp]:r.ONE,[Rp]:r.SRC_COLOR,[Ho]:r.SRC_ALPHA,[Fp]:r.SRC_ALPHA_SATURATE,[Lp]:r.DST_COLOR,[Pp]:r.DST_ALPHA,[Ip]:r.ONE_MINUS_SRC_COLOR,[Go]:r.ONE_MINUS_SRC_ALPHA,[Up]:r.ONE_MINUS_DST_COLOR,[Dp]:r.ONE_MINUS_DST_ALPHA,[Np]:r.CONSTANT_COLOR,[Op]:r.ONE_MINUS_CONSTANT_COLOR,[Bp]:r.CONSTANT_ALPHA,[zp]:r.ONE_MINUS_CONSTANT_ALPHA};function ae(N,pe,be,Ue,ue,re,Be,it,Ct,yt){if(N===Ai){v===!0&&(Ae(r.BLEND),v=!1);return}if(v===!1&&(ie(r.BLEND),v=!0),N!==bp){if(N!==g||yt!==M){if((p!==$i||x!==$i)&&(r.blendEquation(r.FUNC_ADD),p=$i,x=$i),yt)switch(N){case yr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gf:r.blendFunc(r.ONE,r.ONE);break;case vf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case yr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case vf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,w=null,S=null,A.set(0,0,0),C=0,g=N,M=yt}return}ue=ue||pe,re=re||be,Be=Be||Ue,(pe!==p||ue!==x)&&(r.blendEquationSeparate(dt[pe],dt[ue]),p=pe,x=ue),(be!==_||Ue!==y||re!==w||Be!==S)&&(r.blendFuncSeparate(L[be],L[Ue],L[re],L[Be]),_=be,y=Ue,w=re,S=Be),(it.equals(A)===!1||Ct!==C)&&(r.blendColor(it.r,it.g,it.b,Ct),A.copy(it),C=Ct),g=N,M=!1}function te(N,pe){N.side===mi?Ae(r.CULL_FACE):ie(r.CULL_FACE);let be=N.side===dn;pe&&(be=!be),ee(be),N.blending===yr&&N.transparent===!1?ae(Ai):ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let Ue=N.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ce(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):Ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function ee(N){b!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),b=N)}function j(N){N!==_p?(ie(r.CULL_FACE),N!==I&&(N===pf?r.cullFace(r.BACK):N===yp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ae(r.CULL_FACE),I=N}function ve(N){N!==U&&(V&&r.lineWidth(N),U=N)}function ce(N,pe,be){N?(ie(r.POLYGON_OFFSET_FILL),(O!==pe||B!==be)&&(r.polygonOffset(pe,be),O=pe,B=be)):Ae(r.POLYGON_OFFSET_FILL)}function xe(N){N?ie(r.SCISSOR_TEST):Ae(r.SCISSOR_TEST)}function je(N){N===void 0&&(N=r.TEXTURE0+G-1),ne!==N&&(r.activeTexture(N),ne=N)}function Me(N,pe,be){be===void 0&&(ne===null?be=r.TEXTURE0+G-1:be=ne);let Ue=_e[be];Ue===void 0&&(Ue={type:void 0,texture:void 0},_e[be]=Ue),(Ue.type!==N||Ue.texture!==pe)&&(ne!==be&&(r.activeTexture(be),ne=be),r.bindTexture(N,pe||$[N]),Ue.type=N,Ue.texture=pe)}function P(){let N=_e[ne];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(N){$e.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),$e.copy(N))}function Ze(N){at.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function ke(N,pe){let be=c.get(pe);be===void 0&&(be=new WeakMap,c.set(pe,be));let Ue=be.get(N);Ue===void 0&&(Ue=r.getUniformBlockIndex(pe,N.name),be.set(N,Ue))}function Ee(N,pe){let Ue=c.get(pe).get(N);l.get(pe)!==Ue&&(r.uniformBlockBinding(pe,Ue,N.__bindingPointIndex),l.set(pe,Ue))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ne=null,_e={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,w=null,S=null,A=new Re(0,0,0),C=0,M=!1,b=null,I=null,U=null,O=null,B=null,$e.set(0,0,r.canvas.width,r.canvas.height),at.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:ye,drawBuffers:me,useProgram:tt,setBlending:ae,setMaterial:te,setFlipSided:ee,setCullFace:j,setLineWidth:ve,setPolygonOffset:ce,setScissorTest:xe,activeTexture:je,bindTexture:Me,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Oe,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:Ee,texStorage2D:ge,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:oe,compressedTexSubImage2D:K,compressedTexSubImage3D:ze,scissor:Pe,viewport:Ze,reset:lt}}function _2(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):ya("canvas")}function v(P,T,H){let Z=1,oe=Me(P);if((oe.width>H||oe.height>H)&&(Z=H/Math.max(oe.width,oe.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let K=Math.floor(Z*oe.width),ze=Math.floor(Z*oe.height);h===void 0&&(h=m(K,ze));let ge=T?m(K,ze):h;return ge.width=K,ge.height=ze,ge.getContext("2d").drawImage(P,0,0,K,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+ze+")."),ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,T,H,Z,oe=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===r.RED&&(H===r.FLOAT&&(K=r.R32F),H===r.HALF_FLOAT&&(K=r.R16F),H===r.UNSIGNED_BYTE&&(K=r.R8)),T===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.R8UI),H===r.UNSIGNED_SHORT&&(K=r.R16UI),H===r.UNSIGNED_INT&&(K=r.R32UI),H===r.BYTE&&(K=r.R8I),H===r.SHORT&&(K=r.R16I),H===r.INT&&(K=r.R32I)),T===r.RG&&(H===r.FLOAT&&(K=r.RG32F),H===r.HALF_FLOAT&&(K=r.RG16F),H===r.UNSIGNED_BYTE&&(K=r.RG8)),T===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RG8UI),H===r.UNSIGNED_SHORT&&(K=r.RG16UI),H===r.UNSIGNED_INT&&(K=r.RG32UI),H===r.BYTE&&(K=r.RG8I),H===r.SHORT&&(K=r.RG16I),H===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGB8UI),H===r.UNSIGNED_SHORT&&(K=r.RGB16UI),H===r.UNSIGNED_INT&&(K=r.RGB32UI),H===r.BYTE&&(K=r.RGB8I),H===r.SHORT&&(K=r.RGB16I),H===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),H===r.UNSIGNED_INT&&(K=r.RGBA32UI),H===r.BYTE&&(K=r.RGBA8I),H===r.SHORT&&(K=r.RGBA16I),H===r.INT&&(K=r.RGBA32I)),T===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),T===r.RGBA){let ze=oe?xa:ft.getTransfer(Z);H===r.FLOAT&&(K=r.RGBA32F),H===r.HALF_FLOAT&&(K=r.RGBA16F),H===r.UNSIGNED_BYTE&&(K=ze===bt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(P,T){let H;return P?T===null||T===Ii||T===bs?H=r.DEPTH24_STENCIL8:T===_n?H=r.DEPTH32F_STENCIL8:T===ys&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ii||T===bs?H=r.DEPTH_COMPONENT24:T===_n?H=r.DEPTH_COMPONENT32F:T===ys&&(H=r.DEPTH_COMPONENT16),H}function w(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==Yt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&u.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),b(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,Z=f.get(H);if(Z){let oe=Z[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(P),Object.keys(Z).length===0&&f.delete(H)}n.remove(P)}function M(P){let T=n.get(P);r.deleteTexture(T.__webglTexture);let H=P.source,Z=f.get(H);delete Z[T.__cacheKey],a.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let oe=0;oe<T.__webglFramebuffer[Z].length;oe++)r.deleteFramebuffer(T.__webglFramebuffer[Z][oe]);else r.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)r.deleteFramebuffer(T.__webglFramebuffer[Z]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=P.textures;for(let Z=0,oe=H.length;Z<oe;Z++){let K=n.get(H[Z]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(P)}let I=0;function U(){I=0}function O(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function B(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){let H=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+T)}function V(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){$(H,P,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+T)}function Q(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){$(H,P,T);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+T)}function W(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){ie(H,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+T)}let ne={[pa]:r.REPEAT,[On]:r.CLAMP_TO_EDGE,[ma]:r.MIRRORED_REPEAT},_e={[tn]:r.NEAREST,[_f]:r.NEAREST_MIPMAP_NEAREST,[_s]:r.NEAREST_MIPMAP_LINEAR,[Yt]:r.LINEAR,[Ka]:r.LINEAR_MIPMAP_NEAREST,[gi]:r.LINEAR_MIPMAP_LINEAR},Se={[nm]:r.NEVER,[lm]:r.ALWAYS,[im]:r.LESS,[Cf]:r.LEQUAL,[rm]:r.EQUAL,[om]:r.GEQUAL,[sm]:r.GREATER,[am]:r.NOTEQUAL};function Ie(P,T){if(T.type===_n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yt||T.magFilter===Ka||T.magFilter===_s||T.magFilter===gi||T.minFilter===Yt||T.minFilter===Ka||T.minFilter===_s||T.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ne[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ne[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ne[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,_e[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,_e[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==_s&&T.minFilter!==gi||T.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $e(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let Z=T.source,oe=f.get(Z);oe===void 0&&(oe={},f.set(Z,oe));let K=B(T);if(K!==P.__cacheKey){oe[K]===void 0&&(oe[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),oe[K].usedTimes++;let ze=oe[P.__cacheKey];ze!==void 0&&(oe[P.__cacheKey].usedTimes--,ze.usedTimes===0&&M(T)),P.__cacheKey=K,P.__webglTexture=oe[K].texture}return H}function at(P,T,H){return Math.floor(Math.floor(P/H)/T)}function et(P,T,H,Z){let K=P.updateRanges;if(K.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,Z,T.data);else{K.sort((he,Pe)=>he.start-Pe.start);let ze=0;for(let he=1;he<K.length;he++){let Pe=K[ze],Ze=K[he],ke=Pe.start+Pe.count,Ee=at(Ze.start,T.width,4),lt=at(Pe.start,T.width,4);Ze.start<=ke+1&&Ee===lt&&at(Ze.start+Ze.count-1,T.width,4)===Ee?Pe.count=Math.max(Pe.count,Ze.start+Ze.count-Pe.start):(++ze,K[ze]=Ze)}K.length=ze+1;let ge=r.getParameter(r.UNPACK_ROW_LENGTH),Ne=r.getParameter(r.UNPACK_SKIP_PIXELS),Oe=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let he=0,Pe=K.length;he<Pe;he++){let Ze=K[he],ke=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),lt=ke%T.width,N=Math.floor(ke/T.width),pe=Ee,be=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),t.texSubImage2D(r.TEXTURE_2D,0,lt,N,pe,be,H,Z,T.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ge),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ne),r.pixelStorei(r.UNPACK_SKIP_ROWS,Oe)}}function $(P,T,H){let Z=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=r.TEXTURE_3D);let oe=$e(P,T),K=T.source;t.bindTexture(Z,P.__webglTexture,r.TEXTURE0+H);let ze=n.get(K);if(K.version!==ze.__version||oe===!0){t.activeTexture(r.TEXTURE0+H);let ge=ft.getPrimaries(ft.workingColorSpace),Ne=T.colorSpace===Pi?null:ft.getPrimaries(T.colorSpace),Oe=T.colorSpace===Pi||ge===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let he=v(T.image,!1,i.maxTextureSize);he=je(T,he);let Pe=s.convert(T.format,T.colorSpace),Ze=s.convert(T.type),ke=y(T.internalFormat,Pe,Ze,T.colorSpace,T.isVideoTexture);Ie(Z,T);let Ee,lt=T.mipmaps,N=T.isVideoTexture!==!0,pe=ze.__version===void 0||oe===!0,be=K.dataReady,Ue=w(T,he);if(T.isDepthTexture)ke=x(T.format===Ss,T.type),pe&&(N?t.texStorage2D(r.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(r.TEXTURE_2D,0,ke,he.width,he.height,0,Pe,Ze,null));else if(T.isDataTexture)if(lt.length>0){N&&pe&&t.texStorage2D(r.TEXTURE_2D,Ue,ke,lt[0].width,lt[0].height);for(let ue=0,re=lt.length;ue<re;ue++)Ee=lt[ue],N?be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Pe,Ze,Ee.data):t.texImage2D(r.TEXTURE_2D,ue,ke,Ee.width,Ee.height,0,Pe,Ze,Ee.data);T.generateMipmaps=!1}else N?(pe&&t.texStorage2D(r.TEXTURE_2D,Ue,ke,he.width,he.height),be&&et(T,he,Pe,Ze)):t.texImage2D(r.TEXTURE_2D,0,ke,he.width,he.height,0,Pe,Ze,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,ke,lt[0].width,lt[0].height,he.depth);for(let ue=0,re=lt.length;ue<re;ue++)if(Ee=lt[ue],T.format!==fn)if(Pe!==null)if(N){if(be)if(T.layerUpdates.size>0){let Be=If(Ee.width,Ee.height,T.format,T.type);for(let it of T.layerUpdates){let Ct=Ee.data.subarray(it*Be/Ee.data.BYTES_PER_ELEMENT,(it+1)*Be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,it,Ee.width,Ee.height,1,Pe,Ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,he.depth,Pe,Ee.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,ke,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,he.depth,Pe,Ze,Ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,ke,Ee.width,Ee.height,he.depth,0,Pe,Ze,Ee.data)}else{N&&pe&&t.texStorage2D(r.TEXTURE_2D,Ue,ke,lt[0].width,lt[0].height);for(let ue=0,re=lt.length;ue<re;ue++)Ee=lt[ue],T.format!==fn?Pe!==null?N?be&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Pe,Ee.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Pe,Ze,Ee.data):t.texImage2D(r.TEXTURE_2D,ue,ke,Ee.width,Ee.height,0,Pe,Ze,Ee.data)}else if(T.isDataArrayTexture)if(N){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,ke,he.width,he.height,he.depth),be)if(T.layerUpdates.size>0){let ue=If(he.width,he.height,T.format,T.type);for(let re of T.layerUpdates){let Be=he.data.subarray(re*ue/he.data.BYTES_PER_ELEMENT,(re+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Pe,Ze,Be)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Pe,Ze,he.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Pe,Ze,he.data);else if(T.isData3DTexture)N?(pe&&t.texStorage3D(r.TEXTURE_3D,Ue,ke,he.width,he.height,he.depth),be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Pe,Ze,he.data)):t.texImage3D(r.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Pe,Ze,he.data);else if(T.isFramebufferTexture){if(pe)if(N)t.texStorage2D(r.TEXTURE_2D,Ue,ke,he.width,he.height);else{let ue=he.width,re=he.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(r.TEXTURE_2D,Be,ke,ue,re,0,Pe,Ze,null),ue>>=1,re>>=1}}else if(lt.length>0){if(N&&pe){let ue=Me(lt[0]);t.texStorage2D(r.TEXTURE_2D,Ue,ke,ue.width,ue.height)}for(let ue=0,re=lt.length;ue<re;ue++)Ee=lt[ue],N?be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Pe,Ze,Ee):t.texImage2D(r.TEXTURE_2D,ue,ke,Pe,Ze,Ee);T.generateMipmaps=!1}else if(N){if(pe){let ue=Me(he);t.texStorage2D(r.TEXTURE_2D,Ue,ke,ue.width,ue.height)}be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Pe,Ze,he)}else t.texImage2D(r.TEXTURE_2D,0,ke,Pe,Ze,he);g(T)&&p(Z),ze.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,H){if(T.image.length!==6)return;let Z=$e(P,T),oe=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+H);let K=n.get(oe);if(oe.version!==K.__version||Z===!0){t.activeTexture(r.TEXTURE0+H);let ze=ft.getPrimaries(ft.workingColorSpace),ge=T.colorSpace===Pi?null:ft.getPrimaries(T.colorSpace),Ne=T.colorSpace===Pi||ze===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Oe=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let re=0;re<6;re++)!Oe&&!he?Pe[re]=v(T.image[re],!0,i.maxCubemapSize):Pe[re]=he?T.image[re].image:T.image[re],Pe[re]=je(T,Pe[re]);let Ze=Pe[0],ke=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type),lt=y(T.internalFormat,ke,Ee,T.colorSpace),N=T.isVideoTexture!==!0,pe=K.__version===void 0||Z===!0,be=oe.dataReady,Ue=w(T,Ze);Ie(r.TEXTURE_CUBE_MAP,T);let ue;if(Oe){N&&pe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,lt,Ze.width,Ze.height);for(let re=0;re<6;re++){ue=Pe[re].mipmaps;for(let Be=0;Be<ue.length;Be++){let it=ue[Be];T.format!==fn?ke!==null?N?be&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,it.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,lt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,Ee,it.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,lt,it.width,it.height,0,ke,Ee,it.data)}}}else{if(ue=T.mipmaps,N&&pe){ue.length>0&&Ue++;let re=Me(Pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,lt,re.width,re.height)}for(let re=0;re<6;re++)if(he){N?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Pe[re].width,Pe[re].height,ke,Ee,Pe[re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,lt,Pe[re].width,Pe[re].height,0,ke,Ee,Pe[re].data);for(let Be=0;Be<ue.length;Be++){let Ct=ue[Be].image[re].image;N?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Ct.width,Ct.height,ke,Ee,Ct.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,lt,Ct.width,Ct.height,0,ke,Ee,Ct.data)}}else{N?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Ee,Pe[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,lt,ke,Ee,Pe[re]);for(let Be=0;Be<ue.length;Be++){let it=ue[Be];N?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,ke,Ee,it.image[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,lt,ke,Ee,it.image[re])}}}g(T)&&p(r.TEXTURE_CUBE_MAP),K.__version=oe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ae(P,T,H,Z,oe,K){let ze=s.convert(H.format,H.colorSpace),ge=s.convert(H.type),Ne=y(H.internalFormat,ze,ge,H.colorSpace),Oe=n.get(T),he=n.get(H);if(he.__renderTarget=T,!Oe.__hasExternalTextures){let Pe=Math.max(1,T.width>>K),Ze=Math.max(1,T.height>>K);oe===r.TEXTURE_3D||oe===r.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,Ne,Pe,Ze,T.depth,0,ze,ge,null):t.texImage2D(oe,K,Ne,Pe,Ze,0,ze,ge,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),ce(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,oe,he.__webglTexture,0,ve(T)):(oe===r.TEXTURE_2D||oe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,oe,he.__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ye(P,T,H){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let Z=T.depthTexture,oe=Z&&Z.isDepthTexture?Z.type:null,K=x(T.stencilBuffer,oe),ze=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=ve(T);ce(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,K,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,K,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,K,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ze,r.RENDERBUFFER,P)}else{let Z=T.textures;for(let oe=0;oe<Z.length;oe++){let K=Z[oe],ze=s.convert(K.format,K.colorSpace),ge=s.convert(K.type),Ne=y(K.internalFormat,ze,ge,K.colorSpace),Oe=ve(T);H&&ce(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,Ne,T.width,T.height):ce(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Oe,Ne,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ne,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function me(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let oe=Z.__webglTexture,K=ve(T);if(T.depthTexture.format===is)ce(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0);else if(T.depthTexture.format===Ss)ce(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function tt(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",oe)};Z.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=P.texture.mipmaps;Z&&Z.length>0?me(T.__webglFramebuffer[0],P):me(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=r.createRenderbuffer(),ye(T.__webglDepthbuffer[Z],P,!1);else{let oe=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,K)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,K)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(P,T,H){let Z=n.get(P);T!==void 0&&Ae(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&tt(P)}function L(P){let T=P.texture,H=n.get(P),Z=n.get(T);P.addEventListener("dispose",A);let oe=P.textures,K=P.isWebGLCubeRenderTarget===!0,ze=oe.length>1;if(ze||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=T.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ge]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)H.__webglFramebuffer[ge][Ne]=r.createFramebuffer()}else H.__webglFramebuffer[ge]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ge=0;ge<T.mipmaps.length;ge++)H.__webglFramebuffer[ge]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ze)for(let ge=0,Ne=oe.length;ge<Ne;ge++){let Oe=n.get(oe[ge]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&ce(P)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let Ne=oe[ge];H.__webglColorRenderbuffer[ge]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ge]);let Oe=s.convert(Ne.format,Ne.colorSpace),he=s.convert(Ne.type),Pe=y(Ne.internalFormat,Oe,he,Ne.colorSpace,P.isXRRenderTarget===!0),Ze=ve(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Pe,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,H.__webglColorRenderbuffer[ge])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(r.TEXTURE_CUBE_MAP,T);for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)Ae(H.__webglFramebuffer[ge][Ne],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne);else Ae(H.__webglFramebuffer[ge],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let ge=0,Ne=oe.length;ge<Ne;ge++){let Oe=oe[ge],he=n.get(Oe),Pe=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pe=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Pe,he.__webglTexture),Ie(Pe,Oe),Ae(H.__webglFramebuffer,P,Oe,r.COLOR_ATTACHMENT0+ge,Pe,0),g(Oe)&&p(Pe)}t.unbindTexture()}else{let ge=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ge,Z.__webglTexture),Ie(ge,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)Ae(H.__webglFramebuffer[Ne],P,T,r.COLOR_ATTACHMENT0,ge,Ne);else Ae(H.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,ge,0);g(T)&&p(ge),t.unbindTexture()}P.depthBuffer&&tt(P)}function ae(P){let T=P.textures;for(let H=0,Z=T.length;H<Z;H++){let oe=T[H];if(g(oe)){let K=_(P),ze=n.get(oe).__webglTexture;t.bindTexture(K,ze),p(K),t.unbindTexture()}}}let te=[],ee=[];function j(P){if(P.samples>0){if(ce(P)===!1){let T=P.textures,H=P.width,Z=P.height,oe=r.COLOR_BUFFER_BIT,K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ze=n.get(P),ge=T.length>1;if(ge)for(let Oe=0;Oe<T.length;Oe++)t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Ne=P.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Oe=0;Oe<T.length;Oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=r.STENCIL_BUFFER_BIT)),ge){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let he=n.get(T[Oe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,he,0)}r.blitFramebuffer(0,0,H,Z,0,0,H,Z,oe,r.NEAREST),l===!0&&(te.length=0,ee.length=0,te.push(r.COLOR_ATTACHMENT0+Oe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(te.push(K),ee.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ee)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ge)for(let Oe=0;Oe<T.length;Oe++){t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let he=n.get(T[Oe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.TEXTURE_2D,he,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ve(P){return Math.min(i.maxSamples,P.samples)}function ce(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function je(P,T){let H=P.colorSpace,Z=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==br&&H!==Pi&&(ft.getTransfer(H)===bt?(Z!==fn||oe!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Me(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=dt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ce}function ix(r,e){function t(n,i=Pi){let s,a=ft.getTransfer(i);if(n===ei)return r.UNSIGNED_BYTE;if(n===dc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return r.BYTE;if(n===Mf)return r.SHORT;if(n===ys)return r.UNSIGNED_SHORT;if(n===fc)return r.INT;if(n===Ii)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===Ms)return r.HALF_FLOAT;if(n===wf)return r.ALPHA;if(n===Tf)return r.RGB;if(n===fn)return r.RGBA;if(n===is)return r.DEPTH_COMPONENT;if(n===Ss)return r.DEPTH_STENCIL;if(n===mc)return r.RED;if(n===ja)return r.RED_INTEGER;if(n===Ef)return r.RG;if(n===gc)return r.RG_INTEGER;if(n===vc)return r.RGBA_INTEGER;if(n===Qa||n===eo||n===to||n===no)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===yc||n===Mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===wc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bc||n===Sc)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===kc||n===Vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===zc)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Gc||n===Wc||n===Xc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:y2,fragmentShader:M2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dm=class extends kn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding!="undefined",g=new Pm,p={},_=t.getContextAttributes(),y=null,x=null,w=[],S=[],A=new se,C=null,M=new qt;M.viewport=new pt;let b=new qt;b.viewport=new pt;let I=[M,b],U=new Ql,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=w[$];return ie===void 0&&(ie=new hs,w[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=w[$];return ie===void 0&&(ie=new hs,w[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=w[$];return ie===void 0&&(ie=new hs,w[$]=ie),ie.getHandSpace()};function G($){let ie=S.indexOf($.inputSource);if(ie===-1)return;let Ae=w[ie];Ae!==void 0&&(Ae.update($.inputSource,$.frame,c||a),Ae.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Q);for(let $=0;$<w.length;$++){let ie=S[$];ie!==null&&(S[$]=null,w[$].disconnect(ie))}O=null,B=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),d=null,f=null,h=null,i=null,x=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ye=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?Ss:is,ye=_.stencil?bs:Ii);let tt={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(tt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Vn(f.textureWidth,f.textureHeight,{format:fn,type:ei,depthTexture:new Ca(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Vn(d.framebufferWidth,d.framebufferHeight,{format:fn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q($){for(let ie=0;ie<$.removed.length;ie++){let Ae=$.removed[ie],ye=S.indexOf(Ae);ye>=0&&(S[ye]=null,w[ye].disconnect(Ae))}for(let ie=0;ie<$.added.length;ie++){let Ae=$.added[ie],ye=S.indexOf(Ae);if(ye===-1){for(let tt=0;tt<w.length;tt++)if(tt>=S.length){S.push(Ae),ye=tt;break}else if(S[tt]===null){S[tt]=Ae,ye=tt;break}if(ye===-1)break}let me=w[ye];me&&me.connect(Ae)}}let W=new D,ne=new D;function _e($,ie,Ae){W.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(Ae.matrixWorld);let ye=W.distanceTo(ne),me=ie.projectionMatrix.elements,tt=Ae.projectionMatrix.elements,dt=me[14]/(me[10]-1),L=me[14]/(me[10]+1),ae=(me[9]+1)/me[5],te=(me[9]-1)/me[5],ee=(me[8]-1)/me[0],j=(tt[8]+1)/tt[0],ve=dt*ee,ce=dt*j,xe=ye/(-ee+j),je=xe*-ee;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(je),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),me[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Me=dt+xe,P=L+xe,T=ve-je,H=ce+(ye-je),Z=ae*L/P*Me,oe=te*L/P*Me;$.projectionMatrix.makePerspective(T,H,Z,oe,Me,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Se($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ie=$.near,Ae=$.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),U.near=b.near=M.near=ie,U.far=b.far=M.far=Ae,(O!==U.near||B!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,B=U.far),U.layers.mask=$.layers.mask|6,M.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let ye=$.parent,me=U.cameras;Se(U,ye);for(let tt=0;tt<me.length;tt++)Se(me[tt],ye);me.length===2?_e(U,M,b):U.projectionMatrix.copy(M.projectionMatrix),Ie($,U,ye)};function Ie($,ie,Ae){Ae===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(Ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ss*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return p[$]};let $e=null;function at($,ie){if(u=ie.getViewerPose(c||a),m=ie,u!==null){let Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ye=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,ye=!0);for(let L=0;L<Ae.length;L++){let ae=Ae[L],te=null;if(d!==null)te=d.getViewport(ae);else{let j=h.getViewSubImage(f,ae);te=j.viewport,L===0&&(e.setRenderTargetTextures(x,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(x))}let ee=I[L];ee===void 0&&(ee=new qt,ee.layers.enable(L),ee.viewport=new pt,I[L]=ee),ee.matrix.fromArray(ae.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(te.x,te.y,te.width,te.height),L===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ye===!0&&U.cameras.push(ee)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let L=h.getDepthInformation(Ae[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<Ae.length;L++){let ae=Ae[L].camera;if(ae){let te=p[ae];te||(te=new Ra,p[ae]=te);let ee=h.getCameraImage(ae);te.sourceTexture=ee}}}}for(let Ae=0;Ae<w.length;Ae++){let ye=S[Ae],me=w[Ae];ye!==null&&me!==void 0&&me.update(ye,ie,c||a)}$e&&$e($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}let et=new jv;et.setAnimationLoop(at),this.setAnimationLoop=function($){$e=$},this.dispose=function(){}}},Es=new En,b2=new Je;function S2(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fm(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,Es.copy(x),Es.x*=-1,Es.y*=-1,Es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(Es)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function w2(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(m(_),x=u(_),i[_.id]=x,_.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(_,w);let S=e.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function u(_){let y=h();_.__bindingPointIndex=y;let x=r.createBuffer(),w=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],x=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,A=x.length;S<A;S++){let C=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,b=C.length;M<b;M++){let I=C[M];if(d(I,S,M,w)===!0){let U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],B=0;for(let G=0;G<O.length;G++){let V=O[G],Q=v(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,U+B,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,x,w){let S=_.value,A=y+"_"+x;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let C=w[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(_){let y=_.uniforms,x=0,w=16;for(let A=0,C=y.length;A<C;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,I=M.length;b<I;b++){let U=M[b],O=Array.isArray(U.value)?U.value:[U.value];for(let B=0,G=O.length;B<G;B++){let V=O[B],Q=v(V),W=x%w,ne=W%Q.boundary,_e=W+ne;x+=ne,_e!==0&&w-_e<Q.storage&&(x+=w-_e),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Q.storage}}}let S=x%w;return S>0&&(x+=w-S),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Lm=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=vn;let S=0,A=0,C=null,M=-1,b=null,I=new pt,U=new pt,O=null,B=new Re(0),G=0,V=t.width,Q=t.height,W=1,ne=null,_e=null,Se=new pt(0,0,V,Q),Ie=new pt(0,0,V,Q),$e=!1,at=new Qi,et=!1,$=!1,ie=new Je,Ae=new D,ye=new pt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function dt(){return C===null?W:1}let L=n;function ae(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){let z="webgl2";if(L=ae(z,R),L===null)throw ae(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,ee,j,ve,ce,xe,je,Me,P,T,H,Z,oe,K,ze,ge,Ne,Oe,he,Pe,Ze,ke,Ee,lt;function N(){te=new GS(L),te.init(),ke=new ix(L,te),ee=new NS(L,te,e,ke),j=new x2(L,te),ee.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ve=new qS(L),ce=new s2,xe=new _2(L,te,j,ce,ee,ke,ve),je=new BS(x),Me=new HS(x),P=new j1(L),Ee=new US(L,P),T=new WS(L,P,ve,Ee),H=new ZS(L,T,P,ve),he=new YS(L,ee,xe),ge=new OS(ce),Z=new r2(x,je,Me,te,ee,Ee,ge),oe=new S2(x,ce),K=new o2,ze=new d2(te),Oe=new LS(x,je,Me,j,H,d,l),Ne=new g2(x,H,ee),lt=new w2(L,ve,ee,j),Pe=new FS(L,te,ve),Ze=new XS(L,te,ve),ve.programs=Z.programs,x.capabilities=ee,x.extensions=te,x.properties=ce,x.renderLists=K,x.shadowMap=Ne,x.state=j,x.info=ve}N();let pe=new Dm(x,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(V,Q,!1))},this.getSize=function(R){return R.set(V,Q)},this.setSize=function(R,z,X=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,Q=z,t.width=Math.floor(R*W),t.height=Math.floor(z*W),X===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(V*W,Q*W).floor()},this.setDrawingBufferSize=function(R,z,X){V=R,Q=z,W=X,t.width=Math.floor(R*X),t.height=Math.floor(z*X),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,z,X,Y){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,z,X,Y),j.viewport(I.copy(Se).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,z,X,Y){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,z,X,Y),j.scissor(U.copy(Ie).multiplyScalar(W).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(R){j.setScissorTest($e=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){_e=R},this.getClearColor=function(R){return R.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,X=!0){let Y=0;if(R){let k=!1;if(C!==null){let fe=C.texture.format;k=fe===vc||fe===gc||fe===ja}if(k){let fe=C.texture.type,Ce=fe===ei||fe===Ii||fe===ys||fe===bs||fe===dc||fe===pc,Fe=Oe.getClearColor(),Le=Oe.getClearAlpha(),qe=Fe.r,Ke=Fe.g,He=Fe.b;Ce?(m[0]=qe,m[1]=Ke,m[2]=He,m[3]=Le,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=qe,v[1]=Ke,v[2]=He,v[3]=Le,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}z&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Oe.dispose(),K.dispose(),ze.dispose(),ce.dispose(),je.dispose(),Me.dispose(),H.dispose(),Ee.dispose(),lt.dispose(),Z.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",yi),pe.removeEventListener("sessionend",m0),Vr.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=ve.autoReset,z=Ne.enabled,X=Ne.autoUpdate,Y=Ne.needsUpdate,k=Ne.type;N(),ve.autoReset=R,Ne.enabled=z,Ne.autoUpdate=X,Ne.needsUpdate=Y,Ne.type=k}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let z=R.target;z.removeEventListener("dispose",re),Be(z)}function Be(R){it(R),ce.remove(R)}function it(R){let z=ce.get(R).programs;z!==void 0&&(z.forEach(function(X){Z.releaseProgram(X)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,X,Y,k,fe){z===null&&(z=me);let Ce=k.isMesh&&k.matrixWorld.determinant()<0,Fe=Z_(R,z,X,Y,k);j.setMaterial(Y,Ce);let Le=X.index,qe=1;if(Y.wireframe===!0){if(Le=T.getWireframeAttribute(X),Le===void 0)return;qe=2}let Ke=X.drawRange,He=X.attributes.position,ut=Ke.start*qe,Tt=(Ke.start+Ke.count)*qe;fe!==null&&(ut=Math.max(ut,fe.start*qe),Tt=Math.min(Tt,(fe.start+fe.count)*qe)),Le!==null?(ut=Math.max(ut,0),Tt=Math.min(Tt,Le.count)):He!=null&&(ut=Math.max(ut,0),Tt=Math.min(Tt,He.count));let Nt=Tt-ut;if(Nt<0||Nt===1/0)return;Ee.setup(k,Y,Fe,X,Le);let Rt,Et=Pe;if(Le!==null&&(Rt=P.get(Le),Et=Ze,Et.setIndex(Rt)),k.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*dt()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(k.isLine){let Ge=Y.linewidth;Ge===void 0&&(Ge=1),j.setLineWidth(Ge*dt()),k.isLineSegments?Et.setMode(L.LINES):k.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else k.isPoints?Et.setMode(L.POINTS):k.isSprite&&Et.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ge=k._multiDrawStarts,It=k._multiDrawCounts,gt=k._multiDrawCount,Ln=Le?P.get(Le).bytesPerElement:1,Xs=ce.get(Y).currentProgram.getUniforms();for(let Un=0;Un<gt;Un++)Xs.setValue(L,"_gl_DrawID",Un),Et.render(Ge[Un]/Ln,It[Un])}else if(k.isInstancedMesh)Et.renderInstances(ut,Nt,k.count);else if(X.isInstancedBufferGeometry){let Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,Ge);Et.renderInstances(ut,Nt,It)}else Et.render(ut,Nt)};function Ct(R,z,X){R.transparent===!0&&R.side===mi&&R.forceSinglePass===!1?(R.side=dn,R.needsUpdate=!0,gh(R,z,X),R.side=wi,R.needsUpdate=!0,gh(R,z,X),R.side=mi):gh(R,z,X)}this.compile=function(R,z,X=null){X===null&&(X=R),p=ze.get(X),p.init(z),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),R!==X&&R.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let Ce=0;Ce<fe.length;Ce++){let Fe=fe[Ce];Ct(Fe,X,k),Y.add(Fe)}else Ct(fe,X,k),Y.add(fe)}),p=y.pop(),Y},this.compileAsync=function(R,z,X=null){let Y=this.compile(R,z,X);return new Promise(k=>{function fe(){if(Y.forEach(function(Ce){ce.get(Ce).currentProgram.isReady()&&Y.delete(Ce)}),Y.size===0){k(R);return}setTimeout(fe,10)}te.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let yt=null;function ki(R){yt&&yt(R)}function yi(){Vr.stop()}function m0(){Vr.start()}let Vr=new jv;Vr.setAnimationLoop(ki),typeof self!="undefined"&&Vr.setContext(self),this.setAnimationLoop=function(R){yt=R,pe.setAnimationLoop(R),R===null?Vr.stop():Vr.start()},pe.addEventListener("sessionstart",yi),pe.addEventListener("sessionend",m0),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,z,C),p=ze.get(R,y.length),p.init(z),y.push(p),ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),at.setFromProjectionMatrix(ie,Tn,z.reversedDepth),$=this.localClippingEnabled,et=ge.init(this.clippingPlanes,$),g=K.get(R,_.length),g.init(),_.push(g),pe.enabled===!0&&pe.isPresenting===!0){let fe=x.xr.getDepthSensingMesh();fe!==null&&xd(fe,z,-1/0,x.sortObjects)}xd(R,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ne,_e),tt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,tt&&Oe.addToRenderList(g,R),this.info.render.frame++,et===!0&&ge.beginShadows();let X=p.state.shadowsArray;Ne.render(X,R,z),et===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let fe=z.cameras;if(k.length>0)for(let Ce=0,Fe=fe.length;Ce<Fe;Ce++){let Le=fe[Ce];v0(Y,k,R,Le)}tt&&Oe.render(R);for(let Ce=0,Fe=fe.length;Ce<Fe;Ce++){let Le=fe[Ce];g0(g,R,Le,Le.viewport)}}else k.length>0&&v0(Y,k,R,z),tt&&Oe.render(R),g0(g,R,z);C!==null&&A===0&&(xe.updateMultisampleRenderTarget(C),xe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,z),Ee.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function xd(R,z,X,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||at.intersectsSprite(R)){Y&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let Ce=H.update(R),Fe=R.material;Fe.visible&&g.push(R,Ce,Fe,X,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||at.intersectsObject(R))){let Ce=H.update(R),Fe=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ye.copy(Ce.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Fe)){let Le=Ce.groups;for(let qe=0,Ke=Le.length;qe<Ke;qe++){let He=Le[qe],ut=Fe[He.materialIndex];ut&&ut.visible&&g.push(R,Ce,ut,X,ye.z,He)}}else Fe.visible&&g.push(R,Ce,Fe,X,ye.z,null)}}let fe=R.children;for(let Ce=0,Fe=fe.length;Ce<Fe;Ce++)xd(fe[Ce],z,X,Y)}function g0(R,z,X,Y){let k=R.opaque,fe=R.transmissive,Ce=R.transparent;p.setupLightsView(X),et===!0&&ge.setGlobalState(x.clippingPlanes,X),Y&&j.viewport(I.copy(Y)),k.length>0&&mh(k,z,X),fe.length>0&&mh(fe,z,X),Ce.length>0&&mh(Ce,z,X),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function v0(R,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Vn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ms:ei,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let fe=p.state.transmissionRenderTarget[Y.id],Ce=Y.viewport||I;fe.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let Fe=x.getRenderTarget(),Le=x.getActiveCubeFace(),qe=x.getActiveMipmapLevel();x.setRenderTarget(fe),x.getClearColor(B),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Oe.render(X);let Ke=x.toneMapping;x.toneMapping=Ci;let He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&ge.setGlobalState(x.clippingPlanes,Y),mh(R,X,Y),xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe),te.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Tt=0,Nt=z.length;Tt<Nt;Tt++){let Rt=z[Tt],Et=Rt.object,Ge=Rt.geometry,It=Rt.material,gt=Rt.group;if(It.side===mi&&Et.layers.test(Y.layers)){let Ln=It.side;It.side=dn,It.needsUpdate=!0,x0(Et,X,Y,Ge,It,gt),It.side=Ln,It.needsUpdate=!0,ut=!0}}ut===!0&&(xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe))}x.setRenderTarget(Fe,Le,qe),x.setClearColor(B,G),He!==void 0&&(Y.viewport=He),x.toneMapping=Ke}function mh(R,z,X){let Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,fe=R.length;k<fe;k++){let Ce=R[k],Fe=Ce.object,Le=Ce.geometry,qe=Ce.group,Ke=Ce.material;Ke.allowOverride===!0&&Y!==null&&(Ke=Y),Fe.layers.test(X.layers)&&x0(Fe,z,X,Le,Ke,qe)}}function x0(R,z,X,Y,k,fe){R.onBeforeRender(x,z,X,Y,k,fe),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(x,z,X,Y,R,fe),k.transparent===!0&&k.side===mi&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,x.renderBufferDirect(X,z,Y,k,R,fe),k.side=wi,k.needsUpdate=!0,x.renderBufferDirect(X,z,Y,k,R,fe),k.side=mi):x.renderBufferDirect(X,z,Y,k,R,fe),R.onAfterRender(x,z,X,Y,k,fe)}function gh(R,z,X){z.isScene!==!0&&(z=me);let Y=ce.get(R),k=p.state.lights,fe=p.state.shadowsArray,Ce=k.state.version,Fe=Z.getParameters(R,k.state,fe,z,X),Le=Z.getProgramCacheKey(Fe),qe=Y.programs;Y.environment=R.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(R.isMeshStandardMaterial?Me:je).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",re),qe=new Map,Y.programs=qe);let Ke=qe.get(Le);if(Ke!==void 0){if(Y.currentProgram===Ke&&Y.lightsStateVersion===Ce)return y0(R,Fe),Ke}else Fe.uniforms=Z.getUniforms(R),R.onBeforeCompile(Fe,x),Ke=Z.acquireProgram(Fe,Le),qe.set(Le,Ke),Y.uniforms=Fe.uniforms;let He=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=ge.uniform),y0(R,Fe),Y.needsLights=$_(R),Y.lightsStateVersion=Ce,Y.needsLights&&(He.ambientLightColor.value=k.state.ambient,He.lightProbe.value=k.state.probe,He.directionalLights.value=k.state.directional,He.directionalLightShadows.value=k.state.directionalShadow,He.spotLights.value=k.state.spot,He.spotLightShadows.value=k.state.spotShadow,He.rectAreaLights.value=k.state.rectArea,He.ltc_1.value=k.state.rectAreaLTC1,He.ltc_2.value=k.state.rectAreaLTC2,He.pointLights.value=k.state.point,He.pointLightShadows.value=k.state.pointShadow,He.hemisphereLights.value=k.state.hemi,He.directionalShadowMap.value=k.state.directionalShadowMap,He.directionalShadowMatrix.value=k.state.directionalShadowMatrix,He.spotShadowMap.value=k.state.spotShadowMap,He.spotLightMatrix.value=k.state.spotLightMatrix,He.spotLightMap.value=k.state.spotLightMap,He.pointShadowMap.value=k.state.pointShadowMap,He.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Ke,Y.uniformsList=null,Ke}function _0(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=so.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function y0(R,z){let X=ce.get(R);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Z_(R,z,X,Y,k){z.isScene!==!0&&(z=me),xe.resetTextureUnits();let fe=z.fog,Ce=Y.isMeshStandardMaterial?z.environment:null,Fe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:br,Le=(Y.isMeshStandardMaterial?Me:je).get(Y.envMap||Ce),qe=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ke=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),He=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,Tt=!!X.morphAttributes.color,Nt=Ci;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=x.toneMapping);let Rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=Rt!==void 0?Rt.length:0,Ge=ce.get(Y),It=p.state.lights;if(et===!0&&($===!0||R!==b)){let mn=R===b&&Y.id===M;ge.setState(Y,R,mn)}let gt=!1;Y.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==It.state.version||Ge.outputColorSpace!==Fe||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==Le||Y.fog===!0&&Ge.fog!==fe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ge.numPlanes||Ge.numIntersection!==ge.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Ke||Ge.morphTargets!==He||Ge.morphNormals!==ut||Ge.morphColors!==Tt||Ge.toneMapping!==Nt||Ge.morphTargetsCount!==Et)&&(gt=!0):(gt=!0,Ge.__version=Y.version);let Ln=Ge.currentProgram;gt===!0&&(Ln=gh(Y,z,k));let Xs=!1,Un=!1,So=!1,Pt=Ln.getUniforms(),Jn=Ge.uniforms;if(j.useProgram(Ln.program)&&(Xs=!0,Un=!0,So=!0),Y.id!==M&&(M=Y.id,Un=!0),Xs||b!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",R.projectionMatrix),Pt.setValue(L,"viewMatrix",R.matrixWorldInverse);let bn=Pt.map.cameraPosition;bn!==void 0&&bn.setValue(L,Ae.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Un=!0,So=!0)}if(k.isSkinnedMesh){Pt.setOptional(L,k,"bindMatrix"),Pt.setOptional(L,k,"bindMatrixInverse");let mn=k.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Pt.setValue(L,"boneTexture",mn.boneTexture,xe))}k.isBatchedMesh&&(Pt.setOptional(L,k,"batchingTexture"),Pt.setValue(L,"batchingTexture",k._matricesTexture,xe),Pt.setOptional(L,k,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",k._indirectTexture,xe),Pt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",k._colorsTexture,xe));let $n=X.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&he.update(k,X,Ln),(Un||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,Pt.setValue(L,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Jn.envMap.value=Le,Jn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Jn.envMapIntensity.value=z.environmentIntensity),Un&&(Pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&J_(Jn,So),fe&&Y.fog===!0&&oe.refreshFogUniforms(Jn,fe),oe.refreshMaterialUniforms(Jn,Y,W,Q,p.state.transmissionRenderTarget[R.id]),so.upload(L,_0(Ge),Jn,xe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(so.upload(L,_0(Ge),Jn,xe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Pt.setValue(L,"center",k.center),Pt.setValue(L,"modelViewMatrix",k.modelViewMatrix),Pt.setValue(L,"normalMatrix",k.normalMatrix),Pt.setValue(L,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let mn=Y.uniformsGroups;for(let bn=0,_d=mn.length;bn<_d;bn++){let Hr=mn[bn];lt.update(Hr,Ln),lt.bind(Hr,Ln)}}return Ln}function J_(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function $_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,z,X){let Y=ce.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=z,ce.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let X=ce.get(R);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let K_=L.createFramebuffer();this.setRenderTarget=function(R,z=0,X=0){C=R,S=z,A=X;let Y=!0,k=null,fe=!1,Ce=!1;if(R){let Le=ce.get(R);if(Le.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Le.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Le.__hasExternalTextures)xe.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Le.__boundDepthTexture!==He){if(He!==null&&ce.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Ke=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?k=Ke[z][X]:k=Ke[z],fe=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?k=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?k=Ke[X]:k=Ke,I.copy(R.viewport),U.copy(R.scissor),O=R.scissorTest}else I.copy(Se).multiplyScalar(W).floor(),U.copy(Ie).multiplyScalar(W).floor(),O=$e;if(X!==0&&(k=K_),j.bindFramebuffer(L.FRAMEBUFFER,k)&&Y&&j.drawBuffers(R,k),j.viewport(I),j.scissor(U),j.setScissorTest(O),fe){let Le=ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,X)}else if(Ce){let Le=z;for(let qe=0;qe<R.textures.length;qe++){let Ke=ce.get(R.textures[qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,X,Le)}}else if(R!==null&&X!==0){let Le=ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Le.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(R,z,X,Y,k,fe,Ce,Fe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){j.bindFramebuffer(L.FRAMEBUFFER,Le);try{let qe=R.textures[Fe],Ke=qe.format,He=qe.type;if(!ee.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&X>=0&&X<=R.height-k&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(z,X,Y,k,ke.convert(Ke),ke.convert(He),fe))}finally{let qe=C!==null?ce.get(C).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,z,X,Y,k,fe,Ce,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(z>=0&&z<=R.width-Y&&X>=0&&X<=R.height-k){j.bindFramebuffer(L.FRAMEBUFFER,Le);let qe=R.textures[Fe],Ke=qe.format,He=qe.type;if(!ee.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ut),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(z,X,Y,k,ke.convert(Ke),ke.convert(He),0);let Tt=C!==null?ce.get(C).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Tt);let Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _v(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(ut),L.deleteSync(Nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,X=0){let Y=Math.pow(2,-X),k=Math.floor(R.image.width*Y),fe=Math.floor(R.image.height*Y),Ce=z!==null?z.x:0,Fe=z!==null?z.y:0;xe.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ce,Fe,k,fe),j.unbindTexture()};let j_=L.createFramebuffer(),Q_=L.createFramebuffer();this.copyTextureToTexture=function(R,z,X=null,Y=null,k=0,fe=null){fe===null&&(k!==0?(Ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=k,k=0):fe=0);let Ce,Fe,Le,qe,Ke,He,ut,Tt,Nt,Rt=R.isCompressedTexture?R.mipmaps[fe]:R.image;if(X!==null)Ce=X.max.x-X.min.x,Fe=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,qe=X.min.x,Ke=X.min.y,He=X.isBox3?X.min.z:0;else{let $n=Math.pow(2,-k);Ce=Math.floor(Rt.width*$n),Fe=Math.floor(Rt.height*$n),R.isDataArrayTexture?Le=Rt.depth:R.isData3DTexture?Le=Math.floor(Rt.depth*$n):Le=1,qe=0,Ke=0,He=0}Y!==null?(ut=Y.x,Tt=Y.y,Nt=Y.z):(ut=0,Tt=0,Nt=0);let Et=ke.convert(z.format),Ge=ke.convert(z.type),It;z.isData3DTexture?(xe.setTexture3D(z,0),It=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(xe.setTexture2DArray(z,0),It=L.TEXTURE_2D_ARRAY):(xe.setTexture2D(z,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let gt=L.getParameter(L.UNPACK_ROW_LENGTH),Ln=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Xs=L.getParameter(L.UNPACK_SKIP_PIXELS),Un=L.getParameter(L.UNPACK_SKIP_ROWS),So=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He);let Pt=R.isDataArrayTexture||R.isData3DTexture,Jn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let $n=ce.get(R),mn=ce.get(z),bn=ce.get($n.__renderTarget),_d=ce.get(mn.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,bn.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,_d.__webglFramebuffer);for(let Hr=0;Hr<Le;Hr++)Pt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,k,He+Hr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(z).__webglTexture,fe,Nt+Hr)),L.blitFramebuffer(qe,Ke,Ce,Fe,ut,Tt,Ce,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||ce.has(R)){let $n=ce.get(R),mn=ce.get(z);j.bindFramebuffer(L.READ_FRAMEBUFFER,j_),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Q_);for(let bn=0;bn<Le;bn++)Pt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$n.__webglTexture,k,He+bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$n.__webglTexture,k),Jn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,fe,Nt+bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,fe),k!==0?L.blitFramebuffer(qe,Ke,Ce,Fe,ut,Tt,Ce,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Jn?L.copyTexSubImage3D(It,fe,ut,Tt,Nt+bn,qe,Ke,Ce,Fe):L.copyTexSubImage2D(It,fe,ut,Tt,qe,Ke,Ce,Fe);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(It,fe,ut,Tt,Nt,Ce,Fe,Le,Et,Ge,Rt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(It,fe,ut,Tt,Nt,Ce,Fe,Le,Et,Rt.data):L.texSubImage3D(It,fe,ut,Tt,Nt,Ce,Fe,Le,Et,Ge,Rt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,fe,ut,Tt,Ce,Fe,Et,Ge,Rt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,fe,ut,Tt,Rt.width,Rt.height,Et,Rt.data):L.texSubImage2D(L.TEXTURE_2D,fe,ut,Tt,Ce,Fe,Et,Ge,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ln),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xs),L.pixelStorei(L.UNPACK_SKIP_ROWS,Un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,So),fe===0&&z.generateMipmaps&&L.generateMipmap(It),j.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,j.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var J=(r=0,e=0,t=0)=>new D(r,e,t),{sin:F,cos:q,PI:ht,exp:ir,pow:Di,min:At,max:We,sqrt:rx,abs:Rn}=Math,Xe=ht*2,Wt=r=>At(1,We(0,r)),de=(r,e,t)=>r+(e-r)*t,Ve=r=>Wt(r)**2*(3-2*Wt(r)),St=(r,e)=>1-ir(-r*e);var Gn=ht/180,Fm=.36;function Rs(r,e,t){let n=r-e;return Ve(1-Math.abs(n-Math.round(n))/t)}var T2=[-5,-4,-2,1],E2=[11,14,17,19],A2=[16,19,22,25],C2=[0,3.8,5.4,4.2],R2=[9.5,4.7,-.4,-9],sx=[1.1,0,5,11];function ax(r,e,t,n,i){let s=new le.Quaternion,a=e+4,o=sx.map((y,x)=>{let w=a+3*x,S=r[w+1].position.clone().normalize();return{joint:w,rest:r[w].position.clone(),hinge:S.cross(i).normalize(),root:0,middle:0,tip:0,spread:0}}),l=r[e+2].position.clone().normalize(),c=J().crossVectors(i,n),u=J().crossVectors(l,i.clone().addScaledVector(c,-.84)).normalize(),h=J().crossVectors(n,i).multiplyScalar(t),f=!1,d=0,m=0,v=0,g=0,p={bend:0,roll:0,drift:0};function _(y,x,w,S){return f?de(y,x,St(w,S)):x}return function(x,w,S,A,C){var ie,Ae;let M=x.swim,b=x.cycle+(t<0?.5:0),I=de(Rs(x.cycle,.18,.2),Rs(b,.1,.16),x.cross),U=de(Rs(x.cycle,.63,.21),Rs(b,.65,.24),x.cross),O=de(Rs(x.cycle,.86,.2),Rs(b,.9,.19),x.cross),B=M*Ve((C-.1)/.77),G=1-M,V=G*(.48+.27*F(A-.6)+.14*F(w*1.17+t)),Q=t>0?w-((ie=x.bubbleAt)!=null?ie:-10):10,W=Ve(Q/.18)*Ve((Fm-Q)/.15),ne=Ve((Q-.21)/.18)*Ve((1.13-Q)/.54),_e=I2(w-((Ae=x.callStart)!=null?Ae:-10)-(t<0?.13:0),.48,1.75),Se=M*(1-x.cross)*Rs(x.cycle,.79,.29),Ie=Math.max(ne,.76*_e)*(1-.84*Se),$e=M*U+V,at=Wt(.87*B+.55*$e+W)*(1-Ie),et=Wt(M*(.87*I+.47*U+.24*O)+G*.88-.72*V+Ie-.42*B-W),$=1+.47*Wt((x.pace-2.85)/3.6);d=_(d,at,19*$,S);for(let ye=0;ye<4;ye++){let me=o[ye],tt=-sx[ye]*d*Gn,dt=s.setFromAxisAngle(n,tt);r[me.joint].position.copy(me.rest).applyQuaternion(dt);let L=(.72+.065*ye)*$e,ae=G*F(A-ye*.53+.75)*(2+ye*.57),te=T2[ye]+B*E2[ye]+A2[ye]*L+ae-3.4*M*O,ee=2+ye+(11+1.6*ye)*B+(24+2.1*ye)*L+ae,j=$*(1+.5*(W+ne))/(.032+ye*.015);me.root=_(me.root,de(de(te,20+4.8*ye,W),-11+1.6*ye,Ie),j,S),me.middle=_(me.middle,Math.max(0,de(ee,39+3*ye,W))*(1-Ie),j*.75,S),me.tip=_(me.tip,.52*me.middle+1.8*at,27*$,S),me.spread=_(me.spread,de(C2[ye],R2[ye],et),j,S),r[me.joint].quaternion.copy(dt).multiply(s.setFromAxisAngle(i,t*Gn*me.spread)).multiply(s.setFromAxisAngle(me.hinge,Gn*me.root)),r[me.joint+1].quaternion.setFromAxisAngle(me.hinge,Gn*me.middle),r[me.joint+2].quaternion.setFromAxisAngle(me.hinge,Gn*me.tip)}return v=_(v,20+6*at-16*et-6*Ie,17*$,S),m=_(m,de(2+9*at+10*$e,18,W)-6*Ie,14*$,S),g=_(g,.65*m+3*at,13*$,S),r[e+1].quaternion.setFromAxisAngle(i,-t*Gn*v).multiply(s.setFromAxisAngle(h,Gn*(m*.54-3))).multiply(s.setFromAxisAngle(l,t*Gn*(5+13*at))),r[e+2].quaternion.setFromAxisAngle(u,Gn*m),r[e+3].quaternion.setFromAxisAngle(u,Gn*g),p.bend=_(p.bend,Gn*(4*V+3*U*M+7*W-9*Ie),14,S),p.roll=_(p.roll,Gn*(6*V+5*M*(I-O)-11*Ie),12,S),p.drift=_(p.drift,Gn*(2*M*(O-I)+4*Ie),15,S),f=!0,p}}function I2(r,e,t){return Ve(r/e)*Ve((t-r)/(t-e))}var Wn=Uint8Array,oo=Uint16Array,P2=Int32Array,ox=new Wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lx=new Wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),D2=new Wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cx=function(r,e){for(var t=new oo(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new P2(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},hx=cx(ox,2),ux=hx.b,L2=hx.r;ux[28]=258,L2[258]=28;var fx=cx(lx,0),U2=fx.b,ME=fx.r,Bm=new oo(32768);for(_t=0;_t<32768;++_t)rr=(_t&43690)>>1|(_t&21845)<<1,rr=(rr&52428)>>2|(rr&13107)<<2,rr=(rr&61680)>>4|(rr&3855)<<4,Bm[_t]=((rr&65280)>>8|(rr&255)<<8)>>1;var rr,_t,Jc=(function(r,e,t){for(var n=r.length,i=0,s=new oo(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new oo(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new oo(1<<e);var l=15-e;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],u=e-r[i],h=a[r[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[Bm[h]>>l]=c}else for(o=new oo(n),i=0;i<n;++i)r[i]&&(o[i]=Bm[a[r[i]-1]++]>>15-r[i]);return o}),$c=new Wn(288);for(_t=0;_t<144;++_t)$c[_t]=8;var _t;for(_t=144;_t<256;++_t)$c[_t]=9;var _t;for(_t=256;_t<280;++_t)$c[_t]=7;var _t;for(_t=280;_t<288;++_t)$c[_t]=8;var _t,dx=new Wn(32);for(_t=0;_t<32;++_t)dx[_t]=5;var _t;var F2=Jc($c,9,1);var N2=Jc(dx,5,1),Nm=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},xi=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Om=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},O2=function(r){return(r+7)/8|0},B2=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new Wn(r.subarray(e,t))};var z2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_i=function(r,e,t){var n=new Error(e||z2[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,_i),!t)throw n;return n},k2=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new Wn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Wn(i*3));var c=function(tt){var dt=t.length;if(tt>dt){var L=new Wn(Math.max(dt*2,tt));L.set(t),t=L}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n,p=i*8;do{if(!d){u=xi(r,h,1);var _=xi(r,h+1,3);if(h+=3,_)if(_==1)d=F2,m=N2,v=9,g=5;else if(_==2){var S=xi(r,h,31)+257,A=xi(r,h+10,15)+4,C=S+xi(r,h+5,31)+1;h+=14;for(var M=new Wn(C),b=new Wn(19),I=0;I<A;++I)b[D2[I]]=xi(r,h+I*3,7);h+=A*3;for(var U=Nm(b),O=(1<<U)-1,B=Jc(b,U,1),I=0;I<C;){var G=B[xi(r,h,O)];h+=G&15;var y=G>>4;if(y<16)M[I++]=y;else{var V=0,Q=0;for(y==16?(Q=3+xi(r,h,3),h+=2,V=M[I-1]):y==17?(Q=3+xi(r,h,7),h+=3):y==18&&(Q=11+xi(r,h,127),h+=7);Q--;)M[I++]=V}}var W=M.subarray(0,S),ne=M.subarray(S);v=Nm(W),g=Nm(ne),d=Jc(W,v,1),m=Jc(ne,g,1)}else _i(1);else{var y=O2(h)+4,x=r[y-4]|r[y-3]<<8,w=y+x;if(w>i){l&&_i(0);break}o&&c(f+x),t.set(r.subarray(y,w),f),e.b=f+=x,e.p=h=w*8,e.f=u;continue}if(h>p){l&&_i(0);break}}o&&c(f+131072);for(var _e=(1<<v)-1,Se=(1<<g)-1,Ie=h;;Ie=h){var V=d[Om(r,h)&_e],$e=V>>4;if(h+=V&15,h>p){l&&_i(0);break}if(V||_i(2),$e<256)t[f++]=$e;else if($e==256){Ie=h,d=null;break}else{var at=$e-254;if($e>264){var I=$e-257,et=ox[I];at=xi(r,h,(1<<et)-1)+ux[I],h+=et}var $=m[Om(r,h)&Se],ie=$>>4;$||_i(3),h+=$&15;var ne=U2[ie];if(ie>3){var et=lx[ie];ne+=Om(r,h)&(1<<et)-1,h+=et}if(h>p){l&&_i(0);break}o&&c(f+131072);var Ae=f+at;if(f<ne){var ye=s-ne,me=Math.min(ne,Ae);for(ye+f<0&&_i(3);f<me;++f)t[f]=n[ye+f]}for(;f<Ae;++f)t[f]=t[f-ne]}}e.l=d,e.p=Ie,e.b=f,e.f=u,d&&(u=1,e.m=v,e.d=m,e.n=g)}while(!u);return f!=t.length&&a?B2(t,0,f):t.subarray(0,f)};var V2=new Wn(0);var H2=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&_i(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},G2=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function px(r,e){var t=H2(r);return t+8>r.length&&_i(6,"invalid gzip data"),k2(r.subarray(t,-8),{i:2},e&&e.out||new Wn(G2(r)),e&&e.dictionary)}var W2=typeof TextDecoder!="undefined"&&new TextDecoder,X2=0;try{W2.decode(V2,{stream:!0}),X2=1}catch{}async function zm(r){if(typeof DecompressionStream=="function")try{let e=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}catch{}return px(r)}async function mx(r){let e=new DataView(r.buffer,r.byteOffset,8);if(e.getUint32(0)!==1464226609)throw Error("DATA");let t=8+e.getUint32(4,!0),n=await zm(r.subarray(8,t)),i=4+new DataView(n.buffer,n.byteOffset,4).getUint32(0,!0),{verts:s,indices:a,images:o,mats:l,bones:c,morph:u}=JSON.parse(new TextDecoder().decode(n.subarray(4,i)));if(i+s*25+a*3!==n.length)throw Error("DATA");function h(y,x,w,S=y.BYTES_PER_ELEMENT){let A=x*w,C=new y(A);for(let M=0;M<w;M++){let b=0;for(let I=M;I<A;I+=w){let U=n[i];S>=2&&(U|=n[i+A]<<8),S>=3&&(U|=n[i+2*A]<<16),b+=U>>>1^-(U&1),C[I]=b,i++}}return i+=(S-1)*A,C}let f=h(Int16Array,s,3),d=h(Int8Array,s,3),m=h(Uint16Array,s,2),v=new Uint16Array(n.slice(i,i+s*8).buffer);i+=s*8;let g=n.slice(i,i+s*4);i+=s*4;let p=h(Uint32Array,a,1,3),_=o.map(y=>{let x=t;return t+=y,r.subarray(x,t)});if(t!==r.length)throw Error("DATA");return{geo:{pos:f,norm:d,uv:m,ind:v,w:g,ix:p,mats:l,bones:c,morph:u},images:_}}async function km(r,e,t,n,i,s,a,o="force-cache"){var h,f;let l=new AbortController,c=()=>l.abort();if(i.aborted)throw Error("STOP");i.addEventListener("abort",c);let u=setTimeout(c,a);try{let d=await fetch(r,{signal:l.signal,cache:n?"reload":o,referrerPolicy:"no-referrer",credentials:"same-origin"});if(!d.ok)throw Error(d.status===404?"MISSING":"NET");let m;if((h=d.body)!=null&&h.getReader){let v=d.body.getReader();m=new Uint8Array(e);let g=0;for(;;){let{done:p,value:_}=await v.read();if(p)break;if(g+_.length>e)throw Error("DATA");m.set(_,g),g+=_.length,clearTimeout(u),u=setTimeout(c,a),s(g)}if(g!==e)throw Error("DATA")}else{if(m=new Uint8Array(await d.arrayBuffer()),m.length!==e)throw Error("DATA");s(m.length)}if((f=globalThis.crypto)!=null&&f.subtle){let v=new Uint8Array(await crypto.subtle.digest("SHA-256",m));if(Array.from(v.subarray(0,t.length/2),p=>p.toString(16).padStart(2,"0")).join("")!==t)throw Error("DATA")}return m}catch(d){throw l.abort(),d}finally{clearTimeout(u),i.removeEventListener("abort",c)}}async function gx(r,e,t,n=12e3){let i=[],s=0;for(let f of r)i.push(s),s+=f.size;let a=new Uint8Array(s),o=new Array(r.length).fill(0),l=new AbortController,c=()=>l.abort();if(e.aborted)throw Error("STOP");e.addEventListener("abort",c);let u=0;async function h(){for(;u<r.length&&!l.signal.aborted;){let g=function(p,_=!1){o[f]=Math.max(o[f],p),t(o.reduce((y,x)=>y+x,0)/s,_)},f=u++,{url:d,hash:m,size:v}=r[f];for(let p=0;;p++)try{let _=p===2?d:d+"?v="+m,y=await km(_,v,m,!!p,l.signal,g,n);a.set(y,i[f]);break}catch(_){if(l.signal.aborted||p>=2||_.message==="MISSING")throw _;g(0,!0),await new Promise(y=>setTimeout(y,350*(p+1)))}}}try{if(await Promise.all(Array.from({length:Math.min(3,r.length)},h)),e.aborted)throw Error("STOP");return a}finally{c(),e.removeEventListener("abort",c)}}async function Vm(r,e,t,n,i){let s=await km(r,e,t,!1,n,a=>i(a/e),9e3);return JSON.parse(new TextDecoder().decode(s))}function vx({url:r,hash:e},t){var i;let n=[r];if(t==="arkturra.github.io"&&((i=globalThis.crypto)!=null&&i.subtle)&&e==="d0227ee32c1c3020fd684fba847a0d6ebde06ed8db7c487dcb19493078c8a8eb"){let s="abe548b9b098e38b4a6981d28ded6945f229048f",a=r.slice(1);n.push("https://raw.githubusercontent.com/Arkturra/whalefall-starsea/"+s+a,"https://cdn.jsdelivr.net/gh/Arkturra/whalefall-starsea@"+s+a)}return n}function xx({size:r,hash:e},t,n,i,s=2400){return new Promise((a,o)=>{let l=new AbortController,c=0,u=0,h=new Array(t.length).fill(0),f=[];function d(g,p){if(!l.signal.aborted){for(let _ of f)clearTimeout(_);n.removeEventListener("abort",m),l.abort(),g?o(g):a(p)}}let m=()=>d(Error("STOP"));if(n.aborted)return m();n.addEventListener("abort",m);function v(){if(c>=t.length||l.signal.aborted)return;let g=c++,p=t[g];u++;let _=y=>{h[g]=y/r,i(Math.max(...h),c>1)};_(0),km(p,r,e,!1,l.signal,_,11e3).then(y=>d(null,y),y=>{u--,h[g]=0,!l.signal.aborted&&(c<t.length&&(!u||g===c-1)?v():u||d(y))})}for(let[g,p]of[[1,.2],[2.5,.6],[4.5,.93],[6,1]])f.push(setTimeout(()=>{Math.max(...h)<p&&v()},s*g));v()})}var lo=window.dive,Is=(r,e)=>new Promise(t=>{lo.stage(r,e),requestAnimationFrame(()=>setTimeout(t,0))});async function q2(){var f;let r=document.getElementById("model");if(r){let d=JSON.parse(r.textContent);return r.remove(),d}if(location.protocol==="file:")throw Error("FILE");let e=new AbortController,t=()=>e.abort();document.addEventListener("stoptide",t);let n=20,i,s;function a(d,m="\u6B63\u5728\u8F7D\u5165\u9CB8\u9C7C\u5973\u5B69"){n=Math.max(n,20+Math.floor(34*d)),e.signal.aborted||lo.stage(m,n)}let o=new Promise(d=>{s=d}),l=Lt&&globalThis.crypto&&globalThis.crypto.subtle?Lt:vx(Dt,location.hostname);function c(){clearTimeout(i),i=setTimeout(s,l.length>1?8500:3800)}async function u(){c();try{let d=await xx(Dt,l,e.signal,(m,v)=>{c(),a(m,v?"\u6B63\u5728\u901A\u8FC7\u5907\u7528\u7EBF\u8DEF\u8F7D\u5165":"\u6B63\u5728\u8F7D\u5165\u9CB8\u9C7C\u5973\u5B69")});return clearTimeout(i),await mx(d)}catch(d){throw s(),d}}async function h(){if(await o,e.signal.aborted)throw Error("STOP");a(0,"\u6B63\u5728\u5207\u6362\u5907\u7528\u6A21\u578B\u6587\u4EF6");try{return await Vm("./assets/asset.json?v=7be53327d461",5415455,"7be53327d461",e.signal,d=>a(d,"\u6B63\u5728\u8F7D\u5165\u5B8C\u6574\u6A21\u578B"))}catch{if(e.signal.aborted)throw Error("STOP")}try{let d=await gx(Ot,e.signal,(m,v)=>a(m,v?"\u6B63\u5728\u91CD\u8FDE\uFF0C\u4FDD\u7559\u5DF2\u8F7D\u5165\u7684\u90E8\u5206":"\u6B63\u5728\u5206\u6BB5\u8F7D\u5165\u6A21\u578B"),6e3);return await yx(d)}catch{if(e.signal.aborted)throw Error("STOP")}return Vm("./assets/asset.json",5415455,"7be53327d461",e.signal,d=>a(d))}try{return await Promise.any([u(),h()])}catch(d){if(lo.stopped)return;throw Error((f=d.errors)!=null&&f.some(m=>m.message==="DATA")?"DATA":"NET")}finally{clearTimeout(i),t(),document.removeEventListener("stoptide",t)}}async function Y2(r){let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return yx(t)}async function yx(r){return JSON.parse(new TextDecoder().decode(await zm(r)))}async function Z2(r){if(typeof r=="string")return _x(r);let e=URL.createObjectURL(new Blob([r],{type:"image/webp"}));try{return await _x(e)}finally{URL.revokeObjectURL(e)}}function _x(r){return new Promise((e,t)=>{let n=new Image,i=setTimeout(()=>t(Error("IMAGE")),18e3);n.onload=()=>{clearTimeout(i),e(n)},n.onerror=()=>{clearTimeout(i),t(Error("IMAGE"))},n.decoding="async",n.src=r})}async function Mx(){var a,o;await Is("\u6B63\u5728\u8F7D\u5165\u9CB8\u9C7C\u5973\u5B69",20);let r=await q2();if(lo.stopped)return;if(!(r!=null&&r.data)&&!(r!=null&&r.geo)||!((a=r.images)!=null&&a.length))throw Error("DATA");await Is("\u6B63\u5728\u5C55\u5F00\u89D2\u8272\u6A21\u578B",57);let e;try{e=(o=r.geo)!=null?o:await Y2(r.data)}catch{throw Error("DATA")}r.data=null,await Is("\u6B63\u5728\u7ED8\u5236\u8863\u88D9\u4E0E\u53D1\u4E1D",64);let t=0,n=0,i=r.images;async function s(){for(;t<i.length&&!lo.stopped;){let l=t++;i[l]=await Z2(i[l]),lo.stage("\u6B63\u5728\u7ED8\u5236\u8863\u88D9\u4E0E\u53D1\u4E1D",64+Math.round(++n*15/i.length))}}return await Promise.all(Array.from({length:2},s)),await Is("\u6B63\u5728\u5524\u9192\u6CF3\u59FF",80),{geo:e,textures:i}}var bx=123456,Qe=(r=0,e=1)=>de(r,e,(bx=Math.imul(1664525,bx)+1013904223>>>0)/4294967296);var jc=r=>new le.Color("#"+r).convertLinearToSRGB(),wt=r=>({value:r}),on=new le.Scene,mt=new le.PerspectiveCamera(35,1,.04,120),Pn=document.querySelector("#ocean"),Cx=window.dive,sr=Cx.gl,Mn=new le.WebGLRenderer({canvas:Pn,context:sr,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});Mn.autoClear=!1;Mn.info.autoReset=!1;Mn.debug.onShaderError=(r,e,t,n)=>{console.error(sr.getProgramInfoLog(e),sr.getShaderInfoLog(t),sr.getShaderInfoLog(n)),Cx.fail("\u663E\u5361\u672A\u80FD\u7F16\u8BD1\u6C34\u4E0B\u5149\u5F71","SHADER")};var Rx=!!sr.getExtension("EXT_color_buffer_float"),Ix=5,Ff=!1,Xm=Mn.info.render,co={},qm=new le.Vector2,E={time:0,depth:.27,toDepth:.27,mode:3,view:0,call:0,callStart:-99,bubbleAt:-10,aspect:1,focus:J(),hand:J(),eye:J(),hero:J(),tip:J(),tail:J(),flow:J(),stir:J(),aim:null,spin:0,speed:0,turn:0,swim:0};Object.assign(E,{travel:J(),delta:J(),forward:J(0,0,-1),right:J(1,0,0),hands:[E.hand,J()],feet:[J(),J()],nav:!1,auto:!0,intro:3.5,blend:0,pace:0,cycle:0,beat:0,stride:0,pitch:0,bank:0,heading:0,height:0,trip:0,style:0,zone:0,cross:0,stars:0,starTarget:0,resetWhale:!0});var Gm=new Uint8Array(512*512*4);for(let r=0;r<Gm.length;r++)Gm[r]=Qe(0,256);var Ps=new le.DataTexture(Gm,512,512,le.RGBAFormat);Ps.wrapS=Ps.wrapT=le.RepeatWrapping;Ps.magFilter=le.LinearFilter;Ps.minFilter=le.LinearMipmapLinearFilter;Ps.generateMipmaps=!0;Ps.needsUpdate=!0;var Xn={cosmos:wt(0),tm:wt(0),sea:wt(Ps),res:wt(new le.Vector2),depth:wt(.27),song:wt(0),age:wt(99),night:wt(1)},J2=[["041536","083875","10bfc9","43ffeb","17669b"],["041c28","075550","69dfae","b0ff99","166e62"],["111c3e","145674","deb985","ffe994","35668a"],["100933","163373","1581bc","ff94de","3e5a9b"],["040514","191044","723cb4","ffb7ef","373672"]].map(r=>r.map(jc)),Px=["abyss","ocean","sky","glint","sun","bio","mist"],Dx=[["082045","096496","6bcfe0","fff7ba","ffda8a","8cfdff","287da9"],["042052","026a99","19e1e4","e3ffff","8affe6","38fff6","107ca4"],["160e42","663579","fc8b72","ffe4a7","ff9d4e","ff91ce","784387"],["020923","062762","057fb0","86fcff","4cd6ff","4bfffc","0c4a85"]].map(r=>r.map(jc));Px.forEach((r,e)=>Xn[r]=wt(Dx[3][e].clone()));var Sx=`
uniform sampler2D sea;
uniform float cosmos,tm,depth,song,age,night;
uniform vec3 abyss,ocean,sky,glint,sun,bio,mist;
uniform vec2 res;
const float PI=3.14159265;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float curve(float l,float h,float x){float t=sat((x-l)/(h-l));return t*t*(3.-2.*t);}
float noise2(vec2 p){
 vec2 f=fract(p);return texture2D(sea,(floor(p)+f*f*(3.-2.*f)+.5)/512.).x;
}
mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float fb(vec2 q){mat2 m=mat2(1.68,1.21,-1.21,1.68);return noise2(q)*.5+noise2(m*q)*.27+noise2(m*m*q)*.15+noise2(m*m*m*q)*.08;}
float water(vec3 p){
 vec2 v=(p.xz+.52*p.y*vec2(.52,1.)+.17*p.xy)*3.6;
 vec2 u=v+vec2(.42*tm,-.19*tm);
 vec2 a=vec2(noise2(u*.75),noise2(v*.8-.19*tm))*1.9;
 v+=a;
 float z=noise2(v+tm*.27)+.57*noise2(v*2.-tm*.23)-.82;
 return .66*exp(-abs(z)*15.)+.34*exp(-abs(noise2(v*1.2-.21*tm)-.5)*20.);
}
vec3 fogSea(vec3 col,vec3 pt,float d){
 vec3 f=mix(abyss,mist,curve(-5.,3.,pt.y)*.89+.04);
 return mix(col,f,1.-exp(-max(0.,d)*(.054+.029*depth)));
}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`;function Qt(r,e,t={},n={}){return new le.ShaderMaterial({defines:Rx?{}:{SDR:1},forceSinglePass:!0,uniforms:{...Xn,...n},vertexShader:Sx+r,fragmentShader:Sx+e,...t})}var Qc={blending:le.AdditiveBlending,transparent:!0,depthWrite:!1},In=(r,e,t,n)=>r.setAttribute(e,new le.Float32BufferAttribute(t,n));function qn(r,e,t=on){let n=new le.Mesh(r,e);return t.add(n),n}function Li(r,e,t,n=!1){let i=new le.BufferGeometry,s=[],a=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=r;c++){let u=c/r,h=l/e,f=l*(r+1)+c;s.push(...t(u,h,c,l)),a.push(u,h),c<r&&l<e&&o.push(f,f+1,f+r+1,f+1,f+r+2,f+r+1)}if(In(i,"position",s,3),In(i,"uv",a,2),i.setIndex(o),i.computeVertexNormals(),n){let l=i.attributes.normal;for(let c=0;c<=e;c++){let u=c*(r+1),h=J().fromBufferAttribute(l,u).add(J().fromBufferAttribute(l,u+r)).normalize();l.setXYZ(u,...h),l.setXYZ(u+r,...h)}}return i}var Lx="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",Ux=qn(new le.PlaneGeometry(2,2),Qt("varying vec3 ray;void main(){ray=vec3(vec4(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.,0.)*viewMatrix);gl_Position=vec4(position.xy,1.,1.);}",`
varying vec3 ray;
float specks(vec2 q,float threshold,float size){
 vec2 g=floor(q),uv=fract(q)-.5;
 float k=hash(g);vec2 loc=uv-.67*(vec2(hash(g+7.),hash(g+.43))-.5);
 float blink=.67+.33*sin(638.*k+tm*1.7);
 return curve(threshold,1.,k)*blink*(exp(-dot(loc,loc)*size)+.038*exp(-dot(loc,loc)*18.));
}
vec3 celestial(vec3 d,float x,float y){
 vec2 p=vec2(x,asin(clamp(d.y,-1.,1.)));
 float arc=sin(x*2.+.49)*.24+.04+.046*cos(x*5.0+.24);
 vec2 b=vec2(x,p.y-arc);
 vec2 q=b*vec2(3.2,4.7)+.017*tm;
 float grain=fb(q*1.1+fb(q*.8)*1.56);
 float haze=fb(q*3.48+grain*2.1);
 float dust=fb(q*14.+haze*2.);
 float river=exp(-abs(b.y-.11*(grain-.46))*5.4);
 float plume=pow(sat((grain*.59+haze*.32+dust*.22-.29)*1.64),2.17);
 vec3 cloud=mix(vec3(.13,.39,.99),vec3(.72,.18,.66),.55+.45*sin(x*4.6+grain*4.1+tm*.055));
 vec3 field=vec3(.007,.013,.083)+vec3(.024,.025,.13)*grain+cloud*(plume+.15)*river*1.94;
 field+=vec3(.73,.88,1.)*pow(river,1.91)*plume*.82;
 field+=vec3(.14,.085,.32)*exp(-abs(y+.33+.06*sin(x*4.))*7.)*grain;
 vec2 stars=p+vec2(.0018*tm,0.);
 float s=specks(stars*210.,.69,196.)+specks(stars*398.,.76,85.)*.47;
 field+=vec3(.65,.84,1.)*s*(.41+river*2.8);
 field+=vec3(1.,.83,.6)*specks(stars*91.,.943,76.)*2.34;
 field+=vec3(.29,.64,1.)*specks(stars*49.,.954,163.)*1.39;
 // Warm sliver of a moon, separated from the cold galactic dust.
 vec3 m=normalize(vec3(-.94,.228,-.40));
 float rad=distance(d,m),inside=distance(d,normalize(m+vec3(.021,.032,-.046)));
 float disk=curve(.092,.09,rad);
 vec3 lunar=vec3(1.,.846,.61);
 field=mix(field,vec3(.136,.116,.266)+vec3(.08,.09,.15)*haze,disk);
 field+=lunar*(1.79*disk*curve(.09,.094,inside)+.235*exp(-10.*abs(rad-.09))+.19*exp(-28.*abs(rad-.09)));
 return field;
}
void main(){
 vec3 r=normalize(ray);
 float y=r.y+.02-depth*.073;
 float x=atan(r.x,-r.z);
 float lift=curve(-.35,.35,y);
 float s=.74*sin(2.28*x+.108);
 float shaft=atan(s+.11*sin(tm*.36+x*2.7),.618-y);
 float fall=exp(-s*s*2.55);
 vec2 clouds=vec2(x,y)*6.+vec2(.022*tm,0.);
 float vapor=fb(clouds+2.*fb(clouds*.55));
 float bell=exp(-2.7*length(vec2(s,(y-.31)*1.26)));
 vec3 col=mix(abyss,ocean,lift);
 col=mix(col,sky,sat((.37*lift+.45*fall+.21*vapor)*lift-.1)*(.98-.38*depth));
 col+=sky*.21*bell;
 col*=.56+.67*vapor;
 float df=.457-y;
 float u=s/max(.035,df);
 float a=atan(s,df);
 float f=fb(vec2(14.*a,tm*.086));
 float lines=noise2(vec2(a*94.+.7*f,tm*.151));
 float rays=pow(f,3.)*1.35+sq(lines)*.096+.035*noise2(vec2(a*320.,tm*.13));
 float volume=curve(-.49,.42,y)*fall;
 col+=mix(sun,glint,.37)*rays*volume*(.44+.30*fall);
 col+=mix(sun,glint,.33)*.097*pow(noise2(vec2(shaft*86.,tm*.25)),2.)*volume;
 col+=glint*.4*exp(-9.*length(vec2(s*.66,(y-.345))));
 // Underside of the surface, compressed to the horizon
 vec2 surf=r.xz/max(.012,y)*vec2(2.7,5.)+cameraPosition.xz*.14;
 vec2 q=surf+vec2(.24,-.2)*tm;
 float n=fb(q+fb(surf*1.4+tm*.2)*1.8);
 float chop=fb(surf*3.4+n*3.-tm*.37);
 float w=n+.52*chop;
 float refl=curve(.193,.338,y+.036*(w-.71))*curve(.0,.23,y);
 float spec=curve(.84,.99,w)*1.3+curve(.63,.95,chop)*.54;
 col=mix(col,col*(.30+.66*w)+mix(sky,glint,.65)*(spec+.18*w)*(.52+fall),refl*(1.-depth*.82));
 col+=glint*exp(-sq(s*4.1))*refl*(.31+spec)*.85;
 // Slowly folded curtains become visible in the deeper layers of the night sea
 float fade=curve(.22,.95,depth);
 col*=1.-fade*.44;
 float fold=x+.032*sin(x*18.+.31*tm)+.08*sin(x*5.2-.21*tm);
 float flow=.037*sin(fold*17.+tm*.43)+.039*sin(fold*8.-tm*.23);
 float band=y-.04-flow-.13*sin(5.*x+.49);
 float shade=noise2(vec2(fold*19.,tm*.11))*.55+noise2(vec2(fold*73.,tm*.24))*.35+noise2(vec2(fold*311.,tm*.042))*.1;
 float aurora=exp(-abs(band)*12.)*curve(-.045,.033,band)*shade;
 vec3 accents=mix(vec3(.35,.11,.96),vec3(.02,1.,.72),.5+.5*sin(fold*11.));
 col+=accents*night*(.26+.83*fade)*aurora;
 col+=vec3(.06,.008,.146)*night*exp(-abs(y+.087+flow*.9)*7.)*(.4+shade);
 // Distant suspended pinpoints
 vec2 stars=vec2(x,y)*168.;
 float spark=hash(floor(stars));
 col+=glint*curve(.975,1.,spark)*exp(-dot(fract(stars)-.5,fract(stars)-.5)*70.)*(.53+.38*sin(tm+spark*580.))*(.13+night*1.13);
 if(cosmos>.002)col=mix(col,celestial(r,x,y)+accents*.21*aurora,cosmos);
 col+=song*.12*bio*bell;
 gl_FragColor=vec4(col,1.);
}`,{depthWrite:!1,depthTest:!1}));Ux.frustumCulled=!1;Ux.renderOrder=-1e4;var Wm=()=>new le.WebGLRenderTarget(2,2,{type:Rx?le.HalfFloatType:le.UnsignedByteType,depthBuffer:!1}),Dr=Wm();Dr.depthBuffer=!0;var Nf=Array.from({length:Ix},()=>[Wm(),Wm()]),Kc=new le.Mesh(new le.PlaneGeometry(2,2)),wx=new le.OrthographicCamera(-1,1,1,-1,0,1);Kc.frustumCulled=!1;var Tx=Qt(Lx,`varying vec2 v;uniform vec2 dir;uniform sampler2D tex;uniform bool bright;
void main(){
 vec3 c=texture2D(tex,v).rgb*.227;
 c+=(texture2D(tex,v-dir*1.3846).rgb+texture2D(tex,v+dir*1.3846).rgb)*.3162;
 c+=(texture2D(tex,v-dir*3.2308).rgb+texture2D(tex,v+dir*3.2308).rgb)*.0703;
 // One invalid half-float sample can otherwise spread over the whole bloom pyramid.
 if(any(isnan(c))||any(isinf(c)))c=vec3(0.);
 if(bright){float peak=max(c.r,max(c.g,c.b));
 #ifdef SDR
 c*=curve(.74,1.,peak)*.43;
 #else
 c*=curve(.84,1.43,peak)*.71;
 #endif
 }
 gl_FragColor=vec4(c,1.);
}`,{depthTest:!1},{tex:wt(null),dir:wt(new le.Vector2),bright:wt(!0)}),$2=Qt(Lx,`varying vec2 v;uniform sampler2D orig,b0,b1,b2,b3,b4;
// Directional antialiasing in scene space. Use bounded luminance for the
// edge test, keeping the original HDR values for highlights and bloom.
float luma(vec3 c){return dot(clamp(c,0.,1.),vec3(.299,.587,.114));}
vec3 smoothEdge(vec2 uv,vec3 center){
 vec2 px=1./res;
 float nw=luma(texture2D(orig,uv+px*vec2(-1., 1.)).rgb);
 float ne=luma(texture2D(orig,uv+px*vec2( 1., 1.)).rgb);
 float sw=luma(texture2D(orig,uv+px*vec2(-1.,-1.)).rgb);
 float se=luma(texture2D(orig,uv+px*vec2( 1.,-1.)).rgb);
 float mid=luma(center);
 float lo=min(mid,min(min(nw,ne),min(sw,se)));
 float hi=max(mid,max(max(nw,ne),max(sw,se)));
 float contrast=hi-lo;
 if(contrast<max(.034,hi*.12))return center;
 vec2 tangent=vec2((nw+ne)-(sw+se),(nw+sw)-(ne+se));
 float damp=max(.012,(nw+ne+sw+se)*.027);
 tangent=clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+damp),-5.,5.)*px;
 vec3 inner=.5*(texture2D(orig,uv-tangent/6.).rgb+texture2D(orig,uv+tangent/6.).rgb);
 vec3 outer=.5*inner+.25*(texture2D(orig,uv-.5*tangent).rgb+texture2D(orig,uv+.5*tangent).rgb);
 float y=luma(outer);
 vec3 value=(y<lo||y>hi)?inner:outer;
 // Preserve isolated stars and the fine lines of the iris and fabric.
 float strength=.76*smoothstep(.034,.14,contrast);
 return mix(center,value,strength);
}
void main(){
 vec2 p=v-.5;
 vec3 c=texture2D(orig,v).rgb;
 if(any(isnan(c))||any(isinf(c)))c=texture2D(orig,v+vec2(2.,0.)/res).rgb;
 c=smoothEdge(v,c);
 vec3 bloom=texture2D(b0,v).rgb*.16+texture2D(b1,v).rgb*.21+texture2D(b2,v).rgb*.26+texture2D(b3,v).rgb*.33+texture2D(b4,v).rgb*.49;
 c+=bloom*(1.-min(c*.57,vec3(.8)));
 c=mix(c,1.-.20*exp(-max(c-.8,0.)*5.),step(.8,c));
 c*=1.-.7*dot(p,p)-.12*curve(.27,.51,abs(p.y));
 c+=.011*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);
}`,{depthTest:!1},{orig:wt(Dr.texture),...Object.fromEntries(Nf.map((r,e)=>["b"+e,wt(r[1].texture)]))}),Hm=1;function Of(r=Hm){Hm=r;let e=We(1,innerWidth),t=We(1,innerHeight),n=288e4,i=devicePixelRatio||1,s=At(We(1.22,i),2.25,Math.sqrt(n/(e*t))),a=At(s,We(At(1,i),s*Hm));mt.aspect=E.aspect=e/t,mt.updateProjectionMatrix(),e=We(1,Math.round(e*a)),t=We(1,Math.round(t*a)),!(Xn.res.value.x===e&&Xn.res.value.y===t)&&(Mn.setSize(e,t,!1),Dr.setSize(e,t),Xn.res.value.set(e,t),Nf.forEach(o=>{e=We(1,e>>1),t=We(1,t>>1),o.forEach(l=>l.setSize(e,t))}))}var Ex;Of();addEventListener("resize",()=>{cancelAnimationFrame(Ex),Ex=requestAnimationFrame(()=>Of())});function Fx(r){Xn.tm.value=E.time,Xn.song.value=E.call,Xn.age.value=E.time-E.callStart,Xn.depth.value=E.depth;let e=St(1.35,r);E.stars=de(E.stars,E.starTarget,St(1.31,r)),Xn.cosmos.value=E.stars;let t=J2[E.zone],n=[0,1,2,-1,-1,3,4];Px.forEach((i,s)=>{let a=Dx[E.mode][s].clone();n[s]>=0&&a.lerp(t[n[s]],E.blend*(E.mode===3?.73:.49)),Xn[i].value.lerp(a,e)}),Xn.night.value=de(Xn.night.value,+(E.mode===3),e)}var Ax=0;function K2(){let r=Dr.width*65536+Dr.height;if(!(Ax===r||Ff)){Ax=r;for(let e of[Dr,...Nf.flat()])if(Mn.setRenderTarget(e),sr.checkFramebufferStatus(sr.FRAMEBUFFER)!==sr.FRAMEBUFFER_COMPLETE){Ff=!0,Mn.setRenderTarget(null);break}}}function Nx(){if(Mn.info.reset(),sr.isContextLost())throw Error("GPU");if(K2(),Mn.setRenderTarget(Ff?null:Dr),Mn.clear(),Mn.render(on,mt),Ff)return;let r=Dr;Kc.material=Tx;for(let e=0;e<Ix;e++)for(let t=0;t<2;t++){let n=Nf[e][t],i=Tx.uniforms;i.tex.value=r.texture,i.dir.value.set(t?0:1/n.width,t?1/n.height:0),i.bright.value=e===0&&t===0,Mn.setRenderTarget(n),Mn.render(Kc,wx),r=n}Mn.setRenderTarget(null),Kc.material=$2,Mn.render(Kc,wx)}function zx(r,e){let t=r.bones,n=J(...t[434].pos),i=new le.CatmullRomCurve3(Array.from({length:7},(x,w)=>J(...t[434+w].pos)).concat([J(0,10.24,-7.84),J(0,12.4,-7.99)])),s=48,a=i.getPoints(s*8),o=[0];for(let x=1;x<a.length;x++)o.push(o[x-1]+a[x].distanceTo(a[x-1]));let l=Array.from({length:7},(x,w)=>o[w*s]),c=J(),u=J(),h=J(),f=J(),d=J();function m(x){let w=1/0,S=0,A=0;for(let b=0;b<a.length-1;b++){u.subVectors(a[b+1],a[b]);let I=Wt(d.subVectors(x,a[b]).dot(u)/u.lengthSq()),U=d.addScaledVector(u,-I).lengthSq();U<w&&(w=U,S=b,A=I)}let C=de(o[S],o[S+1],A);S===0&&A===0&&(C=x.clone().sub(n).dot(i.getTangent(0))),i.getTangent((S+A)/(8*s),h),c.set(0,h.z,-h.y),d.copy(x).sub(u.copy(a[S]).lerp(a[S+1],A));let M=d.dot(c);return x.set(x.x,n.y-C,n.z+M),C}for(let x=434;x<=444;x++)f.fromArray(t[x].pos),m(f),t[x].pos=f.toArray();if(t[434].parent=4,!e)return;let{position:v,normal:g,skinIndex:p,skinWeight:_}=e.attributes;function y(x,w,S,A){p.setXYZW(x,w,S,0,0),_.setXYZW(x,1-A,A,0,0)}for(let x=0;x<v.count;x++){let w=p.getX(x);if(_.getY(x)>_.getX(x)&&(w=p.getY(x)),w>=434&&w<=444){f.fromBufferAttribute(v,x);let S=m(f);v.setXYZ(x,f.x,f.y,f.z);let A=g.getY(x),C=g.getZ(x);if(g.setXYZ(x,g.getX(x),-A*h.y-C*h.z,A*h.z-C*h.y),w<=440){let M=0;for(;M<5&&S>l[M+1];)M++;let b=Wt((S-l[M])/(l[M+1]-l[M])),I=M+(b<.5?0:1);I===0?y(x,434,435,0):y(x,433+I,434+I,Ve(.5+(S-l[I])/(I<3?1.48:1.32))),S>l[6]+.68&&y(x,440,440,0)}}else if((w===68||w===69||w===77||w===78)&&v.getY(x)<2.2){let S=w<76?68:77,A=v.getY(x),C=v.getZ(x);y(x,S,S+1,Ve((1.85-A+.14*(C+.3))/1.32))}}}var Ox=J(0,-.59,-.017),Bx=J();function kx(r,e,t,n,i,s,a,o){let l=E.swim,c=r[t+2],u=n*de(.017*F(o),-.02-.044*s,l),h=n*de(.03,.018+.166*s,l),f=de(.267+.112*F(o-.36),.052+.595*i,l);c.rotation.set(f,h,u,"YXZ"),c.position.fromArray(e[t+2].pos).sub(Bx.fromArray(e[t+1].pos)).add(Ox).sub(Bx.copy(Ox).applyQuaternion(c.quaternion));let d=de(.038*q(o-.32),.078*(i-.55)+.038*E.cross*q(a-2.35),l);r[t+5].rotation.x=d,r[t+7].rotation.x=d}function Vx(r,e){let t=[1.077,.752,.379,.228,.158,.095,.029],n=[.86,1.02,.96,.85,.59,.37,.29],i=new le.Quaternion,s=i.clone(),a=new le.Euler,o=[67,76].map(d=>({i:d,k:J(),a:J(),heel:J()})),l=new le.Quaternion,c=J(),u=J(),h=t.map((d,m)=>({angle:d,yaw:0,roll:0,len:m<6?r[435+m].position.length():1.5}));function f(d,m,v){if(d.y>12.38||d.y<2.8)return-1;let g=0;for(let p=6;p<=10;p++)for(let _=0;_<14;_++){let y=m(p,_),x=y.x-d.x,w=y.y-d.y,S=v*v-.63*x*x-w*w;S>0&&(g=We(g,-y.z+Math.sqrt(S)))}return g}return(d,m,v,g)=>{let{fast:p,tipX:_,tipZ:y,drift:x,drag:w}=v;for(let{i:A,k:C,a:M,heel:b}of o)l.copy(r[A].quaternion),C.copy(r[A+1].position).applyQuaternion(l).add(r[A].parent.position).add(r[4].position).add(J(...e[3].pos)),M.copy(r[A+2].position).applyQuaternion(l.multiply(r[A+1].quaternion)).add(C),b.set(0,-1,-.58).applyQuaternion(l.multiply(r[A+2].quaternion)).add(M);i.identity(),c.fromArray(e[434].pos);let S=E.cycle*Xe;for(let A=0;A<=6;A++){let C=h[A],M=A/6,b=S-3.68*M+.28,I=.17*F(1.43*d-M*3.08)+.058*q(2.07*d-M*3.2)+E.swim*((.24+.13*p)*F(b)-.124*F(b*2+.81)),U=t[A]+(.059+.97*M*M)*I-M*(.24*y+.083*p)+.04*(1-E.swim),O=St(14-6*M+p*5,m);C.angle=de(C.angle,U,O),C.roll=de(C.roll,M*(.16*F(1.65*d-3*M)+.23*_+.18*E.bank)+.04*F(S-M*4),O),C.yaw=de(C.yaw,(.06+.94*M)*(.19*F(d*1.53+w*.23-3*M)+.415*de(x,_,M)+.083*F(b)),O);let B=C.angle;for(let G=0;G<4;G++){s.setFromEuler(a.set(B,C.roll,C.yaw,"ZXY")),u.set(0,-C.len,0).applyQuaternion(s).add(c);let V=f(u,g,n[A]+.48);if(A>=4)for(let{k:W,a:ne,heel:_e}of o){let Se=Wt((W.y-u.y+(A===4?.82:1.73))/We(.2,W.y-ne.y)),Ie=-de(W.z,ne.z,Se)+1.54-.18*We(0,Math.abs(u.x-ne.x)-1.3);V=We(V,Ie,A===4?0:-_e.z+1.26)}let Q=V+u.z;if(V<0||Q<=0)break;B=At(1.19,B+At(.31,Q/We(.62,C.len*q(B))))}C.angle=We(C.angle,B),r[434+A].quaternion.copy(i.invert().multiply(s)),i.copy(s),c.copy(u)}for(let A=0;A<2;A++){let C=441+2*A,M=A?-1:1,b=F(S-4.04-M*.125);r[C].rotation.set(.139*b+.062*F(1.52*d),M*(.042+.116*q(S-3.7)),M*(.034+.098*b)),r[C+1].rotation.set(.115*F(S-4.62),M*.1*F(S-4.18),M*.065*b)}}}var Hx=[[85,17,-78,12,0,-6,.1,0],[85,16,-76,11,7,-4,.1,2],[81,15,-69,10,15,2,.12,5],[73,15,-56,13,13,10,.22,7],[62,16,-39,22,3,15,.4,5],[49,19,-23,36,-12,14,.62,1],[36,24,-14,55,-24,10,.78,-4],[26,31,-16,68,-35,7,.83,-8],[17,42,-24,80,-42,4,.8,-9],[15,49,-38,83,-44,-3,.66,-4],[25,53,-54,75,-36,-10,.51,3],[43,49,-68,62,-25,-12,.32,7],[62,40,-77,47,-17,-8,.23,8],[74,30,-81,32,-11,-6,.17,5],[81,22,-81,21,-7,-6,.12,2],[84,18,-80,15,-4,-6,.1,0]],Gx=[[83,17,-64,11,-12,-4,.1,1],[81,18,-50,14,-14,6,.14,4],[74,21,-33,26,-24,14,.41,6],[60,25,-12,46,-33,13,.71,3],[38,31,11,68,-35,6,.85,-3],[9,37,27,76,-26,0,.88,-7],[-22,36,39,64,-10,-8,.82,-9],[-49,27,45,43,4,-13,.65,-6],[-64,15,38,26,2,-11,.42,1],[-58,9,20,30,-18,-3,.27,7],[-36,13,1,46,-45,8,.19,9],[-7,21,-19,58,-59,14,.18,7],[23,24,-38,58,-53,12,.15,2],[49,22,-56,45,-38,6,.19,-3],[68,19,-66,28,-23,0,.16,-4],[80,18,-69,16,-15,-5,.13,-2]],j2=ht/180;function Bf(r,e,t){let n=(e-Math.floor(e))*r.length,i=Math.floor(n),s=n-i,a=1-s,o=r.length;return(r[(i+o-1)%o][t]*a*a*a+r[i][t]*(4-6*s*s+3*s*s*s)+r[(i+1)%o][t]*(4-6*a*a+3*a*a*a)+r[(i+2)%o][t]*s*s*s)/6}function Wx(r,e,t){let n=new le.Euler,i=(d,m,v,g)=>r[d].rotation.set(m,v,g,"XYZ"),s=[];function a(d){let m=13+27*d,v=d?-1:1,g=(b,I)=>J(...e[I].pos).sub(J(...e[b].pos)).normalize(),p=b=>new le.Quaternion().setFromEuler(new le.Euler(0,-v*Math.asin(b.z),v*Math.atan2(b.y,v*b.x),"ZYX")),_=g(m,m+5),y=g(m+5,m+10),x=p(_),w=p(y),S=g(m+10,m+17).multiplyScalar(v),A=g(m+23,m+14).cross(S).normalize(),C=J().crossVectors(S,A),M=new le.Quaternion().setFromRotationMatrix(new le.Matrix4().makeBasis(S,A,C));return{angles:new Float64Array(8),hand:ax(r,m+10,v,S,A.negate()),ready:!1,upper:_,lower:y,U:x,L:w,ui:x.clone().invert(),li:w.clone().invert(),hi:M.invert()}}let o=new le.Quaternion,l=new le.Quaternion,c=new le.Quaternion,u=[.048,.048,.065,.052,.069,.075,.058,.084];function h(d,m,v,g,p){var je;let _=d?-1:1,y=13+27*d,x=y+5,w=y+10,S=(je=s[d])!=null?je:s[d]=a(d),{upper:A,lower:C,U:M,L:b,ui:I,li:U,hi:O,angles:B}=S,G=t.swim,V=t.cross,Q=t.cycle,W=Q+d*.5,ne=p*(d?.24+.12*F(v):.54+.42*q(.92*v)),_e=F(m),Se=q(m-.42),Ie=[de(-42+24*_e,19,ne),de(14+7*Se,18,ne),-13-21*Se,de(35+14*Se,14,ne),-18+12*_e,4+5*Se,.22+.105*_e,3.2*F(m-.4)];if(d===0&&t.time<3.3&&!t.nav){let Me=Ve((v-.74)/2.56);Ie[0]=de(15,Ie[0],Me),Ie[1]=de(13,Ie[1],Me),Ie[3]=de(14,Ie[3],Me),Ie[2]=de(-34,Ie[2],Me)}for(let Me=0;Me<B.length;Me++){let P=Me===4?-.009:Me===5?.006:Me===7?.014:0,T=de(Bf(Hx,Q-P,Me),Bf(Gx,W-P,Me),V),H=de(Ie[Me],T,G)*(Me===6?1:j2),Z=(Me===0?5.25:Me===4?3.32:Me===5||Me===7?1.88:5.9)*g*(1+.53*Wt((t.pace-2.85)/3.6)),oe=(H-B[Me])*St(1/u[Me],g);B[Me]=S.ready?B[Me]+We(-Z,At(Z,oe)):H}S.ready=!0;let[$e,at,et,$,ie,Ae,ye,me]=B,tt=S.hand(t,v,g,m,ye),dt=de(Bf(Hx,Q+.014,0),Bf(Gx,W+.014,0),V),L=de(Ve((Ie[0]+65)/138),Ve((dt+48)/129),G),ae=de(.058+.03*Se,.015+.181*L+.084*F(at),G);i(y-1,.031*G*F(W*Xe),-_*ae,_*(-.053+.317*L));let te=r[y-1].quaternion,ee=et*.47;l.setFromEuler(n.set(ee,-_*at,_*$e,"ZYX")).multiply(I),r[y].quaternion.copy(c.copy(te).invert().multiply(l));for(let Me=0;Me<4;Me++)r[y+1+Me].quaternion.setFromAxisAngle(A,_*(et-ee)*(Me===0?1:Me*.25));o.setFromAxisAngle(f,-_*$),r[x].quaternion.copy(M).multiply(o).multiply(U);for(let Me=0;Me<4;Me++)r[x+1+Me].quaternion.setFromAxisAngle(C,_*(ie+tt.roll)*(Me===0?1:Me*.25));let j=G*(1-ye),ve=me+tt.drift-.031*j*t.bank,ce=Ae+tt.bend+.014*j*(1-t.speed)*F(v*2.4+d),xe=At(1,.286/Math.max(.001,Math.hypot(ve,ce)));r[w].quaternion.copy(b).multiply(o.setFromEuler(n.set(0,-_*ve*xe,-_*ce*xe,"ZYX"))).multiply(O)}let f=J(0,1,0);return h}function Xx(r,e){let t=[],n=[],o=(p,_)=>t[(p+16)%16*14+_];for(let p=0;p<16;p++)for(let _=0;_<14;_++){let y=445+p*14+_,x=J(...e[y].pos),w=_/13,S=J(x.x,0,x.z+.29).normalize();t.push({id:y,rest:x,normal:S,p:x.clone(),v:J(),goal:J(),prev:x.clone(),r:w,w:_===0?0:.4+.6*w,a:p*Xe/16})}function l(p,_,y){if(!p.w&&!_.w)return;let x=y/(p.w+_.w);n.push({a:p.p,b:_.p,r:p.rest.distanceTo(_.rest),wa:x*p.w,wb:x*_.w})}for(let p=0;p<14;p++)for(let _=0;_<16;_++){let y=o(_,p);p&&l(y,o(_,p-1),.81),l(y,o(_+1,p),.43),p&&(l(y,o(_+1,p-1),.087),l(y,o(_-1,p-1),.087)),p>1&&l(y,o(_,p-2),.14),l(y,o(_+2,p),.028)}let c=J(),u=J(),h=new le.Quaternion,f=[67,76].map(p=>({i:p,h:J(...e[p].pos),k:J(),a:J()})),d=Array.from({length:40},(p,_)=>{let y=J(...e[364+_].pos);return{p:y,moved:y.clone()}}),m=(p,_)=>o(p,_).drape||o(p,_).p,v=0;function g(p,_,y){let{fast:x,drift:w,lift:S,drag:A}=y,C=ir(-(4.15+x*3.4)*p);for(let M of t){if(!M.w)continue;let{p:b,v:I,rest:U,r:O,a:B,normal:G,goal:V,prev:Q}=M;Q.copy(b);let W=O*O,ne=_*1.34-O*4.6,_e=F(ne+2.5*G.x+1.7*G.z+A)*.35+.23*q(B*3+ne*1.41),Se=.37*F(5*B+ne+A)+.17*q(B*3-O*4-_*2.6)+.11*F(7*B+2*ne),Ie=.22*(1-x)+.11+W*(Se*(1.52+.56*x)+_e*.97);V.copy(U).addScaledVector(G,Ie*O),V.x+=W*(w*2.44+.73*F(ne+A)+.21*F(B+ne*.72)),V.z+=W*(S*2.02+.68*q(ne*.8+G.x*1.2+A)+.27*F(B*2+ne)),V.y+=W*(.54*(1-x)-.66*x+.45*q(ne+3*B)+.27*F(ne*2-5*B)),I.addScaledVector(u.subVectors(V,b),p*(48+31*x)).multiplyScalar(C),b.addScaledVector(I,p)}for(let M=0;M<4;M++){for(let{a:b,b:I,r:U,wa:O,wb:B}of n){c.subVectors(I,b);let G=c.length();if(G<1e-5)continue;let V=1-U/G;b.addScaledVector(c,O*V),I.addScaledVector(c,-B*V)}for(let{p:b,normal:I,w:U}of t){if(!U||b.y>10.95)continue;let O=(11.31-b.y)/5.16,B=0;for(let V of f)O<1?c.copy(V.h).lerp(V.k,O):c.copy(V.k).lerp(V.a,O-1),B=We(B,I.x*c.x+I.z*c.z);let G=B+de(.93,.63,Wt(O))-b.dot(I);G>0&&b.addScaledVector(I,At(G*.73,.34))}}for(let M of t)M.w&&M.v.subVectors(M.p,M.prev).multiplyScalar(1/p).clampLength(0,14)}return(p,_,y)=>{for(let w of f){let{i:S,h:A,k:C,a:M}=w;h.copy(r[S].quaternion),C.copy(r[S+1].position).applyQuaternion(h).add(A),M.copy(r[S+2].position).applyQuaternion(h.multiply(r[S+1].quaternion)).add(C)}let x=1/90;for(v+=_;v>=x;)g(x,p-v,y),v-=x;for(let w=0;w<16;w++)for(let S=1;S<14;S++){let A=o(w,S),{r:C,a:M,normal:b}=A,I=p*1.8+y.drag-C*5.3,U=C*C*(.26*F(I+3*M)+.16*F(I*1.6-5*M)+.09*q(7*M+I));A.drape||(A.drape=J()),A.drape.copy(A.p).addScaledVector(b,U),A.drape.y+=C*C*(.22*F(I+4*M)+.17*q(I*1.23-3*M)+.26*(1-2*y.fast)),r[A.id].position.subVectors(A.drape,S===1?o(w,0).p:o(w,S-1).drape)}for(let w=0;w<40;w++){let{p:S,moved:A}=d[w],C=w%5;if(!C)continue;let M=Math.atan2(S.x,S.z+.29)*16/Xe,b=Math.floor(M),I=M-b,U=We(0,Math.round((11.8-S.y)/.57)),O=o(b,U),B=o(b+1,U);A.copy(S).addScaledVector(c.subVectors(O.drape||O.p,O.rest),1-I).addScaledVector(c.subVectors(B.drape||B.p,B.rest),I),A.z+=.09*C/4+.09*F(2.6*p+.44*w)*C*C/16,r[w+364].position.subVectors(A,d[w-1].moved)}return m}}function qx(r){let e=new le.Quaternion,t=J(),n={drift:0,lift:0,fast:0,drag:0,tipX:0,tipZ:0},i=0;return(s,a)=>{let o=E.pace;t.set(.38*F(.82*s+E.travel.z*.16),.22+.23*q(.89*s+E.travel.x*.17),.16*F(.73*s)),t.addScaledVector(E.forward,-o),t.y-=o*F(E.pitch),t.applyQuaternion(e.copy(r.quaternion).invert());let l=St(4.71,a),c=Wt(o/5.54),u=t.x*.38-.64*E.bank+.129*q(s*1.48),h=t.z*.293+.08*q(s*1.76)+.14*(i-o);return n.drift=de(n.drift,We(-1.28,At(1.28,u)),l),n.lift=de(n.lift,We(-.92,At(.67,h)),l),n.fast=de(n.fast,c,l),n.drag+=a*(.28+.36*o),n.tipX=de(n.tipX,n.drift,St(2.85,a)),n.tipZ=de(n.tipZ,n.lift,St(2.33,a)),i=de(i,o,St(2.32,a)),n}}var Jx=[13,18,23,29,40,45,50,56,67,68,69,76,77,78,6,4,8,434,435,436,437,438,439,440,557,561,565,570].map(r=>({i:r,v:J()})),Vf=J(),Hf=J(),Zm=[...Jx.map(r=>r.v),Vf,Hf],Q2=`
#include <common>
#include <skinning_pars_vertex>
attribute vec3 wink,happy,smile,talk;
varying float ear;
uniform vec4 mood;
uniform vec3 joints[30];
uniform float kind;
vec3 keepOut(vec3 p,vec3 a,vec3 b,float r){
 vec3 v=b-a;
 vec3 dv=p-a-v*sat(dot(p-a,v)/max(.00001,dot(v,v)));
 float d=length(dv);
 return p+dv*(max(0.,r-d)/max(.001,d));
}
// Sample the cross section of a bent leg in the current pelvis frame.
// A fixed bind-pose row no longer describes the calf during a kick.
vec3 leg(int i,vec3 p,vec3 axis){
 vec3 thigh=joints[i+1]-joints[i],shin=joints[i+2]-joints[i+1];
 float past=dot(p-joints[i+1],axis);
 float a=clamp(past/max(.21,dot(thigh,axis)),-1.,0.);
 float b=sat(past/max(.19,dot(shin,axis)));
 return joints[i+1]+a*thigh+b*shin;
}
varying vec3 pt,nor,rest;
varying vec2 st;
// Shortest rotation from the upper arm to the tangent of the bent sleeve.
vec3 followBend(vec3 r,vec3 a,vec3 b){
 vec3 k=cross(a,b);
 return r+cross(k,r)+cross(k,cross(k,r))/max(.01,1.+dot(a,b));
}
void main(){
 st=uv;rest=position;
 ear=dot(skinWeight,step(vec4(403.5),skinIndex)*step(skinIndex,vec4(409.5)));
 vec3 transformed=position+wink*mood.x+happy*mood.y+smile*mood.z+talk*mood.w;
 vec3 objectNormal=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 // Restore the shoulder volume lost by linear skinning.
 if(kind==15.||kind==5.||kind==16.){
  vec3 p=vec3(abs(position.x),position.yz);
  vec3 spoke=p-vec3(1.330,16.222,-.557);
  float taper=curve(1.13,.28,length(spoke));
  if(taper>0.){
   spoke.x*=sign(position.x);
   mat3 m=mat3(skinMatrix);
   mat3 a=m*(mat3(1.5)-.5*transpose(m)*m);
   mat3 b=a*(mat3(1.5)-.5*transpose(a)*a);
   float amount=taper*.56;
   transformed+=(b-m)*spoke*amount;
   objectNormal+=(b-m)*normal*amount;
  }
 }
 pt=(modelMatrix*vec4(transformed,1.)).xyz;
 // The original cuff weights switch almost entirely over one narrow ring.
 // Sweep the outer sleeve along a tangent-continuous quadratic arc instead.
 if(kind==15.){
  float side=sign(position.x);
  vec3 rel=position-vec3(3.88951*side,13.95653,-.64939);
  if(dot(rel,rel)<1.69){
   int i=side>0.?0:4;
   vec3 arm=normalize(joints[i+1]-joints[i]);
   vec3 fore=normalize(joints[i+2]-joints[i+1]);
   vec3 axis=normalize(vec3(.745*side,-.665,-.045));
   float s=dot(rel,axis);
   float halfSpan=.54+.30*sqrt(max(0.,1.-dot(arm,fore)));
   float h=sat(.5+.5*s/halfSpan);
   vec3 tangent=normalize(mix(arm,fore,h));
   vec3 center=s*mix(arm,fore,h)+halfSpan*h*(1.-h)*(fore-arm);
   mat3 upper=mat3(getBoneMatrix(side>0.?14.:41.));
   vec3 radial=followBend(upper*(rel-axis*s),arm,tangent);
   float scale=length(upper[0]);
   float blend=curve(1.14,.50,abs(s));
   pt=mix(pt,joints[i+1]+scale*center+radial,blend);
   vec3 newNormal=followBend(upper*normal,arm,tangent);
   objectNormal=mix(objectNormal,mat3(bindMatrixInverse)*newNormal,blend);
  }
 }
 if(kind==8.||kind==10.){
  vec3 q=pt;
  float amount=curve(18.55,16.82,rest.y);
  // Keep the longer locks in the wake behind the shoulders.
  if(kind==8.){
   vec3 back=joints[28],along=joints[29];
   vec3 side=cross(along,back);
   vec3 spine=mix(joints[14],joints[15],sat((14.62-rest.y)/1.55));
   q+=back*max(0.,.203-dot(q-spine,back))*curve(17.85,15.8,rest.y);
   q=keepOut(q,joints[14],joints[15],.213);
   // Keep long locks on the outer side of both the skirt and the tail.
   // Taper the envelope across the back, leaving room for the locks to fan.
   float s=dot(q-joints[17],along);
    float reach=curve(-.27,-.052,s);
   float height=.056;
   for(int k=24;k<27;k++){
    vec3 v=joints[k+1]-joints[k];
    float u=sat(dot(q-joints[k],along)/max(.035,dot(v,along)));
    vec3 p=joints[k]+u*v;
    float d=dot(q-p,along),x=dot(q-p,side);
    height=max(height,dot(p-joints[17],back)+.066-.54*x*x-4.*d*d);
   }
   // A smooth swept ridge above the moving tail. It carries hair over the
   // dorsal surface even if a fast turn would put a lock inside the capsule.
   for(int k=17;k<=22;k++){
    vec3 v=joints[k+1]-joints[k];
    vec3 p=joints[k]+v*sat(dot(q-joints[k],along)/max(.032,dot(v,along)));
    float d=dot(q-p,along),x=dot(q-p,side);
    float rad=.175-.014*max(0.,float(k)-19.);
    float h=dot(p-joints[17],back)+rad-2.53*x*x-4.8*d*d;
    height=max(height,h);
   }
   float extra=.008+.022*curve(-1.2,-4.9,rest.z);
   q+=back*reach*max(0.,height+extra-dot(q-joints[17],back));
  }
  for(int i=0;i<=4;i+=4){
   q=keepOut(q,joints[i],joints[i+1],.118);
   q=keepOut(q,joints[i+1],joints[i+2],.095);
   q=keepOut(q,joints[i+2],joints[i+3],.083);
  }
  pt=mix(pt,q,amount);
 }
 if((kind==13.||kind==4.)&&rest.y<11.5){
  vec3 hip=.5*(joints[8]+joints[11]),axis=joints[29];
  vec3 a=leg(8,pt,axis),b=leg(11,pt,axis);
  float depth=dot(pt-hip,axis);
  vec3 r=pt-hip-axis*depth;
  vec3 radial=r/max(.001,length(r));
  float lim=max(dot(a-hip,radial),dot(b-hip,radial));
  // Atlas islands on this PMX separate lining, lace and blue shell. Keep
  // their order when the moving shin presses multiple layers outward.
  bool lining=uv.y>.52&&(uv.x>.62||uv.y>.9);
  float shell=kind==4.?.065:(lining?0.:.037);
  float contact=lim+mix(.129,.088,curve(.19,.84,depth))+shell;
  float clearance=contact-length(r);
  float push=.5*(clearance+sqrt(clearance*clearance+.00036));
  float hem=kind==13.?curve(7.4,4.9,rest.y):0.;
  pt+=radial*(push+hem*(lining?-.008:.007))*curve(11.5,9.55,rest.y);
 }
 nor=normalize(mat3(modelMatrix)*objectNormal);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`,eT=`
uniform sampler2D albedo;uniform float kind;varying float ear;
varying vec3 pt,nor,rest;
varying vec2 st;
void main(){
 vec3 al=texture2D(albedo,st).rgb;
 vec3 v=normalize(cameraPosition-pt),n=normalize(nor);
 if(kind==13.||kind==4.){
  vec3 folded=normalize(cross(dFdx(pt),dFdy(pt)));
  if(dot(folded,n)<0.)folded=-folded;
  n=normalize(mix(n,folded,.51));
 }
 if(dot(n,v)<0.)n=-n;
 float rim=pow(1.-sat(dot(n,v)),2.25);
 float up=dot(n,normalize(vec3(.37,.85,.35)));
 float k=curve(-.34,.38,up);
 float hair=(kind==3.||kind==8.||kind==9.||kind==10.)?1.:0.;
 float face=kind==1.?1.:0.;
 float eye=(kind==2.||kind==17.||kind==0.)?1.:0.;
 float skin=max(face,(kind==5.)?1.:0.);
 vec3 key=mix(vec3(.91,.94,1.),glint,.3);
 vec3 low=vec3(.28,.40,.74)+sky*.18;
 vec3 c=al*mix(low,key*1.03,k);
 c=mix(c,al*vec3(.99,.89,.9)*mix(.76,1.,k),skin*.85);
 c=mix(c,al*vec3(1.08,1.15,1.29),eye);
 c+=vec3(.0,.08,.19)*hair*(.3+.7*k);
 float bang=curve(.66,.8,n.y)*curve(1.,.81,n.y);
 c+=hair*bang*sun*.23;
 float caust=water(pt*1.4);
 c+=glint*caust*(.055+.26*k)*(.4+.6*al.g)*(1.-.8*face)*(1.-eye);
 float edge=sat(.34+dot(n,normalize(vec3(.4,1.,-.6))));
 c+=rim*(.115+.80*edge)*mix(bio,glint,.6)*(1.-.83*face)*(1.-eye);
 c+=vec3(.09,.15,.25)*rim*(1.-skin);
 if(kind==13.||kind==4.||kind==15.){
 float trim=curve(.27,.53,al.r)*curve(.89,.75,al.r);
 float band=curve(6.,4.,rest.y);
 c+=bio*(.4+.65*night+song)*(.26*trim+.14*band);
 }
 if(kind==7.&&ear>.0){
 // Lift only the six ear-fin influences. Preserve the warm painted lining.
 float lining=curve(-.021,.085,al.r-al.b);
 vec3 lilac=al*vec3(.99,1.09,1.22)+vec3(.052,.121,.248)*(.78+.34*k);
 vec3 enamel=mix(lilac,al*1.018+vec3(.058,.074,.096),lining);
 c=mix(c,enamel*(.9+.15*k)+glint*(.041*caust)+.126*rim*bio,ear);
 }
 if(kind==13.){
 float angle=atan(rest.z,rest.x);
 float w=rest.y-4.97-.14*cos(angle*16.);
 float scales=exp(-abs(w)*17.)+.48*exp(-abs(w-.13)*24.);
 float dew=pow(.5+.5*cos(angle*48.),9.)*exp(-abs(w+.19)*12.);
 c+=mix(bio,glint,.31)*(scales*.67+dew*1.25)*(.15+.67*night+.71*song);
 }
 if(kind==17.)c+=bio*.17*al.b*al.b;
 c*=mix(.85,.95,max(eye,face));
 gl_FragColor=vec4(fogSea(c,pt,distance(cameraPosition,pt)-6.),1.);
}`,Ui=new le.Group;on.add(Ui);var ln,ti,$x,Lr,Kx,jx,Qx,Ur,e_,t_=new le.Vector4,n_=[],Ym=(r,e)=>{if(e instanceof r)return e;let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new r(n.buffer)};function i_({geo:r,textures:e}){let t=e.map(o=>{let l=new le.Texture(o);return l.flipY=!1,l.anisotropy=4,l.needsUpdate=!0,l}),n=new le.BufferGeometry,i=Float32Array.from(Ym(Int16Array,r.pos),o=>o/1400);In(n,"position",i,3);for(let[o,l,c,u,h]of[["normal","norm",Int8Array,3,!0],["uv","uv",Uint16Array,2,!0],["skinIndex","ind",Uint16Array,4,!1],["skinWeight","w",Uint8Array,4,!0]])n.setAttribute(o,new le.BufferAttribute(Ym(c,r[l]),u,h));r.morph.forEach((o,l)=>{let c=new Float32Array(i.length);for(let u=0;u<o.length;u+=4)c.set([o[u+1],o[u+2],-o[u+3]],o[u]*3);In(n,["wink","happy","smile","talk"][l],c,3)}),n.setIndex(new le.BufferAttribute(Ym(Uint32Array,r.ix),1));let s=0,a=r.mats.map(({col:o,tx:l,size:c},u)=>(c&&o[3]&&n.addGroup(s,c,u),s+=c,Qt(Q2,eT,{side:le.DoubleSide},{albedo:wt(t[l]),kind:wt(u),mood:wt(t_),joints:wt(Zm)})));zx(r,n),ti=r.bones,ln=ti.map(o=>{let l=new le.Bone;return l.name=o.name,l}),Lr=new le.SkinnedMesh(n,a),ti.forEach(({pos:o,parent:l},c)=>{let u=ln[c];if(u.position.set(...o),l>=0?(ln[l].add(u),u.position.sub(J(...ti[l].pos))):Lr.add(u),c>=84&&c<364||c>=410&&c<434||c>=669&&c<=672||c>=684){let h=0,f=c;for(;ti[f].parent>83&&h<30;)h++,f=ti[f].parent;n_.push({i:c,x:0,z:0,dx:0,dz:0,y:0,dy:0,depth:h,root:f})}}),Lr.bind(new le.Skeleton(ln)),Lr.normalizeSkinWeights(),Lr.frustumCulled=!1,Lr.position.y=-11.55,Ui.add(Lr),Ui.scale.setScalar(.118),Kx=nT(),$x=Wx(ln,ti,E),jx=Xx(ln,ti),Qx=qx(Ui),e_=Vx(ln,ti)}var ar=(r,e,t,n)=>ln[r].rotation.set(e,t,n,"XYZ");function tT(r,e){Ur=Qx(r,e);let{fast:t,drift:n,lift:i,drag:s,tipX:a,tipZ:o}=Ur,l=Math.ceil(e/.013),c=e/We(1,l);for(let h of n_){let{i:f,depth:d,root:m}=h,[v,g,p]=ti[f].pos,_=r*1.37+g*.48+v*.22,y=r*.96+g*.73-p*.29,x=0,w=0,S=0,A=19;if(f<136){let M=f>=100?.63:.13;x=M*(.063*F(_)+.112*E.swim+.075*t-.05*i),S=M*(.047*q(y)+.074*n)}else if(f<=363||f>=684){let M=ti[m].pos[0],b=Wt(d*.196),I=r*1.35+s-d*.68+M*.64,U=de(n,a,b),O=de(i,o,b),B=(.054*F(I)+.027*q(d*.84-r*1.48+M+v*.39))*(.84+t*.56);x=(d===0?.32:d===1?.256:d===2?.119:.018)*E.swim+(.042+.083*t)*(1-b*.78)+B*(.66+b)-.085*O-.085*t*b,S=.017*M+.054*q(I*.84+.51*M)+U*(.074+b*.068),w=d===0?-ln[8].rotation.y*E.swim*.72:F(I+.7)*.012,A=52-24*b+t*8}else x=.069*F(_)+.029*i,S=.077*q(y+.52*f)+.069*n;let C=1.53*rx(A);for(let M=0;M<l;M++)h.dx+=((x-h.x)*A-C*h.dx)*c,h.x+=c*h.dx,h.dy+=((w-h.y)*A-C*h.dy)*c,h.y+=c*h.dy,h.dz+=((S-h.z)*A-C*h.dz)*c,h.z+=c*h.dz;ar(f,h.x,h.y,h.z)}let u=jx(r,e,Ur);e_(r,e,Ur,u)}function zf(r,e,t){let n=e%1*r.length,i=Math.floor(n),s=n-i,a=r.length,o=r[(i+a-1)%a][t],l=r[i][t],c=r[(i+1)%a][t],u=r[(i+2)%a][t];return l+s*.5*(c-o+s*(2*o-5*l+4*c-u+s*(3*(l-c)+u-o)))}var kf=[[-.04,.062,.018,.953],[-.027,.08,.018,.924],[-.028,.095,.025,.913],[-.057,.149,.043,.84],[-.122,.311,.082,.664],[-.265,.68,.14,.39],[-.39,.99,.183,.133],[-.337,.886,.239,.289],[-.138,.501,.25,.614],[-.059,.198,.18,.91],[-.013,.075,.061,.984],[-.026,.05,.018,.981]],r_=new le.Quaternion,Yx=r_.clone(),Zx=new le.Euler;function s_(r,e){let t=F(r*1.18),n=F(r*.74),i=q(r*.84),s=E.call,a=E.blend,o=E.swim,l=E.cycle*Xe,c=E.cross,u=-q(l-.78)*c,h=.68*F(l-1.18)*(1-c)+.149*F(2*l+.23),f=F(r*1.79),d=r*2.18,m=1-a;Ui.position.set(m*(-1.01+.055*n),-.117+.067*t+.095*o*h,m*(.66+.047*i)).add(E.hero);let v=1.407-E.pitch+.094*h-.061*At(1,E.speed),g=r_.setFromEuler(Zx.set(-.12+.047*t,.8+.19*i,-.46+.125*n,"ZXY"));Yx.setFromEuler(Zx.set(de(.125+.09*t,v,o),ht-E.heading+.081*u,o*(-E.bank*.36+u*.064)+.04*n,"YXZ")),Ui.quaternion.copy(g).slerp(Yx,a),ar(4,.033*F(r*1.75)-.076*h*o,.17*q(l-1.28)*c*o,.043*F(l)*o),ar(5,-.042+.049*n-.102*h*o,.078*i+.2*u*o,.044*t-.16*E.bank),ar(6,-.062+.042*t-.064*h*o,.07*n+.19*u*o,.039*f),ar(7,-.104-o*.33,-.13*m+.071*n,.078*m-.039*u),ar(8,-.072-.065*n-.1*s-.57*o,m*(-.16+.15*F(.62*r))+.116*F(r*.88)+.24*E.bank-o*.34-.235*u*o,.14*m+.051*t-.061*u);for(let _ of[10,11])ar(_,-.046*n,.085*i+.05*t,0);for(let _=0;_<2;_++){let y=_?-1:1,x=d+ht*_;$x(_,x,r,e,m);let w=_?76:67,S=l*2+ht*_,A=zf(kf,E.cycle,0),C=zf(kf,E.cycle,1),M=zf(kf,E.cycle,2),b=zf(kf,E.cycle,3),I=.24*F(S)-.066,U=.041+.445*Di(.5+.5*F(S-1.34),1.38),O=de(A,I,c),B=de(C,U,c),G=de(M,.047+.022*q(S-.29),c),V=de(b,.889+.12*F(S-2.22)-U*.48,c),Q=(1-c)*Ve((C-.15)/.66);ar(w,de(-.152+.22*F(x+.48),O,o),y*(.022+.082*Q*o),y*de(.093+.086*q(x),G,o)),ar(w+1,de(.57+.316*q(x),B,o),y*.009,y*(.009+.061*Q)*o),kx(ln,ti,w,y,V,Q,S,x)}let p=ir(-Di((r%5.9-3.85)/.099,2))+ir(-Di((r%14.3-6.16)/.106,2));t_.set(At(1,p)*(1-s),s**4*.98,.55+.22*i+.13*s,.25*s),tT(r,e);for(let _ of[0,1,2,3,7,8,9,10,11,17])Lr.material[_].visible=mt.position.distanceTo(E.eye)>.48||E.view!==1&&mt.position.distanceTo(E.eye)>.33;Ui.updateMatrixWorld(!0);for(let _ of Jx)_.v.setFromMatrixPosition(ln[_.i].matrixWorld);Vf.set(0,0,-1).transformDirection(ln[4].matrixWorld),Hf.set(0,-1,0).transformDirection(ln[4].matrixWorld);for(let _=0;_<2;_++)E.hands[_].set(_?-.2:.2,-.19,.018).applyMatrix4(ln[_?56:29].matrixWorld),ln[_?78:69].getWorldPosition(E.feet[_]);ln[8].localToWorld(E.eye.set(0,.79,.67)),Kx(r,e)}function nT(){let r=[],e=`varying vec2 st;varying vec3 pt;
 void main(){st=uv;pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,t=`varying vec2 st;varying vec3 pt;
 void main(){
 float u=st.x,v=st.y;
 float fold=pow(sin(u*14.+sin(v*7.-tm)*1.9)*.5+.5,3.);
 float edge=exp(-min(u,1.-u)*83.);
 float fade=curve(.01,.16,v)*curve(1.,.69,v);
 vec3 col=mix(vec3(.32,.32,.98),bio,fold*.57+edge*.36);
 col+=glint*edge*.5;
 gl_FragColor=vec4(col,(.12+.17*fold+.59*edge+.12*water(pt))*fade);
 }`,n=14,i=32;for(let s of[1,-1]){let a=Li(n,i,()=>[0,0,0]),o=qn(a,Qt(e,t,{side:le.DoubleSide,transparent:!0,depthWrite:!1}));o.frustumCulled=!1,r.push({sign:s,g:a,rows:Array.from({length:i+1},()=>({p:J(),v:J()})),ready:!1})}return(s,a)=>{let o=J().crossVectors(Hf,Vf),l=J(),c=J(),u=J();for(let h of r){let{sign:f,g:d,rows:m}=h,v=ln[6].localToWorld(J(f*1.19,.6,-1.33));for(let g=0;g<=i;g++){let p=g/i,_=m[g],y=s*1.5-p*7+f*.89,x=J(f*(.55+.09*q(y))+Ur.tipX*.53*p,-1.31-.86*Ur.fast+.14*f,-.45+.14*F(y+Ur.drag)+Ur.tipZ*.51*p).applyQuaternion(Ui.quaternion),w=v.clone().addScaledVector(J(-1.52-.38*f,-.77+.37*f+.23*F(y),-.91+.16*q(y)).lerp(x,E.blend),p);if(h.ready||_.p.copy(w),_.v.addScaledVector(w.sub(_.p),a*17).multiplyScalar(ir(-a*4.6)),_.p.addScaledVector(_.v,a),g===0)_.p.copy(v);else{let A=m[g-1].p;_.p.sub(A).clampLength(.042,.087).add(A)}let S=(.04+.18*F(ht*p))*(.8+.25*q(y));for(let A=0;A<=n;A++){let C=(A/n-.5)*2,M=.38*F(y*1.42+C*5);c.copy(_.p).addScaledVector(o,f*S*C*.75).addScaledVector(Vf,S*(M+.6*C)),l.subVectors(c,Zm[15]);let b=l.dot(Hf),I=l.dot(o)*f,U=.155+.278*Ve((b+.29)/.94);c.addScaledVector(o,f*We(0,U-I)*Ve(p*12)*E.blend);for(let O=17;O<24;O++){u.subVectors(c,Zm[O]);let B=u.length();B<.194&&c.addScaledVector(o,f*(.194-B)*E.blend)}d.attributes.position.setXYZ(g*(n+1)+A,c.x,c.y,c.z)}}d.attributes.position.needsUpdate=!0,h.ready=!0}}}var ni=new le.Group;on.add(ni);var Ds=[[0,.014,.01,.01,.015],[.035,.22,.087,.135,.021],[.12,.39,.157,.244,.032],[.32,.566,.237,.386,.048],[.65,.738,.332,.527,.065],[1.05,.864,.466,.674,.103],[1.38,.914,.607,.748,.139],[1.84,.938,.764,.806,.202],[2.28,.887,.814,.79,.235],[2.89,.797,.734,.681,.262],[3.62,.676,.582,.546,.318],[4.32,.504,.446,.424,.464],[5.04,.332,.35,.326,.738],[5.8,.207,.227,.245,1.068],[6.44,.15,.124,.16,1.23],[6.85,.138,.081,.085,1.28],[7.11,.025,.012,.011,1.28]];function iT(r){let e=0;for(;e<Ds.length-2&&Ds[e+1][0]<r;)e++;let t=Ds[We(0,e-1)],n=Ds[e],i=Ds[e+1],s=Ds[At(Ds.length-1,e+2)],a=i[0]-n[0],o=Wt((r-n[0])/a);return n.map((l,c)=>de(l,i[c],Ve(o))+o*(1-o)*a*((1-o)*(i[c]-t[c])/(i[0]-t[0])-o*(s[c]-l)/(s[0]-n[0])))}function rT(r){return 1.165+.66*Ve(r/1.94)+.36*Ve((r-1.9)/1.46)}function Wf(r,e,t=0){let[n,i,s,a,o]=iT(r),l=Rn(Rn(e)-rT(r)),c=1+(.037*Math.exp(-((l-.1)**2)*129)-.042*Math.exp(-l*l*1860))*(1-Ve((r-1.6)/.52)),u=q(e),h=F(e),f=u>0?s:a;return[r,o+u*(f*c+t),h*(i*c+t)]}var u_=`
varying vec3 pt,nor,local;varying vec2 st;
void main(){
 local=position;st=uv;
 vec3 p=position;
 float flex=curve(1.9,7.55,p.x);
 float phase=tm*1.06-.93*p.x;
 float beat=sin(phase);
 p.y+=flex*(.417+song*.3)*beat;
 p.z+=flex*.31*cos(phase*.81);
 vec3 n=normal;
 n.x+=.42*n.y*flex*cos(phase);
 float fin=curve(.98,2.56,abs(p.z))*curve(5.6,3.9,p.x);
 p.y+=fin*.35*sin(tm*.92+.5);
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;
 n=mat3(instanceMatrix)*n;
 #endif
 pt=(modelMatrix*vec4(p,1.)).xyz;
 nor=normalize(mat3(modelMatrix)*n);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`,sT=`
varying vec3 pt,nor,local;varying vec2 st;
uniform float part;
float mote(vec2 p,float f){
 vec2 g=floor(p);
 vec2 s=fract(p)-.5+(texture2D(sea,(g+.5)/512.).rg-.5)*.57;
 float h=hash(g);
 float k=length(s);
 return curve(1.-f,1.,h)*(curve(.22,.06,k)+.19*exp(-k*6.));
}
void main(){
 vec3 n=normalize(nor),v=normalize(cameraPosition-pt);
 if(dot(n,v)<0.)n=-n;
 float x=local.x;
 float a=abs((st.x-.5)*6.283185);
 float sm=1.165+.66*curve(0.,1.94,x)+.36*curve(1.9,3.36,x);
 float mouth=a-sm;
 float top=sat(.41+dot(n,normalize(vec3(-.42,1.,-.36)))*.72);
 float rim=pow(1.-sat(dot(n,v)),2.7);
 vec2 map=vec2(x,a*.79)+.23*local.zy;
 if(part!=0.)map=local.xz+local.yy*.47;
 float spots=fb(map*4.4),cloud=fb(map*11.+spots*3.);
 float grain=fb(map*68.);
 vec3 dark=vec3(.026,.054,.17);
 vec3 c=mix(dark,mix(vec3(.072,.185,.36),sky,.17),top*.86+spots*.25);
 c*=.67+.45*cloud+.25*grain;
 c+=mix(vec3(.13,.22,.49),sun,.63)*pow(top,4.)*(.22+.41*spots);
 float vent=0.,edge=0.;
 if(part==0.){
 float y=mouth-.055-.09*(spots-.5);
 vent=curve(.015,.058,y)*curve(5.33,3.05,x-.8*cloud);
 float groove=(3.14159-a)*(.79+.21*curve(0.,1.15,x))+.03*sin(x*2.+a*3.);
 float lines=pow(.5+.5*cos(groove*55.),4.)*curve(4.,2.,x)*curve(.02,.43,x);
 vec3 ivory=mix(vec3(.20,.28,.51),vec3(.76,.92,1.),sat(.3+.45*dot(n,vec3(-.65,.62,.54))+.41*cloud));
 ivory*=.96-.30*lines+.062*sin(groove*55.);
 c=mix(c,ivory,vent*.96);
 c*=1.-.76*curve(.031,.005,abs(mouth))*curve(2.,1.53,x);
 edge=curve(.049,.015,abs(mouth-.05))*curve(2.,1.55,x);
 c+=vec3(.25,.42,.55)*edge;
 }else{
 float pale=curve(.18,.75,-n.y+cloud*.36);
 float trim=curve(.125,.015,abs(st.x-.5))*curve(.15,.45,st.y);
 c=mix(c,vec3(.53,.82,.95)*(.66+.51*cloud),pale*.72+trim*.51);
 }
 float trace=mote(map*21.,.22)+.6*mote(map*58.,.16)+mote(map*9.,.24)*.7;
 float field=curve(.27,.71,spots+.14*sin(a*6.+x*3.));
 float shine=curve(1.,0.,abs(x-age*3.4))*(.55+song);
 c+=mix(bio,vec3(.71,.92,1.),.41)*trace*(.22+field*1.42)*(1.-vent*.96)*(.47+.52*night+shine);
 float bands=sin(x*1.9+.5)*.32+1.23+.16*cos(x*3.4);
 float path=a-bands;
 if(part==0.){
 float mask=curve(1.27,2.06,x)*curve(6.68,5.17,x);
 float line=exp(-abs(path)*190.)+.38*exp(-abs(path-.052)*205.);
 float dots=exp(-abs(path+.094)*130.)*pow(.5+.5*cos(x*90.),4.);
 c+=mix(glint,vec3(1.,.8,.39),.78)*mask*(.92*line+dots)*(.89+shine);
 c+=vec3(.03,.18,.29)*exp(-abs(path)*6.)*mask;
 }
 c+=mix(glint,bio,.3)*(.13+.42*top)*water(pt*.86+.2*local)*(.77+night*.48);
 c+=rim*(.22+.85*top)*mix(glint,sun,.54);
 c+=bio*shine*(.11+.25*cloud);
 gl_FragColor=vec4(fogSea(c,pt,length(cameraPosition-pt)-6.05),1.);
}`,Xf=[0,1].map(r=>Qt(u_,sT,{side:le.DoubleSide},{part:wt(r)}));qn(Li(160,222,(r,e)=>Wf(7.11*(.52*e+.48*e*e),(r-.5)*Xe),!0),Xf[0],ni);for(let r of[-1,1])qn(Li(56,84,(e,t)=>{let n=e*Xe,i=F(t*ht)**.7,s=.29*(1-t)+.284*i,a=2.21+1.44*t+.26*F(ht*t)+s*q(n)+.038*F(t*49)*i*q(n),o=.02-1.26*t-.14*F(t*ht)+F(n)*(.15*(1-t)+.033*i)+.15*i*q(n),l=r*(.63+1.66*t-.21*t*t-.2*i*q(n));return[a,o,l]},!0),Xf[1],ni),qn(Li(64,74,(e,t)=>{let n=e*Xe,i=(1-t)**.58*(.4+.32*F(t*ht)),s=6.65+.73*t**2+.15*F(ht*t)+q(n)*i,a=r*(.002+1.29*t);return[s,1.257+.303*t+.151*t*t-.536*r*t+(.1*F(n)+.048*q(n))*(1-t),a]},!0),Xf[1],ni);qn(Li(36,24,(r,e)=>[4.45+.38*e+.42*q(Xe*r)*(1-e)**1.4,.85+e*.51,.12*F(Xe*r)*(1-e)],!0),Xf[1],ni);var f_=new le.SphereGeometry(1,24,16),Yf=r=>Qt(u_,`varying vec3 nor,pt;void main(){float l=dot(normalize(nor),vec3(.0,.85,.44));gl_FragColor=vec4(vec3(${r})*(.84+.34*l),1.);}`),a_=Yf(".013,.03,.077"),aT=Yf("1.73,1.04,.30"),oT=Yf("2.1,2.2,2.3"),lT=Yf(".18,.38,.52"),qf=new le.InstancedMesh(f_,lT,52),o_=new le.Matrix4;qf.count=0;ni.add(qf);function Gf(r,e,t){let n=qn(f_,t,ni);return n.position.set(...r),n.scale.set(...e),n}for(let r of[-1,1]){let e=J(...Wf(1.5,1.61*r,.002)),t=Gf(e,[.127,.076,.036],a_);t.rotation.z=-.13,t.rotation.y=.16,Gf(e.clone().add(J(-.018,0,.026*r)),[.065,.061,.023],aT),Gf(e.clone().add(J(-.026,.007,.043*r)),[.047,.05,.017],a_),Gf(e.clone().add(J(-.044,.025,.058*r)),[.018,.017,.008],oT);for(let n=0;n<26;n++){let i=Qe(.1,1.21),s=Qe(.19,1.19),a=Qe(.006,.024);o_.makeScale(a*1.46,a,a).setPosition(...Wf(i,r*s,-a*.61)),qf.setMatrixAt(qf.count++,o_)}}var $m=[];for(let r=0;r<13;r++){let e=.83+r*.345,t=1.23+.32*F(e*1.9+.5)+.16*q(e*3.4),n=Wf(e,t,.02);$m.push({x:e,p:J(...n),size:Qe(.038,.094)})}function Zf(r,e,t){let n=r.x,i=Ve((n-1.9)/5.65),s=t*1.06-n*.93;return e.copy(r),e.y+=i*(.417+E.call*.3)*F(s),e.z+=i*.45*q(s*.81),e.applyMatrix4(ni.matrixWorld)}var Fi=J(),ho=J(),l_=J(),Fr=0,uo=1,c_=0,Jm=!0,h_=(r,e,t)=>r+Math.atan2(F(e-r),q(e-r))*t;function d_(r,e){let t=ni,n=E.blend,i=3.78+1.47*F(r*.216)+.42*F(r*.72),s=-4.85+1.18*F(r*.31+.79);ho.copy(E.hero).addScaledVector(E.forward,i).addScaledVector(E.right,s),ho.y+=1.06+.56*F(r*.46)+E.stars*.28,l_.set(.26+.095*q(r*.45)-.116*E.call,.12+.089*F(r*.96+.75),-.48+.135*q(r*.67)),ho.lerp(l_,1-n);let a=h_(-ht/2-.86-.037*F(.45*r),E.heading-.136*F(.33*r),n);if(E.resetWhale)Fi.copy(ho),Fr=a,uo=1,E.resetWhale=!1;else if(E.auto||!E.nav)Jm||(uo=0,Fi.distanceTo(E.hero)>27&&(Fi.copy(ho).addScaledVector(E.right,-20).addScaledVector(E.forward,-10),Fr=E.heading)),uo=At(1,uo+e*.29),Fi.lerp(ho,1-Math.exp(-e*(.49+1.68*uo))),Fr=h_(Fr,a,1-Math.exp(-e*(.84+1.53*uo)));else{Jm&&(c_=r);let o=r-c_;Fr+=e*(-.116+.16*F(.38*o)+.053*q(.68*r));let l=1.51+.27*q(r*.57);Fi.sub(E.delta),Fi.x+=e*l*F(Fr),Fi.z-=e*l*q(Fr),Fi.y+=(1.34+.85*F(r*.32)-Fi.y)*(1-Math.exp(-e*.6))}Jm=E.auto||!E.nav,t.position.copy(Fi),t.rotation.set(-.072+.079*F(.66*r),-ht/2-Fr,.031+.027*q(.81*r)+n*.048*F(r*.76),"YXZ"),t.visible=t.position.distanceTo(E.hero)<34,t.updateMatrixWorld(),E.tip.copy(t.position),Zf(J(7,1.3,0),E.tail,r)}var m_=[];function Or(r,e,t,n,i,s){let a=new le.Group;on.add(a);let o=Qe(0,6.28),l=J(r,e,t);m_.push({group:a,r:n,base:l,angle:s,seed:o});let c={hue:wt(i),seed:wt(o)},u=`
 uniform float seed;
 varying vec2 st;varying vec3 n,pt;
 void main(){
 st=uv;
 vec3 p=position;
 float k=sin(tm*1.86+seed-uv.y);
 p.xz*=1.+k*.118*uv.y;
 p.y*=1.-k*.123;
 n=normalize(mat3(modelMatrix)*normal);
 pt=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`,h=`
 uniform float hue,seed;
 varying vec2 st;varying vec3 pt;
 vec3 tint(){return mix(vec3(.26,.64,1.),mix(vec3(.82,.26,1.),vec3(1.,.39,.29),hue),.72);}
 `,f=qn(Li(80,27,(y,x)=>{let w=y*Xe,S=x*1.83,A=F(S)*(1+.024*q(14*w)*x);return[q(w)*A,q(S)*.8+.08*q(w*14)*x**4,F(w)*A]},!0),Qt(u,h+`
 varying vec3 n;
 void main(){
 float a=st.x*2.*PI,v=st.y;
 float rim=sq(1.-sat(abs(dot(normalize(n),normalize(cameraPosition-pt)))));
 float line=pow(.5+.5*cos(14.*a+.32*sin(v*8.)),13.);
 float frill=pow(v,10.);
 float light=pow(1.-v,2.)+.42*line+frill+.87*rim;
 float pat=curve(.75,.97,noise2(st*vec2(93.,22.)))*curve(.28,.71,v);
 vec3 col=tint()*(.23+.52*light)+light*.36+pat*.73+song*.14;
 col+=vec3(1.,.57,.49)*pow(.5+.5*cos(a*4.),5.)*curve(.6,.1,v)*.7;
 gl_FragColor=vec4(col,.245+.089*night);
 }`,{...Qc,side:le.DoubleSide},c),a),d=new le.BufferGeometry,m=[],v=[],g=[],p=[],_=34;for(let y=0;y<22;y+=1){let x=y/22*Xe,w=y%6===0?.08:Qe(.006,.015),S=w>.02?Qe(.08,.38):Qe(.65,.96),A=w>.02?Qe(1.4,2.6):Qe(1.1,3.9);for(let C=0;C<=_;C++)for(let M=0;M<2;M++){let b=C/_,I=m.length/3;m.push(q(x)*S,-A*b-.14,F(x)*S),p.push(x,w),v.push(M,b),M===0&&C<_&&g.push(I,I+1,I+2,I+2,I+1,I+3)}}In(d,"position",m,3),In(d,"uv",v,2),In(d,"prop",p,2),d.setIndex(g),qn(d,Qt(`
 attribute vec2 prop;varying vec2 st;varying vec3 pt;uniform float seed;
 void main(){
 st=uv;vec3 p=position;
 float v=uv.y,phase=seed+tm*1.86+prop.x;
 p.xz*=.93+.118*sin(tm*1.86+seed-1.-v*3.)-.33*v;
 p.x+=v*(.51*sin(tm*.82+seed)+.22*sin(phase-v*11.));
 p.z+=v*.32*cos(phase-v*7.);
 p.x+=(uv.x-.5)*prop.y*(1.-v*.8)*(2.+sin(phase-39.*v));
 pt=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`,h+`
 void main(){float a=st.y;
 vec3 c=mix(tint(),vec3(.77,.75,1.),.42+.38*sin(a*32.-tm*2.));
 gl_FragColor=vec4(c,(1.-a)*.76*(.79+.18*sin(a*42.-tm*2.)));
 }`,{...Qc,side:le.DoubleSide},c),a)}Or(-2.42,-.02,1.07,.246,.34,-.37);Or(-2.14,.45,.05,.121,.07,-.25);Or(-3.45,.17,-2.5,.165,.74,.22);Or(-3.78,.66,-2.6,.08,.12,-.12);Or(2.67,-1.05,.73,.175,.58,.34);Or(2.45,-.72,-.42,.09,.35,.14);Or(3.46,-.99,-1.7,.088,.43,.27);for(let r=0;r<15;r++)Or(Qe(-8,8),Qe(-3.2,2.7),Qe(-13,-4),Qe(.05,.22),Qe(),Qe(-.4,.4));var po=new le.BufferGeometry,jm=5400,$f=new Float32Array(3*jm),eh=new Float32Array(4*jm),fo=0;po.setAttribute("position",new le.BufferAttribute($f,3).setUsage(le.DynamicDrawUsage));po.setAttribute("props",new le.BufferAttribute(eh,4).setUsage(le.DynamicDrawUsage));var Qm=new le.Points(po,Qt(`
attribute vec4 props;
varying vec3 m;
void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*p;
 gl_PointSize=clamp(props.x*res.y*projectionMatrix[1][1]*.5/max(.01,-p.z),1.,768.);
 m=props.yzw;m.z*=curve(.24,1.24,-p.z)*curve(22.,5.,-p.z);
}`,`
varying vec3 m;
void main(){
 vec2 q=gl_PointCoord*2.-1.;float r=length(q);
 if(r>1.)discard;
 vec3 col=mix(mix(bio,vec3(.67,.74,1.),.47),vec3(1.,.67,.21),m.y);
 float a=exp(-4.*r*r)*(1.-r);
 if(m.x==1.){ // star
 float f=exp(-pow(abs(q.x*q.y)*235.,.85))*pow(1.-r,1.69);
 a=.44*exp(-6.*r)+2.1*f+.96*exp(-r*19.);
 }else if(m.x==2.){ // iridescent bubble
 col=mix(vec3(.16,.34,.75),glint,.54+.46*q.x);
 col+=vec3(.97,.38,.13)*sat(q.y);
 float edge=curve(.66,.952,r)*curve(1.,.93,r);
 float dot1=curve(.31,.013,length(q+vec2(.34,.59)));
 float dot2=curve(.13,.0,length(q+vec2(.56,.35)));
 a=edge*(.41+.36*sin(atan(q.y,q.x)*3.))+.068+.7*dot1+dot2;
 col+=vec3(.81,.92,1.)*dot1;
 }else if(m.x==3.){a=pow(1.-r,2.48);col=mix(vec3(.23,.26,1.),vec3(1.,.21,.37),m.y);}
 else if(m.x==4.){a=pow(1.-r,3.3);}
 else{a=.52*exp(-r*3.6)+1.12*exp(-r*r*20.);}
 gl_FragColor=vec4(col,a*m.z);
}`,Qc));Qm.frustumCulled=!1;Qm.renderOrder=32;on.add(Qm);function Dn(r,e,t,n,i,s,a){if(fo>=jm)return;let o=fo*3,l=fo*4;$f[o]=r,$f[o+1]=e,$f[o+2]=t,eh[l]=n,eh[l+1]=i,eh[l+2]=s,eh[l+3]=a,fo++}var Km=Array.from({length:2250},(r,e)=>{let t=e<94;return{x:Qe(-7.5,7.5),y:Qe(-4,4),z:t?Qe(2.5,4.6):Qe(-9,3),speed:Qe(.025,.17),seed:Qe(0,Xe),h:Qe()<.29?1:Qe(0,.21),r:t?Qe(.042,.14):Qe(.011,.065),close:t}}),Nr=[];function Kf(r,e=28){for(let t=0;t<e;t++)Nr.push({p:r.clone(),v:J(Qe(-.4,.4),Qe(.32,1),Qe(-.28,.53)),age:0,r:Qe(.021,.104),seed:Qe(0,6)});Nr.length>280&&Nr.splice(0,Nr.length-280)}var th=[],Ni=J();function nh(r,e=1,t=!1){let n=new le.PlaneGeometry(2,2),i=Qt("varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`
 varying vec2 st;uniform float tick,big;
 void main(){
 vec2 p=st*2.-1.;float d=length(p),ang=atan(p.y,p.x);
 float r=d+.009*sin(ang*9.+tm*4.)+.005*sin(ang*16.-tm*2.);
 float line=0.;
 for(int i=0;i<3;i++){
 float a=tick-float(i)*.125;
 float f=abs(r-(1.-sq(1.-sat(a)))*.96);
 line+=(curve(.012,.0,f)*.7+exp(-f*29.)*.25)*curve(0.,.09,a)*curve(1.,.19,a);
 }
 gl_FragColor=vec4(mix(glint,vec3(1.,.81,.43),.33+.23*sin(ang*6.)),line*(.6+.35*big));
 }`,{...Qc,side:le.DoubleSide},{tick:wt(0),big:wt(+t)}),s=qn(n,i);s.position.copy(r),t?s.quaternion.copy(mt.quaternion):s.rotation.set(-1.17,.22,.04),s.scale.setScalar(e),th.push({o:s,start:E.time,life:t?3.6:2.43})}var Jf=[],p_=0;function cT(r,e){if(E.time-p_>.037&&E.swim>.19){p_=E.time;for(let n of[...E.hands,...E.feet]){let i=n.clone().add(J(Qe(-.039,.039),Qe(-.034,.034),Qe(-.05,.05)));Jf.push({p:i,l:Qe(.42,.98),t:r,r:Qe(.018,.059),seed:Qe(0,6.28)})}}for(let n=Jf.length-1;n>=0;n--){let i=Jf[n],s=(r-i.t)/i.l;if(s>=1){Jf.splice(n,1);continue}i.p.sub(E.delta),i.p.y+=e*(.08+s*.29),i.p.x+=F(i.seed+s*5)*e*.17,s>.1&&Dn(...i.p,i.r*(.56+s),2,.12,(1-s)*.57*Ve((s-.1)*7))}r-E.swirlAt<6&&E.stir.addScaledVector(E.delta,-.012);for(let n of th)n.o.position.sub(E.delta);for(let n of Nr)n.p.sub(E.delta);for(let n=0;n<Km.length;n++){let i=Km[n],s=i.seed,a=i.speed;i.x-=E.delta.x,i.z-=E.delta.z,i.x<-7.5&&(i.x+=15),i.z>5&&(i.z-=14),i.z<-9&&(i.z+=14);let o=1-Ve(E.tail.distanceTo(Ni.set(i.x,i.y,i.z))/2.9);i.y+=e*(a+.04*q(s+r)+o*.65*F(r-6.6)),i.x+=e*(.04*F(r*.72+s)+.016+o*.38),i.y>4&&(i.y-=8),i.x>7.5&&(i.x-=15);let l=.64+.36*q(r*1.24+42*s),c=i.x+.072*F(r*.83+s),u=i.y+.052*F(r*.55+s),h=n%27===0;Dn(c,u,i.z,i.r*(h?2.52:.83),i.close?4:h?1:0,i.h,i.close?.31:l*(h?1.11:.76))}for(let n=0;n<95;n++){let i=Km[n+112],s=(i.y+9+r*i.speed*1.74)%6-3;Dn(i.x+F(r*.9+n)*.09,s,i.z,i.r*(n%6===0?2.25:1.27),2,0,.78)}for(let n=Nr.length-1;n>=0;n--){let i=Nr[n];if(i.age+=e,i.age>5.5){Nr.splice(n,1);continue}i.p.addScaledVector(i.v,e),i.v.x+=e*.43*F(r*3+i.seed),i.v.x*=Math.exp(-e*.71),Dn(...i.p,i.r*Ve(i.age*4),2,.15,1.26*Ve(5.5-i.age)),Dn(...i.p,i.r*3.9,4,0,.34*Ve(i.age*3)*Ve(5.5-i.age))}for(let{group:n,r:i,base:s,angle:a,seed:o}of m_){s.sub(E.delta),s.x>10&&(s.x-=20),s.x<-10&&(s.x+=20),s.z>10&&(s.z-=20),s.z<-10&&(s.z+=20);let l=r*.47+o;n.position.copy(s).add(Ni.set(.105*F(l),.173*q(l*.91)-.033*F(r*1.86+o),.17*F(l*.53))),n.rotation.set(.07*q(l),.27*F(l),a+.15*q(l*.77));let c=de(1,E.zone===3?1.88:E.zone===4?.43:.69,E.blend)*Ve((n.position.distanceTo(mt.position)-1.2)/2)*Ve((10.25-We(Rn(s.x),Rn(s.z)))/1.5);i*=c,n.visible=i>.003,n.scale.setScalar(i),Dn(...n.position,i*5.7,3,.35,.52),Dn(...n.position,i*1.89,3,.76,.57)}if(E.tail.distanceTo(E.hero)<26)for(let n=0;n<184;n+=1){let i=(n/184*2.4+r)%2.4,s=n*41.47,a=.16+i*.247;Ni.set(6.87+i*.56,1.23+a*F(s),.99*q(s)),Zf(Ni,Ni,r-i),Dn(...Ni,.031+n%5*.013,n%29?0:1,.14,.67*Ve(1-i/2.4))}let t=r-E.callStart;if(t<6)for(let n=0;n<310;n++){let i=n/310,s=7.45*i+t*.906,a=.13*F(n*23+r)*F(i*ht),o=F(ht*i),l=1.85+.31*t+a,c=Ve((t-i*1.9)/.51)*Ve((5.74-t+i)/2.7)*o;Dn(.1+q(s)*l,-.61+.44*F(s)+1.45*(i-.5)+a,-.29+F(s)*l,.018+(n%17===0?.109:.024),n%17===0?1:0,n%5===0?.26:.92,1.43*c)}if(E.tip.distanceTo(E.hero)<26)for(let{p:n,size:i}of $m)Zf(n,Ni,r),Dn(...Ni,i*1.9,1,.74,1.07+.36*F(r*1.46+n.x*5)),Dn(...Ni,i*4.4,4,.26,.63);for(let n=th.length-1;n>=0;n--){let{o:i,start:s,life:a}=th[n],o=(r-s)/a;i.material.uniforms.tick.value=o,o>1&&(on.remove(i),i.material.dispose(),i.geometry.dispose(),th.splice(n,1))}}function hT(){let r=Li(10,18,(v,g)=>{let p=Xe*v,_=Di(We(0,F(ht*g)),.67)*(.94-.84*g)+.04,y=Ve((g-.72)/.28);return[.46-g+.112*y*(1-Rn(F(p))),(.184*_+.153*y)*F(p),.095*_*q(p)]},!0),e=Qt(`
 varying vec3 pt,nor,local;
 void main(){
 vec3 p=position;local=p;
 p.z+=.151*sin(tm*9.+float(gl_InstanceID)*3.+p.x*6.)*curve(.16,-.45,p.x);
 pt=(instanceMatrix*vec4(p,1.)).xyz;nor=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`,`
 varying vec3 pt,nor,local;void main(){
 vec3 n=normalize(nor);
 float k=curve(-.59,.96,n.y);
 float flash=pow(sat(dot(n,normalize(vec3(.0,.45,1.)))),9.);
 vec3 c=mix(vec3(.059,.24,.44),mix(glint,vec3(.85,.9,1.),.51),k*.79);
 c+=flash*vec3(1.,.84,.53)+vec3(.13,.15,.27)*curve(.018,0.,abs(local.y));
 c*=1.-.8*curve(.035,.018,length(local.xy-vec2(.31,.025)));
 gl_FragColor=vec4(fogSea(c,pt,distance(pt,cameraPosition)-4.),1.);
 }`,{side:le.DoubleSide}),t=[J(-2.97,.87,-1.63),J(.12,-1.28,-.36),J(4.15,1.49,-5.75),J(-.7,.57,-7.15),J(2.54,-1.77,-2.64)],n=[36,27,41,52,33],i=n.map((v,g)=>n.slice(0,g).reduce((p,_)=>p+_,0)),s=t.flatMap((v,g)=>Array.from({length:n[g]},()=>({i:g,p:v.clone().add(J(Qe(-1.36,1.36),Qe(-.42,.42),Qe(-.63,.63))),v:J(g%2?-.46:.46,Qe(-.17,.17),Qe(-.1,.1)),size:Qe(.068,.189)*(g===3?.83:1)}))),a=new le.InstancedMesh(r,e,s.length);a.frustumCulled=!1,on.add(a);let o=new le.Object3D,l=J(),c=J(),u=J(),h=J(),f=J(),d=J(),m=J(1,0,0);return(v,g)=>{let p=v-E.swirlAt<6;for(let _=0;_<s.length;_++){let y=s[_],{i:x,p:w,v:S,size:A}=y;u.setScalar(0),h.setScalar(0),c.setScalar(0);let C=0;for(let O=i[x],B=O+n[x];O<B;O++){let G=s[O];if(G.i!==x||O===_)continue;let V=f.subVectors(w,G.p).lengthSq();V<.47&&(u.add(G.p),h.add(G.v),C++,V<.048&&c.addScaledVector(f,1/(.004+V)))}l.copy(c).multiplyScalar(.24),C&&l.addScaledVector(u.multiplyScalar(1/C).sub(w),.56).addScaledVector(h.multiplyScalar(1/C).sub(S),1.06);let M=v*.39+x*2.43;d.copy(t[x]).add(f.set(1.85*F(M),.42*q(M*1.22),.82*q(M*.81)));let b=p&&x===1;if(E.blend>.04&&!b){let O=(x%2?1:-1)*(2.33+.92*F(M*.71)),B=2+x*2.44+2.55*q(M);d.lerp(Ni.copy(E.hero).addScaledVector(E.forward,B).addScaledVector(E.right,O).add(J(0,.87*F(M*1.7+x)+.34,0)),E.blend)}b&&d.copy(E.stir).add(f.set(.46*q(v*2+_*.76),.29*F(v*2+_*.76),.33*F(v*2+_*.76))),l.addScaledVector(f.subVectors(d,w),b?3.9:.34);let I=1-Ve(f.subVectors(w,E.tail).length()/3.6);l.addScaledVector(f,I*1.62),l.y+=I*1.46*F(v*1.06-6.61);let U=f.subVectors(w,E.eye).length();U<.56&&l.addScaledVector(f,6),U=f.subVectors(w,E.tip).length(),U<1.06&&l.addScaledVector(f,2.6),E.call>.1&&l.addScaledVector(f.normalize(),E.call*.43),l.y+=.06*q(_+v*1.62),S.addScaledVector(l,g).clampLength(.22,b?3.46:.58+.8*E.speed),w.addScaledVector(S,g),o.position.copy(w),o.scale.setScalar(A),o.quaternion.setFromUnitVectors(m,f.copy(S).normalize()),o.updateMatrix(),a.setMatrixAt(_,o.matrix)}a.instanceMatrix.needsUpdate=!0}}var uT=hT();function g_(r,e,t){fo=0,cT(r,e),uT(r,e),t==null||t(r),po.setDrawRange(0,fo),po.attributes.position.needsUpdate=!0,po.attributes.props.needsUpdate=!0}var Oi=[["\u7EEF\u73CA\u82B1\u56ED","\u9E7F\u89D2\u73CA\u745A \xB7 \u8776\u9C7C","ff987c"],["\u7FE1\u7FE0\u85FB\u6797","\u5DE8\u85FB \xB7 \u6D77\u9F9F","69e2bd"],["\u6C89\u661F\u53E4\u57CE","\u77F3\u62F1\u5ECA \xB7 \u9EC4\u91D1\u9C7C\u7FA4","efcc85"],["\u6708\u4F1E\u79D8\u5883","\u8367\u5149\u4F1E\u6797 \xB7 \u6C34\u6BCD","ff9cdc"],["\u661F\u7A79\u4E4B\u6D77","\u5F26\u6708 \xB7 \u661F\u6CB3 \xB7 \u8760\u9CBC","adbeff"]],{floor:Ls,round:v_}=Math;function rh(r,e){let t=Ls((r+24+6*F(e*.08)+3*F(r*.04+e*.05))/48),n=Ls((-e+24+5*F(r*.091)-4*F(e*.067))/48),i=Ls(n/5),s=n-i*5;return(5+(t*3+i*2)%5+[[0,1,2,3,4],[0,2,3,1,4],[0,3,1,2,4],[0,2,1,3,4]][t*73+i*23&3][s])%5}function y_(r,e){let t=Math.imul(r+8287,1597334677)^Math.imul(e-6187,3812015801);return(n=0,i=1)=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s^=s+Math.imul(s^s>>>7,61|s),de(n,i,((s^s>>>14)>>>0)/4294967296)}}var ih=(r,e)=>-3.05-12.6*nd(r,e)+.71*F(r*.27+F(e*.41))+.48*F(e*.43+r*.23)+.49*q(r*.63-e*.18)+.19*F(r*1.24+e*.82),kt=11,vo=[],go=new Map,t0=[],r0=Qt(`
attribute vec4 dye;
attribute vec2 effect;
varying vec3 pt,nor,al,anchor;
varying vec4 params;
uniform vec3 driftWorld,heroLoc;
void main(){
 vec4 root=modelMatrix*instanceMatrix[3];
 anchor=root.xyz;
 vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 if(distance(anchor.xz,cameraPosition.xz)>62.){
 gl_Position=vec4(2.,2.,2.,1.);return;
 }
 float k=effect.x;
 if(k>0.){
 float a=tm*1.29+(root.x+driftWorld.x)*.62+(root.z+driftWorld.z)*.32+position.y*1.04;
 p.x+=k*(sin(a)*.46+.63);p.z+=k*cos(.82*a)*.32;
 }
 pt=p;al=dye.rgb;params=vec4(dye.w,effect.y,uv);
 nor=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,`
varying vec3 pt,nor,al,anchor;
varying vec4 params;
uniform vec3 driftWorld,heroLoc;

void main(){
 vec3 eye=cameraPosition;
 float d=distance(pt,eye);
 if(d>54.||cosmos>.985)discard;
 vec3 ab=heroLoc-eye;
 float s=sat(dot(pt-eye,ab)/max(.01,dot(ab,ab)));
 // Maintain an open view of the swimmer without deforming nearby scenery.
 float tube=distance(pt,eye+ab*s);
 float cut=(1.-curve(.09,.984,cosmos))*curve(.6,1.42,d)*curve(.42+.68*s,.93+.68*s,tube);
 float tag=floor(params.y+.5);
 if(tag==1.)cut=(1.-curve(.12,.97,cosmos))*curve(.26,.51,d);
 cut*=1.-curve(45.,54.,d);
 if(cut<1.&&cut<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 vec3 n=normalize(nor);
 if(dot(n,eye-pt)<0.)n=-n;
 vec3 pos=pt+driftWorld;
 vec2 q=pos.xz+pos.yy*vec2(.58,.39);
 float speck=noise2(q*61.);
 float stain=fb(q*2.);
 float light=sat(n.y*.42+.48+dot(n,vec3(-.14,0.,.17)));
 float caust=water(pt+driftWorld*.23);
 float rim=sq(1.-sat(abs(dot(n,normalize(eye-pt)))));
 float glow=params.x;
 vec3 c=al*(.31+.68*light)*(.69+.51*stain+.11*speck);
 c+=glint*(.24*light+.02)*caust+.09*rim*sky;
 if(tag==1.){ // undulating floor and the edge of the star field
 float band=sin(q.x*14.+q.y*7.+6.*stain);
 c=mix(c,mix(mist,sky,.41)*(.33+.28*light),.38);
 c*=.82+.54*stain+.063*band;
 c+=.14*light*curve(.57,.67,stain)*vec3(.46,.87,.72);
 c+=.18*glint*caust;
 if(params.x>.002&&params.x>hash(floor(gl_FragCoord.xy))*.56+.13)discard;
 }else if(tag==3.){ // carved limestone
 c+=vec3(.13,.089,.046)*curve(.63,.8,stain);
 c=mix(c,vec3(.035,.19,.18),curve(.54,.79,stain)*.79);
 }else if(tag==4.){
 c+=al*.32*pow(.5+.5*cos(params.z*94.),4.);
 }
 if(tag==1.)glow=0.;
 c+=al*glow*(.93+.25*sin(tm*1.61+pos.y*3.+anchor.x)+night*.18+song*.4);
 vec3 haze=mix(abyss,mist,.35+.66*curve(-4.,3.7,pt.y));
 c=mix(c,haze,1.-exp(-max(0.,d-2.)*(.056+.021*depth)));
 vec3 look=normalize(pt-eye);
 float azimuth=atan(look.x,-look.z);
 float a=atan(.74*sin(2.28*azimuth+.108),.457-look.y);
 float curtain=fb(vec2(14.*a,tm*.086));
 c+=glint*curve(1.8,18.,d)*(.038+.62*curtain*curtain*curtain)*curve(-.69,.61,look.y);
 c+=sun*curve(6.,21.,d)*.055*sq(noise2(vec2(a*94.+curtain,tm*.15)));
 c+=glint*.05*curve(4.,18.,d)*(.54+.38*sin((pt.x+pt.z)*.83+pt.y*.18));
 gl_FragColor=vec4(c,1.);
}`,{side:le.DoubleSide},{driftWorld:wt(J()),heroLoc:wt(E.hero)});function td(){let r=[],e=[],t=[],n=[],i=[],s=(u,h,f,d,m,v)=>{let g=r.length/3,p=typeof f=="string"?jc(f):null;for(let _=0;_<=h;_++)for(let y=0;y<=u;y++){let x=y/u,w=_/h,S=g+_*(u+1)+y,[A,C,M,b=0,I=1,U=0]=v(x,w),O=p||f(x,w);r.push(A,C,M),e.push(O.r*I,O.g*I,O.b*I,d+U),t.push(b,m),n.push(x,w),y<u&&_<h&&i.push(S,S+1,S+u+1,S+1,S+u+2,S+u+1)}};function a(u,h,f,d,m,v,g,p=0,_=10,y=6){s(_,y,g,p,0,(x,w)=>[u+q(Xe*x)*F(ht*w)*d,h-m*q(ht*w),f+F(Xe*x)*F(ht*w)*v])}function o(u,h,f,d,m,v=0,g=0,p=7){let _=h.clone().sub(u).normalize(),y=J(0,0,1).cross(_);y.lengthSq()<.01&&(y=J(1,0,0).cross(_)),y.normalize();let x=y.clone().cross(_);s(p,1,m,v,g,(w,S)=>{let A=u.clone().lerp(h,S),C=de(f,d,S);return[...A.addScaledVector(y,q(Xe*w)*C).addScaledVector(x,F(Xe*w)*C)]})}function l(u,h,f,d,m,v,g,p=0,_=12,y=3){o(J(u,h,f),J(u,h+v,f),d,m,g,p,y,_)}function c(u=!1){let h=new le.BufferGeometry;return In(h,"position",r,3),In(h,"uv",n,2),In(h,"dye",e,4),In(h,"effect",t,2),h.setIndex(i),u&&(h=h.toNonIndexed()),h.computeVertexNormals(),h}return{patch:s,ball:a,span:o,column:l,finish:c}}var M_={};function or(r,e,t=!1,n=420){let i=td(),s=y_(97,vo.length);e(i,s);let a=i.finish(t);if(r==="arch"){let l=a.attributes.effect;for(let c=0;c<l.count;c++)l.setY(c,6)}let o=new le.InstancedMesh(a,r0,Math.ceil(n*2.25));o.count=0,o.frustumCulled=!1,o.instanceMatrix.setUsage(le.DynamicDrawUsage),a.computeBoundingSphere(),o.userData.key=r,on.add(o),vo.push(o),M_[r]=o}or("rock",({patch:r},e)=>{r(11,6,"2d4162",0,0,(t,n)=>{let i=Xe*t,s=(1-n)**.258*(1+.168*q(i*5+n*3)+.13*q(i*3-n*11)+.09*q(i*8+n*12));return[s*q(i)+.44*n,n*1.44-.39+.127*F(i*4)*F(ht*n),s*F(i),0,.4+n*.62]})},!0,1300);or("blade",({patch:r},e)=>{for(let t=0;t<10;t++){let n=e(0,Xe),i=e(.043,.144),s=e(.26,1.17),a=e(-.2,.2),o=e(-.22,.22);r(2,4,t%3===0?"22bcb6":"327e9c",.03,0,(l,c)=>{let u=i*(2*l-1)*(1-c**2),h=s*c*c*.54;return[a+u*F(n)+h*q(n),s*c-.12,o+u*q(n)-h*F(n),c*.25,.43+c*.62]})}},!1,1200);for(let r=0;r<3;r++)or("fan"+r,({span:e,ball:t},n)=>{let i=["ff527d","ff9562","bc54e3"][r],s=["ffc9c6","ffe9a4","e5c0ff"][r];function a(o,l,c,u,h,f){let d=o.clone().add(J(F(l)*u,q(l)*u,c*u)),m=o.clone().lerp(d,.54).add(J(u*n(-.15,.15),u*.08,u*n(-.13,.13))),v=.06+(4-f)*.08;if(e(o,m,h,h*.84,i,v,0,5),e(m,d,h*.86,h*.67,i,v+.03,0,5),!f){t(...d,.036,.053,.036,s,.97,5,3);return}if(f<4&&n()<.72){let g=m.clone().add(J(n(-.1,.1),n(.096,.26),n(-.12,.12)));e(m,g,.026,.018,i,v+.19,0,5),t(...g,.029,.037,.029,s,.85,4,3)}for(let g of[-1,1])a(d,l*.66+g*n(.29,.92),c*.51+n(-.55,.55),u*n(.67,1.04),h*.71,f-1)}a(J(0,-.11,0),.05,0,.49,.118,4);for(let o of[-1,1])a(J(0,.012,0),o*1.01,n(-1,1),.48,.069,3)},!1,250);or("shelf",({patch:r},e)=>{for(let t=0;t<6;t++){let n=t*2.41,i=t*.116,s=e(.36,.87);r(18,4,t%2?"f67875":"f39b50",.07,0,(a,o)=>{let l=a*Xe,c=s*o*(1+.085*q(l*6));return[.34*q(n)+c*q(l),i+.207*o*o+.071*q(7*l)*o,.34*F(n)+c*F(l),0,.61+.36*o,o**9*.61]})}});or("kelp",({patch:r,ball:e},t)=>{for(let n=0;n<4;n++){let l=function(c){return[s+.43*F(o+c*4),i*c,a+.31*q(5*c+o)]},i=t(4.7,8.9),s=t(-.51,.51),a=t(-.48,.48),o=t(0,ht*2);r(4,16,"88a44c",0,0,(c,u)=>{let[h,f,d]=l(u);return[h+.039*q(c*Xe),f,d+.039*F(c*Xe),u*1.4]});for(let c=0;c<16;c++){let u=(c+1)/18,h=c*2.46+o,f=t(.6,1.19),[d,m,v]=l(u);r(2,5,["3daf77","a4c748","1a9167","72b958"][c%4],.066,0,(g,p)=>{let _=(.62*p+.29*F(p*2.6))*f,y=(g-.5)*F(p*ht)**.69*.47;return[d+q(h)*_-F(h)*y,m+f*(.79*p**1.7-.09*F(ht*g)+.13*F(p*7)),v+F(h)*_+q(h)*y,u*1.4+p*.35,.49+.54*p,.2*p**5]})}}},!1,180);or("anemone",({patch:r,ball:e},t)=>{for(let n=0;n<32;n+=1){let i=2.4*n,s=Math.sqrt(n/32),a=q(i),o=F(i),l=t(.23,.58)*(1-s*.32),c=t(.019,.041);r(6,6,n%3?"ff745b":"f984be",.08,0,(u,h)=>{let f=c*(1-h*.42+.4*h**8),d=s*(.14+.27*h)+.04*F(6*h+i);return[a*d+f*q(Xe*u),l*h-.09,o*d+f*F(Xe*u),.18*h*h,.3+.78*h,h**6*1.52]})}},!1,310);or("tower",({column:r,patch:e},t)=>{for(let n=0;n<4;n++)r(0,n*.174-.12,0,.93-n*.12,.92-n*.12,.19,"9bb7b2");r(0,.56,0,.47,.364,4.2,"cfbf9d",.02,18);for(let n=0;n<12;n++){let i=n*Xe/12;r(.396*q(i),.55,.396*F(i),.057,.029,4.12,"d8c595",0,5)}for(let n of[.62,.86,4.4,4.55,4.68,4.8])r(0,n,0,n>4.7?.68:.514,n>4.7?.69:.53,.131,n>4.4?"ffe5a1":"8db6a5",n===4.55?.48:0);r(0,4.92,0,.69,0,.023,"bfb082")},!1,250);or("arch",({column:r,span:e,patch:t,ball:n})=>{for(let i of[-1,1]){let s=i*2.48;r(s,-.2,0,.57,.41,3.86,"d7c59c",.02,12);for(let a of[0,.22,3.32,3.49])r(s,a,0,.68,.64,.18,"ddbc7d",.1)}for(let i=0;i<19;i++){let s=(a,o,l)=>{let c=ht*(i+.015+.97*a)/19;return[o*q(c),3.62+o*F(c),l]};for(let a of[-1,1])t(1,1,"d6cda6",0,3,(o,l)=>s(o,2.04+.87*l,.46*a));for(let a of[2.04,2.91])t(1,1,"b1b6a6",0,3,(o,l)=>s(o,a,l*.92-.46));for(let a of[0,1])t(1,1,"b9ac89",0,3,(o,l)=>s(a,2.04+.87*o,l*.92-.46));for(let a of[-1,1])n(...s(.5,2.41,a*.48),.095,.095,.044,"ffda7d",1.34,5,4)}},!0,80);or("lantern",({column:r,patch:e,ball:t})=>{r(0,-.16,0,.31,.107,2.83,"8771c5",.21),e(32,9,"e384ff",.28,4,(n,i)=>{let s=Xe*n,a=i*1.82,o=F(a)*(1+.058*q(s*12)*i);return[q(s)*o,2.6+.66*q(a)+.056*q(s*12)*i,F(s)*o,0,1,i**9*1.28]});for(let n=0;n<18;n++){let i=n*Xe/18,s=.87;r(s*q(i),1.83+.24*F(i*4),s*F(i),.008,.024,.71-.24*F(i*4),"eaaaff",.68,4),t(s*q(i),1.83+.24*F(i*4),s*F(i),.04,.114,.04,"ffccff",1.69,5,4)}},!1,230);var fT=["5792ac","336e60","b4a575","4a497e","10123e"].map(jc);function nd(r,e){let t=Ls(r/kt),n=Ls(e/kt),i=Ve(r/kt-t),s=Ve(e/kt-n),a=(o,l)=>+(rh((t+o)*kt,(n+l)*kt)===4);return de(de(a(0,0),a(1,0),i),de(a(0,1),a(1,1),i),s)}function dT(r,e){let t=Ls(r/kt),n=Ls(e/kt),i=Ve(r/kt-t),s=Ve(e/kt-n),a=(o,l)=>fT[rh((t+o)*kt,(n+l)*kt)];return a(0,0).clone().lerp(a(1,0),i).lerp(a(0,1).clone().lerp(a(1,1),i),s)}function pT(r,e){let t=r*kt,n=e*kt,i=y_(r,e),s=[],a=[],o=rh(t,n);function l(h,f,d,m,v=m,g=i(0,Xe),p=ih(f,d)){let _=M_[h],y=_.geometry.boundingSphere,x=new le.Matrix4().compose(vT.set(f-t,p,d-n),mT.setFromAxisAngle(gT,g),xT.set(m,v,m)),w=y.center.clone().applyMatrix4(x),S=y.radius*We(m,v)+(h==="kelp"?2:.52);s.push({obj:_,transform:x,center:w,radius:S,x:f,z:d,key:h,sz:m,sy:v})}let c=td();c.patch(16,16,(h,f)=>dT(t+(h-.5)*kt,n+(f-.5)*kt),0,1,(h,f)=>{let d=(h-.5)*kt,m=(f-.5)*kt,v=t+d,g=n+m,p=ih(v,g)+.11*F(v*3+g*1.74)*q(g*3.17);return[d,p,m,0,.74+.33*Ve((p+4.2)*.48),nd(v,g)]});let u=new le.InstancedMesh(c.finish(),r0,1);if(u.setMatrixAt(0,new le.Matrix4),u.computeBoundingSphere(),on.add(u),o===4)return{things:s,lights:a,floor:u};for(let h=0;h<13;h++){let f=t+i(-5.6,5.6),d=n+i(-5.6,5.6),m=i(.47,1.78),v=Rn(f)>4.3&&h<1,g=v?i(1.7,4.3):i(.41,1.42);if(Rn(f)<2.16&&(g*=.43),l("rock",f,d,m*(v?1.4:1),g),h%2===1&&l("blade",f-.52,d+.22,i(.64,1.66)),h<6&&!v&&Rn(f)>1.88){let p="fan"+x_(i(0,3));l(p,f,d,i(.35,.86),i(.34,1.18),i(-.8,.8),ih(f,d)+g*.91)}}for(let h=0;h<14;h++){let f=t+i(-5.23,5.23),d=n+i(-5.23,5.23);Rn(f)<2.52&&(f+=f<0?-2.7:2.7),o>0&&f>-6.75&&f<-.5&&(f-=4.61),o>0&&f>1.9&&f<8.35&&(f+=6.79);let m=i(.61,1.41),v=["fan"+x_(i(0,3)),"kelp","tower","lantern"][o];h<[11,4,3,6][o]?(o===0&&h%3===1&&(v="shelf"),o===2&&(m=i(.67,1.31)),l(v,f,d,m,o===2?m*i(.5,1.21):m,o===0?i(-.98,.98):i(0,Xe)),o>=3&&a.push([f,ih(f,d),d,m,o])):l(h%3?"blade":"shelf",f,d,i(.41,1.32))}for(let h=0;h<(o===0?6:3);h++){let f=t+i(-4.8,4.8),d=n+i(-4.8,4.8);l("anemone",f,d,i(.74,1.87))}if(o===2){let h=We(-3.39,ih(t,n)-.33);l("arch",t,n,1.04,1.07,i(-.19,.19),h-.1);for(let f of[-1,1])l("tower",t+f*3.87,n-2,1.13,r===0?.38:1.18,0)}return{things:s,lights:a,floor:u}}var x_=Math.floor,jf=new le.Matrix4,mT=new le.Quaternion,gT=J(0,1,0),vT=J(),xT=J(),n0=1/0,i0=1/0,_T=new le.Matrix4,e0=new le.Frustum,mo=new le.Sphere,__=J(),ed=J(1e6,1e6,1e6),b_=new le.Quaternion,S_=0,w_=0,Qf=!1;function yT(){e0.setFromProjectionMatrix(_T.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse)),ed.copy(mt.position).add(E.travel),b_.copy(mt.quaternion),S_=mt.fov,w_=mt.aspect;for(let r of vo)r.count=0;for(let[r,e]of id){let t=go.get(n0+r+"|"+(i0+e));if(!t)continue;let n=t.floor.position;if(mo.center.copy(n),mo.radius=19,!!e0.intersectsSphere(mo))for(let i of t.things){let{obj:s,transform:a,center:o,radius:l,key:c,x:u,z:h,sy:f,sz:d}=i;if(s.count>=s.instanceMatrix.count)continue;let m=(u-ed.x)**2+(h-ed.z)**2;m>(54+l)**2||c==="anemone"&&m>460||c==="blade"&&m>1100||c.startsWith("fan")&&m>1280||m>1620&&d<.88&&f<1.14||(mo.center.copy(o).add(n),mo.radius=l+1.3,e0.intersectsSphere(mo)&&(jf.copy(a),jf.elements[12]+=n.x+E.travel.x,jf.elements[14]+=n.z+E.travel.z,s.setMatrixAt(s.count++,jf)))}}for(let r of vo)r.visible=r.count>0,r.visible&&(r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,r.count*16),r.instanceMatrix.needsUpdate=!0)}var id=[];for(let r=-7;r<=7;r++)for(let e=-7;e<=7;e++){let t=r*r+e*e;t<=54&&id.push([r,e,t])}id.sort((r,e)=>r[2]-e[2]);function T_(){let r=E.travel.x,e=E.travel.z,t=v_(r/kt),n=v_(e/kt),i=t!==n0||n!==i0;if(i){n0=t,i0=n;let a=new Set;t0.length=0;for(let[o,l]of id){let c=t+o,u=n+l,h=c+"|"+u;a.add(h);let f=go.get(h);f||(f=pT(c,u),f.x=c*kt,f.z=u*kt,go.set(h,f)),t0.push(...f.lights)}for(let[o,l]of go)a.has(o)||(on.remove(l.floor),l.floor.geometry.dispose(),l.floor.dispose(),go.delete(o))}let s=E.stars>.985;for(let a of go.values()){let o=a.floor;o.position.set(a.x-r,0,a.z-e),o.visible=!s}if(s){if(!Qf)for(let a of vo)a.visible=!1;Qf=!0;return}__.copy(mt.position).add(E.travel),(i||Qf||ed.distanceToSquared(__)>.2||Math.abs(b_.dot(mt.quaternion))<.99996||Math.abs(S_-mt.fov)>.65||mt.aspect!==w_)&&yT(),Qf=!1;for(let a of vo)a.position.copy(E.travel).negate();r0.uniforms.driftWorld.value.copy(E.travel)}function E_(r){for(let[e,t,n,i,s]of t0){let a=e-E.travel.x,o=n-E.travel.z;a*a+o*o>730||Dn(a,t+i*2.54,o,i*3.3,3,.78,.55+.22*F(e+r*1.33))}if(E.stars>.001)for(let e=0;e<780;e+=1){let t=2.4*e+r*.031,n=2+e*3.761%14,i=F(t*3.25+r*.11)*.54+.37*q(e*17.26+r*.6),s=-2.39+.029*n*n+i+.08*n*F(e*.26),a=E.stars*(.63+.36*q(e*44.13+r*1.57));Dn(q(t)*n,s,F(t)*n,.026+(e%13===0?.116:.018),e%13===0?1:0,e%3===0?.94:.26,a*1.04)}}var MT=Qt(`
attribute vec4 dye;attribute vec2 effect;
varying vec3 pt,n,al,loc;
varying vec3 tag;
void main(){
 vec3 p=position;
 float kind=effect.y;
 float phase=tm*(kind==2.?1.48:kind==3.?2.4:kind==4.?1.74:kind==5.?2.51:6.2)+float(gl_InstanceID)*2.79;
 if(kind==2.||kind==3.){
 float v=abs(p.z);
 p.y+=effect.x*sin(phase-v*1.35+p.x*.92);
 p.x+=effect.x*.27*cos(phase-v*.82);
 }else if(kind==4.){
 p.z+=curve(.64,-2.32,p.x)*.34*sin(phase*1.5+p.x*1.76);
 }else{
 p.z+=curve(.19,-.92,p.x)*.23*sin(phase+p.x*3.45);
 }
 pt=(instanceMatrix*vec4(p,1.)).xyz;
 n=normalize(mat3(instanceMatrix)*normal);loc=position;
 al=dye.rgb;tag=vec3(kind,dye.w,effect.x);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`,`
varying vec3 pt,n,al,loc,tag;
void main(){
 vec3 normal=normalize(n),eye=normalize(cameraPosition-pt);
 if(dot(eye,normal)<0.)normal=-normal;
 float d=distance(cameraPosition,pt),top=sat(.49+normal.y*.42+.17*normal.z);
 vec3 c=al*(.48+.58*top)+tag.y*al;
 float edge=pow(1.-sat(dot(normal,eye)),2.7);
 if(floor(tag.x+.5)==2.){
 vec2 q=loc.xz*vec2(4.8,6.);
 q.x+=.5*floor(q.y);
 float spot=length(fract(q)-.5);
 c+=vec3(.24,.17,.045)*curve(.37,.48,spot);
 c*=.76+.36*noise2(q);
 }
 if(floor(tag.x+.5)==3.){
 float a=length(fract(vec2(loc.x*12.,loc.z*7.))-.5);
 c+=mix(glint,bio,.56)*curve(.17,.058,a)*curve(.19,.79,abs(loc.z))*(1.+cosmos);c+=vec3(.43,.27,.82)*edge*cosmos;
 }
 if(floor(tag.x+.5)==4.&&loc.x>.33&&loc.x<.81){
 c*=1.-.6*pow(.5+.5*cos(loc.x*59.+loc.y*5.),5.)*curve(.07,.20,abs(loc.z));
 }
 if(floor(tag.x+.5)==1.&&loc.x>-.35)c*=.22+.78*curve(.21,.49,abs(sin(loc.x*9.-.56*loc.y)));
 c+=glint*(.25*water(pt)*top+.29*edge);
 gl_FragColor=vec4(fogSea(c,pt,d-2.8),1.);
}`,{side:le.DoubleSide});function s0(r,e,t,n,i){for(let s of[-1,1])r.ball(e,t,n*s,i*.91,i,i*.72,"13142b",0,8,6),r.ball(e+i*.25,t+i*.29,(n+.64*i)*s,i*.26,i*.26,i*.14,"fffadd",.96,6,4)}function bT(r){r.ball(0,-.04,0,.78,.255,.55,"f4df9b"),r.patch(32,12,"729949",0,2,(e,t)=>{let n=Xe*e,i=F(t*ht*.52);return[.83*i*q(n),.31*q(t*ht*.52)+.022+.022*q(12*n)*t,.63*i*F(n),0,.74+.34*t,t**15*.55]});for(let e=0;e<2;e++)r.patch(36,2,"edc783",.18,2,(t,n)=>{let i=Xe*t,s=.68+e*.31+n*.022;return[.83*s*q(i),.02+.31*Math.sqrt(We(0,1-s*s))+.021*q(12*i)*s,.63*s*F(i)]});r.ball(.73,-.072,0,.37,.146,.196,"799751"),r.ball(1.02,-.018,0,.29,.194,.214,"a7bf73",0,14,9),r.ball(1.15,-.086,0,.177,.093,.18,"f6d891"),s0(r,1.14,.033,.179,.053);for(let e of[-1,1])for(let t=0;t<2;t++)r.patch(12,13,t?"70a17b":"79ae7d",.02,2,(n,i)=>{let s=n*Xe,a=(1-i)**.64,o=t?.56:1.05;return[(t?-.42:.47)-i*i*(t?.57:.81)+a*q(s)*(t?.16:.26),-.045+.08*a*F(s)-.19*i,e*(.32+i*o),i*(t?.19:.51),.85+.29*a]})}function ST(r){r.ball(0,.015,0,1,.198,.59,"425590");for(let e of[-1,1])r.patch(26,24,"334583",.11,3,(t,n)=>{let i=t*Xe,s=(1-n)**1.4;return[.08-.72*n*n+.93*s*q(i),.029+.173*s*F(i)+.067*n,e*(.22+1.93*n),.95*n**1.48,.93+.26*q(i),.48*n**4]}),r.patch(9,12,"5b94ae",.1,3,(t,n)=>{let i=t*Xe;return[.64+n*.69,.04+.11*F(i)*(1-n)-.1*F(n*ht),e*(.27-.17*n+.099*q(i))]});s0(r,.594,.073,.446,.056),r.span(J(-.65,0,0),J(-2.55,.09,0),.046,.005,"599dc6")}function A_(r,e){let t=e?"ffc647":"ff902b";r.patch(13,17,t,.23,1,(n,i)=>{let s=Xe*n,a=F(ht*i)**.8;return[1.22*i-.54,.444*a*q(s),.159*a*F(s)]}),r.patch(8,5,"ffd856",.46,5,(n,i)=>[-.39-i*.48+Rn(q(Xe*n))*.076*i,(.075+i*.33)*q(Xe*n),.035*F(Xe*n)]);for(let n of[-1,1])r.patch(7,6,"ffed93",.41,5,(i,s)=>[.04-.52*s+.25*q(i*Xe)*(1-s),n*(.297+s*.422),.02*F(i*Xe)]);s0(r,.429,.051,.102,.063)}var wT=[r=>A_(r,!1),bT,r=>A_(r,!0),ST],TT=wT.map((r,e)=>{let t=td();r(t);let n=new le.InstancedMesh(t.finish(),MT,32);return n.frustumCulled=!1,on.add(n),{o:n,w:0,zone:[0,1,2,4][e],amount:[19,5,28,6][e],size:[.18,.59,.156,.82][e]}}),sh=new le.Object3D,xo=J();function C_(r,e){for(let t of TT){let{o:n,amount:i,zone:s,size:a}=t;if(t.w=de(t.w,s===4?E.stars:s===E.zone?1:0,1-Math.exp(-2.52*e)),n.count=0,t.w<.016){n.visible=!1;continue}n.visible=!0;let o=s===0||s===2;for(let l=0;l<i;l++){let c=l*1.618,u=c+r*(o?.65:.27),h=l%2===0?1:-1,f=(E.trip*.28+r*.39+c*3.17)%18,d=o?3+2.63*F(.46*r+h)+F(u*1.4)*1.12:13-f,m=o?h*1.8+1.15*q(u)+F(.54*r)*1.39:h*(2.41+1.19*F(u)),v=o?-.64+.6*F(u*2.78)+.58*F(r*.58+h):.4+.93*q(c*3.42)+.51*F(u*1.24);!o&&l===0&&(d=3+2.3*F(.29*r),m=1.91+.44*q(r*.56),v=-.78+.38*F(u)),xo.copy(E.hero).addScaledVector(E.forward,d).addScaledVector(E.right,m),xo.y+=v;let g=t.w*a*(.85+.2*q(42*c))*Ve((xo.distanceTo(mt.position)-1.54)/1.21);if(!o&&l&&(g*=Ve(f/2)*Ve((18-f)/2)),o){let p=E.eye.clone().sub(mt.position),_=xo.clone().sub(mt.position).dot(p)/We(.01,p.lengthSq());_<1.05&&(g*=Ve((xo.distanceTo(p.multiplyScalar(_).add(mt.position))-.26)/.44))}g<.001||(sh.position.copy(xo),sh.scale.setScalar(g),sh.rotation.set(.16*q(u),ht/2-E.heading+(o?.8:.47)*q(u*.8),.14*F(u),"YZX"),sh.updateMatrix(),n.setMatrixAt(n.count++,sh.matrix))}n.instanceMatrix.needsUpdate=!0}}var ET={compass:'<circle cx="12" cy="12" r="10"/><path d="M12 4 8.5 17 12 15l3.5 2Z" fill="currentColor"/><path d="M2 12h2m16 0h2"/>',play:'<path d="M6 4 20 12 6 20Z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',swim:'<circle cx="18" cy="10" r="2.3"/><path d="M3 15l9-6-5-3 4-3m-3 9 5 3m-11 4q2-3 5 0t5 0 5 0 5 0"/>',sunrise:'<path d="M2 17h20M5 20h14M6 14a6 6 0 1 1 12 0M12 2v3M3.6 6l2 2M20.4 6l-2 2M2 12h1M21 12h1"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2.1 2.1m11.2 11.2 2.1 2.1M4.3 19.7l2.1-2.1M17.6 6.4l2.1-2.1"/>',sunset:'<path d="M2 15h20M4 18h5m2 0h9M8 21h8M5 15a7 7 0 0 1 14 0M3 6C5 5 7 6 8 7c2-2 3-3 5-3"/>',moon:'<path d="M20.6 15.4A9.2 9.2 0 0 1 8.8 3a9.4 9.4 0 1 0 11.8 12.4Z"/><path d="M16 2l.9 3.1L20 6l-3.1 1-.9 3-1-3-3-1 3-.9Z" fill="currentColor" stroke="none"/><path d="M21 9v3m-1.5-1.5h3"/>',muted:'<path d="M3 10v4m4-7v10m4-14v18m4-15v12m4-9v6m3-4v2" opacity=".6"/><path d="M3 3l18 18"/>',sound:'<path d="M2 10v4M6 6v12M10 3v18m4-13v8m4-11v14m4-9v4"/>',full:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m13-5v5h-5"/>',shrink:'<path d="M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5"/>',lens:'<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4.2"/><path d="M18.5 9h.01"/>',help:'<path d="M8.2 8.4a3.92 3.92 0 1 1 5.1 3.73c-.8.37-1.3 1-1.3 2.12v.45"/><circle cx="12" cy="18.4" r=".65" fill="currentColor"/><circle cx="12" cy="12" r="10"/>',cine:'<rect x="2" y="5" width="14.8" height="14" rx="3"/><path d="M17 10l5-3v10l-5-3"/>',eye:'<path d="M1.5 12Q12-4 22.5 12Q12 28 1.5 12Z"/><circle cx="12" cy="12" r="3.6"/>',focus:'<path d="M8 3H5Q3 3 3 5v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m13-5v3q0 2-2 2h-3"/><circle cx="12" cy="12" r="5"/>',panorama:'<path d="M2 5q10 3 20 0v14q-10-3-20 0ZM3 16l5-6 4 4 3-3 6 5"/><circle cx="16" cy="9.5" r=".7"/>',bubble:'<circle cx="8.8" cy="14.7" r="6.1"/><circle cx="16.8" cy="6.3" r="3.5"/><circle cx="19.6" cy="15.9" r="1.65"/><path d="M5.7 14.4q.2-2.1 2.4-2.6"/>',song:'<path d="M12 20c0-9-5.2-5.7-10-15 5.2.8 8.6 1.2 10 5 1.4-3.8 4.8-4.2 10-5-4.8 9.3-10 6-10 15ZM5 21q6-2 14 0" /><path d="M12 1v5M10 3.5h4" stroke-width="1.1"/>',up:'<path d="m5 15 7-7 7 7"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',water:'<path d="M2 8q2-3 5 0t5 0 5 0 5 0M2 14q2-3 5 0t5 0 5 0 5 0M8 19h8"/>',check:'<path d="m5 13 4 4L20 6"/>'},lr=r=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+ET[r]+"</svg>",Te=r=>document.querySelector(r),ah=["\u6A2A\u5E45\u8DDF\u6E38","\u7B2C\u4E00\u4EBA\u79F0\u4F34\u6E38","\u5FAE\u8DDD\u7279\u5199","\u5B8F\u5927\u8FDC\u666F","\u80CC\u540E\u8FFD\u8E2A"],a0=["cine","eye","focus","panorama","compass"],rd=["\u6668\u66E6\u7834\u6D77","\u5348\u540E\u73CA\u745A\u6D77","\u9EC4\u660F\u843D\u65E5\u7194\u91D1","\u6DF1\u6D77\u6781\u5149\u661F\u591C"];function I_(){document.querySelectorAll("[data-icon]").forEach(r=>r.innerHTML=lr(r.dataset.icon)),Te("#mark").innerHTML=Te("#logo").innerHTML,Te("#times").innerHTML=["\u6668\u66E6","\u5348\u540E","\u9EC4\u660F","\u661F\u591C"].map((r,e)=>'<button data-phase="'+e+'" title="'+rd[e]+"  \xB7  "+(e+1)+'" aria-pressed="'+(e===3)+'">'+lr(["sunrise","sun","sunset","moon"][e])+r+"</button>").join(""),Te("#views").innerHTML=ah.map((r,e)=>'<button data-view="'+e+'" aria-pressed="'+(e===0)+'">'+lr(a0[e])+r+lr("check")+"</button>").join("")}var R_;function Yn(r){let e=Te("#toast");e.textContent=r,e.classList.add("show"),clearTimeout(R_),R_=setTimeout(()=>e.classList.remove("show"),2110)}var AT=Bt,ld={whales:.55,waves:.32},Ns=new Map,sd=new Map,cd={},rn=!0,st,oh,Fs,Os,ad,Us,P_,yo=!1,D_=0,hd=1/0,L_=-1,Bi=!1,U_=-1,o0=0;function CT(r){return new Promise((e,t)=>{let n=URL.createObjectURL(new Blob([`(()=>{var{sin:u,cos:b,PI:I,exp:H,log:_,max:J,min:W,pow:e0}=Math,j=2*I,K=t=>()=>(t=Math.imul(1664525,t)+1013904223>>>0)/2147483648-1,$=t=>W(1,J(t,0));function V(t){return t=$(t),t*t*(3-2*t)}function k(t,r){let e=r*(t.length-1),l=Math.floor(e),n=e-l,a=t[J(l-1,0)],s=t[l],c=t[W(l+1,t.length-1)],o=t[W(l+2,t.length-1)];return s+.5*n*(c-a+n*(2*a-5*s+4*c-o+n*(3*(s-c)+o-a)))}var x=[[[518,571,562,573,619,623,617,611,608,609,601,595,602,594,587,601,610,591],[427,505,522,495,486,468,477,453,468,437,406,448,435,421,381],[212,240,246,243,241,238,234,230,232,229,231,226,217]],[[493,551,591,571,519,422,405,401,549,576,568,559,599,593,606,608,626,632],[527,488,476,465,467,435,446,414,365,390,372,341,410],[209,235,242,254,239,238,242,237,236,227,220,228,221]],[[512,543,551,583,601,608,611,599,572,554,567,562,577,568,531],[424,491,519,504,497,493,479,469,482,489,516,503,487,465],[206,231,247,236,241,236,243,250,247,244,228,224,214]]];function O(t,r=0){let e=K(313+r*719),l=Math.ceil(t*15.6),n=new Float32Array(l),a=[new Float32Array(l),new Float32Array(l)];function s(d,p,m,f,y,i){let g=m.map(_),h=0,B=0,C=e()*I,E=0,M=0,D=0,L=e()*I,w=1/t;for(let U=0;U<Math.floor(p*t);U++){let A=U*w/p,F=U*w,P=U+Math.floor(d*t),q=V(A/(i===1?.2:.24))*V((1-A)/(i===1?.48:.38)),v=i===1?1:i===2?.28:.17;E+=(e()-E)*w*131,M+=(E-M)*w*46,D+=(e()-D)*w*2100,C+=j*w*(5.4+.91*u(F*4.2+L)+1.12*u(F*1.82)+M*14),B+=j*w*(9.2+1.86*b(2.8*F)+.87*u(5.3*F+L));let z=V((A-.08)/.34),X=H(k(g,A))*(1+.005*u(C)+(.002+v*.025)*u(B+.9*M)*z+M*(.23+v*.83)+.053*E);h+=j*w*X;let Y=i===2?.47*u(h)+.81*u(2*h+.23)+.062*u(3*h):u(h)+(.033+v*.115)*u(2*h+.46)+.024*u(3*h),Z=.84+.098*u(C+.64)+(.038+.18*v)*b(B-.3)*z+.041*b(3.83*F+L),R=f*q*(Z*Y+(.128+v*.27)*D*(.88-.54*q)),G=I*.25*(1+y+.11*u(A*4+L));n[P]+=R,a[0][P]+=R*b(G)*.73,a[1][P]+=R*u(G)*.73}}let[c,o,T]=x[r%3];s(.04,[2.68,3.14,2.24][r],c,.455,-.21,0),s([4.02,4.46,3.64][r],1.91+.18*r,o,.295,.38,1),s([7.98,8.43,8.09][r],2.71,T,.278,-.27,2),r===2&&s(11.24,1.12,[651,528,486,464,477,506,487,408],.148,.48,1);for(let d=0;d<2;d++){let p=a[d],m=new Float32Array(l);for(let f=0;f<33;f++){let y=.027+Math.pow(f/32,1.36)*.832+.022*e(),i=Math.floor(y*t),g=(e()<0?-1:1)*(.067+.038*e())*H(-1.28*y);for(let h=i;h<l;h++)m[h]+=g*n[h-i]}for(let f of[.187,.327,.497,.691]){let y=Math.round((f+e()*.028)*t),i=0;for(let g=y;g<l;g++)i+=(m[g-y]-i)*(7900/t),m[g]+=i*.346}for(let f=0;f<l;f++)p[f]=(p[f]+m[f]*1.08)*V((l-f)/t)}return a}function Q(t){let r=K(79),e=Math.round(16*t);return[0,1].map(l=>{let n=new Float32Array(e),a=0,s=0,c=0;for(let o=0;o<e;o++)a+=(r()-a)*(1100/t),s+=(a-s)*(3200/t),c+=(s-c)*(154/t),n[o]=(s-c)*1.94*(.91+.08*b(o*j/e*3+l));for(let o=0;o<t;o++){let T=.5*I*o/t;n[e-t+o]=n[e-t+o]*b(T)+n[o]*u(T)}return n.slice(t)})}var N=24e3;function t0(t){let r=N/4,e=new Float32Array(t.length+r*2);return e.set(t.subarray(-r)),e.set(t,r),e.set(t.subarray(0,r),r+t.length),e}function S(t){let r=t==="ocean"?Q(N).map(t0):O(N,Number(t.slice(-1))),e=r[0].length,l=new ArrayBuffer(44+e*4),n=new DataView(l);function a(s,c){for(let o=0;o<c.length;o++)n.setUint8(s+o,c.charCodeAt(o))}a(0,"RIFF"),n.setUint32(4,l.byteLength-8,!0),a(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,2,!0),n.setUint32(24,N,!0),n.setUint32(28,N*4,!0),n.setUint16(32,4,!0),n.setUint16(34,16,!0),a(36,"data"),n.setUint32(40,e*4,!0);for(let s=0;s<e;s++)for(let c=0;c<2;c++){let o=r[c][s];if(!Number.isFinite(o)||Math.abs(o)>=1)throw Error("Invalid audio sample");n.setInt16(44+4*s+c*2,Math.round(o*32767),!0)}return l}self.onmessage=({data:t})=>{let r=S(t);self.postMessage(r,[r])};})();
`],{type:"text/javascript"})),i,s;function a(o){clearTimeout(s),i==null||i.terminate(),URL.revokeObjectURL(n),o?e(o):t(Error("Audio worker unavailable"))}try{i=new Worker(n),i.onmessage=o=>a(o.data),i.onerror=o=>{o.preventDefault(),a()},s=setTimeout(()=>a(),7e3),i.postMessage(r)}catch{a()}})}function lh(){return rn&&(st==null?void 0:st.state)!=="running"}function ud(){st&&lh()&&!document.hidden&&!Bi&&st.resume().catch(()=>{})}function F_(){if(!rn||!Os||!Os.getFloatTimeDomainData||st.state!=="running")return 0;if(st.currentTime-U_<1/30)return o0;U_=st.currentTime,Os.getFloatTimeDomainData(ad);let r=0;for(let e of ad)r+=e*e;return o0=Math.min(1,Math.sqrt(r/ad.length)*11),o0}function l0(r,e,t){let n=st.currentTime;r.cancelScheduledValues(n),r.setTargetAtTime(e,n,t)}function od(){if(!st)return;let r=rn&&!document.hidden&&!Bi;l0(oh.gain,r?.72:0,r?.16:.034)}function N_(r,e){ld[r]=Math.min(1,Math.max(0,e/100)),st&&l0(cd[r].gain,ld[r],.055)}async function RT(r){let e=document.getElementById("pcm-"+r);if(e){let i=atob(e.textContent),s=new Uint8Array(i.length);for(let a=0;a<i.length;a++)s[a]=i.charCodeAt(a);return s.buffer}try{return await CT(r)}catch{}let t=new AbortController,n=setTimeout(()=>t.abort(),3e4);try{let i=await fetch(AT[r],{signal:t.signal});if(!i.ok)throw Error("Audio "+i.status);return await i.arrayBuffer()}finally{clearTimeout(n)}}function IT(r){if(Ns.has(r))return Promise.resolve(Ns.get(r));if(sd.has(r))return sd.get(r);let e=RT(r).then(t=>st.decodeAudioData(t)).then(t=>{var n;return Ns.set(r,t),(n=document.getElementById("pcm-"+r))==null||n.remove(),t}).finally(()=>sd.delete(r));return sd.set(r,e),e}function PT(r){if(P_||Bi)return;let e=st.createBufferSource(),t=st.createGain();e.buffer=r,e.loop=!0,e.loopStart=.25,e.loopEnd=15.25;let n=st.currentTime+.08;t.gain.value=0,t.gain.setTargetAtTime(1,n,.34),e.connect(t).connect(Fs),e.start(n,e.loopStart),P_=e}function _o(r,e=1){Bi||IT(r).then(t=>{Bi||(r==="ocean"?PT(t):(hd===1/0&&(hd=st.currentTime+1.55),yo&&rn&&st.state==="running"&&fd(!0)))}).catch(t=>{Bi||(e?setTimeout(()=>_o(r,e-1),1400):console.warn("\u97F3\u8F68\u672A\u80FD\u8F7D\u5165",r,t))})}function DT(){let r=window.AudioContext||window.webkitAudioContext;try{st=window.dive.earlyAudio||new r({latencyHint:"playback"}),window.dive.earlyAudio=null}catch{st=new r}oh=st.createGain(),oh.gain.value=0;for(let t in ld){let n=cd[t]=st.createGain();n.gain.value=ld[t],n.connect(oh)}Os=st.createAnalyser(),Os.fftSize=512,ad=new Float32Array(Os.fftSize),oh.connect(Os).connect(st.destination),Fs=st.createBiquadFilter(),Fs.type="lowpass",Fs.frequency.value=590,Fs.Q.value=-3;let e=st.createBiquadFilter();e.type="highpass",e.frequency.value=52,e.Q.value=-3,Fs.connect(e).connect(cd.waves),st.onstatechange=()=>{st.state==="running"&&(od(),yo&&rn&&fd(!0)),document.dispatchEvent(new Event("soundstate"))},document.addEventListener("visibilitychange",()=>{od(),document.hidden||ud()}),document.addEventListener("stoptide",()=>{Bi=!0,od()},{once:!0}),_o("ocean"),_o("call0"),setTimeout(()=>_o("call1"),7500),setTimeout(()=>_o("call2"),16e3)}function Bs(r){var e;if(!Bi){if(!st&&r)try{DT()}catch{(e=st==null?void 0:st.close)==null||e.call(st).catch(()=>{}),st=null,rn=!1;return}rn=r,r||(yo=!1),r&&ud(),od()}}function fd(r){if(!st||!rn||Bi)return;if(st.state!=="running"||document.hidden){yo=r;return}let e=D_%3,t=Ns.get("call"+e)||Ns.get("call0")||Ns.get("call1")||Ns.get("call2");if(!t){yo=r,r&&_o("call0");return}yo=!1,D_++;let n=st.createBufferSource(),i=st.createGain(),s=st.currentTime+.065;if(n.buffer=t,n.connect(i).connect(cd.whales),i.gain.value=0,i.gain.setTargetAtTime(r?1.06:.86,s,.042),Us){let a=Us;a.env.gain.setTargetAtTime(0,s,.076),a.src.stop(s+.84)}n.start(s),Us={src:n,env:i},n.onended=()=>{(Us==null?void 0:Us.src)===n&&(Us=null),n.disconnect(),i.disconnect()},hd=s+22+Math.random()*8}function O_(){rn||Bs(!0),st&&fd(!0)}function B_(){!st||!rn||st.state!=="running"||document.hidden||Bi||(st.currentTime>=hd&&fd(!1),Math.abs(L_-E.depth)>.003&&(L_=E.depth,l0(Fs.frequency,735-500*E.depth,.44)))}I_();var dh=0,ph=0,Gs=1,Br=0,zr=0,Mo=1,Zn=!1,ch=0,gd=!1,uh=!0,z_=0,Vt=null,hh=0,zs=!1,q_=!1,ii=new Map,d0=new le.Raycaster,zi=J(),cr=J(),c0=J(),k_=J(),J3=J(),fh=(r,e,t)=>We(e,At(t,r));function h0(r){qm.set(2*r.clientX/innerWidth-1,1-2*r.clientY/innerHeight),d0.setFromCamera(qm,mt)}function UT(){let r=mt.position.distanceTo(Ui.position);return d0.ray.at(We(1,r-.38),J())}function u0(){Te("#guide").open?Te("#guide").close():(kr(!1),Te("#guide").showModal())}function kr(r){Te("#views").hidden=!r,Te("#camera").setAttribute("aria-expanded",r)}function dd(r){vd(!1),q_=r,Te("#hud").classList.toggle("clean",r),Te("#return").hidden=!r,kr(!1)}function V_(r){E.mode=r,document.querySelectorAll("[data-phase]").forEach(e=>e.setAttribute("aria-pressed",+e.dataset.phase===r)),Yn(rd[r])}function md(r){E.view=r,dh=ph=0,Gs=1,document.querySelectorAll("[data-view]").forEach(e=>e.setAttribute("aria-pressed",+e.dataset.view===r)),Te("#viewName").textContent=ah[r],Te("#viewIcon").innerHTML=lr(a0[r]),kr(!1),Yn(ah[r])}function vd(r){Te("#mixer").hidden=!r,Te("#sound").setAttribute("aria-expanded",r),ks()}function ks(){let r=Te("#sound");r.classList.toggle("live",rn&&!lh()),r.innerHTML=lr(rn?"sound":"muted"),Te("#wake").hidden=!lh()||!Te("#mixer").hidden,Te("#listenText").textContent=lh()||!rn?"\u8F7B\u89E6\u5F00\u542F\u58F0\u97F3":"\u58F0\u97F3\u5DF2\u5F00\u542F",Te("#mute").textContent=rn?"\u9759\u97F3 \xB7 M":"\u5F00\u542F \xB7 M"}function FT(){document.addEventListener("stoptide",()=>{rn&&Bs(!1)},{once:!0}),document.addEventListener("soundstate",ks);for(let r of["pointerdown","pointerup","keydown","touchend","click"])document.addEventListener(r,ud,{capture:!0,passive:!0});Te("#listen").onclick=Te("#wake").onclick=()=>{Bs(!0),ks()},Te("#sound").onclick=()=>vd(Te("#mixer").hidden),Te("#mute").onclick=()=>{Bs(!rn),ks()};for(let r of["whales","waves"])Te("#"+r).oninput=e=>{rn||(Bs(!0),ks()),N_(r,e.target.value),Te("#"+r+"Num").textContent=e.target.value+"%"};Bs(!0),ks()}function f0(){E.time-E.callStart<1.35&&!Zn||(Zn=!1,E.callStart=E.time,O_(),ks(),nh(E.tip.distanceTo(E.hero)<16?E.tip:E.hand,3,!0),nh(E.hand,1.17),Kf(E.hand,21),Te("#song").classList.add("call"),clearTimeout(z_),z_=setTimeout(()=>Te("#song").classList.remove("call"),3840))}function H_(){Zn=!1,E.time-E.bubbleAt>=.45&&(E.bubbleAt=E.time)}function p0(r){E.toDepth=(r-3)/117,Te("#level").value=r,Te("#meters").innerHTML=r+" <em>m</em>",Te("#needle").style.top=E.toDepth*100+"%"}function G_(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>Yn("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F")):Yn("\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u529F\u80FD")}function Vs(){Vt=null,ii.clear(),hh=0,zs=!1,E.aim=null}function NT(){Vs(),E.travel.setScalar(0),E.delta.setScalar(0),E.pace=E.trip=E.push=E.braking=E.heading=E.swim=E.pitch=E.height=E.blend=Hs=0,E.stars=0,E.resetWhale=!0,E.nav=!1,Ws(!1),E.zone=0,E.bank=0,uh=!0,Br=zr=0,Mo=1,E.intro=0,E.swirlAt=E.bubbleAt=-10,md(0),E.spin=0,E.hero.setScalar(0),E.flow.setScalar(0),E.turn=0,E.aim=null,Zn=!1,p0(35),Yn("\u56DE\u5230\u76F8\u9047\u4E4B\u5904")}function W_(r){return r.code&&r.code!=="Unidentified"?r.code:/^[a-z]$/i.test(r.key)?"Key"+r.key.toUpperCase():/^[0-9]$/.test(r.key)?"Digit"+r.key:r.key===" "?"Space":r.key==="Shift"?"ShiftLeft":r.key||""}function OT(){Te("#atlas").innerHTML=Oi.map(([t,n,i],s)=>'<button data-dest="'+s+'"><b style="color:#'+i+'">\u2726</b><span>'+t+"<small>"+n+"</small></span></button>").join(""),Te("#zone").onclick=()=>{Te("#atlas").hidden=!Te("#atlas").hidden,kr(!1)},document.querySelectorAll("[data-dest]").forEach(t=>t.onclick=()=>{X_(+t.dataset.dest),Te("#atlas").hidden=!0}),Te("#cruise").onclick=()=>{E.intro=0,Zn=!1,Ws(!E.auto);let t=matchMedia("(pointer:coarse)").matches;Yn(E.auto?t?"\u81EA\u52A8\u5DE1\u6E38":"\u81EA\u52A8\u5DE1\u6E38 \xB7 A / D \u8F6C\u5411":t?"\u957F\u6309\u76F4\u6E38 \xB7 \u6ED1\u52A8\u6539\u53D8\u65B9\u5411":"\u624B\u52A8\u6E38\u52A8 \xB7 \u6309\u4F4F W \u524D\u8FDB")},Te("#stroke").onclick=()=>BT((E.style+1)%3),Ws(!0),Te("#camera").onclick=()=>kr(Te("#views").hidden),document.querySelectorAll("[data-phase]").forEach(t=>t.onclick=()=>V_(+t.dataset.phase)),document.querySelectorAll("[data-view]").forEach(t=>t.onclick=()=>md(+t.dataset.view));let r=Te("#guide");Te("#help").onclick=()=>{r.open||u0()},Te("#close").onclick=t=>{t.stopPropagation(),r.close()},r.onclick=t=>{if(t.target!==r||!r.open)return;let n=r.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&r.close()},Te("#clean").onclick=t=>{t.stopPropagation(),r.close(),dd(!0)},Te("#return").onclick=()=>dd(!1),Te("#level").oninput=t=>p0(+t.target.value),Te("#bubble").onclick=H_,Te("#song").onclick=f0,Te("#fullscreen").onclick=G_,Te("#capture").onclick=()=>gd=!0,document.addEventListener("fullscreenchange",()=>Te("#fullscreen").innerHTML=lr(document.fullscreenElement?"shrink":"full")),document.addEventListener("pointerdown",t=>{!Te("#mixer").hidden&&!t.target.closest("#sound,#mixer,#wake")&&vd(!1),t.target.closest("#angle")||kr(!1),t.target.closest("#voyage")||(Te("#atlas").hidden=!0)}),addEventListener("keydown",t=>{if(window.dive.stopped||t.ctrlKey||t.altKey||t.metaKey)return;let n=W_(t);if(n){if(Te("#guide").open){n==="KeyH"&&u0();return}if(n==="Escape"){vd(!1),Te("#atlas").hidden=!0,kr(!1),dd(!1);return}if(!(t.target.closest("#mixer")&&!Te("#mixer").hidden&&n!=="KeyM")){if(n==="Tab"){t.preventDefault(),t.repeat||dd(!q_);return}(n==="Space"||n.startsWith("Arrow"))&&t.preventDefault(),!t.repeat&&(co[n]=!0,(n==="KeyS"||n==="ArrowDown")&&(Ws(!1),E.braking=.66),(n==="KeyW"||n==="ArrowUp")&&(Ws(!1),E.braking=0,E.push=.21),n==="KeyV"&&md(E.view===4?0:4),/^Digit[1234]$/.test(n)&&V_(+n.slice(-1)-1),n==="KeyG"&&Te("#cruise").click(),n==="KeyT"&&Te("#stroke").click(),n==="KeyN"&&X_((E.zone+1)%Oi.length),n==="KeyM"&&Te("#mute").click(),n==="KeyP"&&(gd=!0),n==="KeyF"&&G_(),n==="KeyB"&&H_(),n==="Space"&&f0(),n==="KeyC"&&md((E.view+1)%ah.length),n==="KeyH"&&u0(),n==="KeyK"&&(Zn=!Zn,Yn(Zn?"\u65F6\u5149\u9759\u6B62":"\u7EE7\u7EED\u6F2B\u6E38")),n==="KeyR"&&NT())}}}),addEventListener("keyup",t=>delete co[W_(t)]),addEventListener("blur",()=>{Object.keys(co).forEach(t=>delete co[t]),Vs()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Vs()}),Pn.addEventListener("wheel",t=>{t.preventDefault(),Gs=fh(Gs*ir(t.deltaY*.001),.57,1.89)},{passive:!1});let e=()=>{let[t,n]=ii.values();return Math.hypot(t.x-n.x,t.y-n.y)};Pn.onpointerdown=t=>{if(t.button===0){if(h0(t),Pn.setPointerCapture(t.pointerId),ii.set(t.pointerId,{x:t.clientX,y:t.clientY}),ii.size>1){hh=e(),zs=!0,Vt=null,E.aim=null;return}Vt=b0(t,performance.now(),dh,ph),zs=!1}},Pn.onpointermove=t=>{if(h0(t),!ii.has(t.pointerId))return;if(ii.set(t.pointerId,{x:t.clientX,y:t.clientY}),ii.size===2){let s=e();hh&&(Gs=fh(Gs*hh/We(s,1),.57,1.89)),hh=s;return}if(!Vt||ii.size!==1||Vt.id!==t.pointerId)return;S0(Vt,t,performance.now(),E,At(innerWidth,innerHeight));let n=t.clientX-Vt.x,i=t.clientY-Vt.y;Vt.mode==="orbit"&&(zs=!0),zs&&(dh=Vt.yaw-n*.0053,ph=fh(Vt.pitch+i*.0032,-.22,.51))},Pn.onpointerup=t=>{ii.has(t.pointerId)&&(ii.delete(t.pointerId),!ii.size&&(!zs&&(Vt==null?void 0:Vt.mode)==="waiting"&&performance.now()-Vt.at<315&&(h0(t),ni.visible&&d0.intersectObject(ni,!0).length?f0():(Zn=!1,E.stir.copy(UT()),E.swirlAt=E.time,nh(E.stir,.67,!0),Kf(E.stir,9))),Vs()))},Pn.onpointercancel=Vs,Pn.onlostpointercapture=t=>{ii.has(t.pointerId)&&Vs()},Pn.oncontextmenu=t=>t.preventDefault(),Pn.ondblclick=t=>t.preventDefault()}var bo=r=>co[r]?1:0,pd=(r,e)=>bo(r)||bo(e),Hs=0;function Ws(r){E.auto=r,r&&(E.push=0,E.braking=0),Te("#cruise").setAttribute("aria-pressed",r),Te("#cruiseText").textContent=r?"\u81EA\u52A8\u5DE1\u6E38":"\u624B\u52A8\u6E38\u52A8",Te("#cruiseIcon").innerHTML=lr(r?"pause":"play")}function BT(r){E.style=r,Te("#styleName").textContent=["\u81EA\u7531\u53D8\u6362","\u86D9\u6CF3","\u4EA4\u66FF\u5212\u81C2"][r],Yn("\u6CF3\u59FF \xB7 "+Te("#styleName").textContent)}function X_(r){Vs();let e=Te("#jump");e.classList.add("cover"),setTimeout(()=>{E.resetWhale=!0,E.stars=+(r===4),E.travel.set(0,0,-48*r+7),E.zone=r,E.heading=Hs=0,E.intro=0,E.nav=!0,E.blend=1,E.height=0,E.turn=E.pitch=0,E.hero.setScalar(0),E.aim=null,Zn=!1,uh=!0,Ws(!0),E.pace=2.86,E.swim=1,E.swirlAt=E.bubbleAt=-10,E.stir.setScalar(0),dh=ph=Br=zr=0,Gs=Mo=1,kr(!1),Yn(Oi[r][0]+"\u3000\xB7\u3000"+Oi[r][1]),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.remove("cover")))},365)}function zT(r,e){let t=pd("KeyD","ArrowRight")-pd("KeyA","ArrowLeft"),n=pd("KeyW","ArrowUp"),i=pd("KeyS","ArrowDown"),s=bo("KeyQ")-bo("KeyE");E.braking=We(0,(E.braking||0)-r),E.push=We(0,(E.push||0)-r),E.braking>0&&(i=1),E.push>0&&(n=1),Vt&&Md(Vt,e,E,At(innerWidth,innerHeight));let a=(Vt==null?void 0:Vt.mode)==="swim";if(a){let g=w0(Vt,E);t=g.turn,s=g.dive,n=1,Zn=!1}(n||i)&&E.auto&&Ws(!1),E.intro=We(0,E.intro-r),(n||t||s||i||E.auto&&!E.intro)&&(E.nav=!0),E.blend=de(E.blend,+E.nav,St(1.39,r)),E.auto&&!t&&E.nav&&(t=.031*q(E.trip*.32)*E.pace/2.85),E.turn=de(E.turn,t,St(a?11.5:4.2,r)),E.heading+=E.turn*r*1.35,E.bank=de(E.bank,E.turn,St(3.48,r)),E.forward.set(F(E.heading),0,-q(E.heading)),E.right.set(q(E.heading),0,F(E.heading));let o=i?0:n?3.56:E.auto&&E.nav?2.85:t||s?1.43:0;(bo("ShiftLeft")||bo("ShiftRight"))&&E.nav&&!i&&(o=6.46),E.pace=de(E.pace,o,St(i?4.37:o?1.91:1.92,r)),E.speed=Wt(E.pace/3.47),E.swim=de(E.swim,Ve(E.pace/1.58),St(4.6,r)),E.cycle+=r*(.241+.097*E.pace)*de(.96,1.033,E.cross);let l=E.cycle%12,c=E.style||(l<5?1:2);E.cross=de(E.cross,+(c===2),St(1.86,r));let u=s>0?2.53-E.height:E.height+.67;E.pitch=de(E.pitch,s*.47*Ve(u/.45),St(3.45,r)),E.height=fh(E.height+r*s*1.68,-.67,2.53);let h=E.cycle*Xe,f=de(1+.21*q(h+1.06)+.073*q(2*h+.41),1+.093*q(2*h+1.84),E.cross),d=E.pace*r*f*q(E.pitch);E.delta.copy(E.forward).multiplyScalar(d),E.travel.add(E.delta),E.trip+=d,E.hero.set(0,E.height+E.blend*(.22*F(E.trip*.39)+.19*F(E.travel.z*.23)),0),E.flow.copy(E.forward).multiplyScalar(E.speed),E.flow.y=E.pitch,E.starTarget=nd(E.travel.x,E.travel.z);let m=rh(E.travel.x,E.travel.z);E.zone!==m&&(E.zone=m,Yn(Oi[m][0]+"\u3000\xB7\u3000"+Oi[m][1])),Te("#biome").textContent!==Oi[m][0]&&(Te("#biome").textContent=Oi[m][0],Te("#zone").style.setProperty("--tint","#"+Oi[m][2]));let v=Math.floor(E.trip)+" m";Te("#trip").textContent!==v&&(Te("#trip").textContent=v),Te("#bearing").style.transform="rotate("+E.heading+"rad)"}function kT(r,e){let t=uh?1:St(4.67,e);Br=de(Br,dh,St(7,e)),zr=de(zr,ph,St(7,e)),Mo=de(Mo,Gs,St(6,e)),Hs=de(Hs,E.heading,St(5.6,e));let n=We(1,Di(1.58/E.aspect,.67)),i=E.blend,s=Br+de(.083*F(r*.24),1.59+.22*F(r*.162)-Hs,i),a=zr+de(.016*q(r*.32),-.024+.058*q(r*.26)+.102*E.pitch-.057*E.stars,i),o=(de(7.79,7.53,i)+.29*q(.21*r)-E.call*.26)*n;if(zi.copy(E.hero).addScaledVector(E.forward,.48*i).addScaledVector(E.right,-.37*i),zi.y+=.21*i,E.view===4&&(s=Br-Hs+.225,a=zr+.46-.23*E.pitch,o=6.74*We(1,Di(.98/E.aspect,.58)),zi.copy(E.hero).addScaledVector(E.forward,.94),zi.y+=-.052+.74*E.pitch),E.view===3&&(o=(10.52+.49*F(r*.22))*n,zi.copy(E.hero).addScaledVector(E.right,-.94).addScaledVector(E.forward,1.18),s+=.22*F(.16*r)-.33*i,a+=.217),E.view===2){zi.copy(E.eye).addScaledVector(E.forward,-.123*i),zi.y-=.113;let c=i*E.swim;o=(1.78+.46*c)*We(1,Di(.99/E.aspect,.7)),s=Br+de(.47,ht-.69-Hs,i)+.16*F(r*.39)-.12*c,a=zr+.02+.09*c}if(E.view===1){cr.copy(E.eye).addScaledVector(E.forward,.078*i),cr.y+=.111*i*E.swim,cr.add(k_.set(.205,.028,.204).multiplyScalar(1-i));let c=k_.subVectors(E.tip,cr),u=E.heading-Br;c0.set(F(u),E.pitch*.77-zr-.075,-q(u)).normalize(),zi.copy(cr).addScaledVector(c.normalize().lerp(c0,i).normalize(),1.75),t=uh?1:St(10,e)}else o*=Mo,cr.copy(zi).add(c0.set(F(s)*q(a),F(a),q(s)*q(a)).multiplyScalar(o)),cr.y=We(-1.22,cr.y);let l=E.view===1?fh(75*Mo,38,95):E.view===2?35:35+i*6.36+E.speed*1.17;mt.fov=de(mt.fov,l,t),mt.updateProjectionMatrix(),mt.position.lerp(cr,t),E.focus.lerp(zi,t),mt.lookAt(E.focus),mt.updateMatrixWorld(),uh=!1}function VT(){gd=!1,Pn.toBlob(r=>{if(!r)return;let e=document.createElement("a");e.href=URL.createObjectURL(r),e.download="\u9CB8\u843D\u661F\u6D77 \xB7 "+rd[E.mode]+" "+Date.now()+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3),Yn("\u5DF2\u6355\u6349\u6B64\u523B")})}async function HT(){let r=window.dive;FT();let e=await Mx();if(r.stopped||(i_(e),await Is("\u6B63\u5728\u751F\u6210\u6D77\u5E95\u666F\u89C2",87),r.stopped))return;OT(),p0(35);let t=!1,n=1,i=0,s=0,a=0,o=5,l=Te("#stats");l.hidden=!r.debug;let c=Te("#monitor");c.setAttribute("aria-pressed",r.debug),c.onclick=()=>{r.debug=!r.debug,c.setAttribute("aria-pressed",r.debug),c.textContent=r.debug?"\u9690\u85CF\u5E27\u7387":"\u663E\u793A\u5E27\u7387",l.hidden=!r.debug,r.debug&&u("\u6D4B\u91CF\u4E2D")},c.textContent=r.debug?"\u9690\u85CF\u5E27\u7387":"\u663E\u793A\u5E27\u7387";function u(f){r.debug&&(l.textContent="\u9AD8\u6E05 \xB7 "+Pn.width+"\xD7"+Pn.height+" \xB7 "+Xm.triangles+" \u9762 \xB7 "+Xm.calls+" \u6B21 \xB7 "+f)}document.addEventListener("visibilitychange",()=>{ch=0,i=s=0,o=4}),await Is("\u6B63\u5728\u7ED8\u5236\u7B2C\u4E00\u5E27",94);function h(f){if(!r.stopped)try{let d=ch?(f-ch)/1e3:.016,m=At(.085,We(0,(f-ch)/1e3));ch=f,t||(m=.016);let v=Zn?0:m,g=E.time;E.time+=v,E.depth=de(E.depth,E.toDepth,St(2,m));let p=E.time,_=p-E.callStart;Zn||(E.call=Ve(_/.78)*Ve((5.4-_)/4.3)*(.84+.16*F_())),zT(v,f),Fx(m),d_(p,v),s_(p,v);let y=E.bubbleAt+Fm;if(g<y&&p>=y&&(Kf(E.hand),nh(E.hand,.7)),kT(p,m),T_(),C_(p,v),g_(p,v,E_),B_(),Nx(),gd&&VT(),!t){if(t=!0,r.stopped)return;u(Math.round(performance.now())+" ms"),r.finish(),setTimeout(()=>{!Vt&&!zs&&!r.stopped&&Yn(matchMedia("(pointer:coarse)").matches?"\u957F\u6309\u76F4\u6E38\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E":"V \u80CC\u540E\u8FFD\u8E2A\u3000\xB7\u3000A / D \u8F6C\u5411\u3000\xB7\u3000S \u505C\u6E38\u3000\xB7\u3000N \u6362\u6D77\u57DF")},1050)}if(o>0)o--;else if(!document.hidden&&(i++,s+=d,s>=1.15&&i>=6)){let x=i/s,w=.86;u(x.toFixed(1)+" fps");let S=n;a=x>39?a+1:0,x<24?S=We(w,n-.07):a>=3&&(S=At(1,n+.07),a=0),S!==n&&(Of(S),n=S,o=4),i=s=0}requestAnimationFrame(h)}catch(d){Y_(d)}}requestAnimationFrame(h)}function Y_(r){console.error(r);let e={FILE:"\u8BF7\u7528\u672C\u5730\u670D\u52A1\u5668\u6253\u5F00\u9879\u76EE\uFF0C\u6216\u4F7F\u7528\u79BB\u7EBF\u5355\u6587\u4EF6",NET:navigator.onLine===!1?"\u5F53\u524D\u7F51\u7EDC\u5DF2\u65AD\u5F00\uFF0C\u8054\u7F51\u540E\u8BF7\u91CD\u65B0\u8F7D\u5165":"\u6A21\u578B\u4E0B\u8F7D\u4E2D\u65AD\uFF0C\u8BF7\u5207\u6362\u7F51\u7EDC\u540E\u91CD\u8BD5",DATA:"\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165",IMAGE:"\u8D34\u56FE\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u65B0\u6D4F\u89C8\u5668",GPU:"\u56FE\u5F62\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6 3D \u9875\u9762\u540E\u91CD\u8BD5"},t=r==null?void 0:r.message;window.dive.fail(e[t]||"\u672A\u80FD\u7ED8\u5236\u6D77\u57DF\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165",e[t]?t:"DRAW")}HT().catch(Y_);})();

}
