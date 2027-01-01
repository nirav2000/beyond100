import {cloudPayload,isEvent} from './progress.mjs?v=0.22.0'
const prefix='beyond100-arithmetic-v2-'
export function startSync({ledger,status,onChange,onAuth,loadSdk,resolveLearner,online=()=>navigator.onLine,monitor=window.FirebaseUsageMonitor}){
 let S,base,stop,epoch=0,flushing=false,ready=false,serverSeen=false,queued=false,connected=false,authUser=null,remoteFailed=false
 const reads=n=>monitor?.read(Math.max(1,n),'arithmetic-sync-read','beyond100','kk-syllabus','(default)')
 const writes=n=>monitor?.write(n,'arithmetic-sync-write','beyond100','kk-syllabus','(default)')
 const message=async()=>{
  const count=(await ledger.pending()).length
  if(!online())status('Offline · '+count+' awaiting sync','local')
  else if(!authUser)status('Local progress · sign in to sync','local')
  else if(remoteFailed)status('Sync unavailable · progress remains on this device','error')
  else if(!ready||!serverSeen)status('Connecting to Firebase…','pending')
  else if(count)status(count+' awaiting Firebase sync','pending')
  else status('Firebase synced · Sai','synced')
 }
 async function flush(){
  queued=true
  if(flushing||!ready||!online())return message()
  flushing=true
  const token=epoch,path=base
  try{
   while(queued&&ready&&token===epoch&&online()){
    queued=false
    const rows=await ledger.pending(),groups=new Map()
    if(token!==epoch)break
    for(const e of rows){if(!groups.has(e.chunk))groups.set(e.chunk,[]);groups.get(e.chunk).push(e)}
    for(const list of groups.values()){
     if(token!==epoch||!ready)break
     if(!S.auth.currentUser||S.auth.currentUser.uid!==authUser?.uid)break
     const ref=S.F.doc(S.db,...path,prefix+list[0].chunk)
     writes(1)
     await S.F.setDoc(ref,cloudPayload(list),{merge:true})
     // Only acknowledge after the server accepts the write.
     await ledger.ack(list)
    }
   }
  }catch(e){remoteFailed=true;console.warn('Arithmetic sync unavailable',e)}
  finally{flushing=false;await message();if(queued&&token!==epoch&&ready)void flush()}
 }
 async function attach(user){
  const token=++epoch
  stop?.();stop=null;ready=false;serverSeen=false;remoteFailed=false
  authUser=user?.uid===S.owner?user:null
  onAuth(!!authUser)
  if(!authUser)return message()
  await message()
  try{
   const profile=await resolveLearner()
   if(token!==epoch)return
   if(!profile?.id||!(/^sai(?:\b|[-_])/i.test(profile.label||'')||/^sai(?:\b|[-_])/i.test(profile.id)))throw Error('Sai profile could not be verified')
   base=['families',S.owner,'learners',profile.id,'progress']
   const F=S.F,col=F.collection(S.db,...base)
   // A single document-ID range, with bounded chunks and no new index or rules.
   const query=F.query(col,F.orderBy(F.documentId()),F.startAt(prefix),F.endAt(prefix+'\uf8ff'))
   ready=true;let first=true
   stop=F.onSnapshot(query,{includeMetadataChanges:true},async snap=>{
    if(token!==epoch||snap.metadata.fromCache)return
    try{
     const changed=(first?snap.docs.map(doc=>({type:'added',doc})):snap.docChanges({includeMetadataChanges:true})).filter(x=>x.type!=='removed'&&!x.doc.metadata.hasPendingWrites)
     if(first||changed.length){reads(changed.length);first=false}
     const rows=changed.flatMap(x=>Object.values(x.doc.data().events||{}).filter(e=>isEvent(e)&&x.doc.id===prefix+e.chunk))
     if(rows.length){await ledger.receive(rows);await onChange()}
     if(token!==epoch)return
     serverSeen=true;remoteFailed=false;await message();void flush()
    }catch(e){remoteFailed=true;await message()}
   },async e=>{if(token!==epoch)return;ready=false;remoteFailed=true;console.warn('Arithmetic read failed',e);await message()})
   void flush()
  }catch(e){if(token!==epoch)return;ready=false;remoteFailed=true;console.warn('Arithmetic learner resolution failed',e);await message()}
 }
 async function init(){
  if(connected)return
  status('Connecting to Firebase…','pending')
  try{
   S=await loadSdk();await S.auth.authStateReady()
   connected=true
   S.Auth.onAuthStateChanged(S.auth,user=>void attach(user))
  }catch(e){connected=false;status('Firebase unavailable · local progress safe','error')}
 }
 return {init,flush,offline:message,refresh:async()=>{if(!connected)return init();await attach(S.auth.currentUser)},signIn:async(email,password)=>{
  if(!connected)await init()
  if(!S)throw Error('Firebase unavailable')
  await S.Auth.setPersistence(S.auth,S.Auth.browserLocalPersistence)
  const result=await S.Auth.signInWithEmailAndPassword(S.auth,email,password)
  if(result.user.uid!==S.owner){await S.Auth.signOut(S.auth);throw Error('Use your configured parent Firebase account')}
  if(authUser?.uid!==result.user.uid)await attach(result.user)
 }}
}
export async function firebaseSdk(){
 const C=window.BEYOND100_CLOUD
 if(!C?.firebase)throw Error('Missing Firebase configuration')
 const [A,Auth,F]=await Promise.all(['app','auth','firestore'].map(x=>import('https://www.gstatic.com/firebasejs/12.18.0/firebase-'+x+'.js')))
 const app=A.getApps().find(a=>a.options.projectId===C.firebase.projectId)||A.initializeApp(C.firebase)
 return {Auth,F,auth:Auth.getAuth(app),db:F.getFirestore(app),owner:C.ownerUid}
}
