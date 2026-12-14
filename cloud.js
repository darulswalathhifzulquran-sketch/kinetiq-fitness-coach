const base=(import.meta.env?.VITE_SUPABASE_URL||'').replace(/\/$/,'');
const key=import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY||'';
export const configured=Boolean(base&&key);
let session=null;
try{session=JSON.parse(sessionStorage.getItem('kinetiq.auth.v1')||'null')}catch{}
function remember(value){if(value?.expires_in&&!value.expires_at)value.expires_at=Math.floor(Date.now()/1000)+value.expires_in;session=value;try{if(value)sessionStorage.setItem('kinetiq.auth.v1',JSON.stringify(value));else sessionStorage.removeItem('kinetiq.auth.v1')}catch{}}
async function request(path,options={},token=null){
 if(!configured)throw new Error('Cloud account is not configured.');
 const response=await fetch(base+path,{...options,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(options.headers||{})}});
 const raw=await response.text();let data;try{data=raw?JSON.parse(raw):null}catch{data=null}
 if(!response.ok)throw new Error(response.status===401?'Please sign in again.':data?.msg||data?.message||data?.error_description||'Cloud request failed.');
 return data;
}
async function token(){
 if(!session?.access_token)throw new Error('Please sign in first.');
 if(session.expires_at*1000<Date.now()+60000){
  try{remember(await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:session.refresh_token})}));}
  catch(e){remember(null);throw e;}
 }
 return session.access_token;
}
export async function signIn(email,password){const data=await request('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})});remember(data);return data.user;}
export async function signUp(email,password){const data=await request('/auth/v1/signup',{method:'POST',body:JSON.stringify({email,password})});if(data.access_token)remember(data);return Boolean(data.access_token);}
export async function currentUser(){if(!session)return null;try{return await request('/auth/v1/user',{},await token())}catch{return null}}
export async function signOut(){try{if(session)await request('/auth/v1/logout',{method:'POST'},await token())}finally{remember(null)}}
export async function getSessions(){return request('/rest/v1/kinetiq_sessions?select=id,performed_at,seconds&order=performed_at.desc&limit=500',{},await token());}
export async function addSession(entry){const auth=await token();const user=await request('/auth/v1/user',{},auth);return request('/rest/v1/kinetiq_sessions',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({user_id:user.id,id:entry.id,performed_at:entry.date,seconds:entry.seconds})},auth);}
export async function getProfile(){const data=await request('/rest/v1/kinetiq_profiles?select=preferences&limit=1',{},await token());return data[0]?.preferences||{};}
export async function setProfile(preferences){const auth=await token();const user=await request('/auth/v1/user',{},auth);await request('/rest/v1/kinetiq_profiles?on_conflict=user_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:user.id,preferences,updated_at:new Date().toISOString()})},auth);}
export async function askCoach(message,language,history){const response=await fetch('/api/coach',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await token()},body:JSON.stringify({message,language,history})});let data;try{data=await response.json()}catch{throw new Error('AI coach endpoint is not deployed.')}if(!response.ok)throw new Error(data.error||'Coach unavailable.');return data.answer;}

const verifierKey='kinetiq.google.pkce';
const encode64=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export async function signInWithGoogle(){
 if(!configured)throw new Error('Cloud configuration missing. Contact the administrator.');
 const settings=await request('/auth/v1/settings');
 if(!settings?.external?.google)throw new Error('Google sign-in is not enabled in Supabase yet. Email sign-in is available.');
 const verifier=encode64(crypto.getRandomValues(new Uint8Array(48)));
 const challenge=encode64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 sessionStorage.setItem(verifierKey,verifier);
 const url=new URL(base+'/auth/v1/authorize');
 url.search=new URLSearchParams({provider:'google',redirect_to:location.origin+'/',code_challenge:challenge,code_challenge_method:'s256',prompt:'select_account'}).toString();
 location.assign(url.href);
}
export async function completeGoogleSignIn(){
 const url=new URL(location.href);
 const code=url.searchParams.get('code');
 const verifier=sessionStorage.getItem(verifierKey);
 const error=url.searchParams.get('error_description')||url.searchParams.get('error');
 if(!verifier)return false;
 if(!code&&!error)return false;
 sessionStorage.removeItem(verifierKey);
 for(const k of ['code','error','error_code','error_description'])url.searchParams.delete(k);
 window.history.replaceState(null,'',url.pathname+url.search+url.hash);
 if(error)throw new Error('Google sign-in was not completed. Try again.');
 const data=await request('/auth/v1/token?grant_type=pkce',{method:'POST',body:JSON.stringify({auth_code:code,code_verifier:verifier})});
 if(!data?.access_token)throw new Error('Google sign-in failed.');
 remember(data);return true;
}
