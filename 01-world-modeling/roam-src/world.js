// 01-world-modeling: 三校区合一统一大世界管理器（岳麓山 + 麓南 + 潇湘同屏共建、统一世界坐标系、自动剔除重叠外围占位块）
import * as T from 'three'
import {openZone} from './zone.js'
import {ORIGINS,WORLD_BOUNDS} from './places.js'

export const CAMPUS_IDS=['yuelu','lunan','xiaoxiang']

// 各校区核心区域中心（用于界外外围块归属裁决与近邻识别）
const CORE_CENTERS={
 yuelu:[-780,-1070],
 lunan:[25,-40],
 xiaoxiang:[420,960]
}

function isInCore(cid,z,wx,wz,pad=0){
 const [ox,,oz]=ORIGINS[cid]
 const lx=wx-ox,lz=wz-oz
 const b=z.H.bounds
 if(lx<b[0]-pad||lx>b[1]+pad||lz<b[2]-pad||lz>b[3]+pad)return false
 // 若在边界内先采样网格
 const gx=T.MathUtils.clamp(lx,b[0]+1,b[1]-1)
 const gz=T.MathUtils.clamp(lz,b[2]+1,b[3]-1)
 const v=z.ground(gx,gz)
 if(v<-100)return false
 if(cid==='xiaoxiang'){
  // 潇湘东北部为广袤空绿地（z < -260 且 x > -350），仅把真实核心教学/运动区算作 core
  return (lz>=-260-pad)||(lx<=-340+pad&&lz>=-860-pad)
 }
 return true
}

export async function openUnifiedWorld(material,links,progress){
 const root=new T.Group()
 const zones={}
 const order=['yuelu','lunan','xiaoxiang']
 const labels={yuelu:'岳麓山校区',lunan:'麓南校区',xiaoxiang:'潇湘校区'}

 for(let idx=0;idx<order.length;idx++){
  const id=order[idx]
  const base=idx/order.length,span=1/order.length
  const z=await openZone(id,material,n=>progress(base+n*span*.92,`正在融合 ${labels[id]} (${idx+1}/3)`))
  const [ox,oy,oz]=ORIGINS[id]
  z.id=id
  z.origin=ORIGINS[id]
  z.root.position.set(ox,oy,oz)
  // 为每个 tile 预计算世界坐标中心，便于统一裁剪和空中沙盒共享
  for(const t of z.tiles){
   t.cid=id
   t.wx=t.x+ox
   t.wz=t.z+oz
   t.culled=false
  }
  zones[id]=z
  root.add(z.root)
 }

 progress(.94,'正在缝合三校区边界并剔除重叠外围块')

 // 1. 综合三校区位置布局与路廊净空：精准剔除落入他校核心、重影外围区或实际 3D 顶点侵入跨校主干道的外围占位块
 const allTiles=[]
 let culledCount=0
 for(const cid of order){
  const z=zones[cid]
  const [ox,oy,oz]=ORIGINS[cid]
  for(const t of z.tiles){
   if(t.tier===4){
    allTiles.push(t)
    continue
   }
   const inOwn=isInCore(cid,z,t.wx,t.wz,0)
   if(!inOwn){
    let blocked=false
    // A) 落入其他校区核心区（外扩 48m 保护圈）
    for(const other of order){
     if(other===cid)continue
     if(isInCore(other,zones[other],t.wx,t.wz,48)){blocked=true;break}
    }
    // B) Voronoi 归属去重：若离其他校区更近则剔除，杜绝交界带两套外围楼重叠穿模
    if(!blocked){
     const dOwn=Math.hypot(t.wx-CORE_CENTERS[cid][0],t.wz-CORE_CENTERS[cid][1])
     for(const other of order){
      if(other===cid)continue
      const dOther=Math.hypot(t.wx-CORE_CENTERS[other][0],t.wz-CORE_CENTERS[other][1])
      if(dOther+40<dOwn){blocked=true;break}
     }
    }
    // C) 精确 3D 顶点级路廊净空扫描：只要外围占位块有建筑伸进跨校道路（含天桥/后湖小吃街退界带），立即剔除！
    if(!blocked&&links?.chunkIntrudesRoad?.(t.mesh,ox,oy,oz,10.5)){
     blocked=true
    }
    if(blocked){
     t.culled=true
     t.mesh.visible=false
     culledCount++
     continue
    }
   }else if(cid==='xiaoxiang'&&isInCore('lunan',zones.lunan,t.wx,t.wz,18)){
    t.culled=true
    t.mesh.visible=false
    culledCount++
    continue
   }
   allTiles.push(t)
  }
 }

 let hillProvider=null
 function setHillProvider(fn){hillProvider=fn}

 // 2. 统一世界地面高程查询：跨校主干道 > 情人坡 > 麓南 > 岳麓山 > 潇湘
 function ground(wx,wz){
  if(links){
   const r=links.groundAt(wx,wz)
   if(r!==null)return r
  }
  if(hillProvider){
   const hh=hillProvider(wx,wz)
   if(hh>0)return ORIGINS.xiaoxiang[1]+hh
  }
  // 优先检查本位置处于核心区的校区
  for(const cid of ['lunan','yuelu','xiaoxiang']){
   const z=zones[cid],[ox,oy,oz]=ORIGINS[cid]
   const lx=wx-ox,lz=wz-oz
   const b=z.H.bounds
   if(lx<b[0]||lx>b[1]||lz<b[2]||lz>b[3])continue
   const h=z.ground(lx,lz)
   if(h>-100){
    if(cid==='xiaoxiang'&&lz<-260&&lx>-340){
     // 潇湘东北大草坪作为外围平地兜底：仅在不在麓南/岳麓山时返回
     continue
    }
    return h+oy
   }
  }
  // 兜底检查潇湘东北平地（含后湖片区自由漫游草坪）
  {
   const z=zones.xiaoxiang,[ox,oy,oz]=ORIGINS.xiaoxiang
   const h=z.ground(wx-ox,wz-oz)
   if(h>-100)return h+oy
  }
  return -999
 }

 function near(wx,wz,r=.32,limit=10){
  for(let t=0;t<limit*26;t++){
   const angle=t*2.399963,dist=t===0?0:Math.sqrt(t/26*limit)
   const a=wx+Math.sin(angle)*dist,b=wz+Math.cos(angle)*dist,y=ground(a,b)
   if(y<-200)continue
   if([[r,0],[-r,0],[0,r],[0,-r]].every(([dx,dz])=>Math.abs(ground(a+dx,b+dz)-y)<.48))return [a,b,y]
  }
  return null
 }

 function campusAt(wx,wz){
  for(const cid of ['lunan','yuelu','xiaoxiang']){
   if(isInCore(cid,zones[cid],wx,wz,12))return cid
  }
  let best='lunan',bestD=Infinity
  for(const cid of order){
   const d=Math.hypot(wx-CORE_CENTERS[cid][0],wz-CORE_CENTERS[cid][1])
   if(d<bestD){bestD=d;best=cid}
  }
  return best
 }

 function update(wx,wz,quality,time,night,snow,wind){
  const scale=[.64,1,1.42][quality]
  for(const cid of order){
   const z=zones[cid],[ox,,oz]=ORIGINS[cid]
   const lx=wx-ox,lz=wz-oz
   const b=z.H.bounds
   const dx=lx<b[0]?b[0]-lx:lx>b[1]?lx-b[1]:0
   const dz=lz<b[2]?b[2]-lz:lz>b[3]?lz-b[3]:0
   const distToCampus=Math.hypot(dx,dz)
   // 离某校区 > 1250m 时直接整组隐藏以极致省 GPU，进入 1250m 视野后流式显出远景轮廓
   z.root.visible=distToCampus<1250
   if(!z.root.visible)continue
   for(let i=0;i<z.tiles.length;i++){
    const t=z.tiles[i]
    if(t.culled){t.mesh.visible=false;continue}
    if(t.tier===4&&cid==='xiaoxiang'&&wz<220){t.mesh.visible=false;continue}
    const v=([460,170,58,136,560][t.tier]*scale+t.radius)
    t.mesh.visible=(t.wx-wx)**2+(t.wz-wz)**2<v*v
   }
   z.park.group.visible=distToCampus<460
   if(z.park.group.visible)z.park.update(lx,lz,quality,time,night,snow,wind)
  }
 }

 function setSkyLOD(skyVal){
  for(const cid of order){
   const z=zones[cid]
   z.root.visible=true
   z.park.group.visible=true
   z.park.group.userData.sky=skyVal
  }
 }

 function dispose(){
  for(const cid of order)zones[cid].dispose()
  root.clear()
 }

 // 兼容旧接口：H.bounds 给出完整三校区世界包围盒，tiles 给出过滤后的全世界 tile（附带世界坐标 x/z）
 const skyTiles=allTiles.map(t=>({mesh:t.mesh,x:t.wx,z:t.wz,radius:t.radius,tier:t.tier,cid:t.cid}))
 const H={id:'unified',bounds:WORLD_BOUNDS}
 const park={group:{userData:{sky:0}}}

 progress(1,'三校区统一大世界构建完成')
 return {root,zones,ground,near,campusAt,update,setSkyLOD,setHillProvider,dispose,tiles:skyTiles,park,H}
}
