(()=>{var Fh=Object.defineProperty;var Bh=(e)=>e;function zh(e,t){this[e]=Bh.bind(null,t)}var Vo=(e,t)=>{for(var n in t)Fh(e,n,{get:t[n],enumerable:!0,configurable:!0,set:zh.bind(t,n)})};var At=(e,t)=>()=>(e&&(t=e(e=0)),t);var Vh=((e)=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});function Rr(e){let t=e.rng0&2^e.rng1&2?1:0,n=e.rng0&1;e.rng0=t<<7|e.rng0>>1,e.rng1=n<<7|e.rng1>>1}function jo(e={}){return{screen:"title",phase:"title",frame:0,prev:0,events:[],rng0:e.seed?e.seed[0]:Zh,rng1:e.seed?e.seed[1]:$h,startLevel:0,level:0,speed:1,cursor:0,music:0,optVel:0,over:!1,score:0,top:1e4,field:new Uint8Array(128).fill(255),virusLeft:0,virusToAdd:0,colorLeft:[0,0,0],hurt:[0,0,0],paused:!1,timer:0,stageFrames:0,reserve:[],pillsCounter:0,pillDec:1,speedUps:0,speedCounter:0,na:5,step:0,status:255,matchFlag:0,mult:0,pill:{x:3,y:15,rot:0,c1:0,c2:0},next:{c1:0,c2:0},das:0,throwFrame:0,fail:!1}}function Ho(e,t){e.level=t,e.field.fill(255),e.phase="intro",e.screen="play",e.paused=!1,e.virusLeft=0,e.colorLeft=[0,0,0],e.hurt=[0,0,0],e.virusToAdd=(Math.min(t,20)+1)*4,e.speedUps=Math.max(0,t-20),e.speedCounter=0,e.na=5,e.step=0,e.status=255,e.matchFlag=0,e.mult=0,e.das=0,e.throwFrame=0,e.fail=!1,e.over=!1,e.stageFrames=0,e.timer=0,Jh(e),e.pillsCounter=0,Fa(e),Fa(e),e.pillDec=1}function Jh(e){let t=0;e.reserve=Array(128);for(let n=127;n>=0;n--){Rr(e),t+=e.rng0&15;while(t>=9)t-=9;e.reserve[n]=t}}function Fa(e){e.pill.c1=e.next.c1,e.pill.c2=e.next.c2,e.pill.rot=0,e.pill.x=3,e.pill.y=15;let t=e.reserve[e.pillsCounter];if(e.next.c1=Xh[t],e.next.c2=qh[t],e.pillsCounter=e.pillsCounter+1&127,e.throwFrame=0,e.pillDec++,e.pillDec%10===0&&e.speedUps<49)e.speedUps++,e.events.push("speedup")}function Qh(e){if(!e.virusToAdd)return!1;let t=e.field,n=Go[Math.min(e.level,Go.length-1)],i;do Rr(e),i=e.rng0&15;while(n<i);let r=(15-i)*8+(e.rng1&7),a=e.virusToAdd&3;if(a===3)Rr(e),a=Wh[e.rng1&15];for(;;){if(t[r]===255){let o=wr(t,r-16)|wr(t,r+16);if((r&7)>=2)o|=wr(t,r-2);if((r&7)<6)o|=wr(t,r+2);if(o!==7){while(qo[a]&o)a=a===0?2:a-1;return t[r]=208|a,e.colorLeft[a]++,e.virusLeft++,e.virusToAdd--,!0}}if(++r>=128)return!1}}function Rn(e){let t=(15-e.y)*8+e.x;switch(e.rot&3){case 0:return[{i:t,sh:96,c:e.c1},{i:t+1,sh:112,c:e.c2}];case 1:return[{i:t,sh:80,c:e.c1},{i:t-8,sh:64,c:e.c2}];case 2:return[{i:t+1,sh:112,c:e.c1},{i:t,sh:96,c:e.c2}];default:return[{i:t-8,sh:64,c:e.c1},{i:t,sh:80,c:e.c2}]}}function jt(e){let t=e.pill;if(t.rot&1){if(t.y<0)return!1}else if(t.x<0||t.x>6)return!1;let n=(15-t.y)*8+t.x,i=t.rot&1?-8:1;return ko(e.field,n)===255&&ko(e.field,n+i)===255}function Yo(e){for(let t of Rn(e.pill)){let n=t.i&255;if(n<128)e.field[n]=t.sh+t.c}e.status=e.pill.y^15}function Wo(e,t,n,i){let r=e.pill;if(!(r.rot&1)){if(jt(e)){if(i&ze.L){if(r.x--,!jt(e))r.x++}return}r.x--}if(!jt(e))r.rot=t,r.x=n}function Kh(e,t,n){let i=e.pill,r=!1;if(e.frame&1&&(t&15)===ze.D)r=!0;else if(e.speedCounter++,e.speedCounter>Gh[Hh[e.speed]+e.speedUps])r=!0;if(r){if(i.y--,e.speedCounter=0,!jt(e)||i.y===-1)i.y++,Yo(e),e.events.push("land"),e.na=1,e.step=0}let a=!0;if(!(n&3))if(!(t&3))a=!1;else if(e.das++,e.das<16)a=!1;else e.das=10;else e.das=0;if(a){if(t&ze.R&&i.x!==(i.rot&1?7:6))if(i.x++,jt(e))e.events.push("move");else i.x--,e.das=15;if(t&ze.L&&i.x!==0)if(i.x--,jt(e))e.events.push("move");else i.x++,e.das=15}let{rot:o,x:s}=i;if(n&ze.A)e.events.push("rotate"),i.rot=i.rot-1&3,Wo(e,o,s,t);if(o=i.rot,s=i.x,n&ze.B)e.events.push("rotate"),i.rot=i.rot+1&3,Wo(e,o,s,t)}function eu(e){let t=e.field,n=0;for(let i=127;i>=0;i--){if(t[i]<240)continue;t[i]=255;let r=i-8,a=r>=0?t[r]:255;if(a>=160)continue;let o=a&240;if(o===96)continue;if(o===112){if(t[i-1]<240)continue;t[i]=a,t[r]=255,t[i-1]=t[r-1],t[r-1]=255,n++}else t[i]=a,t[r]=255,n++}return n}function tu(e,t){e.hurt[t]=24,e.colorLeft[t]--,e.virusLeft--;for(let n=kh[e.mult]||256;n>0;n--)if(e.score+=(e.speed+1)*100,e.score>=1e7)e.score-=1e6;e.mult++,e.events.push("virus"),e.status=15}function Zo(e,t,n,i){for(let r=t;r<n;r+=i){let a=e.field[r];if((a&240)===208)tu(e,a&3);e.field[r]=176|a&15}e.matchFlag=1,e.events.push("clear")}function nu(e){let t=e.field,n=0;while(n<128){if(t[n]>=240)n++;else{let i=t[n]&15,r=n;for(;;)if(r++,(r&7)===0||(t[r]&15)!==i)break;if(r-n>=4)Zo(e,n,r,1);n=r}if((n&7)>=6)n=(n&120)+8}}function iu(e){let t=e.field;for(let n=0;n<8;n++){let i=n;while(i<104){if(t[i]>=240){i+=8;continue}let r=t[i]&15,a=i;for(;;)if(a+=8,a>=128||(t[a]&15)!==r)break;if((a-i)/8>=4)Zo(e,i,a,8);i=a}}}function ru(e){let t=e.field,n=(i)=>i>=0&&i<128?t[i]&240:240;for(let i=127;i>=0;i--){let r=t[i]&240;if(r===176)t[i]|=240;else if(r===64&&n(i+8)!==80||r===80&&n(i-8)!==64||r===96&&n(i+1)!==112||r===112&&n(i-1)!==96)t[i]=128|t[i]&15}e.status=15}function au(e){switch(e.step){case 0:e.mult=0,e.step=1;break;case 1:case 2:e.step++;break;case 3:if(e.status!==255)break;if(eu(e))e.step=2,e.events.push("fall");else e.step=4;e.status=15;break;case 4:e.matchFlag=0,e.step=5;break;case 5:nu(e),e.step=6;break;case 6:iu(e),e.step=7;break;case 7:ru(e),e.step=e.matchFlag?1:8;break;default:e.step=0,e.na=2}}function su(e){if(e.speed===0&&!(e.frame&1))return;if(++e.throwFrame<=21)return;if(Fa(e),e.na=3,!jt(e))Yo(e),e.fail=!0}function ou(e,t,n){switch(e.na){case 0:Kh(e,t,n);break;case 1:au(e);break;case 2:e.na=4;break;case 3:e.na=0;break;case 4:e.na=5;break;default:su(e)}}function lu(e,t,n){if(e.cursor===0){let i=ze.L|ze.R;if(e.optVel||n&i){if(!e.optVel)e.optVel=7;if(!(t&i))e.optVel=0;else if(++e.optVel>=8){if(e.optVel=1,t&ze.R&&e.startLevel<20)e.startLevel++,e.events.push("move");if(t&ze.L&&e.startLevel>0)e.startLevel--,e.events.push("move")}}}else{let i=e.cursor===1?"speed":"music",r=e.cursor===1?2:2;if((e.cursor===1?n===ze.R:n&ze.R)&&e[i]<r)e[i]++,e.events.push("move");if((e.cursor===1?n===ze.L:n&ze.L)&&e[i]>0)e[i]--,e.events.push("move")}if(n===ze.U&&e.cursor>0)e.cursor--,e.events.push("move");if(n===ze.D&&e.cursor<2)e.cursor++,e.events.push("move")}function cu(e){if(e.score>e.top)e.top=e.score}function $o(e,t){let n=t&~e.prev;e.prev=t,e.events.length=0,e.frame++;for(let r=0;r<3;r++)if(e.hurt[r]>0)e.hurt[r]--;let i=n&ze.START;switch(e.phase){case"title":if(i)e.phase="options",e.screen="options",e.events.push("move");break;case"options":if(Rr(e),n===ze.B)e.phase="title",e.screen="title";else if(n===ze.START)e.score=0,Ho(e,e.startLevel);else lu(e,t,n);break;case"intro":if(e.virusToAdd){if(Qh(e),!e.virusToAdd)e.timer=128,e.status=15}else if(--e.timer<=0)e.phase="play";break;case"play":if(i)e.paused=!e.paused,e.events.push("move");if(e.paused)break;if(e.stageFrames++,ou(e,t,n),e.virusLeft===0)e.phase="win",e.timer=96,e.events.push("stageclear");else if(e.fail)e.phase="gameover",e.timer=192,e.events.push("gameover");break;case"win":if(--e.timer<=0)e.phase="stageclear";break;case"stageclear":if(i)Ho(e,Math.min(24,e.level+1));break;case"gameover":if(e.timer>0){if(--e.timer===0)e.field.fill(255),e.over=!0;break}if(i)cu(e),e.phase="options",e.screen="options",e.optVel=0;break}if(e.status!==255)e.status=e.status-1&255;return e}var an=255,pt=208,ji=64,Xo=80,qn=96,jn=112,Yi=128,ze,Yn=60.0988,Gh,Hh,Go,kh,Wh,Xh,qh,qo,Zi=21,Oa,jh,Yh,Zh=137,$h=136,wr=(e,t)=>t>=0&&t<128?qo[e[t]&3]:0,ko=(e,t)=>{return t&=255,t<128?e[t]:255};var Cn=At(()=>{ze={R:1,L:2,D:4,U:8,START:16,SELECT:32,B:64,A:128},Gh=[69,67,65,63,61,59,57,55,53,51,49,47,45,43,41,39,37,35,33,31,29,27,25,23,21,19,18,17,16,15,14,13,12,11,10,9,9,8,8,7,7,6,6,5,5,5,5,5,5,5,5,5,5,5,5,4,4,4,4,4,3,3,3,3,3,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,0],Hh=[15,25,31],Go=[9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],kh=[1,2,4,8,16,32,32,32,32,32,32,10,3,0,1,2,4,0,252,248,244,242,241,240,241,242,244,248,252,0],Wh=[0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,1],Xh=[0,0,0,1,1,1,2,2,2],qh=[0,1,2,0,1,2,0,1,2],qo=[1,2,4,0],Oa=[190,241,190,188,184,180,242,176,172,168,164,160,158,152,148,144,140,136,132,128,124,122,120,240,120],jh=[69,0,64,54,46,39,0,33,30,27,25,24,24,26,28,31,35,40,45,52,60,67,74,0,79],Yh=[];{let e=0;for(let t=1;t<Oa.length;t++){if(Oa[t]>=240)continue;if(!(t&1))e=e-1&3;Yh.push({x:Oa[t],y:jh[t],rot:e})}}});function $i(e,t){let n=document.documentElement.dataset;n.size=e,n.board=t.map(Math.round).join(",")}var za,Cr=(e,t)=>e<za.narrowW?"compact":t>=za.fullH?"full":"medium",Ir=(e)=>e>=za.splitW,fn=24,el=()=>{try{return matchMedia("(pointer: coarse)").matches}catch(e){return!1}};var Ji=At(()=>{za={fullH:480,narrowW:300,splitW:800}});class ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}}function Di(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(St[255&e]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+"-"+St[255&t]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[63&n|128]+St[n>>8&255]+"-"+St[n>>16&255]+St[n>>24&255]+St[255&i]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]).toLowerCase()}function Mt(e,t,n){return Math.max(t,Math.min(n,e))}function pu(e,t){return(e%t+t)%t}function Va(e,t,n){return(1-n)*e+n*t}function Qi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Rt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}class Le{constructor(e,t,n,i,r,a,o,s,l){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,s,l)}set(e,t,n,i,r,a,o,s,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=r,c[5]=s,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],s=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],x=i[4],f=i[7],T=i[2],N=i[5],I=i[8];return r[0]=a*v+o*_+s*T,r[3]=a*g+o*x+s*N,r[6]=a*p+o*f+s*I,r[1]=l*v+c*_+h*T,r[4]=l*g+c*x+h*N,r[7]=l*p+c*f+h*I,r[2]=d*v+u*_+m*T,r[5]=d*g+u*x+m*N,r[8]=d*p+u*f+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],s=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*s+i*r*l-i*a*s}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],s=e[6],l=e[7],c=e[8],h=c*a-o*l,d=o*s-c*r,u=l*r-a*s,m=t*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(i*l-c*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(c*t-i*s)*v,e[5]=(i*r-o*t)*v,e[6]=u*v,e[7]=(n*s-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let s=Math.cos(r),l=Math.sin(r);return this.set(n*s,n*l,-n*(s*a+l*o)+a+e,-i*l,i*s,-i*(-l*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}function ic(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function oa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function mu(){let e=oa("canvas");return e.style.display="block",e}function or(e){e in tl||(tl[e]=!0,console.warn(e))}function Mn(e){return e<0.04045?0.0773993808*e:Math.pow(0.9478672986*e+0.0521327014,2.4)}function Pi(e){return e<0.0031308?12.92*e:1.055*Math.pow(e,0.41666)-0.055}class rc{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=oa("canvas")),fi.width=e.width,fi.height=e.height;let n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*Mn(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Mn(t[n]/255)):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Ts{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ha(i[a].image)):r.push(Ha(i[a]))}else r=Ha(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ha(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?rc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class ln{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zt.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Ur.subVectors(this.max,Ki),gi.subVectors(e.a,Ki),_i.subVectors(e.b,Ki),vi.subVectors(e.c,Ki),In.subVectors(_i,gi),Pn.subVectors(vi,_i),Zn.subVectors(gi,vi);let t=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Pn.z,0,-Pn.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-Zn.y,Zn.x,0];return!!Wa(t,gi,_i,vi,Ur)&&(t=[1,0,0,0,1,0,0,0,1],!!Wa(t,gi,_i,vi,Ur)&&(Lr.crossVectors(In,Pn),t=[Lr.x,Lr.y,Lr.z],Wa(t,gi,_i,vi,Ur)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=0.5*this.getSize(Zt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function Wa(e,t,n,i,r){for(let a=0,o=e.length-3;a<=o;a+=3){$n.fromArray(e,a);let s=r.x*Math.abs($n.x)+r.y*Math.abs($n.y)+r.z*Math.abs($n.z),l=t.dot($n),c=n.dot($n),h=i.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}class cn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_u.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=0.5*(n-this.radius);this.center.addScaledVector(er,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Xa)),this.expandByPoint(er.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}class fr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qa.copy(e).add(t).multiplyScalar(0.5),Dr.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(qa);let r=0.5*e.distanceTo(t),a=-this.direction.dot(Dr),o=Un.dot(this.direction),s=-Un.dot(Dr),l=Un.lengthSq(),c=Math.abs(1-a*a),h,d,u,m;if(c>0)if(h=a*s-o,d=a*o-s,m=r*c,h>=0)if(d>=-m)if(d<=m){let v=1/c;h*=v,d*=v,u=h*(h+a*d+2*o)+d*(a*h+d+2*s)+l}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*s)+l;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*s)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-s),r),u=-h*h+d*(d+2*s)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-s),r),u=d*(d+2*s)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-s),r),u=-h*h+d*(d+2*s)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*s)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(qa).addScaledVector(Dr,d),u}intersectSphere(e,t){_n.subVectors(e.center,this.origin);let n=_n.dot(this.direction),i=_n.dot(_n)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;return e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,s,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,s=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,s=(e.min.z-d.z)*h),n>s||o>i?null:((o>n||n!=n)&&(n=o),(s<i||i!=i)&&(i=s),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,n,i,r){ja.subVectors(t,e),Nr.subVectors(n,e),Ya.crossVectors(ja,Nr);let a,o=this.direction.dot(Ya);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Un.subVectors(this.origin,e);let s=a*this.direction.dot(Nr.crossVectors(Un,Nr));if(s<0)return null;let l=a*this.direction.dot(ja.cross(Un));if(l<0)return null;if(s+l>o)return null;let c=-a*Un.dot(Ya);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,i,r,a,o,s,l,c,h,d,u,m,v,g){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,s,l,c,h,d,u,m,v,g)}set(e,t,n,i,r,a,o,s,l,c,h,d,u,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=s,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*c,u=a*h,m=o*c,v=o*h;t[0]=s*c,t[4]=-s*h,t[8]=l,t[1]=u+m*l,t[5]=d-v*l,t[9]=-o*s,t[2]=v-d*l,t[6]=m+u*l,t[10]=a*s}else if(e.order==="YXZ"){let d=s*c,u=s*h,m=l*c,v=l*h;t[0]=d+v*o,t[4]=m*o-u,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=u*o-m,t[6]=v+d*o,t[10]=a*s}else if(e.order==="ZXY"){let d=s*c,u=s*h,m=l*c,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*s}else if(e.order==="ZYX"){let d=a*c,u=a*h,m=o*c,v=o*h;t[0]=s*c,t[4]=m*l-u,t[8]=d*l+v,t[1]=s*h,t[5]=v*l+d,t[9]=u*l-m,t[2]=-l,t[6]=o*s,t[10]=a*s}else if(e.order==="YZX"){let d=a*s,u=a*l,m=o*s,v=o*l;t[0]=s*c,t[4]=v-d*h,t[8]=m*h+u,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*s,u=a*l,m=o*s,v=o*l;t[0]=s*c,t[4]=-h,t[8]=l*c,t[1]=d*h+v,t[5]=a*c,t[9]=u*h-m,t[2]=m*h-u,t[6]=o*c,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vu,e,xu)}lookAt(e,t,n){let i=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Ln.crossVectors(n,Ut),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=0.0001:Ut.z+=0.0001,Ut.normalize(),Ln.crossVectors(n,Ut)),Ln.normalize(),Or.crossVectors(Ut,Ln),i[0]=Ln.x,i[4]=Or.x,i[8]=Ut.x,i[1]=Ln.y,i[5]=Or.y,i[9]=Ut.y,i[2]=Ln.z,i[6]=Or.z,i[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],s=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],f=n[11],T=n[15],N=i[0],I=i[4],O=i[8],$=i[12],z=i[1],Y=i[5],Z=i[9],W=i[13],te=i[2],q=i[6],ne=i[10],re=i[14],ae=i[3],oe=i[7],fe=i[11],se=i[15];return r[0]=a*N+o*z+s*te+l*ae,r[4]=a*I+o*Y+s*q+l*oe,r[8]=a*O+o*Z+s*ne+l*fe,r[12]=a*$+o*W+s*re+l*se,r[1]=c*N+h*z+d*te+u*ae,r[5]=c*I+h*Y+d*q+u*oe,r[9]=c*O+h*Z+d*ne+u*fe,r[13]=c*$+h*W+d*re+u*se,r[2]=m*N+v*z+g*te+p*ae,r[6]=m*I+v*Y+g*q+p*oe,r[10]=m*O+v*Z+g*ne+p*fe,r[14]=m*$+v*W+g*re+p*se,r[3]=_*N+x*z+f*te+T*ae,r[7]=_*I+x*Y+f*q+T*oe,r[11]=_*O+x*Z+f*ne+T*fe,r[15]=_*$+x*W+f*re+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],s=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14];return e[3]*(+r*s*h-i*l*h-r*o*d+n*l*d+i*o*u-n*s*u)+e[7]*(+t*s*u-t*l*d+r*a*d-i*a*u+i*l*c-r*s*c)+e[11]*(+t*l*h-t*o*u-r*a*h+n*a*u+r*o*c-n*l*c)+e[15]*(-i*o*c-t*s*h+t*o*d+i*a*h-n*a*d+n*s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],s=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=h*g*l-v*d*l+v*s*u-o*g*u-h*s*p+o*d*p,x=m*d*l-c*g*l-m*s*u+a*g*u+c*s*p-a*d*p,f=c*v*l-m*h*l+m*o*u-a*v*u-c*o*p+a*h*p,T=m*h*s-c*v*s-m*o*d+a*v*d+c*o*g-a*h*g,N=t*_+n*x+i*f+r*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/N;return e[0]=_*I,e[1]=(v*d*r-h*g*r-v*i*u+n*g*u+h*i*p-n*d*p)*I,e[2]=(o*g*r-v*s*r+v*i*l-n*g*l-o*i*p+n*s*p)*I,e[3]=(h*s*r-o*d*r-h*i*l+n*d*l+o*i*u-n*s*u)*I,e[4]=x*I,e[5]=(c*g*r-m*d*r+m*i*u-t*g*u-c*i*p+t*d*p)*I,e[6]=(m*s*r-a*g*r-m*i*l+t*g*l+a*i*p-t*s*p)*I,e[7]=(a*d*r-c*s*r+c*i*l-t*d*l-a*i*u+t*s*u)*I,e[8]=f*I,e[9]=(m*h*r-c*v*r-m*n*u+t*v*u+c*n*p-t*h*p)*I,e[10]=(a*v*r-m*o*r+m*n*l-t*v*l-a*n*p+t*o*p)*I,e[11]=(c*o*r-a*h*r-c*n*l+t*h*l+a*n*u-t*o*u)*I,e[12]=T*I,e[13]=(c*v*i-m*h*i+m*n*d-t*v*d-c*n*g+t*h*g)*I,e[14]=(m*o*i-a*v*i-m*n*s+t*v*s+a*n*g-t*o*g)*I,e[15]=(a*h*i-c*o*i+c*n*s-t*h*s-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,s=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-i*s,l*s+i*o,0,l*o+i*s,c*o+n,c*s-i*a,0,l*s-i*o,c*s+i*a,r*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,s=t._w,l=r+r,c=a+a,h=o+o,d=r*l,u=r*c,m=r*h,v=a*c,g=a*h,p=o*h,_=s*l,x=s*c,f=s*h,T=n.x,N=n.y,I=n.z;return i[0]=(1-(v+p))*T,i[1]=(u+f)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(u-f)*N,i[5]=(1-(d+p))*N,i[6]=(g+_)*N,i[7]=0,i[8]=(m+x)*I,i[9]=(g-_)*I,i[10]=(1-(d+v))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=xi.set(i[0],i[1],i[2]).length(),a=xi.set(i[4],i[5],i[6]).length(),o=xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$t.copy(this);let s=1/r,l=1/a,c=1/o;return $t.elements[0]*=s,$t.elements[1]*=s,$t.elements[2]*=s,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=c,$t.elements[9]*=c,$t.elements[10]*=c,t.setFromRotationMatrix($t),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2000){let s=this.elements,l=2*r/(t-e),c=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),u,m;if(o===2000)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else{if(o!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);u=-a/(a-r),m=-a*r/(a-r)}return s[0]=l,s[4]=0,s[8]=h,s[12]=0,s[1]=0,s[5]=c,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=u,s[14]=m,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2000){let s=this.elements,l=1/(t-e),c=1/(n-i),h=1/(a-r),d=(t+e)*l,u=(n+i)*c,m,v;if(o===2000)m=(a+r)*h,v=-2*h;else{if(o!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=r*h,v=-1*h}return s[0]=2*l,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*c,s[9]=0,s[13]=-u,s[2]=0,s[6]=0,s[10]=v,s[14]=-m,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}class ws{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}}class Vt{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jt.subVectors(e,t),i.cross(Jt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Jt.subVectors(i,t),xn.subVectors(n,t),$a.subVectors(e,t);let a=Jt.dot(Jt),o=Jt.dot(xn),s=Jt.dot($a),l=xn.dot(xn),c=xn.dot($a),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*s-o*c)*d,m=(a*c-o*s)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yn)!==null&&(yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1)}static getInterpolation(e,t,n,i,r,a,o,s){return this.getBarycoord(e,t,n,i,yn)===null?(s.x=0,s.y=0,("z"in s)&&(s.z=0),("w"in s)&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(r,yn.x),s.addScaledVector(a,yn.y),s.addScaledVector(o,yn.z),s)}static getInterpolatedAttribute(e,t,n,i,r,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(es,r.x),a.addScaledVector(ts,r.y),a.addScaledVector(ns,r.z),a}static isFrontFacing(e,t,n,i){return Jt.subVectors(n,t),xn.subVectors(e,t),Jt.cross(xn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),0.5*Jt.cross(xn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Vt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Vt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Vt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Si.subVectors(i,n),bi.subVectors(r,n),Ja.subVectors(e,n);let s=Si.dot(Ja),l=bi.dot(Ja);if(s<=0&&l<=0)return t.copy(n);Qa.subVectors(e,i);let c=Si.dot(Qa),h=bi.dot(Qa);if(c>=0&&h<=c)return t.copy(i);let d=s*h-c*l;if(d<=0&&s>=0&&c<=0)return a=s/(s-c),t.copy(n).addScaledVector(Si,a);Ka.subVectors(e,r);let u=Si.dot(Ka),m=bi.dot(Ka);if(m>=0&&u<=m)return t.copy(r);let v=u*l-s*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(bi,o);let g=c*m-u*h;if(g<=0&&h-c>=0&&u-m>=0)return fl.subVectors(r,i),o=(h-c)/(h-c+(u-m)),t.copy(i).addScaledVector(fl,o);let p=1/(g+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Si,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}function is(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<0.16666666666666666?e+6*(t-e)*n:n<0.5?t:n<0.6666666666666666?e+6*(t-e)*(0.6666666666666666-n):e}function Tu(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:o,offsetTable:s}}class Gt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}function qr(e,t,n,i,r,a,o,s,l,c){e.getVertexPosition(s,Gr),e.getVertexPosition(l,Hr),e.getVertexPosition(c,kr);let h=function(d,u,m,v,g,p,_,x){let f;if(f=u.side===1?v.intersectTriangle(_,p,g,!0,x):v.intersectTriangle(g,p,_,u.side===0,x),f===null)return null;Xr.copy(x),Xr.applyMatrix4(d.matrixWorld);let T=m.ray.origin.distanceTo(Xr);return T<m.near||T>m.far?null:{distance:T,point:Xr.clone(),object:d}}(e,t,n,i,Gr,Hr,kr,vl);if(h){let d=new P;Vt.getBarycoord(vl,Gr,Hr,kr,d),r&&(h.uv=Vt.getInterpolatedAttribute(r,s,l,c,d,new pe)),a&&(h.uv1=Vt.getInterpolatedAttribute(a,s,l,c,d,new pe)),o&&(h.normal=Vt.getInterpolatedAttribute(o,s,l,c,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:s,b:l,c,normal:new P,materialIndex:0};Vt.getNormal(Gr,Hr,kr,u.normal),h.face=u,h.barycoord=d}return h}function Ui(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function wt(e){let t={};for(let n=0;n<e.length;n++){let i=Ui(e[n]);for(let r in i)t[r]=i[r]}return t}function lc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}class On{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ss.subVectors(n,t).cross(Ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ss),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cu.getNormalMatrix(e),i=this.coplanarPoint(ss).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}class ua{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],s=i[3],l=i[4],c=i[5],h=i[6],d=i[7],u=i[8],m=i[9],v=i[10],g=i[11],p=i[12],_=i[13],x=i[14],f=i[15];if(n[0].setComponents(s-r,d-l,g-u,f-p).normalize(),n[1].setComponents(s+r,d+l,g+u,f+p).normalize(),n[2].setComponents(s+a,d+c,g+m,f+_).normalize(),n[3].setComponents(s-a,d-c,g-m,f-_).normalize(),n[4].setComponents(s-o,d-h,g-v,f-x).normalize(),t===2000)n[5].setComponents(s+o,d+h,g+v,f+x).normalize();else{if(t!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,h,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=0.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jr.x=i.normal.x>0?e.max.x:e.min.x,jr.y=i.normal.y>0?e.max.y:e.min.y,jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uc(){let e=null,t=!1,n=null,i=null;function r(a,o){n(a,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function Iu(e){let t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);i&&(e.deleteBuffer(i.buffer),t.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let a=t.get(n);return void((!a||a.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=t.get(n);if(r===void 0)t.set(n,function(a,o){let{array:s,usage:l}=a,c=s.byteLength,h=e.createBuffer(),d;if(e.bindBuffer(o,h),e.bufferData(o,s,l),a.onUploadCallback(),s instanceof Float32Array)d=e.FLOAT;else if(s instanceof Uint16Array)d=a.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(s instanceof Int16Array)d=e.SHORT;else if(s instanceof Uint32Array)d=e.UNSIGNED_INT;else if(s instanceof Int32Array)d=e.INT;else if(s instanceof Int8Array)d=e.BYTE;else if(s instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(s instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+s);d=e.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:s.BYTES_PER_ELEMENT,version:a.version,size:c}}(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,o,s){let{array:l,updateRanges:c}=o;if(e.bindBuffer(s,a),c.length===0)e.bufferSubData(s,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],m=c[d];m.start<=u.start+u.count+1?u.count=Math.max(u.count,m.start+m.count-u.start):(++h,c[h]=m)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let m=c[d];e.bufferSubData(s,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}function Uu(e,t,n,i,r,a,o){let s=new qe(0),l,c,h=a===!0?0:1,d=null,u=0,m=null;function v(p){let _=p.isScene===!0?p.background:null;if(_&&_.isTexture)_=(p.backgroundBlurriness>0?n:t).get(_);return _}function g(p,_){p.getRGB(Yr,lc(e)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,_,o)}return{getClearColor:function(){return s},setClearColor:function(p,_=1){s.set(p),h=_,g(s,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,g(s,h)},render:function(p){let _=!1,x=v(p);x===null?g(s,h):x&&x.isColor&&(g(x,1),_=!0);let f=e.xr.getEnvironmentBlendMode();f==="additive"?i.buffers.color.setClear(0,0,0,1,o):f==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(p,_){let x=v(_);x&&(x.isCubeTexture||x.mapping===306)?(c===void 0&&(c=new Dt(new Ni(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Ui(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(f,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Kn.copy(_.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pu.makeRotationFromEuler(Kn)),c.material.toneMapped=ke.getTransfer(x.colorSpace)!=="srgb",d===x&&u===x.version&&m===e.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,m=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new ri(2,2),new Qt({name:"BackgroundMaterial",uniforms:Ui(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ke.getTransfer(x.colorSpace)!=="srgb",x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&m===e.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}}}function Lu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,o=!1;function s(_){return e.bindVertexArray(_)}function l(_){return e.deleteVertexArray(_)}function c(_){let x=[],f=[],T=[];for(let N=0;N<n;N++)x[N]=0,f[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:f,attributeDivisors:T,object:_,attributes:{},index:null}}function h(){let _=a.newAttributes;for(let x=0,f=_.length;x<f;x++)_[x]=0}function d(_){u(_,0)}function u(_,x){let{newAttributes:f,enabledAttributes:T,attributeDivisors:N}=a;f[_]=1,T[_]===0&&(e.enableVertexAttribArray(_),T[_]=1),N[_]!==x&&(e.vertexAttribDivisor(_,x),N[_]=x)}function m(){let{newAttributes:_,enabledAttributes:x}=a;for(let f=0,T=x.length;f<T;f++)x[f]!==_[f]&&(e.disableVertexAttribArray(f),x[f]=0)}function v(_,x,f,T,N,I,O){O===!0?e.vertexAttribIPointer(_,x,f,N,I):e.vertexAttribPointer(_,x,f,T,N,I)}function g(){p(),o=!0,a!==r&&(a=r,s(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(_,x,f,T,N){let I=!1,O=function($,z,Y){let Z=Y.wireframe===!0,W=i[$.id];W===void 0&&(W={},i[$.id]=W);let te=W[z.id];te===void 0&&(te={},W[z.id]=te);let q=te[Z];return q===void 0&&(q=c(e.createVertexArray()),te[Z]=q),q}(T,f,x);a!==O&&(a=O,s(a.object)),I=function($,z,Y,Z){let W=a.attributes,te=z.attributes,q=0,ne=Y.getAttributes();for(let re in ne)if(ne[re].location>=0){let ae=W[re],oe=te[re];if(oe===void 0&&(re==="instanceMatrix"&&$.instanceMatrix&&(oe=$.instanceMatrix),re==="instanceColor"&&$.instanceColor&&(oe=$.instanceColor)),ae===void 0)return!0;if(ae.attribute!==oe)return!0;if(oe&&ae.data!==oe.data)return!0;q++}return a.attributesNum!==q||a.index!==Z}(_,T,f,N),I&&function($,z,Y,Z){let W={},te=z.attributes,q=0,ne=Y.getAttributes();for(let re in ne)if(ne[re].location>=0){let ae=te[re];ae===void 0&&(re==="instanceMatrix"&&$.instanceMatrix&&(ae=$.instanceMatrix),re==="instanceColor"&&$.instanceColor&&(ae=$.instanceColor));let oe={};oe.attribute=ae,ae&&ae.data&&(oe.data=ae.data),W[re]=oe,q++}a.attributes=W,a.attributesNum=q,a.index=Z}(_,T,f,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,function($,z,Y,Z){h();let W=Z.attributes,te=Y.getAttributes(),q=z.defaultAttributeValues;for(let ne in te){let re=te[ne];if(re.location>=0){let ae=W[ne];if(ae===void 0&&(ne==="instanceMatrix"&&$.instanceMatrix&&(ae=$.instanceMatrix),ne==="instanceColor"&&$.instanceColor&&(ae=$.instanceColor)),ae!==void 0){let{normalized:oe,itemSize:fe}=ae,se=t.get(ae);if(se===void 0)continue;let{buffer:ue,type:ge,bytesPerElement:xe}=se,me=ge===e.INT||ge===e.UNSIGNED_INT||ae.gpuType===1013;if(ae.isInterleavedBufferAttribute){let ie=ae.data,D=ie.stride,w=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let C=0;C<re.locationSize;C++)u(re.location+C,ie.meshPerAttribute);$.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let C=0;C<re.locationSize;C++)d(re.location+C);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let C=0;C<re.locationSize;C++)v(re.location+C,fe/re.locationSize,ge,oe,D*xe,(w+fe/re.locationSize*C)*xe,me)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<re.locationSize;ie++)u(re.location+ie,ae.meshPerAttribute);$.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<re.locationSize;ie++)d(re.location+ie);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let ie=0;ie<re.locationSize;ie++)v(re.location+ie,fe/re.locationSize,ge,oe,fe*xe,fe/re.locationSize*ie*xe,me)}}else if(q!==void 0){let oe=q[ne];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(re.location,oe);break;case 3:e.vertexAttrib3fv(re.location,oe);break;case 4:e.vertexAttrib4fv(re.location,oe);break;default:e.vertexAttrib1fv(re.location,oe)}}}}m()}(_,x,f,T),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))},reset:g,resetDefaultState:p,dispose:function(){g();for(let _ in i){let x=i[_];for(let f in x){let T=x[f];for(let N in T)l(T[N].object),delete T[N];delete x[f]}delete i[_]}},releaseStatesOfGeometry:function(_){if(i[_.id]===void 0)return;let x=i[_.id];for(let f in x){let T=x[f];for(let N in T)l(T[N].object),delete T[N];delete x[f]}delete i[_.id]},releaseStatesOfProgram:function(_){for(let x in i){let f=i[x];if(f[_.id]===void 0)continue;let T=f[_.id];for(let N in T)l(T[N].object),delete T[N];delete f[_.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:m}}function Du(e,t,n){let i;function r(a,o,s){s!==0&&(e.drawArraysInstanced(i,a,o,s),n.update(o,i,s))}this.setMode=function(a){i=a},this.render=function(a,o){e.drawArrays(i,a,o),n.update(o,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,o,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,o,0,s);let l=0;for(let c=0;c<s;c++)l+=o[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(a,o,s,l){if(s===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,o,0,l,0,s);let h=0;for(let d=0;d<s;d++)h+=o[d]*l[d];n.update(h,i,1)}}}function Nu(e,t,n,i){let r;function a(u){if(u==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=n.precision!==void 0?n.precision:"highp",s=a(o);s!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",s,"instead."),o=s);let l=n.logarithmicDepthBuffer===!0,c=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===1023||i.convert(u)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let m=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&i.convert(u)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==1015&&!m)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function Ou(e){let t=this,n=null,i=0,r=!1,a=!1,o=new On,s=new Le,l={value:null,needsUpdate:!1};function c(h,d,u,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=u+4*v,_=d.matrixWorldInverse;s.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,f=u;x!==v;++x,f+=4)o.copy(h[x]).applyMatrix4(_,s),o.normal.toArray(g,f),g[f+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:m,clipIntersection:v,clipShadows:g}=h,p=e.get(h);if(!r||m===null||m.length===0||a&&!g)a?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}();else{let _=a?0:i,x=4*_,f=p.clippingState||null;l.value=f,f=c(m,d,x,u);for(let T=0;T!==x;++T)f[T]=n[T];p.clippingState=f,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}}}function Fu(e){let t=new WeakMap;function n(r,a){return a===303?r.mapping=301:a===304&&(r.mapping=302),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=t.get(a);o!==void 0&&(t.delete(a),o.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let o=r.image;if(o&&o.height>0){let s=new hc(o.height);return s.fromEquirectangularTexture(e,r),t.set(r,s),r.addEventListener("dispose",i),n(s.texture,r.mapping)}return null}}}return r},dispose:function(){t=new WeakMap}}}class xs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){ls=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ls,cs,hs),this._renderer.xr.enabled=us,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ls=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=El(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],s=[],l=[],c=a,h=a-4+1+Ml.length;for(let d=0;d<h;d++){let u=Math.pow(2,c);s.push(u);let m=1/u;d>a-4?m=Ml[d-a+4-1]:d===0&&(m=0),l.push(m);let v=1/(u-2),g=-v,p=1+v,_=[g,g,p,g,p,p,g,g,p,p,g,p],x=6,f=6,T=3,N=2,I=1,O=new Float32Array(T*f*x),$=new Float32Array(N*f*x),z=new Float32Array(I*f*x);for(let Z=0;Z<x;Z++){let W=Z%3*2/3-1,te=Z>2?0:-1,q=[W,te,0,W+0.6666666666666666,te,0,W+0.6666666666666666,te+1,0,W,te,0,W+0.6666666666666666,te+1,0,W,te+1,0];O.set(q,T*f*Z),$.set(_,N*f*Z);let ne=[Z,Z,Z,Z,Z,Z];z.set(ne,I*f*Z)}let Y=new ht;Y.setAttribute("position",new Gt(O,T)),Y.setAttribute("uv",new Gt($,N)),Y.setAttribute("faceIndex",new Gt(z,I)),o.push(Y),c>4&&c--}return{lodPlanes:o,sizeLods:s,sigmas:l}}(r)),this._blurMaterial=function(a,o,s){let l=new Float32Array(ir),c=new P(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Us(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return i}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,os)}_sceneToCubeUV(e,t,n,i){let r=new zt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,l=s.autoClear,c=s.toneMapping;s.getClearColor(Sl),s.toneMapping=0,s.autoClear=!1;let h=new Rs({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Dt(new Ni,h),u=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,u=!0):(h.color.copy(Sl),u=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(r.up.set(0,a[v],0),r.lookAt(o[v],0,0)):g===1?(r.up.set(0,0,a[v]),r.lookAt(0,o[v],0)):(r.up.set(0,a[v],0),r.lookAt(0,0,o[v]));let p=this._cubeSize;Zr(i,g*p,v>2?p:0,p,p),s.setRenderTarget(i),u&&s.render(d,r),s.render(e,r)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=c,s.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Zr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,os)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(i-r-1)%bl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let s=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Dt(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,m=r/u,v=isFinite(r)?1+Math.floor(3*m):ir;v>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let g=[],p=0;for(let f=0;f<ir;++f){let T=f/m,N=Math.exp(-T*T/2);g.push(N),f===0?p+=N:f<v&&(p+=2*N)}for(let f=0;f<g.length;f++)g[f]=g[f]/p;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:_}=this;h.dTheta.value=u,h.mipInt.value=_-n;let x=this._sizeLods[i];Zr(t,3*x*(i>_-4?i-_+4:0),4*(this._cubeSize-x),3*x,2*x),s.setRenderTarget(t),s.render(c,os)}}function El(e,t,n){let i=new Bn(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Tl(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Us(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Al(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Us(){return`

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
	`}function Bu(e){let t=new WeakMap,n=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=t.get(a);o!==void 0&&(t.delete(a),o.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let l=t.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new xs(e)),l=o?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return o&&h&&h.height>0||s&&h&&function(d){let u=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&u++;return u===m}(h)?(n===null&&(n=new xs(e)),l=o?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function zu(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vu(e,t,n,i){let r={},a=new WeakMap;function o(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let d in c.attributes)t.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let m=0,v=u.length;m<v;m++)t.remove(u[m])}c.removeEventListener("dispose",o),delete r[c.id];let h=a.get(c);h&&(t.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function s(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let p=0,_=g.length;p<_;p+=3){let x=g[p+0],f=g[p+1],T=g[p+2];c.push(x,f,f,T,T,x)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let p=0,_=g.length/3-1;p<_;p+=3){let x=p+0,f=p+1,T=p+2;c.push(x,f,f,T,T,x)}}}let m=new((ic(c))?Is:Cs)(c,1);m.version=u;let v=a.get(l);v&&t.remove(v),a.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)t.update(c[d],e.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let m=0,v=u.length;m<v;m++)t.update(u[m],e.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&s(l)}else s(l);return a.get(l)}}}function Gu(e,t,n){let i,r,a;function o(s,l,c){c!==0&&(e.drawElementsInstanced(i,l,r,s*a,c),n.update(l,i,c))}this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){e.drawElements(i,l,r,s*a),n.update(l,i,1)},this.renderInstances=o,this.renderMultiDraw=function(s,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,s,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];n.update(h,i,1)},this.renderMultiDrawInstances=function(s,l,c,h){if(c===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<s.length;u++)o(s[u]/a,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,s,0,h,0,c);let u=0;for(let m=0;m<c;m++)u+=l[m]*h[m];n.update(u,i,1)}}}function Hu(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,i,r){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=r*(n/3);break;case e.LINES:t.lines+=r*(n/2);break;case e.LINE_STRIP:t.lines+=r*(n-1);break;case e.LINE_LOOP:t.lines+=r*n;break;case e.POINTS:t.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ku(e,t,n){let i=new WeakMap,r=new nt;return{update:function(a,o,s){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==h){let $=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",$)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let f=o.attributes.position.count*x,T=1;f>t.maxTextureSize&&(T=Math.ceil(f/t.maxTextureSize),f=t.maxTextureSize);let N=new Float32Array(f*T*4*h),I=new As(N,f,T,h);I.type=1015,I.needsUpdate=!0;let O=4*x;for(let z=0;z<h;z++){let Y=g[z],Z=p[z],W=_[z],te=f*T*4*z;for(let q=0;q<Y.count;q++){let ne=q*O;u===!0&&(r.fromBufferAttribute(Y,q),N[te+ne+0]=r.x,N[te+ne+1]=r.y,N[te+ne+2]=r.z,N[te+ne+3]=0),m===!0&&(r.fromBufferAttribute(Z,q),N[te+ne+4]=r.x,N[te+ne+5]=r.y,N[te+ne+6]=r.z,N[te+ne+7]=0),v===!0&&(r.fromBufferAttribute(W,q),N[te+ne+8]=r.x,N[te+ne+9]=r.y,N[te+ne+10]=r.z,N[te+ne+11]=W.itemSize===4?r.w:1)}}d={count:h,texture:I,size:new pe(f,T)},i.set(o,d),o.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let m=o.morphTargetsRelative?1:1-u;s.getUniforms().setValue(e,"morphTargetBaseInfluence",m),s.getUniforms().setValue(e,"morphTargetInfluences",l)}s.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),s.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function Wu(e,t,n,i){let r=new WeakMap;function a(o){let s=o.target;s.removeEventListener("dispose",a),n.remove(s.instanceMatrix),s.instanceColor!==null&&n.remove(s.instanceColor)}return{update:function(o){let s=i.render.frame,l=o.geometry,c=t.get(o,l);if(r.get(c)!==s&&(t.update(c),r.set(c,s)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),r.set(o,s))),o.isSkinnedMesh){let h=o.skeleton;r.get(h)!==s&&(h.update(),r.set(h,s))}return c},dispose:function(){r=new WeakMap}}}function Oi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,a=Rl[r];if(a===void 0&&(a=new Float32Array(r),Rl[r]=a),t!==0){i.toArray(a,0);for(let o=1,s=0;o!==t;++o)s+=n,e[o].toArray(a,s)}return a}function mt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function pa(e,t){let n=Cl[t];n===void 0&&(n=new Int32Array(t),Cl[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Xu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mt(n,t))return;e.uniform2fv(this.addr,t),ft(n,t)}}function ju(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mt(n,t))return;e.uniform3fv(this.addr,t),ft(n,t)}}function Yu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mt(n,t))return;e.uniform4fv(this.addr,t),ft(n,t)}}function Zu(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ft(n,t)}else{if(mt(n,i))return;Ul.set(i),e.uniformMatrix2fv(this.addr,!1,Ul),ft(n,i)}}function $u(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ft(n,t)}else{if(mt(n,i))return;Pl.set(i),e.uniformMatrix3fv(this.addr,!1,Pl),ft(n,i)}}function Ju(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ft(n,t)}else{if(mt(n,i))return;Il.set(i),e.uniformMatrix4fv(this.addr,!1,Il),ft(n,i)}}function Qu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ku(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mt(n,t))return;e.uniform2iv(this.addr,t),ft(n,t)}}function ed(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mt(n,t))return;e.uniform3iv(this.addr,t),ft(n,t)}}function td(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mt(n,t))return;e.uniform4iv(this.addr,t),ft(n,t)}}function nd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function id(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mt(n,t))return;e.uniform2uiv(this.addr,t),ft(n,t)}}function rd(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mt(n,t))return;e.uniform3uiv(this.addr,t),ft(n,t)}}function ad(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mt(n,t))return;e.uniform4uiv(this.addr,t),ft(n,t)}}function sd(e,t,n){let i=this.cache,r=n.allocateTextureUnit(),a;i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),this.type===e.SAMPLER_2D_SHADOW?(wl.compareFunction=515,a=wl):a=dc,n.setTexture2D(t||a,r)}function od(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||mc,r)}function ld(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||fc,r)}function cd(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||pc,r)}function hd(e,t){e.uniform1fv(this.addr,t)}function ud(e,t){let n=Oi(t,this.size,2);e.uniform2fv(this.addr,n)}function dd(e,t){let n=Oi(t,this.size,3);e.uniform3fv(this.addr,n)}function pd(e,t){let n=Oi(t,this.size,4);e.uniform4fv(this.addr,n)}function md(e,t){let n=Oi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fd(e,t){let n=Oi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gd(e,t){let n=Oi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _d(e,t){e.uniform1iv(this.addr,t)}function vd(e,t){e.uniform2iv(this.addr,t)}function xd(e,t){e.uniform3iv(this.addr,t)}function yd(e,t){e.uniform4iv(this.addr,t)}function Md(e,t){e.uniform1uiv(this.addr,t)}function Sd(e,t){e.uniform2uiv(this.addr,t)}function bd(e,t){e.uniform3uiv(this.addr,t)}function Ed(e,t){e.uniform4uiv(this.addr,t)}function Td(e,t,n){let i=this.cache,r=t.length,a=pa(n,r);mt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||dc,a[o])}function Ad(e,t,n){let i=this.cache,r=t.length,a=pa(n,r);mt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||mc,a[o])}function wd(e,t,n){let i=this.cache,r=t.length,a=pa(n,r);mt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||fc,a[o])}function Rd(e,t,n){let i=this.cache,r=t.length,a=pa(n,r);mt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||pc,a[o])}class gc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return Xu;case 35664:return qu;case 35665:return ju;case 35666:return Yu;case 35674:return Zu;case 35675:return $u;case 35676:return Ju;case 5124:case 35670:return Qu;case 35667:case 35671:return Ku;case 35668:case 35672:return ed;case 35669:case 35673:return td;case 5125:return nd;case 36294:return id;case 36295:return rd;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return sd;case 35679:case 36299:case 36307:return od;case 35680:case 36300:case 36308:case 36293:return ld;case 36289:case 36303:case 36311:case 36292:return cd}}(t.type)}}class _c{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return hd;case 35664:return ud;case 35665:return dd;case 35666:return pd;case 35674:return md;case 35675:return fd;case 35676:return gd;case 5124:case 35670:return _d;case 35667:case 35671:return vd;case 35668:case 35672:return xd;case 35669:case 35673:return yd;case 5125:return Md;case 36294:return Sd;case 36295:return bd;case 36296:return Ed;case 35678:case 36198:case 36298:case 36306:case 35682:return Td;case 35679:case 36299:case 36307:return Ad;case 35680:case 36300:case 36308:case 36293:return wd;case 36289:case 36303:case 36311:case 36292:return Rd}}(t.type)}}class vc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}}function Ll(e,t){e.seq.push(t),e.map[t.id]=t}function Cd(e,t,n){let i=e.name,r=i.length;for(ds.lastIndex=0;;){let a=ds.exec(i),o=ds.lastIndex,s=a[1],l=a[2]==="]",c=a[3];if(l&&(s|=0),c===void 0||c==="["&&o+2===r){Ll(n,c===void 0?new gc(s,e,t):new _c(s,e,t));break}{let h=n.map[s];h===void 0&&(h=new vc(s),Ll(n,h)),n=h}}}class cr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Cd(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],s=n[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}}function Dl(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function Ol(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+function(s,l){let c=s.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let m=d;m<u;m++){let v=m+1;h.push(`${v===l?">":" "} ${v}: ${c[m]}`)}return h.join(`
`)}(e.getShaderSource(t),o)}return r}function Pd(e,t){let n=function(i){ke._getMatrix(Nl,ke.workingColorSpace,i);let r=`mat3( ${Nl.elements.map((a)=>a.toFixed(4))} )`;switch(ke.getTransfer(i)){case"linear":return[r,"LinearTransferOETF"];case"srgb":return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ud(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Ld(){return ke.getLuminanceCoefficients($r),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$r.x.toFixed(4)}, ${$r.y.toFixed(4)}, ${$r.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function rr(e){return e!==""}function Fl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ys(e){return e.replace(Dd,Od)}function Od(e,t){let n=Ne[t];if(n===void 0){let i=Nd.get(t);if(i===void 0)throw Error("Can not resolve #include <"+t+">");n=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return ys(n)}function zl(e){return e.replace(Fd,Bd)}function Bd(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Vl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zd(e,t,n,i){let r=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,l=function(Z){let W="SHADOWMAP_TYPE_BASIC";return Z.shadowMapType===1?W="SHADOWMAP_TYPE_PCF":Z.shadowMapType===2?W="SHADOWMAP_TYPE_PCF_SOFT":Z.shadowMapType===3&&(W="SHADOWMAP_TYPE_VSM"),W}(n),c=function(Z){let W="ENVMAP_TYPE_CUBE";if(Z.envMap)switch(Z.envMapMode){case 301:case 302:W="ENVMAP_TYPE_CUBE";break;case 306:W="ENVMAP_TYPE_CUBE_UV"}return W}(n),h=function(Z){let W="ENVMAP_MODE_REFLECTION";return Z.envMap&&Z.envMapMode===302&&(W="ENVMAP_MODE_REFRACTION"),W}(n),d=function(Z){let W="ENVMAP_BLENDING_NONE";if(Z.envMap)switch(Z.combine){case 0:W="ENVMAP_BLENDING_MULTIPLY";break;case 1:W="ENVMAP_BLENDING_MIX";break;case 2:W="ENVMAP_BLENDING_ADD"}return W}(n),u=function(Z){let W=Z.envMapCubeUVHeight;if(W===null)return null;let te=Math.log2(W)-2,q=1/W;return{texelWidth:1/(3*Math.max(Math.pow(2,te),112)),texelHeight:q,maxMip:te}}(n),m=function(Z){return[Z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",Z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}(n),v=function(Z){let W=[];for(let te in Z){let q=Z[te];q!==!1&&W.push("#define "+te+" "+q)}return W.join(`
`)}(a),g=r.createProgram(),p,_,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(rr).join(`
`),p.length>0&&(p+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(rr).join(`
`),_.length>0&&(_+=`
`)):(p=[Vl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),_=[Vl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Ne.tonemapping_pars_fragment:"",n.toneMapping!==0?Ud("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Pd("linearToOutputTexel",n.outputColorSpace),Ld(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rr).join(`
`)),o=ys(o),o=Fl(o,n),o=Bl(o,n),s=ys(s),s=Fl(s,n),s=Bl(s,n),o=zl(o),s=zl(s),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let f=x+p+o,T=x+_+s,N=Dl(r,r.VERTEX_SHADER,f),I=Dl(r,r.FRAGMENT_SHADER,T);function O(Z){if(e.debug.checkShaderErrors){let W=r.getProgramInfoLog(g).trim(),te=r.getShaderInfoLog(N).trim(),q=r.getShaderInfoLog(I).trim(),ne=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ne=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,g,N,I);else{let ae=Ol(r,N,"vertex"),oe=Ol(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+W+`
`+ae+`
`+oe)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):te!==""&&q!==""||(re=!1);re&&(Z.diagnostics={runnable:ne,programLog:W,vertexShader:{log:te,prefix:p},fragmentShader:{log:q,prefix:_}})}r.deleteShader(N),r.deleteShader(I),$=new cr(r,g),z=function(W,te){let q={},ne=W.getProgramParameter(te,W.ACTIVE_ATTRIBUTES);for(let re=0;re<ne;re++){let ae=W.getActiveAttrib(te,re),oe=ae.name,fe=1;ae.type===W.FLOAT_MAT2&&(fe=2),ae.type===W.FLOAT_MAT3&&(fe=3),ae.type===W.FLOAT_MAT4&&(fe=4),q[oe]={type:ae.type,location:W.getAttribLocation(te,oe),locationSize:fe}}return q}(r,g)}let $,z;r.attachShader(g,N),r.attachShader(g,I),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return $===void 0&&O(this),$},this.getAttributes=function(){return z===void 0&&O(this),z};let Y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=r.getProgramParameter(g,37297)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Id++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=N,this.fragmentShader=I,this}class xc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}}class yc{constructor(e){this.id=Vd++,this.code=e,this.usedTimes=0}}function Gd(e,t,n,i,r,a,o){let s=new ws,l=new xc,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,x,f,T){let N=f.fog,I=T.geometry,O=p.isMeshStandardMaterial?f.environment:null,$=(p.isMeshStandardMaterial?n:t).get(p.envMap||O),z=$&&$.mapping===306?$.image.height:null,Y=v[p.type];p.precision!==null&&(m=r.getMaxPrecision(p.precision),m!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",m,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=Z!==void 0?Z.length:0,te,q,ne,re,ae=0;if(I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3),Y){let Wi=sn[Y];te=Wi.vertexShader,q=Wi.fragmentShader}else te=p.vertexShader,q=p.fragmentShader,l.update(p),ne=l.getVertexShaderID(p),re=l.getFragmentShaderID(p);let oe=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),se=T.isInstancedMesh===!0,ue=T.isBatchedMesh===!0,ge=!!p.map,xe=!!p.matcap,me=!!$,ie=!!p.aoMap,D=!!p.lightMap,w=!!p.bumpMap,C=!!p.normalMap,V=!!p.displacementMap,b=!!p.emissiveMap,M=!!p.metalnessMap,y=!!p.roughnessMap,E=p.anisotropy>0,U=p.clearcoat>0,L=p.dispersion>0,S=p.iridescence>0,R=p.sheen>0,F=p.transmission>0,X=E&&!!p.anisotropyMap,G=U&&!!p.clearcoatMap,H=U&&!!p.clearcoatNormalMap,B=U&&!!p.clearcoatRoughnessMap,ee=S&&!!p.iridescenceMap,he=S&&!!p.iridescenceThicknessMap,ve=R&&!!p.sheenColorMap,ce=R&&!!p.sheenRoughnessMap,Ee=!!p.specularMap,ye=!!p.specularColorMap,Ce=!!p.specularIntensityMap,Se=F&&!!p.transmissionMap,je=F&&!!p.thicknessMap,Xe=!!p.gradientMap,gt=!!p.alphaMap,Te=p.alphaTest>0,Je=!!p.alphaHash,ut=!!p.extensions,k=0;p.toneMapped&&(oe!==null&&oe.isXRRenderTarget!==!0||(k=e.toneMapping));let mn={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:te,fragmentShader:q,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:m,batching:ue,batchingColor:ue&&T._colorsTexture!==null,instancing:se,instancingColor:se&&T.instanceColor!==null,instancingMorph:se&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!p.alphaToCoverage,map:ge,matcap:xe,envMap:me,envMapMode:me&&$.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:D,bumpMap:w,normalMap:C,displacementMap:u&&V,emissiveMap:b,normalMapObjectSpace:C&&p.normalMapType===1,normalMapTangentSpace:C&&p.normalMapType===0,metalnessMap:M,roughnessMap:y,anisotropy:E,anisotropyMap:X,clearcoat:U,clearcoatMap:G,clearcoatNormalMap:H,clearcoatRoughnessMap:B,dispersion:L,iridescence:S,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:R,sheenColorMap:ve,sheenRoughnessMap:ce,specularMap:Ee,specularColorMap:ye,specularIntensityMap:Ce,transmission:F,transmissionMap:Se,thicknessMap:je,gradientMap:Xe,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:gt,alphaTest:Te,alphaHash:Je,combine:p.combine,mapUv:ge&&g(p.map.channel),aoMapUv:ie&&g(p.aoMap.channel),lightMapUv:D&&g(p.lightMap.channel),bumpMapUv:w&&g(p.bumpMap.channel),normalMapUv:C&&g(p.normalMap.channel),displacementMapUv:V&&g(p.displacementMap.channel),emissiveMapUv:b&&g(p.emissiveMap.channel),metalnessMapUv:M&&g(p.metalnessMap.channel),roughnessMapUv:y&&g(p.roughnessMap.channel),anisotropyMapUv:X&&g(p.anisotropyMap.channel),clearcoatMapUv:G&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:H&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(p.sheenRoughnessMap.channel),specularMapUv:Ee&&g(p.specularMap.channel),specularColorMapUv:ye&&g(p.specularColorMap.channel),specularIntensityMapUv:Ce&&g(p.specularIntensityMap.channel),transmissionMapUv:Se&&g(p.transmissionMap.channel),thicknessMapUv:je&&g(p.thicknessMap.channel),alphaMapUv:gt&&g(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(C||E),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(ge||gt),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:fe,skinning:T.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ae,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&x.length>0,shadowMapType:e.shadowMap.type,toneMapping:k,decodeVideoTexture:ge&&p.map.isVideoTexture===!0&&ke.getTransfer(p.map.colorSpace)==="srgb",decodeVideoTextureEmissive:b&&p.emissiveMap.isVideoTexture===!0&&ke.getTransfer(p.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ut&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&p.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let x in p.defines)_.push(x),_.push(p.defines[x]);return p.isRawShaderMaterial===!1&&(function(x,f){x.push(f.precision),x.push(f.outputColorSpace),x.push(f.envMapMode),x.push(f.envMapCubeUVHeight),x.push(f.mapUv),x.push(f.alphaMapUv),x.push(f.lightMapUv),x.push(f.aoMapUv),x.push(f.bumpMapUv),x.push(f.normalMapUv),x.push(f.displacementMapUv),x.push(f.emissiveMapUv),x.push(f.metalnessMapUv),x.push(f.roughnessMapUv),x.push(f.anisotropyMapUv),x.push(f.clearcoatMapUv),x.push(f.clearcoatNormalMapUv),x.push(f.clearcoatRoughnessMapUv),x.push(f.iridescenceMapUv),x.push(f.iridescenceThicknessMapUv),x.push(f.sheenColorMapUv),x.push(f.sheenRoughnessMapUv),x.push(f.specularMapUv),x.push(f.specularColorMapUv),x.push(f.specularIntensityMapUv),x.push(f.transmissionMapUv),x.push(f.thicknessMapUv),x.push(f.combine),x.push(f.fogExp2),x.push(f.sizeAttenuation),x.push(f.morphTargetsCount),x.push(f.morphAttributeCount),x.push(f.numDirLights),x.push(f.numPointLights),x.push(f.numSpotLights),x.push(f.numSpotLightMaps),x.push(f.numHemiLights),x.push(f.numRectAreaLights),x.push(f.numDirLightShadows),x.push(f.numPointLightShadows),x.push(f.numSpotLightShadows),x.push(f.numSpotLightShadowsWithMaps),x.push(f.numLightProbes),x.push(f.shadowMapType),x.push(f.toneMapping),x.push(f.numClippingPlanes),x.push(f.numClipIntersection),x.push(f.depthPacking)}(_,p),function(x,f){s.disableAll(),f.supportsVertexTextures&&s.enable(0),f.instancing&&s.enable(1),f.instancingColor&&s.enable(2),f.instancingMorph&&s.enable(3),f.matcap&&s.enable(4),f.envMap&&s.enable(5),f.normalMapObjectSpace&&s.enable(6),f.normalMapTangentSpace&&s.enable(7),f.clearcoat&&s.enable(8),f.iridescence&&s.enable(9),f.alphaTest&&s.enable(10),f.vertexColors&&s.enable(11),f.vertexAlphas&&s.enable(12),f.vertexUv1s&&s.enable(13),f.vertexUv2s&&s.enable(14),f.vertexUv3s&&s.enable(15),f.vertexTangents&&s.enable(16),f.anisotropy&&s.enable(17),f.alphaHash&&s.enable(18),f.batching&&s.enable(19),f.dispersion&&s.enable(20),f.batchingColor&&s.enable(21),x.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reverseDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),x.push(s.mask)}(_,p),_.push(e.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=v[p.type],x;if(_){let f=sn[_];x=wu.clone(f.uniforms)}else x=p.uniforms;return x},acquireProgram:function(p,_){let x;for(let f=0,T=h.length;f<T;f++){let N=h[f];if(N.cacheKey===_){x=N,++x.usedTimes;break}}return x===void 0&&(x=new zd(e,_,p,a),h.push(x)),x},releaseProgram:function(p){if(--p.usedTimes==0){let _=h.indexOf(p);h[_]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function Hd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,i){e.get(t)[n]=i},dispose:function(){e=new WeakMap}}}function kd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Gl(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Hl(){let e=[],t=0,n=[],i=[],r=[];function a(o,s,l,c,h,d){let u=e[t];return u===void 0?(u={id:o.id,object:o,geometry:s,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},e[t]=u):(u.id=o.id,u.object=o,u.geometry=s,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:n,transmissive:i,transparent:r,init:function(){t=0,n.length=0,i.length=0,r.length=0},push:function(o,s,l,c,h,d){let u=a(o,s,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):n.push(u)},unshift:function(o,s,l,c,h,d){let u=a(o,s,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):n.unshift(u)},finish:function(){for(let o=t,s=e.length;o<s;o++){let l=e[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,s){n.length>1&&n.sort(o||kd),i.length>1&&i.sort(s||Gl),r.length>1&&r.sort(s||Gl)}}}function Wd(){let e=new WeakMap;return{get:function(t,n){let i=e.get(t),r;return i===void 0?(r=new Hl,e.set(t,[r])):n>=i.length?(r=new Hl,i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}function Xd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new P,color:new qe};break;case"SpotLight":n={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function jd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yd(e){let t=new Xd,n=function(){let s={};return{get:function(l){if(s[l.id]!==void 0)return s[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1000}}return s[l.id]=c,c}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let s=0;s<9;s++)i.probe.push(new P);let r=new P,a=new Oe,o=new Oe;return{setup:function(s){let l=0,c=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,u=0,m=0,v=0,g=0,p=0,_=0,x=0,f=0,T=0,N=0;s.sort(jd);for(let O=0,$=s.length;O<$;O++){let z=s[O],Y=z.color,Z=z.intensity,W=z.distance,te=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)l+=Y.r*Z,c+=Y.g*Z,h+=Y.b*Z;else if(z.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(z.sh.coefficients[q],Z);N++}else if(z.isDirectionalLight){let q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,re=n.get(z);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.directionalShadow[d]=re,i.directionalShadowMap[d]=te,i.directionalShadowMatrix[d]=z.shadow.matrix,p++}i.directional[d]=q,d++}else if(z.isSpotLight){let q=t.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(Y).multiplyScalar(Z),q.distance=W,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,i.spot[m]=q;let ne=z.shadow;if(z.map&&(i.spotLightMap[f]=z.map,f++,ne.updateMatrices(z),z.castShadow&&T++),i.spotLightMatrix[m]=ne.matrix,z.castShadow){let re=n.get(z);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.spotShadow[m]=re,i.spotShadowMap[m]=te,x++}m++}else if(z.isRectAreaLight){let q=t.get(z);q.color.copy(Y).multiplyScalar(Z),q.halfWidth.set(0.5*z.width,0,0),q.halfHeight.set(0,0.5*z.height,0),i.rectArea[v]=q,v++}else if(z.isPointLight){let q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){let ne=z.shadow,re=n.get(z);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,re.shadowCameraNear=ne.camera.near,re.shadowCameraFar=ne.camera.far,i.pointShadow[u]=re,i.pointShadowMap[u]=te,i.pointShadowMatrix[u]=z.shadow.matrix,_++}i.point[u]=q,u++}else if(z.isHemisphereLight){let q=t.get(z);q.skyColor.copy(z.color).multiplyScalar(Z),q.groundColor.copy(z.groundColor).multiplyScalar(Z),i.hemi[g]=q,g++}}v>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let I=i.hash;I.directionalLength===d&&I.pointLength===u&&I.spotLength===m&&I.rectAreaLength===v&&I.hemiLength===g&&I.numDirectionalShadows===p&&I.numPointShadows===_&&I.numSpotShadows===x&&I.numSpotMaps===f&&I.numLightProbes===N||(i.directional.length=d,i.spot.length=m,i.rectArea.length=v,i.point.length=u,i.hemi.length=g,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+f-T,i.spotLightMap.length=f,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=N,I.directionalLength=d,I.pointLength=u,I.spotLength=m,I.rectAreaLength=v,I.hemiLength=g,I.numDirectionalShadows=p,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=f,I.numLightProbes=N,i.version=qd++)},setupView:function(s,l){let c=0,h=0,d=0,u=0,m=0,v=l.matrixWorldInverse;for(let g=0,p=s.length;g<p;g++){let _=s[g];if(_.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),c++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),d++}else if(_.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),o.identity(),a.copy(_.matrixWorld),a.premultiply(v),o.extractRotation(a),x.halfWidth.set(0.5*_.width,0,0),x.halfHeight.set(0,0.5*_.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),u++}else if(_.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),h++}else if(_.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(v),m++}}},state:i}}function kl(e){let t=new Yd(e),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,n.length=0,i.length=0},state:r,setupLights:function(){t.setup(n)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){i.push(a)}}}function Zd(e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),a;return r===void 0?(a=new kl(e),t.set(n,[a])):i>=r.length?(a=new kl(e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}function $d(e,t,n){let i=new ua,r=new pe,a=new pe,o=new nt,s=new Mc({depthPacking:3201}),l=new Sc,c={},h=n.maxTextureSize,d={[0]:1,[1]:0,[2]:2},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new ht;v.setAttribute("position",new Gt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let g=new Dt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function x(I,O){let $=t.update(g);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Bn(r.x,r.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(O,null,$,u,g,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(O,null,$,m,g,null)}function f(I,O,$,z){let Y=null,Z=$.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Z!==void 0)Y=Z;else if(Y=$.isPointLight===!0?l:s,e.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let W=Y.uuid,te=O.uuid,q=c[W];q===void 0&&(q={},c[W]=q);let ne=q[te];ne===void 0&&(ne=Y.clone(),q[te]=ne,O.addEventListener("dispose",N)),Y=ne}if(Y.visible=O.visible,Y.wireframe=O.wireframe,Y.side=z===3?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:d[O.side],Y.alphaMap=O.alphaMap,Y.alphaTest=O.alphaTest,Y.map=O.map,Y.clipShadows=O.clipShadows,Y.clippingPlanes=O.clippingPlanes,Y.clipIntersection=O.clipIntersection,Y.displacementMap=O.displacementMap,Y.displacementScale=O.displacementScale,Y.displacementBias=O.displacementBias,Y.wireframeLinewidth=O.wireframeLinewidth,Y.linewidth=O.linewidth,$.isPointLight===!0&&Y.isMeshDistanceMaterial===!0)e.properties.get(Y).light=$;return Y}function T(I,O,$,z,Y){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Y===3)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld);let W=t.update(I),te=I.material;if(Array.isArray(te)){let q=W.groups;for(let ne=0,re=q.length;ne<re;ne++){let ae=q[ne],oe=te[ae.materialIndex];if(oe&&oe.visible){let fe=f(I,oe,z,Y);I.onBeforeShadow(e,I,O,$,W,fe,ae),e.renderBufferDirect($,null,W,fe,I,ae),I.onAfterShadow(e,I,O,$,W,fe,ae)}}}else if(te.visible){let q=f(I,te,z,Y);I.onBeforeShadow(e,I,O,$,W,q,null),e.renderBufferDirect($,null,W,q,I,null),I.onAfterShadow(e,I,O,$,W,q,null)}}let Z=I.children;for(let W=0,te=Z.length;W<te;W++)T(Z[W],O,$,z,Y)}function N(I){I.target.removeEventListener("dispose",N);for(let O in c){let $=c[O],z=I.target.uuid;if(z in $)$[z].dispose(),delete $[z]}}this.render=function(I,O,$){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(I.length===0)return;let z=e.getRenderTarget(),Y=e.getActiveCubeFace(),Z=e.getActiveMipmapLevel(),W=e.state;W.setBlending(0),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let te=_!==3&&this.type===3,q=_===3&&this.type!==3;for(let ne=0,re=I.length;ne<re;ne++){let ae=I[ne],oe=ae.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let fe=oe.getFrameExtents();if(r.multiply(fe),a.copy(oe.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/fe.x),r.x=a.x*fe.x,oe.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/fe.y),r.y=a.y*fe.y,oe.mapSize.y=a.y)),oe.map===null||te===!0||q===!0){let ue=this.type!==3?{minFilter:1003,magFilter:1003}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Bn(r.x,r.y,ue),oe.map.texture.name=ae.name+".shadowMap",oe.camera.updateProjectionMatrix()}e.setRenderTarget(oe.map),e.clear();let se=oe.getViewportCount();for(let ue=0;ue<se;ue++){let ge=oe.getViewport(ue);o.set(a.x*ge.x,a.y*ge.y,a.x*ge.z,a.y*ge.w),W.viewport(o),oe.updateMatrices(ae,ue),i=oe.getFrustum(),T(O,$,oe.camera,ae,this.type)}oe.isPointLightShadow!==!0&&this.type===3&&x(oe,$),oe.needsUpdate=!1}_=this.type,p.needsUpdate=!1,e.setRenderTarget(z,Y,Z)}}function Qd(e,t){let n=new function(){let y=!1,E=new nt,U=null,L=new nt(0,0,0,0);return{setMask:function(S){U===S||y||(e.colorMask(S,S,S,S),U=S)},setLocked:function(S){y=S},setClear:function(S,R,F,X,G){G===!0&&(S*=X,R*=X,F*=X),E.set(S,R,F,X),L.equals(E)===!1&&(e.clearColor(S,R,F,X),L.copy(E))},reset:function(){y=!1,U=null,L.set(-1,0,0,0)}}},i=new function(){let y=!1,E=!1,U=null,L=null,S=null;return{setReversed:function(R){if(E!==R){let F=t.get("EXT_clip_control");E?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT);let X=S;S=null,this.setClear(X)}E=R},getReversed:function(){return E},setTest:function(R){R?me(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(R){U===R||y||(e.depthMask(R),U=R)},setFunc:function(R){if(E&&(R=Jd[R]),L!==R){switch(R){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}L=R}},setLocked:function(R){y=R},setClear:function(R){S!==R&&(E&&(R=1-R),e.clearDepth(R),S=R)},reset:function(){y=!1,U=null,L=null,S=null,E=!1}}},r=new function(){let y=!1,E=null,U=null,L=null,S=null,R=null,F=null,X=null,G=null;return{setTest:function(H){y||(H?me(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(H){E===H||y||(e.stencilMask(H),E=H)},setFunc:function(H,B,ee){U===H&&L===B&&S===ee||(e.stencilFunc(H,B,ee),U=H,L=B,S=ee)},setOp:function(H,B,ee){R===H&&F===B&&X===ee||(e.stencilOp(H,B,ee),R=H,F=B,X=ee)},setLocked:function(H){y=H},setClear:function(H){G!==H&&(e.clearStencil(H),G=H)},reset:function(){y=!1,E=null,U=null,L=null,S=null,R=null,F=null,X=null,G=null}}},a=new WeakMap,o=new WeakMap,s={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,v=null,g=null,p=null,_=null,x=null,f=null,T=new qe(0,0,0),N=0,I=!1,O=null,$=null,z=null,Y=null,Z=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,q=0,ne=e.getParameter(e.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=q>=2);let re=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),se=new nt().fromArray(oe),ue=new nt().fromArray(fe);function ge(y,E,U,L){let S=new Uint8Array(4),R=e.createTexture();e.bindTexture(y,R),e.texParameteri(y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let F=0;F<U;F++)y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY?e.texImage3D(E,0,e.RGBA,1,1,L,0,e.RGBA,e.UNSIGNED_BYTE,S):e.texImage2D(E+F,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,S);return R}let xe={};function me(y){s[y]!==!0&&(e.enable(y),s[y]=!0)}function ie(y){s[y]!==!1&&(e.disable(y),s[y]=!1)}xe[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),me(e.DEPTH_TEST),i.setFunc(3),V(!1),b(1),me(e.CULL_FACE),C(0);let D={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};D[103]=e.MIN,D[104]=e.MAX;let w={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function C(y,E,U,L,S,R,F,X,G,H){if(y!==0){if(u===!1&&(me(e.BLEND),u=!0),y===5)S=S||E,R=R||U,F=F||L,E===v&&S===_||(e.blendEquationSeparate(D[E],D[S]),v=E,_=S),U===g&&L===p&&R===x&&F===f||(e.blendFuncSeparate(w[U],w[L],w[R],w[F]),g=U,p=L,x=R,f=F),X.equals(T)!==!1&&G===N||(e.blendColor(X.r,X.g,X.b,G),T.copy(X),N=G),m=y,I=!1;else if(y!==m||H!==I){if(v===100&&_===100||(e.blendEquation(e.FUNC_ADD),v=100,_=100),H)switch(y){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}g=null,p=null,x=null,f=null,T.set(0,0,0),N=0,m=y,I=H}}else u===!0&&(ie(e.BLEND),u=!1)}function V(y){O!==y&&(y?e.frontFace(e.CW):e.frontFace(e.CCW),O=y)}function b(y){y!==0?(me(e.CULL_FACE),y!==$&&(y===1?e.cullFace(e.BACK):y===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ie(e.CULL_FACE),$=y}function M(y,E,U){y?(me(e.POLYGON_OFFSET_FILL),Y===E&&Z===U||(e.polygonOffset(E,U),Y=E,Z=U)):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:me,disable:ie,bindFramebuffer:function(y,E){return l[y]!==E&&(e.bindFramebuffer(y,E),l[y]=E,y===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=E),y===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=E),!0)},drawBuffers:function(y,E){let U=h,L=!1;if(y){U=c.get(E),U===void 0&&(U=[],c.set(E,U));let S=y.textures;if(U.length!==S.length||U[0]!==e.COLOR_ATTACHMENT0){for(let R=0,F=S.length;R<F;R++)U[R]=e.COLOR_ATTACHMENT0+R;U.length=S.length,L=!0}}else U[0]!==e.BACK&&(U[0]=e.BACK,L=!0);L&&e.drawBuffers(U)},useProgram:function(y){return d!==y&&(e.useProgram(y),d=y,!0)},setBlending:C,setMaterial:function(y,E){y.side===2?ie(e.CULL_FACE):me(e.CULL_FACE);let U=y.side===1;E&&(U=!U),V(U),y.blending===1&&y.transparent===!1?C(0):C(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),i.setFunc(y.depthFunc),i.setTest(y.depthTest),i.setMask(y.depthWrite),n.setMask(y.colorWrite);let L=y.stencilWrite;r.setTest(L),L&&(r.setMask(y.stencilWriteMask),r.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),r.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),M(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:b,setLineWidth:function(y){y!==z&&(te&&e.lineWidth(y),z=y)},setPolygonOffset:M,setScissorTest:function(y){y?me(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=e.TEXTURE0+W-1),re!==y&&(e.activeTexture(y),re=y)},bindTexture:function(y,E,U){U===void 0&&(U=re===null?e.TEXTURE0+W-1:re);let L=ae[U];L===void 0&&(L={type:void 0,texture:void 0},ae[U]=L),L.type===y&&L.texture===E||(re!==U&&(e.activeTexture(U),re=U),e.bindTexture(y,E||xe[y]),L.type=y,L.texture=E)},unbindTexture:function(){let y=ae[re];y!==void 0&&y.type!==void 0&&(e.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,E){let U=o.get(E);U===void 0&&(U=new WeakMap,o.set(E,U));let L=U.get(y);L===void 0&&(L=e.getUniformBlockIndex(E,y.name),U.set(y,L))},uniformBlockBinding:function(y,E){let U=o.get(E).get(y);a.get(E)!==U&&(e.uniformBlockBinding(E,U,y.__bindingPointIndex),a.set(E,U))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){se.equals(y)===!1&&(e.scissor(y.x,y.y,y.z,y.w),se.copy(y))},viewport:function(y){ue.equals(y)===!1&&(e.viewport(y.x,y.y,y.z,y.w),ue.copy(y))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},re=null,ae={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,v=null,g=null,p=null,_=null,x=null,f=null,T=new qe(0,0,0),N=0,I=!1,O=null,$=null,z=null,Y=null,Z=null,se.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),r.reset()}}}function Wl(e,t,n,i){let r=function(a){switch(a){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${a}.`)}(i);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/r.components*r.byteLength;case 1030:case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Kd(e,t,n,i,r,a,o){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(D){}function v(D,w){return m?new OffscreenCanvas(D,w):oa("canvas")}function g(D,w,C){let V=1,b=ie(D);if((b.width>C||b.height>C)&&(V=C/Math.max(b.width,b.height)),V<1){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let M=Math.floor(V*b.width),y=Math.floor(V*b.height);d===void 0&&(d=v(M,y));let E=w?v(M,y):d;return E.width=M,E.height=y,E.getContext("2d").drawImage(D,0,0,M,y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+M+"x"+y+")."),E}return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),D}return D}function p(D){return D.generateMipmaps}function _(D){e.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function f(D,w,C,V,b=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let M=w;if(w===e.RED&&(C===e.FLOAT&&(M=e.R32F),C===e.HALF_FLOAT&&(M=e.R16F),C===e.UNSIGNED_BYTE&&(M=e.R8)),w===e.RED_INTEGER&&(C===e.UNSIGNED_BYTE&&(M=e.R8UI),C===e.UNSIGNED_SHORT&&(M=e.R16UI),C===e.UNSIGNED_INT&&(M=e.R32UI),C===e.BYTE&&(M=e.R8I),C===e.SHORT&&(M=e.R16I),C===e.INT&&(M=e.R32I)),w===e.RG&&(C===e.FLOAT&&(M=e.RG32F),C===e.HALF_FLOAT&&(M=e.RG16F),C===e.UNSIGNED_BYTE&&(M=e.RG8)),w===e.RG_INTEGER&&(C===e.UNSIGNED_BYTE&&(M=e.RG8UI),C===e.UNSIGNED_SHORT&&(M=e.RG16UI),C===e.UNSIGNED_INT&&(M=e.RG32UI),C===e.BYTE&&(M=e.RG8I),C===e.SHORT&&(M=e.RG16I),C===e.INT&&(M=e.RG32I)),w===e.RGB_INTEGER&&(C===e.UNSIGNED_BYTE&&(M=e.RGB8UI),C===e.UNSIGNED_SHORT&&(M=e.RGB16UI),C===e.UNSIGNED_INT&&(M=e.RGB32UI),C===e.BYTE&&(M=e.RGB8I),C===e.SHORT&&(M=e.RGB16I),C===e.INT&&(M=e.RGB32I)),w===e.RGBA_INTEGER&&(C===e.UNSIGNED_BYTE&&(M=e.RGBA8UI),C===e.UNSIGNED_SHORT&&(M=e.RGBA16UI),C===e.UNSIGNED_INT&&(M=e.RGBA32UI),C===e.BYTE&&(M=e.RGBA8I),C===e.SHORT&&(M=e.RGBA16I),C===e.INT&&(M=e.RGBA32I)),w===e.RGB&&C===e.UNSIGNED_INT_5_9_9_9_REV&&(M=e.RGB9_E5),w===e.RGBA){let y=b?"linear":ke.getTransfer(V);C===e.FLOAT&&(M=e.RGBA32F),C===e.HALF_FLOAT&&(M=e.RGBA16F),C===e.UNSIGNED_BYTE&&(M=y==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),C===e.UNSIGNED_SHORT_4_4_4_4&&(M=e.RGBA4),C===e.UNSIGNED_SHORT_5_5_5_1&&(M=e.RGB5_A1)}return M!==e.R16F&&M!==e.R32F&&M!==e.RG16F&&M!==e.RG32F&&M!==e.RGBA16F&&M!==e.RGBA32F||t.get("EXT_color_buffer_float"),M}function T(D,w){let C;return D?w===null||w===1014||w===1020?C=e.DEPTH24_STENCIL8:w===1015?C=e.DEPTH32F_STENCIL8:w===1012&&(C=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===1014||w===1020?C=e.DEPTH_COMPONENT24:w===1015?C=e.DEPTH_COMPONENT32F:w===1012&&(C=e.DEPTH_COMPONENT16),C}function N(D,w){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function I(D){let w=D.target;w.removeEventListener("dispose",I),function(C){let V=i.get(C);if(V.__webglInit===void 0)return;let b=C.source,M=u.get(b);if(M){let y=M[V.__cacheKey];y.usedTimes--,y.usedTimes===0&&$(C),Object.keys(M).length===0&&u.delete(b)}i.remove(C)}(w),w.isVideoTexture&&h.delete(w)}function O(D){let w=D.target;w.removeEventListener("dispose",O),function(C){let V=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(V.__webglFramebuffer[M]))for(let y=0;y<V.__webglFramebuffer[M].length;y++)e.deleteFramebuffer(V.__webglFramebuffer[M][y]);else e.deleteFramebuffer(V.__webglFramebuffer[M]);V.__webglDepthbuffer&&e.deleteRenderbuffer(V.__webglDepthbuffer[M])}else{if(Array.isArray(V.__webglFramebuffer))for(let M=0;M<V.__webglFramebuffer.length;M++)e.deleteFramebuffer(V.__webglFramebuffer[M]);else e.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&e.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&e.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let M=0;M<V.__webglColorRenderbuffer.length;M++)V.__webglColorRenderbuffer[M]&&e.deleteRenderbuffer(V.__webglColorRenderbuffer[M]);V.__webglDepthRenderbuffer&&e.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let b=C.textures;for(let M=0,y=b.length;M<y;M++){let E=i.get(b[M]);E.__webglTexture&&(e.deleteTexture(E.__webglTexture),o.memory.textures--),i.remove(b[M])}i.remove(C)}(w)}function $(D){let w=i.get(D);e.deleteTexture(w.__webglTexture);let C=D.source;delete u.get(C)[w.__cacheKey],o.memory.textures--}let z=0;function Y(D,w){let C=i.get(D);if(D.isVideoTexture&&function(V){let b=o.render.frame;h.get(V)!==b&&(h.set(V,b),V.update())}(D),D.isRenderTargetTexture===!1&&D.version>0&&C.__version!==D.version){let V=D.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void re(C,D,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(e.TEXTURE_2D,C.__webglTexture,e.TEXTURE0+w)}let Z={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},W={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},te={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function q(D,w){if(w.type!==1015||t.has("OES_texture_float_linear")!==!1||w.magFilter!==1006&&w.magFilter!==1007&&w.magFilter!==1005&&w.magFilter!==1008&&w.minFilter!==1006&&w.minFilter!==1007&&w.minFilter!==1005&&w.minFilter!==1008||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,Z[w.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,Z[w.wrapT]),D!==e.TEXTURE_3D&&D!==e.TEXTURE_2D_ARRAY||e.texParameteri(D,e.TEXTURE_WRAP_R,Z[w.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,W[w.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,W[w.minFilter]),w.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===1003)return;if(w.minFilter!==1005&&w.minFilter!==1008)return;if(w.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let C=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ne(D,w){let C=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I));let V=w.source,b=u.get(V);b===void 0&&(b={},u.set(V,b));let M=function(y){let E=[];return E.push(y.wrapS),E.push(y.wrapT),E.push(y.wrapR||0),E.push(y.magFilter),E.push(y.minFilter),E.push(y.anisotropy),E.push(y.internalFormat),E.push(y.format),E.push(y.type),E.push(y.generateMipmaps),E.push(y.premultiplyAlpha),E.push(y.flipY),E.push(y.unpackAlignment),E.push(y.colorSpace),E.join()}(w);if(M!==D.__cacheKey){b[M]===void 0&&(b[M]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,C=!0),b[M].usedTimes++;let y=b[D.__cacheKey];y!==void 0&&(b[D.__cacheKey].usedTimes--,y.usedTimes===0&&$(w)),D.__cacheKey=M,D.__webglTexture=b[M].texture}return C}function re(D,w,C){let V=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(V=e.TEXTURE_3D);let b=ne(D,w),M=w.source;n.bindTexture(V,D.__webglTexture,e.TEXTURE0+C);let y=i.get(M);if(M.version!==y.__version||b===!0){n.activeTexture(e.TEXTURE0+C);let E=ke.getPrimaries(ke.workingColorSpace),U=w.colorSpace===""?null:ke.getPrimaries(w.colorSpace),L=w.colorSpace===""||E===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let S=g(w.image,!1,r.maxTextureSize);S=me(w,S);let R=a.convert(w.format,w.colorSpace),F=a.convert(w.type),X,G=f(w.internalFormat,R,F,w.colorSpace,w.isVideoTexture);q(V,w);let H=w.mipmaps,B=w.isVideoTexture!==!0,ee=y.__version===void 0||b===!0,he=M.dataReady,ve=N(w,S);if(w.isDepthTexture)G=T(w.format===1027,w.type),ee&&(B?n.texStorage2D(e.TEXTURE_2D,1,G,S.width,S.height):n.texImage2D(e.TEXTURE_2D,0,G,S.width,S.height,0,R,F,null));else if(w.isDataTexture)if(H.length>0){B&&ee&&n.texStorage2D(e.TEXTURE_2D,ve,G,H[0].width,H[0].height);for(let ce=0,Ee=H.length;ce<Ee;ce++)X=H[ce],B?he&&n.texSubImage2D(e.TEXTURE_2D,ce,0,0,X.width,X.height,R,F,X.data):n.texImage2D(e.TEXTURE_2D,ce,G,X.width,X.height,0,R,F,X.data);w.generateMipmaps=!1}else B?(ee&&n.texStorage2D(e.TEXTURE_2D,ve,G,S.width,S.height),he&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,R,F,S.data)):n.texImage2D(e.TEXTURE_2D,0,G,S.width,S.height,0,R,F,S.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){B&&ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,G,H[0].width,H[0].height,S.depth);for(let ce=0,Ee=H.length;ce<Ee;ce++)if(X=H[ce],w.format!==1023)if(R!==null)if(B){if(he)if(w.layerUpdates.size>0){let ye=Wl(X.width,X.height,w.format,w.type);for(let Ce of w.layerUpdates){let Se=X.data.subarray(Ce*ye/X.data.BYTES_PER_ELEMENT,(Ce+1)*ye/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,Ce,X.width,X.height,1,R,Se)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,X.width,X.height,S.depth,R,X.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,G,X.width,X.height,S.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?he&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,X.width,X.height,S.depth,R,F,X.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ce,G,X.width,X.height,S.depth,0,R,F,X.data)}else{B&&ee&&n.texStorage2D(e.TEXTURE_2D,ve,G,H[0].width,H[0].height);for(let ce=0,Ee=H.length;ce<Ee;ce++)X=H[ce],w.format!==1023?R!==null?B?he&&n.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,X.width,X.height,R,X.data):n.compressedTexImage2D(e.TEXTURE_2D,ce,G,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?he&&n.texSubImage2D(e.TEXTURE_2D,ce,0,0,X.width,X.height,R,F,X.data):n.texImage2D(e.TEXTURE_2D,ce,G,X.width,X.height,0,R,F,X.data)}else if(w.isDataArrayTexture)if(B){if(ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,G,S.width,S.height,S.depth),he)if(w.layerUpdates.size>0){let ce=Wl(S.width,S.height,w.format,w.type);for(let Ee of w.layerUpdates){let ye=S.data.subarray(Ee*ce/S.data.BYTES_PER_ELEMENT,(Ee+1)*ce/S.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ee,S.width,S.height,1,R,F,ye)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,R,F,S.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,G,S.width,S.height,S.depth,0,R,F,S.data);else if(w.isData3DTexture)B?(ee&&n.texStorage3D(e.TEXTURE_3D,ve,G,S.width,S.height,S.depth),he&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,R,F,S.data)):n.texImage3D(e.TEXTURE_3D,0,G,S.width,S.height,S.depth,0,R,F,S.data);else if(w.isFramebufferTexture){if(ee)if(B)n.texStorage2D(e.TEXTURE_2D,ve,G,S.width,S.height);else{let{width:ce,height:Ee}=S;for(let ye=0;ye<ve;ye++)n.texImage2D(e.TEXTURE_2D,ye,G,ce,Ee,0,R,F,null),ce>>=1,Ee>>=1}}else if(H.length>0){if(B&&ee){let ce=ie(H[0]);n.texStorage2D(e.TEXTURE_2D,ve,G,ce.width,ce.height)}for(let ce=0,Ee=H.length;ce<Ee;ce++)X=H[ce],B?he&&n.texSubImage2D(e.TEXTURE_2D,ce,0,0,R,F,X):n.texImage2D(e.TEXTURE_2D,ce,G,R,F,X);w.generateMipmaps=!1}else if(B){if(ee){let ce=ie(S);n.texStorage2D(e.TEXTURE_2D,ve,G,ce.width,ce.height)}he&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,R,F,S)}else n.texImage2D(e.TEXTURE_2D,0,G,R,F,S);p(w)&&_(V),y.__version=M.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ae(D,w,C,V,b,M){let y=a.convert(C.format,C.colorSpace),E=a.convert(C.type),U=f(C.internalFormat,y,E,C.colorSpace),L=i.get(w),S=i.get(C);if(S.__renderTarget=w,!L.__hasExternalTextures){let R=Math.max(1,w.width>>M),F=Math.max(1,w.height>>M);b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?n.texImage3D(b,M,U,R,F,w.depth,0,y,E,null):n.texImage2D(b,M,U,R,F,0,y,E,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),xe(w)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,b,S.__webglTexture,0,ge(w)):(b===e.TEXTURE_2D||b>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,b,S.__webglTexture,M),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(D,w,C){if(e.bindRenderbuffer(e.RENDERBUFFER,D),w.depthBuffer){let V=w.depthTexture,b=V&&V.isDepthTexture?V.type:null,M=T(w.stencilBuffer,b),y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,E=ge(w);xe(w)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,E,M,w.width,w.height):C?e.renderbufferStorageMultisample(e.RENDERBUFFER,E,M,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,M,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,y,e.RENDERBUFFER,D)}else{let V=w.textures;for(let b=0;b<V.length;b++){let M=V[b],y=a.convert(M.format,M.colorSpace),E=a.convert(M.type),U=f(M.internalFormat,y,E,M.colorSpace),L=ge(w);C&&xe(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,L,U,w.width,w.height):xe(w)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L,U,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,U,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(D){let w=i.get(D),C=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let V=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),V){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,V.removeEventListener("dispose",b)};V.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=V}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(C)throw Error("target.depthTexture not supported in Cube render targets");(function(V,b){if(b&&b.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,V),!b.depthTexture||!b.depthTexture.isDepthTexture)throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let M=i.get(b.depthTexture);M.__renderTarget=b,M.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let y=M.__webglTexture,E=ge(b);if(b.depthTexture.format===1026)xe(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,y,0,E):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,y,0);else{if(b.depthTexture.format!==1027)throw Error("Unknown depthTexture format");xe(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,y,0,E):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,y,0)}})(w.__webglFramebuffer,D)}else if(C){w.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[V]),w.__webglDepthbuffer[V]===void 0)w.__webglDepthbuffer[V]=e.createRenderbuffer(),oe(w.__webglDepthbuffer[V],D,!1);else{let b=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,M=w.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,M),e.framebufferRenderbuffer(e.FRAMEBUFFER,b,e.RENDERBUFFER,M)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),oe(w.__webglDepthbuffer,D,!1);else{let V=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,b=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,b),e.framebufferRenderbuffer(e.FRAMEBUFFER,V,e.RENDERBUFFER,b)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[],ue=[];function ge(D){return Math.min(r.maxSamples,D.samples)}function xe(D){let w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(D,w){let{colorSpace:C,format:V,type:b}=D;return D.isCompressedTexture===!0||D.isVideoTexture===!0||C!=="srgb-linear"&&C!==""&&(ke.getTransfer(C)==="srgb"?V===1023&&b===1009||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),w}function ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=function(){let D=z;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),z+=1,D},this.resetTextureUnits=function(){z=0},this.setTexture2D=Y,this.setTexture2DArray=function(D,w){let C=i.get(D);D.version>0&&C.__version!==D.version?re(C,D,w):n.bindTexture(e.TEXTURE_2D_ARRAY,C.__webglTexture,e.TEXTURE0+w)},this.setTexture3D=function(D,w){let C=i.get(D);D.version>0&&C.__version!==D.version?re(C,D,w):n.bindTexture(e.TEXTURE_3D,C.__webglTexture,e.TEXTURE0+w)},this.setTextureCube=function(D,w){let C=i.get(D);D.version>0&&C.__version!==D.version?function(V,b,M){if(b.image.length!==6)return;let y=ne(V,b),E=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+M);let U=i.get(E);if(E.version!==U.__version||y===!0){n.activeTexture(e.TEXTURE0+M);let L=ke.getPrimaries(ke.workingColorSpace),S=b.colorSpace===""?null:ke.getPrimaries(b.colorSpace),R=b.colorSpace===""||L===S?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let F=b.isCompressedTexture||b.image[0].isCompressedTexture,X=b.image[0]&&b.image[0].isDataTexture,G=[];for(let Se=0;Se<6;Se++)G[Se]=F||X?X?b.image[Se].image:b.image[Se]:g(b.image[Se],!0,r.maxCubemapSize),G[Se]=me(b,G[Se]);let H=G[0],B=a.convert(b.format,b.colorSpace),ee=a.convert(b.type),he=f(b.internalFormat,B,ee,b.colorSpace),ve=b.isVideoTexture!==!0,ce=U.__version===void 0||y===!0,Ee=E.dataReady,ye,Ce=N(b,H);if(q(e.TEXTURE_CUBE_MAP,b),F){ve&&ce&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,he,H.width,H.height);for(let Se=0;Se<6;Se++){ye=G[Se].mipmaps;for(let je=0;je<ye.length;je++){let Xe=ye[je];b.format!==1023?B!==null?ve?Ee&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je,0,0,Xe.width,Xe.height,B,Xe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je,he,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?Ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je,0,0,Xe.width,Xe.height,B,ee,Xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je,he,Xe.width,Xe.height,0,B,ee,Xe.data)}}}else{if(ye=b.mipmaps,ve&&ce){ye.length>0&&Ce++;let Se=ie(G[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,he,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(X){ve?Ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,G[Se].width,G[Se].height,B,ee,G[Se].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,he,G[Se].width,G[Se].height,0,B,ee,G[Se].data);for(let je=0;je<ye.length;je++){let Xe=ye[je].image[Se].image;ve?Ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je+1,0,0,Xe.width,Xe.height,B,ee,Xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je+1,he,Xe.width,Xe.height,0,B,ee,Xe.data)}}else{ve?Ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,B,ee,G[Se]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,he,B,ee,G[Se]);for(let je=0;je<ye.length;je++){let Xe=ye[je];ve?Ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je+1,0,0,B,ee,Xe.image[Se]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,je+1,he,B,ee,Xe.image[Se])}}}p(b)&&_(e.TEXTURE_CUBE_MAP),U.__version=E.version,b.onUpdate&&b.onUpdate(b)}V.__version=b.version}(C,D,w):n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+w)},this.rebindTextures=function(D,w,C){let V=i.get(D);w!==void 0&&ae(V.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),C!==void 0&&fe(D)},this.setupRenderTarget=function(D){let w=D.texture,C=i.get(D),V=i.get(w);D.addEventListener("dispose",O);let b=D.textures,M=D.isWebGLCubeRenderTarget===!0,y=b.length>1;if(y||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=w.version,o.memory.textures++),M){C.__webglFramebuffer=[];for(let E=0;E<6;E++)if(w.mipmaps&&w.mipmaps.length>0){C.__webglFramebuffer[E]=[];for(let U=0;U<w.mipmaps.length;U++)C.__webglFramebuffer[E][U]=e.createFramebuffer()}else C.__webglFramebuffer[E]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){C.__webglFramebuffer=[];for(let E=0;E<w.mipmaps.length;E++)C.__webglFramebuffer[E]=e.createFramebuffer()}else C.__webglFramebuffer=e.createFramebuffer();if(y)for(let E=0,U=b.length;E<U;E++){let L=i.get(b[E]);L.__webglTexture===void 0&&(L.__webglTexture=e.createTexture(),o.memory.textures++)}if(D.samples>0&&xe(D)===!1){C.__webglMultisampledFramebuffer=e.createFramebuffer(),C.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let E=0;E<b.length;E++){let U=b[E];C.__webglColorRenderbuffer[E]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,C.__webglColorRenderbuffer[E]);let L=a.convert(U.format,U.colorSpace),S=a.convert(U.type),R=f(U.internalFormat,L,S,U.colorSpace,D.isXRRenderTarget===!0),F=ge(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,F,R,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.RENDERBUFFER,C.__webglColorRenderbuffer[E])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(C.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(C.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(M){n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),q(e.TEXTURE_CUBE_MAP,w);for(let E=0;E<6;E++)if(w.mipmaps&&w.mipmaps.length>0)for(let U=0;U<w.mipmaps.length;U++)ae(C.__webglFramebuffer[E][U],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+E,U);else ae(C.__webglFramebuffer[E],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);p(w)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(y){for(let E=0,U=b.length;E<U;E++){let L=b[E],S=i.get(L);n.bindTexture(e.TEXTURE_2D,S.__webglTexture),q(e.TEXTURE_2D,L),ae(C.__webglFramebuffer,D,L,e.COLOR_ATTACHMENT0+E,e.TEXTURE_2D,0),p(L)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let E=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(E=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(E,V.__webglTexture),q(E,w),w.mipmaps&&w.mipmaps.length>0)for(let U=0;U<w.mipmaps.length;U++)ae(C.__webglFramebuffer[U],D,w,e.COLOR_ATTACHMENT0,E,U);else ae(C.__webglFramebuffer,D,w,e.COLOR_ATTACHMENT0,E,0);p(w)&&_(E),n.unbindTexture()}D.depthBuffer&&fe(D)},this.updateRenderTargetMipmap=function(D){let w=D.textures;for(let C=0,V=w.length;C<V;C++){let b=w[C];if(p(b)){let M=x(D),y=i.get(b).__webglTexture;n.bindTexture(M,y),_(M),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(D){if(D.samples>0){if(xe(D)===!1){let{textures:w,width:C,height:V}=D,b=e.COLOR_BUFFER_BIT,M=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,y=i.get(D),E=w.length>1;if(E)for(let U=0;U<w.length;U++)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.__webglFramebuffer);for(let U=0;U<w.length;U++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(b|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(b|=e.STENCIL_BUFFER_BIT)),E){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,y.__webglColorRenderbuffer[U]);let L=i.get(w[U]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0)}e.blitFramebuffer(0,0,C,V,0,0,C,V,b,e.NEAREST),l===!0&&(se.length=0,ue.length=0,se.push(e.COLOR_ATTACHMENT0+U),D.depthBuffer&&D.resolveDepthBuffer===!1&&(se.push(M),ue.push(M),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ue)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),E)for(let U=0;U<w.length;U++){n.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,y.__webglColorRenderbuffer[U]);let L=i.get(w[U]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.TEXTURE_2D,L,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let w=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=xe}function ep(e,t){return{convert:function(n,i=""){let r,a=ke.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a==="srgb"){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===35840||n===35841||n===35842||n===35843){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===36196||n===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(n===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=i!==null),s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ec{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new xt;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}function ip(e,t){function n(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,n(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,n(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,n(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,n(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,n(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,n(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,n(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let o=t.get(a),s=o.envMap,l=o.envMapRotation;s&&(r.envMap.value=s,ei.copy(l),ei.x*=-1,ei.y*=-1,ei.z*=-1,s.isCubeTexture&&s.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),r.envMapRotation.value.setFromMatrix4(np.makeRotationFromEuler(ei)),r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,n(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,n(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,lc(e)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,o,s,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,a)):a.isMeshPhongMaterial?(i(r,a),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,0.0001)}(r,a)):a.isMeshStandardMaterial?(i(r,a),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,a),a.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),function(c,h){let d=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform))}(r,a),a.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,a)):a.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=0.5*u,h.map&&(c.map.value=h.map,n(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a,o,s):a.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function rp(e,t,n,i){let r={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,m,v){let g=d.value,p=u+"_"+m;if(v[p]===void 0)return v[p]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let _=v[p];if(typeof g=="number"||typeof g=="boolean"){if(_!==g)return v[p]=g,!0}else if(_.equals(g)===!1)return _.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=o.indexOf(u.__bindingPointIndex);o.splice(m,1),e.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let m=u.program;i.uniformBlockBinding(d,m)},update:function(d,u){let m=r[d.id];m===void 0&&(function(p){let _=p.uniforms,x=0,f=16;for(let N=0,I=_.length;N<I;N++){let O=Array.isArray(_[N])?_[N]:[_[N]];for(let $=0,z=O.length;$<z;$++){let Y=O[$],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let W=0,te=Z.length;W<te;W++){let q=c(Z[W]),ne=x%f,re=ne%q.boundary,ae=ne+re;x+=re,ae!==0&&f-ae<q.storage&&(x+=f-ae),Y.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=x,x+=q.storage}}}let T=x%f;T>0&&(x+=f-T),p.__size=x,p.__cache={}}(d),m=function(p){let _=function(){for(let N=0;N<s;N++)if(o.indexOf(N)===-1)return o.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();p.__bindingPointIndex=_;let x=e.createBuffer(),f=p.__size,T=p.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,f,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,x),x}(d),r[d.id]=m,d.addEventListener("dispose",h));let v=u.program;i.updateUBOMapping(d,v);let g=t.render.frame;a[d.id]!==g&&(function(p){let _=r[p.id],x=p.uniforms,f=p.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,N=x.length;T<N;T++){let I=Array.isArray(x[T])?x[T]:[x[T]];for(let O=0,$=I.length;O<$;O++){let z=I[O];if(l(z,T,O,f)===!0){let Y=z.__offset,Z=Array.isArray(z.value)?z.value:[z.value],W=0;for(let te=0;te<Z.length;te++){let q=Z[te],ne=c(q);typeof q=="number"||typeof q=="boolean"?(z.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,Y+W,z.__data)):q.isMatrix3?(z.__data[0]=q.elements[0],z.__data[1]=q.elements[1],z.__data[2]=q.elements[2],z.__data[3]=0,z.__data[4]=q.elements[3],z.__data[5]=q.elements[4],z.__data[6]=q.elements[5],z.__data[7]=0,z.__data[8]=q.elements[6],z.__data[9]=q.elements[7],z.__data[10]=q.elements[8],z.__data[11]=0):(q.toArray(z.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,z.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(d),a[d.id]=g)},dispose:function(){for(let d in r)e.deleteBuffer(r[d]);o=[],r={},a={}}}}class Ds{constructor(e={}){let{canvas:t=mu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e,u;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let f=this,T=!1,N=0,I=0,O=null,$=-1,z=null,Y=new nt,Z=new nt,W=null,te=new qe(0),q=0,ne=t.width,re=t.height,ae=1,oe=null,fe=null,se=new nt(0,0,ne,re),ue=new nt(0,0,ne,re),ge=!1,xe=new ua,me=!1,ie=!1,D=new Oe,w=new Oe,C=new P,V=new nt,b={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function y(){return O===null?ae:1}let E,U,L,S,R,F,X,G,H,B,ee,he,ve,ce,Ee,ye,Ce,Se,je,Xe,gt,Te,Je,ut,k=n;function mn(A,j){return t.getContext(A,j)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Eo,!1),t.addEventListener("webglcontextrestored",To,!1),t.addEventListener("webglcontextcreationerror",Ao,!1),k===null){if(k=mn("webgl2",A),k===null)throw mn("webgl2")?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Wi(){E=new zu(k),E.init(),Te=new ep(k,E),U=new Nu(k,E,e,Te),L=new Qd(k,E),U.reverseDepthBuffer&&d&&L.buffers.depth.setReversed(!0),S=new Hu(k),R=new Hd,F=new Kd(k,E,L,R,U,Te,S),X=new Fu(f),G=new Bu(f),H=new Iu(k),Je=new Lu(k,H),B=new Vu(k,H,S,Je),ee=new Wu(k,B,H,S),je=new ku(k,U,F),ye=new Ou(R),he=new Gd(f,X,G,E,U,Je,ye),ve=new ip(f,R),ce=new Wd,Ee=new Zd(E),Se=new Uu(f,X,G,L,ee,u,s),Ce=new $d(f,ee,U),ut=new rp(k,S,U,L),Xe=new Du(k,E,S),gt=new Gu(k,E,S),S.programs=he.programs,f.capabilities=U,f.extensions=E,f.properties=R,f.renderLists=ce,f.shadowMap=Ce,f.state=L,f.info=S}Wi();let _t=new Tc(f,k);function Eo(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function To(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=S.autoReset,j=Ce.enabled,K=Ce.autoUpdate,le=Ce.needsUpdate,J=Ce.type;Wi(),S.autoReset=A,Ce.enabled=j,Ce.autoUpdate=K,Ce.needsUpdate=le,Ce.type=J}function Ao(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wo(A){let j=A.target;j.removeEventListener("dispose",wo),function(K){(function(le){let J=R.get(le).programs;J!==void 0&&(J.forEach(function(de){he.releaseProgram(de)}),le.isShaderMaterial&&he.releaseShaderCache(le))})(K),R.remove(K)}(j)}function Ro(A,j,K){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,Ar(A,j,K),A.side=0,A.needsUpdate=!0,Ar(A,j,K),A.side=2):Ar(A,j,K)}this.xr=_t,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=E.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=E.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(ne,re,!1))},this.getSize=function(A){return A.set(ne,re)},this.setSize=function(A,j,K=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ne=A,re=j,t.width=Math.floor(A*ae),t.height=Math.floor(j*ae),K===!0&&(t.style.width=A+"px",t.style.height=j+"px"),this.setViewport(0,0,A,j))},this.getDrawingBufferSize=function(A){return A.set(ne*ae,re*ae).floor()},this.setDrawingBufferSize=function(A,j,K){ne=A,re=j,ae=K,t.width=Math.floor(A*K),t.height=Math.floor(j*K),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(se)},this.setViewport=function(A,j,K,le){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,j,K,le),L.viewport(Y.copy(se).multiplyScalar(ae).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,j,K,le){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,j,K,le),L.scissor(Z.copy(ue).multiplyScalar(ae).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){L.setScissorTest(ge=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){fe=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(A=!0,j=!0,K=!0){let le=0;if(A){let J=!1;if(O!==null){let de=O.texture.format;J=de===1033||de===1031||de===1029}if(J){let de=O.texture.type,be=de===1009||de===1014||de===1012||de===1020||de===1017||de===1018,Ae=Se.getClearColor(),we=Se.getClearAlpha(),Ue=Ae.r,De=Ae.g,Re=Ae.b;be?(m[0]=Ue,m[1]=De,m[2]=Re,m[3]=we,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ue,v[1]=De,v[2]=Re,v[3]=we,k.clearBufferiv(k.COLOR,0,v))}else le|=k.COLOR_BUFFER_BIT}j&&(le|=k.DEPTH_BUFFER_BIT),K&&(le|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Eo,!1),t.removeEventListener("webglcontextrestored",To,!1),t.removeEventListener("webglcontextcreationerror",Ao,!1),ce.dispose(),Ee.dispose(),R.dispose(),X.dispose(),G.dispose(),ee.dispose(),Je.dispose(),ut.dispose(),he.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Co),_t.removeEventListener("sessionend",Io),kn.stop()},this.renderBufferDirect=function(A,j,K,le,J,de){j===null&&(j=b);let be=J.isMesh&&J.matrixWorld.determinant()<0,Ae=function(Ge,Tt,yt,Fe,Ie){Tt.isScene!==!0&&(Tt=b),F.resetTextureUnits();let Wt=Tt.fog,Ia=Fe.isMeshStandardMaterial?Tt.environment:null,Xi=O===null?f.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:"srgb-linear",mi=(Fe.isMeshStandardMaterial?G:X).get(Fe.envMap||Ia),Pa=Fe.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,Ua=!!yt.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),La=!!yt.morphAttributes.position,An=!!yt.morphAttributes.normal,Dh=!!yt.morphAttributes.color,Oo=0;Fe.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Oo=f.toneMapping));let Fo=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Nh=Fo!==void 0?Fo.length:0,Ve=R.get(Fe),Oh=p.state.lights;if(me===!0&&(ie===!0||Ge!==z)){let Ft=Ge===z&&Fe.id===$;ye.setState(Fe,Ge,Ft)}let Xt=!1;Fe.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Oh.state.version||Ve.outputColorSpace!==Xi||Ie.isBatchedMesh&&Ve.batching===!1?Xt=!0:Ie.isBatchedMesh||Ve.batching!==!0?Ie.isBatchedMesh&&Ve.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&Ve.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&Ve.instancing===!1?Xt=!0:Ie.isInstancedMesh||Ve.instancing!==!0?Ie.isSkinnedMesh&&Ve.skinning===!1?Xt=!0:Ie.isSkinnedMesh||Ve.skinning!==!0?Ie.isInstancedMesh&&Ve.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Ve.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Ve.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Ve.instancingMorph===!1&&Ie.morphTexture!==null||Ve.envMap!==mi||Fe.fog===!0&&Ve.fog!==Wt?Xt=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===ye.numPlanes&&Ve.numIntersection===ye.numIntersection?(Ve.vertexAlphas!==Pa||Ve.vertexTangents!==Ua||Ve.morphTargets!==La||Ve.morphNormals!==An||Ve.morphColors!==Dh||Ve.toneMapping!==Oo||Ve.morphTargetsCount!==Nh)&&(Xt=!0):Xt=!0:Xt=!0:Xt=!0:Xt=!0:(Xt=!0,Ve.__version=Fe.version);let Wn=Ve.currentProgram;Xt===!0&&(Wn=Ar(Fe,Tt,Ie));let Bo=!1,qi=!1,Da=!1,lt=Wn.getUniforms(),wn=Ve.uniforms;if(L.useProgram(Wn.program)&&(Bo=!0,qi=!0,Da=!0),Fe.id!==$&&($=Fe.id,qi=!0),Bo||z!==Ge){L.buffers.depth.getReversed()?(D.copy(Ge.projectionMatrix),function(Xn){let et=Xn.elements;et[2]=0.5*et[2]+0.5*et[3],et[6]=0.5*et[6]+0.5*et[7],et[10]=0.5*et[10]+0.5*et[11],et[14]=0.5*et[14]+0.5*et[15]}(D),function(Xn){let et=Xn.elements;et[11]===-1?(et[10]=-et[10]-1,et[14]=-et[14]):(et[10]=-et[10],et[14]=1-et[14])}(D),lt.setValue(k,"projectionMatrix",D)):lt.setValue(k,"projectionMatrix",Ge.projectionMatrix),lt.setValue(k,"viewMatrix",Ge.matrixWorldInverse);let Ft=lt.map.cameraPosition;Ft!==void 0&&Ft.setValue(k,C.setFromMatrixPosition(Ge.matrixWorld)),U.logarithmicDepthBuffer&&lt.setValue(k,"logDepthBufFC",2/(Math.log(Ge.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&lt.setValue(k,"isOrthographic",Ge.isOrthographicCamera===!0),z!==Ge&&(z=Ge,qi=!0,Da=!0)}if(Ie.isSkinnedMesh){lt.setOptional(k,Ie,"bindMatrix"),lt.setOptional(k,Ie,"bindMatrixInverse");let Ft=Ie.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),lt.setValue(k,"boneTexture",Ft.boneTexture,F))}Ie.isBatchedMesh&&(lt.setOptional(k,Ie,"batchingTexture"),lt.setValue(k,"batchingTexture",Ie._matricesTexture,F),lt.setOptional(k,Ie,"batchingIdTexture"),lt.setValue(k,"batchingIdTexture",Ie._indirectTexture,F),lt.setOptional(k,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&lt.setValue(k,"batchingColorTexture",Ie._colorsTexture,F));let Na=yt.morphAttributes;Na.position===void 0&&Na.normal===void 0&&Na.color===void 0||je.update(Ie,yt,Wn),(qi||Ve.receiveShadow!==Ie.receiveShadow)&&(Ve.receiveShadow=Ie.receiveShadow,lt.setValue(k,"receiveShadow",Ie.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(wn.envMap.value=mi,wn.flipEnvMap.value=mi.isCubeTexture&&mi.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&Tt.environment!==null&&(wn.envMapIntensity.value=Tt.environmentIntensity),qi&&(lt.setValue(k,"toneMappingExposure",f.toneMappingExposure),Ve.needsLights&&(qt=Da,(rn=wn).ambientLightColor.needsUpdate=qt,rn.lightProbe.needsUpdate=qt,rn.directionalLights.needsUpdate=qt,rn.directionalLightShadows.needsUpdate=qt,rn.pointLights.needsUpdate=qt,rn.pointLightShadows.needsUpdate=qt,rn.spotLights.needsUpdate=qt,rn.spotLightShadows.needsUpdate=qt,rn.rectAreaLights.needsUpdate=qt,rn.hemisphereLights.needsUpdate=qt),Wt&&Fe.fog===!0&&ve.refreshFogUniforms(wn,Wt),ve.refreshMaterialUniforms(wn,Fe,ae,re,p.state.transmissionRenderTarget[Ge.id]),cr.upload(k,Do(Ve),wn,F));var rn,qt;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(cr.upload(k,Do(Ve),wn,F),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&lt.setValue(k,"center",Ie.center),lt.setValue(k,"modelViewMatrix",Ie.modelViewMatrix),lt.setValue(k,"normalMatrix",Ie.normalMatrix),lt.setValue(k,"modelMatrix",Ie.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let Ft=Fe.uniformsGroups;for(let Xn=0,et=Ft.length;Xn<et;Xn++){let zo=Ft[Xn];ut.update(zo,Wn),ut.bind(zo,Wn)}}return Wn}(A,j,K,le,J);L.setMaterial(le,be);let we=K.index,Ue=1;if(le.wireframe===!0){if(we=B.getWireframeAttribute(K),we===void 0)return;Ue=2}let De=K.drawRange,Re=K.attributes.position,Be=De.start*Ue,at=(De.start+De.count)*Ue;de!==null&&(Be=Math.max(Be,de.start*Ue),at=Math.min(at,(de.start+de.count)*Ue)),we!==null?(Be=Math.max(Be,0),at=Math.min(at,we.count)):Re!=null&&(Be=Math.max(Be,0),at=Math.min(at,Re.count));let Qe=at-Be;if(Qe<0||Qe===1/0)return;let dt;Je.setup(J,le,Ae,K,we);let Ke=Xe;if(we!==null&&(dt=H.get(we),Ke=gt,Ke.setIndex(dt)),J.isMesh)le.wireframe===!0?(L.setLineWidth(le.wireframeLinewidth*y()),Ke.setMode(k.LINES)):Ke.setMode(k.TRIANGLES);else if(J.isLine){let Ge=le.linewidth;Ge===void 0&&(Ge=1),L.setLineWidth(Ge*y()),J.isLineSegments?Ke.setMode(k.LINES):J.isLineLoop?Ke.setMode(k.LINE_LOOP):Ke.setMode(k.LINE_STRIP)}else J.isPoints?Ke.setMode(k.POINTS):J.isSprite&&Ke.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ke.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))Ke.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let{_multiDrawStarts:Ge,_multiDrawCounts:Tt,_multiDrawCount:yt}=J,Fe=we?H.get(we).bytesPerElement:1,Ie=R.get(le).currentProgram.getUniforms();for(let Wt=0;Wt<yt;Wt++)Ie.setValue(k,"_gl_DrawID",Wt),Ke.render(Ge[Wt]/Fe,Tt[Wt])}else if(J.isInstancedMesh)Ke.renderInstances(Be,Qe,J.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Tt=Math.min(K.instanceCount,Ge);Ke.renderInstances(Be,Qe,Tt)}else Ke.render(Be,Qe)},this.compile=function(A,j,K=null){K===null&&(K=A),p=Ee.get(K),p.init(j),x.push(p),K.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),A!==K&&A.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let le=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let de=J.material;if(de)if(Array.isArray(de))for(let be=0;be<de.length;be++){let Ae=de[be];Ro(Ae,K,J),le.add(Ae)}else Ro(de,K,J),le.add(de)}),x.pop(),p=null,le},this.compileAsync=function(A,j,K=null){let le=this.compile(A,j,K);return new Promise((J)=>{function de(){le.forEach(function(be){R.get(be).currentProgram.isReady()&&le.delete(be)}),le.size!==0?setTimeout(de,10):J(A)}E.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ra=null;function Co(){kn.stop()}function Io(){kn.start()}let kn=new uc;function Ca(A,j,K,le){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||xe.intersectsSprite(A)){le&&V.setFromMatrixPosition(A.matrixWorld).applyMatrix4(w);let de=ee.update(A),be=A.material;be.visible&&g.push(A,de,be,K,V.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||xe.intersectsObject(A))){let de=ee.update(A),be=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),V.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),V.copy(de.boundingSphere.center)),V.applyMatrix4(A.matrixWorld).applyMatrix4(w)),Array.isArray(be)){let Ae=de.groups;for(let we=0,Ue=Ae.length;we<Ue;we++){let De=Ae[we],Re=be[De.materialIndex];Re&&Re.visible&&g.push(A,de,Re,K,V.z,De)}}else be.visible&&g.push(A,de,be,K,V.z,null)}}let J=A.children;for(let de=0,be=J.length;de<be;de++)Ca(J[de],j,K,le)}function Po(A,j,K,le){let{opaque:J,transmissive:de,transparent:be}=A;p.setupLightsView(K),me===!0&&ye.setGlobalState(f.clippingPlanes,K),le&&L.viewport(Y.copy(le)),J.length>0&&Tr(J,j,K),de.length>0&&Tr(de,j,K),be.length>0&&Tr(be,j,K),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Uo(A,j,K,le){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[le.id]===void 0&&(p.state.transmissionRenderTarget[le.id]=new Bn(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let J=p.state.transmissionRenderTarget[le.id],de=le.viewport||Y;J.setSize(de.z,de.w);let be=f.getRenderTarget();f.setRenderTarget(J),f.getClearColor(te),q=f.getClearAlpha(),q<1&&f.setClearColor(16777215,0.5),f.clear(),M&&Se.render(K);let Ae=f.toneMapping;f.toneMapping=0;let we=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),p.setupLightsView(le),me===!0&&ye.setGlobalState(f.clippingPlanes,le),Tr(A,K,le),F.updateMultisampleRenderTarget(J),F.updateRenderTargetMipmap(J),E.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let De=0,Re=j.length;De<Re;De++){let Be=j[De],at=Be.object,Qe=Be.geometry,dt=Be.material,Ke=Be.group;if(dt.side===2&&at.layers.test(le.layers)){let Ge=dt.side;dt.side=1,dt.needsUpdate=!0,Lo(at,K,le,Qe,dt,Ke),dt.side=Ge,dt.needsUpdate=!0,Ue=!0}}Ue===!0&&(F.updateMultisampleRenderTarget(J),F.updateRenderTargetMipmap(J))}f.setRenderTarget(be),f.setClearColor(te,q),we!==void 0&&(le.viewport=we),f.toneMapping=Ae}function Tr(A,j,K){let le=j.isScene===!0?j.overrideMaterial:null;for(let J=0,de=A.length;J<de;J++){let be=A[J],Ae=be.object,we=be.geometry,Ue=le===null?be.material:le,De=be.group;Ae.layers.test(K.layers)&&Lo(Ae,j,K,we,Ue,De)}}function Lo(A,j,K,le,J,de){A.onBeforeRender(f,j,K,le,J,de),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(f,j,K,le,A,de),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,f.renderBufferDirect(K,j,le,J,A,de),J.side=0,J.needsUpdate=!0,f.renderBufferDirect(K,j,le,J,A,de),J.side=2):f.renderBufferDirect(K,j,le,J,A,de),A.onAfterRender(f,j,K,le,J,de)}function Ar(A,j,K){j.isScene!==!0&&(j=b);let le=R.get(A),J=p.state.lights,de=p.state.shadowsArray,be=J.state.version,Ae=he.getParameters(A,J.state,de,j,K),we=he.getProgramCacheKey(Ae),Ue=le.programs;le.environment=A.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(A.isMeshStandardMaterial?G:X).get(A.envMap||le.environment),le.envMapRotation=le.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",wo),Ue=new Map,le.programs=Ue);let De=Ue.get(we);if(De!==void 0){if(le.currentProgram===De&&le.lightsStateVersion===be)return No(A,Ae),De}else Ae.uniforms=he.getUniforms(A),A.onBeforeCompile(Ae,f),De=he.acquireProgram(Ae,we),Ue.set(we,De),le.uniforms=Ae.uniforms;let Re=le.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Re.clippingPlanes=ye.uniform),No(A,Ae),le.needsLights=function(Be){return Be.isMeshLambertMaterial||Be.isMeshToonMaterial||Be.isMeshPhongMaterial||Be.isMeshStandardMaterial||Be.isShadowMaterial||Be.isShaderMaterial&&Be.lights===!0}(A),le.lightsStateVersion=be,le.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.lightProbe.value=J.state.probe,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.directionalShadowMap.value=J.state.directionalShadowMap,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotShadowMap.value=J.state.spotShadowMap,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMap.value=J.state.pointShadowMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),le.currentProgram=De,le.uniformsList=null,De}function Do(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=cr.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function No(A,j){let K=R.get(A);K.outputColorSpace=j.outputColorSpace,K.batching=j.batching,K.batchingColor=j.batchingColor,K.instancing=j.instancing,K.instancingColor=j.instancingColor,K.instancingMorph=j.instancingMorph,K.skinning=j.skinning,K.morphTargets=j.morphTargets,K.morphNormals=j.morphNormals,K.morphColors=j.morphColors,K.morphTargetsCount=j.morphTargetsCount,K.numClippingPlanes=j.numClippingPlanes,K.numIntersection=j.numClipIntersection,K.vertexAlphas=j.vertexAlphas,K.vertexTangents=j.vertexTangents,K.toneMapping=j.toneMapping}kn.setAnimationLoop(function(A){Ra&&Ra(A)}),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(A){Ra=A,_t.setAnimationLoop(A),A===null?kn.stop():kn.start()},_t.addEventListener("sessionstart",Co),_t.addEventListener("sessionend",Io),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(j),j=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(f,A,j,O),p=Ee.get(A,x.length),p.init(j),x.push(p),w.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),xe.setFromProjectionMatrix(w),ie=this.localClippingEnabled,me=ye.init(this.clippingPlanes,ie),g=ce.get(A,_.length),g.init(),_.push(g),_t.enabled===!0&&_t.isPresenting===!0){let de=f.xr.getDepthSensingMesh();de!==null&&Ca(de,j,-1/0,f.sortObjects)}Ca(A,j,0,f.sortObjects),g.finish(),f.sortObjects===!0&&g.sort(oe,fe),M=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,M&&Se.addToRenderList(g,A),this.info.render.frame++,me===!0&&ye.beginShadows();let K=p.state.shadowsArray;Ce.render(K,A,j),me===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let{opaque:le,transmissive:J}=g;if(p.setupLights(),j.isArrayCamera){let de=j.cameras;if(J.length>0)for(let be=0,Ae=de.length;be<Ae;be++)Uo(le,J,A,de[be]);M&&Se.render(A);for(let be=0,Ae=de.length;be<Ae;be++){let we=de[be];Po(g,A,we,we.viewport)}}else J.length>0&&Uo(le,J,A,j),M&&Se.render(A),Po(g,A,j);O!==null&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),A.isScene===!0&&A.onAfterRender(f,A,j),Je.resetDefaultState(),$=-1,z=null,x.pop(),x.length>0?(p=x[x.length-1],me===!0&&ye.setGlobalState(f.clippingPlanes,p.state.camera)):p=null,_.pop(),g=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,j,K){R.get(A.texture).__webglTexture=j,R.get(A.depthTexture).__webglTexture=K;let le=R.get(A);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=K===void 0,le.__autoAllocateDepthBuffer||E.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,j){let K=R.get(A);K.__webglFramebuffer=j,K.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(A,j=0,K=0){O=A,N=j,I=K;let le=!0,J=null,de=!1,be=!1;if(A){let Ae=R.get(A);if(Ae.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(k.FRAMEBUFFER,null),le=!1;else if(Ae.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(Ae.__hasExternalTextures)F.rebindTextures(A,R.get(A.texture).__webglTexture,R.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let De=A.depthTexture;if(Ae.__boundDepthTexture!==De){if(De!==null&&R.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(be=!0);let Ue=R.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(J=Array.isArray(Ue[j])?Ue[j][K]:Ue[j],de=!0):J=A.samples>0&&F.useMultisampledRTT(A)===!1?R.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?Ue[K]:Ue,Y.copy(A.viewport),Z.copy(A.scissor),W=A.scissorTest}else Y.copy(se).multiplyScalar(ae).floor(),Z.copy(ue).multiplyScalar(ae).floor(),W=ge;if(L.bindFramebuffer(k.FRAMEBUFFER,J)&&le&&L.drawBuffers(A,J),L.viewport(Y),L.scissor(Z),L.setScissorTest(W),de){let Ae=R.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,K)}else if(be){let Ae=R.get(A.texture),we=j||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,K||0,we)}$=-1},this.readRenderTargetPixels=function(A,j,K,le,J,de,be){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){L.bindFramebuffer(k.FRAMEBUFFER,Ae);try{let we=A.texture,Ue=we.format,De=we.type;if(!U.textureFormatReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=A.width-le&&K>=0&&K<=A.height-J&&k.readPixels(j,K,le,J,Te.convert(Ue),Te.convert(De),de)}finally{let we=O!==null?R.get(O).__webglFramebuffer:null;L.bindFramebuffer(k.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,j,K,le,J,de,be){if(!A||!A.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){let we=A.texture,Ue=we.format,De=we.type;if(!U.textureFormatReadable(Ue))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(De))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=A.width-le&&K>=0&&K<=A.height-J){L.bindFramebuffer(k.FRAMEBUFFER,Ae);let Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,de.byteLength,k.STREAM_READ),k.readPixels(j,K,le,J,Te.convert(Ue),Te.convert(De),0);let Be=O!==null?R.get(O).__webglFramebuffer:null;L.bindFramebuffer(k.FRAMEBUFFER,Be);let at=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await function(Qe,dt,Ke){return new Promise(function(Ge,Tt){setTimeout(function yt(){switch(Qe.clientWaitSync(dt,Qe.SYNC_FLUSH_COMMANDS_BIT,0)){case Qe.WAIT_FAILED:Tt();break;case Qe.TIMEOUT_EXPIRED:setTimeout(yt,Ke);break;default:Ge()}},Ke)})}(k,at,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,de),k.deleteBuffer(Re),k.deleteSync(at),de}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,K=0){A.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1]);let le=Math.pow(2,-K),J=Math.floor(A.image.width*le),de=Math.floor(A.image.height*le),be=j!==null?j.x:0,Ae=j!==null?j.y:0;F.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,be,Ae,J,de),L.unbindTexture()},this.copyTextureToTexture=function(A,j,K=null,le=null,J=0){let de,be,Ae,we,Ue,De,Re,Be,at;A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,A=arguments[1],j=arguments[2],J=arguments[3]||0,K=null);let Qe=A.isCompressedTexture?A.mipmaps[J]:A.image;K!==null?(de=K.max.x-K.min.x,be=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,we=K.min.x,Ue=K.min.y,De=K.isBox3?K.min.z:0):(de=Qe.width,be=Qe.height,Ae=Qe.depth||1,we=0,Ue=0,De=0),le!==null?(Re=le.x,Be=le.y,at=le.z):(Re=0,Be=0,at=0);let dt=Te.convert(j.format),Ke=Te.convert(j.type),Ge;j.isData3DTexture?(F.setTexture3D(j,0),Ge=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(F.setTexture2DArray(j,0),Ge=k.TEXTURE_2D_ARRAY):(F.setTexture2D(j,0),Ge=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let Tt=k.getParameter(k.UNPACK_ROW_LENGTH),yt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Fe=k.getParameter(k.UNPACK_SKIP_PIXELS),Ie=k.getParameter(k.UNPACK_SKIP_ROWS),Wt=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Qe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,we),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ue),k.pixelStorei(k.UNPACK_SKIP_IMAGES,De);let Ia=A.isDataArrayTexture||A.isData3DTexture,Xi=j.isDataArrayTexture||j.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let mi=R.get(A),Pa=R.get(j),Ua=R.get(mi.__renderTarget),La=R.get(Pa.__renderTarget);L.bindFramebuffer(k.READ_FRAMEBUFFER,Ua.__webglFramebuffer),L.bindFramebuffer(k.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let An=0;An<Ae;An++)Ia&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,R.get(A).__webglTexture,J,De+An),A.isDepthTexture?(Xi&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,R.get(j).__webglTexture,J,at+An),k.blitFramebuffer(we,Ue,de,be,Re,Be,de,be,k.DEPTH_BUFFER_BIT,k.NEAREST)):Xi?k.copyTexSubImage3D(Ge,J,Re,Be,at+An,we,Ue,de,be):k.copyTexSubImage2D(Ge,J,Re,Be,at+An,we,Ue,de,be);L.bindFramebuffer(k.READ_FRAMEBUFFER,null),L.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ge,J,Re,Be,at,de,be,Ae,dt,Ke,Qe.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,J,Re,Be,at,de,be,Ae,dt,Qe.data):k.texSubImage3D(Ge,J,Re,Be,at,de,be,Ae,dt,Ke,Qe):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,J,Re,Be,de,be,dt,Ke,Qe.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,J,Re,Be,Qe.width,Qe.height,dt,Qe.data):k.texSubImage2D(k.TEXTURE_2D,J,Re,Be,de,be,dt,Ke,Qe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ie),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wt),J===0&&j.generateMipmaps&&k.generateMipmap(Ge),L.unbindTexture()},this.copyTextureToTexture3D=function(A,j,K=null,le=null,J=0){return A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,le=arguments[1]||null,A=arguments[2],j=arguments[3],J=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,j,K,le,J)},this.initRenderTarget=function(A){R.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),L.unbindTexture()},this.resetState=function(){N=0,I=0,O=null,L.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}}class wc{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}}class Kt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,s=0,l=r-1;for(;s<=l;)if(i=Math.floor(s+(l-s)/2),o=n[i]-a,o<0)s=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(r-1);let c=n[i];return(i+(a-c)/(n[i+1]-c))/(r-1)}getTangent(e,t){let i=e-0.0001,r=e+0.0001;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),s=t||(a.isVector2?new pe:new P);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,s=new Oe;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Mt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(s.makeRotationAxis(o,m))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Mt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(s.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Bs(){let e=0,t=0,n=0,i=0;function r(a,o,s,l){e=a,t=s,n=-3*a+3*o-2*s-l,i=2*a-2*o+s+l}return{initCatmullRom:function(a,o,s,l,c){r(o,s,c*(s-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,s,l,c,h,d){let u=(o-a)/c-(s-a)/(c+h)+(s-o)/h,m=(s-o)/h-(l-o)/(h+d)+(l-s)/d;u*=h,m*=h,r(o,s,u,m)},calc:function(a){let o=a*a;return e+t*a+n*o+i*(o*a)}}}function jl(e,t,n,i,r){let a=0.5*(i-t),o=0.5*(r-n),s=e*e;return(2*n-2*i+a+o)*(e*s)+(-3*n+3*i-2*a-o)*s+a*e+n}function hr(e,t,n,i){return function(r,a){let o=1-r;return o*o*a}(e,t)+function(r,a){return 2*(1-r)*r*a}(e,n)+function(r,a){return r*r*a}(e,i)}function ur(e,t,n,i,r){return function(a,o){let s=1-a;return s*s*s*o}(e,t)+function(a,o){let s=1-a;return 3*s*s*a*o}(e,n)+function(a,o){return 3*(1-a)*a*a*o}(e,i)+function(a,o){return a*a*a*o}(e,r)}function Yl(e,t,n,i,r){let a,o;if(r===function(s,l,c,h){let d=0;for(let u=l,m=c-h;u<c;u+=h)d+=(s[m]-s[u])*(s[u+1]+s[m+1]),m=u;return d}(e,t,n,i)>0)for(a=t;a<n;a+=i)o=Zl(a,e[a],e[a+1],o);else for(a=n-i;a>=t;a-=i)o=Zl(a,e[a],e[a+1],o);return o&&_a(o,o.next)&&(mr(o),o=o.next),o}function ni(e,t){if(!e)return e;t||(t=e);let n,i=e;do if(n=!1,i.steiner||!_a(i,i.next)&&it(i.prev,i,i.next)!==0)i=i.next;else{if(mr(i),i=t=i.prev,i===i.next)break;n=!0}while(n||i!==t);return t}function dr(e,t,n,i,r,a,o){if(!e)return;!o&&a&&function(h,d,u,m){let v=h;do v.z===0&&(v.z=Ms(v.x,v.y,d,u,m)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==h);v.prevZ.nextZ=null,v.prevZ=null,function(g){let p,_,x,f,T,N,I,O,$=1;do{for(_=g,g=null,T=null,N=0;_;){for(N++,x=_,I=0,p=0;p<$&&(I++,x=x.nextZ,x);p++);for(O=$;I>0||O>0&&x;)I!==0&&(O===0||!x||_.z<=x.z)?(f=_,_=_.nextZ,I--):(f=x,x=x.nextZ,O--),T?T.nextZ=f:g=f,f.prevZ=T,T=f;_=x}T.nextZ=null,$*=2}while(N>1)}(v)}(e,i,r,a);let s,l,c=e;for(;e.prev!==e.next;)if(s=e.prev,l=e.next,a?lp(e,i,r,a):op(e))t.push(s.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),mr(e),e=l.next,c=l.next;else if((e=l)===c){o?o===1?dr(e=cp(ni(e),t,n),t,n,i,r,a,2):o===2&&hp(e,t,n,i,r,a):dr(ni(e),t,n,i,r,a,1);break}}function op(e){let t=e.prev,n=e,i=e.next;if(it(t,n,i)>=0)return!1;let r=t.x,a=n.x,o=i.x,s=t.y,l=n.y,c=i.y,h=r<a?r<o?r:o:a<o?a:o,d=s<l?s<c?s:c:l<c?l:c,u=r>a?r>o?r:o:a>o?a:o,m=s>l?s>c?s:c:l>c?l:c,v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=d&&v.y<=m&&Ii(r,s,a,l,o,c,v.x,v.y)&&it(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function lp(e,t,n,i){let r=e.prev,a=e,o=e.next;if(it(r,a,o)>=0)return!1;let s=r.x,l=a.x,c=o.x,h=r.y,d=a.y,u=o.y,m=s<l?s<c?s:c:l<c?l:c,v=h<d?h<u?h:u:d<u?d:u,g=s>l?s>c?s:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,_=Ms(m,v,t,n,i),x=Ms(g,p,t,n,i),f=e.prevZ,T=e.nextZ;for(;f&&f.z>=_&&T&&T.z<=x;){if(f.x>=m&&f.x<=g&&f.y>=v&&f.y<=p&&f!==r&&f!==o&&Ii(s,h,l,d,c,u,f.x,f.y)&&it(f.prev,f,f.next)>=0)return!1;if(f=f.prevZ,T.x>=m&&T.x<=g&&T.y>=v&&T.y<=p&&T!==r&&T!==o&&Ii(s,h,l,d,c,u,T.x,T.y)&&it(T.prev,T,T.next)>=0)return!1;T=T.nextZ}for(;f&&f.z>=_;){if(f.x>=m&&f.x<=g&&f.y>=v&&f.y<=p&&f!==r&&f!==o&&Ii(s,h,l,d,c,u,f.x,f.y)&&it(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;T&&T.z<=x;){if(T.x>=m&&T.x<=g&&T.y>=v&&T.y<=p&&T!==r&&T!==o&&Ii(s,h,l,d,c,u,T.x,T.y)&&it(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function cp(e,t,n){let i=e;do{let r=i.prev,a=i.next.next;!_a(r,a)&&Dc(r,i,i.next,a)&&pr(r,a)&&pr(a,r)&&(t.push(r.i/n|0),t.push(i.i/n|0),t.push(a.i/n|0),mr(i),mr(i.next),i=e=a),i=i.next}while(i!==e);return ni(i)}function hp(e,t,n,i,r,a){let o=e;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&fp(o,s)){let l=Nc(o,s);return o=ni(o,o.next),l=ni(l,l.next),dr(o,t,n,i,r,a,0),void dr(l,t,n,i,r,a,0)}s=s.next}o=o.next}while(o!==e)}function up(e,t){return e.x-t.x}function dp(e,t){let n=function(r,a){let o,s=a,l=-1/0,c=r.x,h=r.y;do{if(h<=s.y&&h>=s.next.y&&s.next.y!==s.y){let p=s.x+(h-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(p<=c&&p>l&&(l=p,o=s.x<s.next.x?s:s.next,p===c))return o}s=s.next}while(s!==a);if(!o)return null;let d=o,u=o.x,m=o.y,v,g=1/0;s=o;do c>=s.x&&s.x>=u&&c!==s.x&&Ii(h<m?c:l,h,u,m,h<m?l:c,h,s.x,s.y)&&(v=Math.abs(h-s.y)/(c-s.x),pr(s,r)&&(v<g||v===g&&(s.x>o.x||s.x===o.x&&pp(o,s)))&&(o=s,g=v)),s=s.next;while(s!==d);return o}(e,t);if(!n)return t;let i=Nc(n,e);return ni(i,i.next),ni(n,n.next)}function pp(e,t){return it(e.prev,e,t.prev)<0&&it(t.next,e,e.next)<0}function Ms(e,t,n,i,r){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function mp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ii(e,t,n,i,r,a,o,s){return(r-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(i-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(r-o)*(i-s)}function fp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&Dc(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1}(e,t)&&(pr(e,t)&&pr(t,e)&&function(n,i){let r=n,a=!1,o=(n.x+i.x)/2,s=(n.y+i.y)/2;do r.y>s!=r.next.y>s&&r.next.y!==r.y&&o<(r.next.x-r.x)*(s-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==n);return a}(e,t)&&(it(e.prev,e,t.prev)||it(e,t.prev,t))||_a(e,t)&&it(e.prev,e,e.next)>0&&it(t.prev,t,t.next)>0)}function it(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _a(e,t){return e.x===t.x&&e.y===t.y}function Dc(e,t,n,i){let r=ia(it(e,t,n)),a=ia(it(e,t,i)),o=ia(it(n,i,e)),s=ia(it(n,i,t));return r!==a&&o!==s||(!(r!==0||!na(e,n,t))||(!(a!==0||!na(e,i,t))||(!(o!==0||!na(n,e,i))||!(s!==0||!na(n,t,i)))))}function na(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ia(e){return e>0?1:e<0?-1:0}function pr(e,t){return it(e.prev,e,e.next)<0?it(e,t,e.next)>=0&&it(e,e.prev,t)>=0:it(e,t,e.prev)<0||it(e,e.next,t)<0}function Nc(e,t){let n=new Ss(e.i,e.x,e.y),i=new Ss(t.i,t.x,t.y),r=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Zl(e,t,n,i){let r=new Ss(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function mr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ss(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Fn{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return 0.5*n}static isClockWise(e){return Fn.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$l(e),Jl(n,e);let a=e.length;t.forEach($l);for(let s=0;s<t.length;s++)i.push(a),a+=t[s].length,Jl(n,t[s]);let o=sp(n,i);for(let s=0;s<o.length;s+=3)r.push(o.slice(s,s+3));return r}}function $l(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Jl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function Ql(e,t,n){let i=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}function ra(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function _p(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class _r{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let s=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class on{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let s=n[o];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(a!==null&&a>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,a),e=!1;break}a=s}if(i!==void 0&&_p(i))for(let o=0,s=i.length;o!==s;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,a=1;for(let o=1;o<r;++o){let s=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)s=!0;else{let c=o*n,h=c-n,d=c+n;for(let u=0;u!==n;++u){let m=t[c+u];if(m!==t[h+u]||m!==t[d+u]){s=!0;break}}}if(s){if(o!==a){e[a]=e[o];let c=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,s=a*n,l=0;l!==n;++l)t[s+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}class Wc{constructor(e,t,n){let i=this,r,a=!1,o=0,s=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){s++,a===!1&&i.onStart!==void 0&&i.onStart(c,o,s),a=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,s),o===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null}}}class Xc{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}class $e{constructor(e,t,n){this.path=t,this.parsedPath=n||$e.parseTrackName(t),this.node=$e.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new $e.Composite(e,t,n):new $e(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let s=n(o.children);if(s)return s}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=$e.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}s=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(s=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}var Kl=1,ec=2,tc=1006,nc=1008,Es=35048,St,aa,vs,pe,Ga,tl,ke,nl,il,rl,al,sl,fi,fu=0,gu=0,xt,nt,ac,Bn,As,sc,bn,P,ka,ol,gn,Zt,Pr,gi,_i,vi,In,Pn,Zn,Ki,Ur,Lr,$n,_u,er,Xa,_n,qa,Dr,Un,ja,Nr,Ya,xi,$t,vu,xu,Ln,Or,Ut,ll,cl,Sn,yu=0,hl,yi,vn,Fr,tr,Mu,Su,ul,dl,pl,ml,bu,Mi,Za,Nt,Jt,xn,$a,yn,Si,bi,fl,Ja,Qa,Ka,es,ts,ns,oc,Dn,Br,qe,bt,Eu=0,gr,Rs,jp,ct,zr,Cs,Is,Pe,Au=0,Bt,rs,Ei,Lt,nr,vt,ht,gl,Jn,Vr,_l,Gr,Hr,kr,as,Wr,vl,Xr,Dt,Ni,wu,Qt,ha,Nn,xl,yl,zt,Ti=-90,cc,Ps,hc,ss,Ru,Cu,Qn,jr,ri,Ne,_e,sn,Yr,Kn,Pu,da,Ml,ir=20,os,Sl,ls=null,cs=0,hs=0,us=!1,ti,Ai,bl,Ls,dc,wl,pc,mc,fc,Rl,Cl,Il,Pl,Ul,ds,Id=0,Nl,$r,Dd,Nd,Fd,Vd=0,qd=0,Mc,Sc,Jd,bc,lr,tp,Tc,ei,np,Ns,Yp,Zp,$p,Jp,Qp,Kp,em,tm,nm,im,rm,am,sm,om,lm,cm,hm,um,dm,pm,mm,fm,gm,_m,Ac,vm,xm,Li,wi,Xl,Jr,ql,ap,ar,sr,Os,ym,Mm,Sm,bm,Em,Tm,Am,wm,Rm,Cm,Im,Pm,Um,Lm,Dm,Nm,Om,Fm,Bm,zm,Vm,Gm,Hm,Fs,ma,Rc,Qr,ps,ms,fs,Cc,zs,Ic,Vs,Pc,Gs,Hs,ks,la,Uc,ca,fa,Ws,Xs,ga,qs,ai,js,Kr,ea,gs,ta,Lc,Ys,sp=function(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,a=Yl(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,l,c,h,d,u,m;if(i&&(a=function(v,g,p,_){let x=[],f,T,N,I,O;for(f=0,T=g.length;f<T;f++)N=g[f]*_,I=f<T-1?g[f+1]*_:v.length,O=Yl(v,N,I,_,!1),O===O.next&&(O.steiner=!0),x.push(mp(O));for(x.sort(up),f=0;f<x.length;f++)p=dp(x[f],p);return p}(e,t,a,n)),e.length>80*n){s=c=e[0],l=h=e[1];for(let v=n;v<r;v+=n)d=e[v],u=e[v+1],d<s&&(s=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);m=Math.max(c-s,h-l),m=m!==0?32767/m:0}return dr(a,o,n,s,l,m,0),o},Zs,gp,$s,Js,Qs,Ks,eo,to,no,io,ro,Oc,km,Fc,Bc,zc,Ri,Vc,Gc,Hc,bs,Ci,kc,vp,Wm,Xm,qm,jm,Ym,Zm,$m,Jm,Qm,Km,ef,tf,nf,rf,af,sf,of,ao="\\[\\]\\.:\\/",xp,_s,yp,Mp,Sp,lf,cf,hf,uf,df,pf,mf,ff,gf,_f,vf,xf,yf,Mf,Sf,bf,Ef,Tf,Af;var so=At(()=>{St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,vs=180/Math.PI;pe=class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ga=new Le;tl={};ke={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(e,t,n){return this.enabled!==!1&&t!==n&&t&&n?(this.spaces[t].transfer==="srgb"&&(e.r=Mn(e.r),e.g=Mn(e.g),e.b=Mn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(e.r=Pi(e.r),e.g=Pi(e.g),e.b=Pi(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===""?"linear":this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};nl=[0.64,0.33,0.3,0.6,0.15,0.06],il=[0.2126,0.7152,0.0722],rl=[0.3127,0.329],al=new Le().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),sl=new Le().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);ke.define({["srgb-linear"]:{primaries:nl,whitePoint:rl,transfer:"linear",toXYZ:al,fromXYZ:sl,luminanceCoefficients:il,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:nl,whitePoint:rl,transfer:"srgb",toXYZ:al,fromXYZ:sl,luminanceCoefficients:il,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});xt=class xt extends ii{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,s=1009,l=xt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Di(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=s,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null,xt.DEFAULT_MAPPING=300,xt.DEFAULT_ANISOTROPY=1;nt=class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<0.0001?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=0.01,o=0.1,s=e.elements,l=s[0],c=s[4],h=s[8],d=s[1],u=s[5],m=s[9],v=s[2],g=s[6],p=s[10];if(Math.abs(c-d)<0.01&&Math.abs(h-v)<0.01&&Math.abs(m-g)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+v)<0.1&&Math.abs(m+g)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,f=(u+1)/2,T=(p+1)/2,N=(c+d)/4,I=(h+v)/4,O=(m+g)/4;return x>f&&x>T?x<0.01?(n=0,i=0.707106781,r=0.707106781):(n=Math.sqrt(x),i=N/n,r=I/n):f>T?f<0.01?(n=0.707106781,i=0,r=0.707106781):(i=Math.sqrt(f),n=N/i,r=O/i):T<0.01?(n=0.707106781,i=0.707106781,r=0):(r=Math.sqrt(T),n=I/r,i=O/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-c)*(d-c));return Math.abs(_)<0.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(d-c)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ac=class ac extends ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ts(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn=class Bn extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};As=class As extends xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};sc=class sc extends xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};bn=class bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let s=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0)return e[t+0]=s,e[t+1]=l,e[t+2]=c,void(e[t+3]=h);if(o===1)return e[t+0]=d,e[t+1]=u,e[t+2]=m,void(e[t+3]=v);if(h!==v||s!==d||l!==u||c!==m){let g=1-o,p=s*d+l*u+c*m+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),N=Math.atan2(T,p*_);g=Math.sin(g*N)/T,o=Math.sin(o*N)/T}let f=o*_;if(s=s*g+d*f,l=l*g+u*f,c=c*g+m*f,h=h*g+v*f,g===1-o){let T=1/Math.sqrt(s*s+l*l+c*c+h*h);s*=T,l*=T,c*=T,h*=T}}e[t]=s,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],s=n[i+1],l=n[i+2],c=n[i+3],h=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+c*h+s*u-l*d,e[t+1]=s*m+c*d+l*h-o*u,e[t+2]=l*m+c*u+o*d-s*h,e[t+3]=c*m-o*h-s*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:r,_order:a}=e,o=Math.cos,s=Math.sin,l=o(n/2),c=o(i/2),h=o(r/2),d=s(n/2),u=s(i/2),m=s(r/2);switch(a){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],s=t[9],l=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-s)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-s)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(s+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(s+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:r,_w:a}=e,o=t._x,s=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+i*l-r*s,this._y=i*c+a*s+r*o-n*l,this._z=r*c+a*l+n*s-i*o,this._w=a*c-n*o-i*s-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let s=1-o*o;if(s<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(s),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};P=class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,s=e.w,l=2*(a*i-o*n),c=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+s*l+a*h-o*c,this.y=n+s*c+o*l-r*h,this.z=i+s*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:r}=e,a=t.x,o=t.y,s=t.z;return this.x=i*s-r*o,this.y=r*a-n*s,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ka=new P,ol=new bn;gn=[new P,new P,new P,new P,new P,new P,new P,new P],Zt=new P,Pr=new ln,gi=new P,_i=new P,vi=new P,In=new P,Pn=new P,Zn=new P,Ki=new P,Ur=new P,Lr=new P,$n=new P;_u=new ln,er=new P,Xa=new P;_n=new P,qa=new P,Dr=new P,Un=new P,ja=new P,Nr=new P,Ya=new P;xi=new P,$t=new Oe,vu=new P(0,0,0),xu=new P(1,1,1),Ln=new P,Or=new P,Ut=new P,ll=new Oe,cl=new bn;Sn=class Sn{constructor(e=0,t=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],s=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<0.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(c,-1,1)),Math.abs(c)<0.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(s,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<0.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(s,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<0.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(s,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Mt(s,-1,1)),Math.abs(s)<0.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<0.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";hl=new P,yi=new bn,vn=new Oe,Fr=new P,tr=new P,Mu=new P,Su=new bn,ul=new P(1,0,0),dl=new P(0,1,0),pl=new P(0,0,1),ml={type:"added"},bu={type:"removed"},Mi={type:"childadded",child:null},Za={type:"childremoved",child:null};Nt=class Nt extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();let e=new P,t=new Sn,n=new bn,i=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Le}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(tr,Fr,this.up):vn.lookAt(Fr,tr,this.up),this.quaternion.setFromRotationMatrix(vn),i&&(vn.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(vn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,s){return o[s.uuid]===void 0&&(o[s.uuid]=s.toJSON(e)),s.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o)=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let s=o.shapes;if(Array.isArray(s))for(let l=0,c=s.length;l<c;l++){let h=s[l];r(e.shapes,h)}else r(e.shapes,s)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let s=0,l=this.material.length;s<l;s++)o.push(r(e.materials,this.material[s]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let s=this.animations[o];i.animations.push(r(e.animations,s))}}if(t){let o=a(e.geometries),s=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),s.length>0&&(n.materials=s),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let s=[];for(let l in o){let c=o[l];delete c.metadata,s.push(c)}return s}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Nt.DEFAULT_UP=new P(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Jt=new P,xn=new P,$a=new P,yn=new P,Si=new P,bi=new P,fl=new P,Ja=new P,Qa=new P,Ka=new P,es=new nt,ts=new nt,ns=new nt;oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Br={h:0,s:0,l:0};qe=class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ke.workingColorSpace){if(e=pu(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=0.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=is(a,r,e+0.3333333333333333),this.g=is(a,r,e),this.b=is(a,r,e-0.3333333333333333)}return ke.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=oc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ke.fromWorkingColorSpace(bt.copy(this),e),65536*Math.round(Mt(255*bt.r,0,255))+256*Math.round(Mt(255*bt.g,0,255))+Math.round(Mt(255*bt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.fromWorkingColorSpace(bt.copy(this),t);let{r:n,g:i,b:r}=bt,a=Math.max(n,i,r),o=Math.min(n,i,r),s,l,c=(o+a)/2;if(o===a)s=0,l=0;else{let h=a-o;switch(l=c<=0.5?h/(a+o):h/(2-a-o),a){case n:s=(i-r)/h+(i<r?6:0);break;case i:s=(r-n)/h+2;break;case r:s=(n-i)/h+4}s/=6}return e.h=s,e.s=l,e.l=c,e}getRGB(e,t=ke.workingColorSpace){return ke.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e="srgb"){ke.fromWorkingColorSpace(bt.copy(this),e);let{r:t,g:n,b:i}=bt;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Br);let n=Va(Dn.h,Br.h,t),i=Va(Dn.s,Br.s,t),r=Va(Dn.l,Br.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};bt=new qe;qe.NAMES=oc;gr=class gr extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Di(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let s=r[o];delete s.metadata,a.push(s)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};Rs=class Rs extends gr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};jp=Tu();ct=new P,zr=new pe;Cs=class Cs extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};Is=class Is extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};Pe=class Pe extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};Bt=new Oe,rs=new Nt,Ei=new P,Lt=new ln,nr=new ln,vt=new P;ht=class ht extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new((ic(e))?Is:Cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return rs.lookAt(e),rs.updateMatrix(),this.applyMatrix4(rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Lt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Lt.min,nr.min),Lt.expandByPoint(vt),vt.addVectors(Lt.max,nr.max),Lt.expandByPoint(vt)):(Lt.expandByPoint(nr.min),Lt.expandByPoint(nr.max))}Lt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],s=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)vt.fromBufferAttribute(o,l),s&&(Ei.fromBufferAttribute(e,l),vt.add(Ei)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:n,normal:i,uv:r}=t;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],s=[];for(let O=0;O<n.count;O++)o[O]=new P,s[O]=new P;let l=new P,c=new P,h=new P,d=new pe,u=new pe,m=new pe,v=new P,g=new P;function p(O,$,z){l.fromBufferAttribute(n,O),c.fromBufferAttribute(n,$),h.fromBufferAttribute(n,z),d.fromBufferAttribute(r,O),u.fromBufferAttribute(r,$),m.fromBufferAttribute(r,z),c.sub(l),h.sub(l),u.sub(d),m.sub(d);let Y=1/(u.x*m.y-m.x*u.y);isFinite(Y)&&(v.copy(c).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(Y),g.copy(h).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(Y),o[O].add(v),o[$].add(v),o[z].add(v),s[O].add(g),s[$].add(g),s[z].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let O=0,$=_.length;O<$;++O){let z=_[O],Y=z.start;for(let Z=Y,W=Y+z.count;Z<W;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let x=new P,f=new P,T=new P,N=new P;function I(O){T.fromBufferAttribute(i,O),N.copy(T);let $=o[O];x.copy($),x.sub(T.multiplyScalar(T.dot($))).normalize(),f.crossVectors(N,$);let z=f.dot(s[O])<0?-1:1;a.setXYZW(O,x.x,x.y,x.z,z)}for(let O=0,$=_.length;O<$;++O){let z=_[O],Y=z.start;for(let Z=Y,W=Y+z.count;Z<W;Z+=3)I(e.getX(Z+0)),I(e.getX(Z+1)),I(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,s=new P,l=new P,c=new P,h=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),o.fromBufferAttribute(n,m),s.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(c),s.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,s.x,s.y,s.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,s){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(s.length*c),u=0,m=0;for(let v=0,g=s.length;v<g;v++){u=o.isInterleavedBufferAttribute?s[v]*o.data.stride+o.offset:s[v]*c;for(let p=0;p<c;p++)d[m++]=l[u++]}return new Gt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ht,n=this.index.array,i=this.attributes;for(let o in i){let s=e(i[o],n);t.setAttribute(o,s)}let r=this.morphAttributes;for(let o in r){let s=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let d=e(l[c],n);s.push(d)}t.morphAttributes[o]=s}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,s=a.length;o<s;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let s=this.parameters;for(let l in s)s[l]!==void 0&&(e[l]=s[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let s in n){let l=n[s];e.data.attributes[s]=l.toJSON(e.data)}let i={},r=!1;for(let s in this.morphAttributes){let l=this.morphAttributes[s],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(i[s]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};gl=new Oe,Jn=new fr,Vr=new cn,_l=new P,Gr=new P,Hr=new P,kr=new P,as=new P,Wr=new P,vl=new P,Xr=new P;Dt=class Dt extends Nt{constructor(e=new ht,t=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let s=0,l=r.length;s<l;s++){let c=o[s],h=r[s];c!==0&&(as.fromBufferAttribute(h,e),a?Wr.addScaledVector(as,c):Wr.addScaledVector(as.sub(t),c))}t.add(Wr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),Vr.containsPoint(Jn.origin)===!1){if(Jn.intersectSphere(Vr,_l)===null)return;if(Jn.origin.distanceToSquared(_l)>(e.far-e.near)**2)return}gl.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(gl),n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Jn)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,s=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex];for(let _=Math.max(g.start,u.start),x=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));_<x;_+=3)i=qr(this,p,e,n,l,c,h,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);m<v;m+=3)i=qr(this,a,e,n,l,c,h,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(s!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex];for(let _=Math.max(g.start,u.start),x=Math.min(s.count,Math.min(g.start+g.count,u.start+u.count));_<x;_+=3)i=qr(this,p,e,n,l,c,h,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);m<v;m+=3)i=qr(this,a,e,n,l,c,h,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};Ni=class Ni extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let s=[],l=[],c=[],h=[],d=0,u=0;function m(v,g,p,_,x,f,T,N,I,O,$){let z=f/I,Y=T/O,Z=f/2,W=T/2,te=N/2,q=I+1,ne=O+1,re=0,ae=0,oe=new P;for(let fe=0;fe<ne;fe++){let se=fe*Y-W;for(let ue=0;ue<q;ue++){let ge=ue*z-Z;oe[v]=ge*_,oe[g]=se*x,oe[p]=te,l.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[p]=N>0?1:-1,c.push(oe.x,oe.y,oe.z),h.push(ue/I),h.push(1-fe/O),re+=1}}for(let fe=0;fe<O;fe++)for(let se=0;se<I;se++){let ue=d+se+q*fe,ge=d+se+q*(fe+1),xe=d+(se+1)+q*(fe+1),me=d+(se+1)+q*fe;s.push(ue,ge,me),s.push(ge,xe,me),ae+=6}o.addGroup(u,ae,$),u+=ae,d+=re}m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(s),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};wu={clone:Ui,merge:wt};Qt=class Qt extends gr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};ha=class ha extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Nn=new P,xl=new pe,yl=new pe;zt=class zt extends ha{constructor(e=50,t=1,n=0.1,i=2000){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=2*vs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(0.5*aa*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*vs*Math.atan(Math.tan(0.5*aa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,xl,yl),t.subVectors(yl,xl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(0.5*aa*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:s,fullHeight:l}=a;r+=a.offsetX*i/s,t-=a.offsetY*n/l,i*=a.width/s,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};cc=class cc extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Ti,1,e,t);i.layers=this.layers,this.add(i);let r=new zt(Ti,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ti,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ti,1,e,t);o.layers=this.layers,this.add(o);let s=new zt(Ti,1,e,t);s.layers=this.layers,this.add(s);let l=new zt(Ti,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,s]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else{if(e!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,s,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,s),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}};Ps=class Ps extends xt{constructor(e,t,n,i,r,a,o,s,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:301,n,i,r,a,o,s,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};hc=class hc extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ps(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ni(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new Dt(i,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};ss=new P,Ru=new P,Cu=new Le;Qn=new cn,jr=new P;ri=class ri extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),s=Math.floor(i),l=o+1,c=s+1,h=e/o,d=t/s,u=[],m=[],v=[],g=[];for(let p=0;p<c;p++){let _=p*d-a;for(let x=0;x<l;x++){let f=x*h-r;m.push(f,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/s)}}for(let p=0;p<s;p++)for(let _=0;_<o;_++){let x=_+l*p,f=_+l*(p+1),T=_+1+l*(p+1),N=_+1+l*p;u.push(x,f,N),u.push(f,T,N)}this.setIndex(u),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}};Ne={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_e={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},sn={basic:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:wt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:wt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:wt([_e.points,_e.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:wt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:wt([_e.common,_e.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:wt([_e.sprite,_e.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:wt([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:wt([_e.lights,_e.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};sn.physical={uniforms:wt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};Yr={r:0,b:0,g:0},Kn=new Sn,Pu=new Oe;da=class da extends ha{constructor(e=-1,t=1,n=1,i=-1,r=0.1,a=2000){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,s=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,s=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};Ml=[0.125,0.215,0.35,0.446,0.526,0.582],os=new da,Sl=new qe,ti=(1+Math.sqrt(5))/2,Ai=1/ti,bl=[new P(-ti,Ai,0),new P(ti,Ai,0),new P(-Ai,0,ti),new P(Ai,0,ti),new P(0,ti,-Ai),new P(0,ti,Ai),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];Ls=class Ls extends xt{constructor(e,t,n,i,r,a,o,s,l,c=1026){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===1026&&(n=1014),n===void 0&&c===1027&&(n=1020),super(null,i,r,a,o,s,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=s!==void 0?s:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};dc=new xt,wl=new Ls(1,1),pc=new As,mc=new sc,fc=new Ps,Rl=[],Cl=[],Il=new Float32Array(16),Pl=new Float32Array(9),Ul=new Float32Array(4);ds=/(\w+)(\])?(\[|\.)?/g;Nl=new Le;$r=new P;Dd=/^[ \t]*#include +<([\w\d./]+)>/gm;Nd=new Map;Fd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Mc=class Mc extends gr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};Sc=class Sc extends gr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Jd={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};bc=class bc extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};lr=class lr extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}};tp={type:"move"};Tc=class Tc extends ii{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",s=1,l=null,c=null,h=null,d=null,u=null,m=null,v=new Ec,g=t.getContextAttributes(),p=null,_=null,x=[],f=[],T=new pe,N=null,I=new zt;I.viewport=new nt;let O=new zt;O.viewport=new nt;let $=[I,O],z=new bc,Y=null,Z=null;function W(se){let ue=f.indexOf(se.inputSource);if(ue===-1)return;let ge=x[ue];ge!==void 0&&(ge.update(se.inputSource,se.frame,l||a),ge.dispatchEvent({type:se.type,data:se.inputSource}))}function te(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",q);for(let se=0;se<x.length;se++){let ue=f[se];ue!==null&&(f[se]=null,x[se].disconnect(ue))}Y=null,Z=null,v.reset(),e.setRenderTarget(p),u=null,d=null,h=null,i=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function q(se){for(let ue=0;ue<se.removed.length;ue++){let ge=se.removed[ue],xe=f.indexOf(ge);xe>=0&&(f[xe]=null,x[xe].disconnect(ge))}for(let ue=0;ue<se.added.length;ue++){let ge=se.added[ue],xe=f.indexOf(ge);if(xe===-1){for(let ie=0;ie<x.length;ie++){if(ie>=f.length){f.push(ge),xe=ie;break}if(f[ie]===null){f[ie]=ge,xe=ie;break}}if(xe===-1)break}let me=x[xe];me&&me.connect(ge)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ue=x[se];return ue===void 0&&(ue=new sa,x[se]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(se){let ue=x[se];return ue===void 0&&(ue=new sa,x[se]=ue),ue.getGripSpace()},this.getHand=function(se){let ue=x[se];return ue===void 0&&(ue=new sa,x[se]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",te),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Bn(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ue=null,ge=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?1027:1026,ge=g.stencil?1020:1014);let me={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Bn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Ls(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ne=new P,re=new P;function ae(se,ue){ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let{near:ue,far:ge}=se;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),z.near=O.near=I.near=ue,z.far=O.far=I.far=ge,Y===z.near&&Z===z.far||(i.updateRenderState({depthNear:z.near,depthFar:z.far}),Y=z.near,Z=z.far),I.layers.mask=2|se.layers.mask,O.layers.mask=4|se.layers.mask,z.layers.mask=I.layers.mask|O.layers.mask;let xe=se.parent,me=z.cameras;ae(z,xe);for(let ie=0;ie<me.length;ie++)ae(me[ie],xe);me.length===2?function(ie,D,w){ne.setFromMatrixPosition(D.matrixWorld),re.setFromMatrixPosition(w.matrixWorld);let C=ne.distanceTo(re),V=D.projectionMatrix.elements,b=w.projectionMatrix.elements,M=V[14]/(V[10]-1),y=V[14]/(V[10]+1),E=(V[9]+1)/V[5],U=(V[9]-1)/V[5],L=(V[8]-1)/V[0],S=(b[8]+1)/b[0],R=M*L,F=M*S,X=C/(-L+S),G=X*-L;if(D.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(G),ie.translateZ(X),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),V[10]===-1)ie.projectionMatrix.copy(D.projectionMatrix),ie.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let H=M+X,B=y+X,ee=R-G,he=F+(C-G),ve=E*y/B*H,ce=U*y/B*H;ie.projectionMatrix.makePerspective(ee,he,ve,ce,H,B),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}(z,I,O):z.projectionMatrix.copy(I.projectionMatrix),function(ie,D,w){w===null?ie.matrix.copy(D.matrixWorld):(ie.matrix.copy(w.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(D.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(D.projectionMatrix),ie.projectionMatrixInverse.copy(D.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=2*vs*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}(se,z,xe)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||u!==null)return s},this.setFoveation=function(se){s=se,d!==null&&(d.fixedFoveation=se),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let oe=null,fe=new uc;fe.setAnimationLoop(function(se,ue){if(c=ue.getViewerPose(l||a),m=ue,c!==null){let ge=c.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let xe=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,xe=!0);for(let ie=0;ie<ge.length;ie++){let D=ge[ie],w=null;if(u!==null)w=u.getViewport(D);else{let V=h.getViewSubImage(d,D);w=V.viewport,ie===0&&(e.setRenderTargetTextures(_,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(_))}let C=$[ie];C===void 0&&(C=new zt,C.layers.enable(ie),C.viewport=new nt,$[ie]=C),C.matrix.fromArray(D.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(D.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(w.x,w.y,w.width,w.height),ie===0&&(z.matrix.copy(C.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),xe===!0&&z.cameras.push(C)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")){let ie=h.getDepthInformation(ge[0]);ie&&ie.isValid&&ie.texture&&v.init(e,ie,i.renderState)}}for(let ge=0;ge<x.length;ge++){let xe=f[ge],me=x[ge];xe!==null&&me!==void 0&&me.update(xe,ue,l||a)}oe&&oe(se,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}),this.setAnimationLoop=function(se){oe=se},this.dispose=function(){}}};ei=new Sn,np=new Oe;Ns=class Ns extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};Yp=new P,Zp=new P,$p=new P,Jp=new P,Qp=new pe,Kp=new pe,em=new Oe,tm=new P,nm=new P,im=new P,rm=new pe,am=new pe,sm=new pe,om=new P,lm=new P,cm=new P,hm=new nt,um=new nt,dm=new P,pm=new Oe,mm=new P,fm=new cn,gm=new Oe,_m=new fr;Ac=class Ac extends xt{constructor(e=null,t=1,n=1,i,r,a,o,s,l=1003,c=1003,h,d){super(null,a,o,s,l,c,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};vm=new Oe,xm=new Oe;Li=class Li extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};wi=new Oe,Xl=new Oe,Jr=[],ql=new ln,ap=new Oe,ar=new Dt,sr=new cn;Os=class Os extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),ql.copy(e.boundingBox).applyMatrix4(wi),this.boundingBox.union(ql)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),sr.copy(e.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wi),Xl.multiplyMatrices(n,wi),ar.matrixWorld=Xl,ar.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){let s=Jr[a];s.instanceId=r,s.object=this,t.push(s)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(i*this.count),i,this.count,1028,1015));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,s=i*e;r[s]=o,r.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};ym=new Oe,Mm=new qe(1,1,1),Sm=new ua,bm=new ln,Em=new cn,Tm=new P,Am=new P,wm=new P,Rm=new wc,Cm=new Dt,Im=new P,Pm=new P,Um=new Oe,Lm=new fr,Dm=new cn,Nm=new P,Om=new P,Fm=new P,Bm=new P,zm=new Oe,Vm=new fr,Gm=new cn,Hm=new P;Fs=class Fs extends xt{constructor(e,t,n,i,r,a,o,s,l){super(e,t,n,i,r,a,o,s,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};ma=class ma extends Kt{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new pe){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=s-this.aX,u=l-this.aY;s=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(s,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};Rc=class Rc extends ma{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Qr=new P,ps=new Bs,ms=new Bs,fs=new Bs;Cc=class Cc extends Kt{constructor(e=[],t=!1,n="centripetal",i=0.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,s,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?o=i[(l-1)%r]:(Qr.subVectors(i[0],i[1]).add(i[0]),o=Qr);let h=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?s=i[(l+2)%r]:(Qr.subVectors(i[r-1],i[r-2]).add(i[r-1]),s=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(o.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(s),u);v<0.0001&&(v=1),m<0.0001&&(m=v),g<0.0001&&(g=v),ps.initNonuniformCatmullRom(o.x,h.x,d.x,s.x,m,v,g),ms.initNonuniformCatmullRom(o.y,h.y,d.y,s.y,m,v,g),fs.initNonuniformCatmullRom(o.z,h.z,d.z,s.z,m,v,g)}else this.curveType==="catmullrom"&&(ps.initCatmullRom(o.x,h.x,d.x,s.x,this.tension),ms.initCatmullRom(o.y,h.y,d.y,s.y,this.tension),fs.initCatmullRom(o.z,h.z,d.z,s.z,this.tension));return n.set(ps.calc(c),ms.calc(c),fs.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};zs=class zs extends Kt{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,i.x,r.x,a.x,o.x),ur(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};Ic=class Ic extends Kt{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,i.x,r.x,a.x,o.x),ur(e,i.y,r.y,a.y,o.y),ur(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};Vs=class Vs extends Kt{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};Pc=class Pc extends Kt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};Gs=class Gs extends Kt{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,i.x,r.x,a.x),hr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};Hs=class Hs extends Kt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,i.x,r.x,a.x),hr(e,i.y,r.y,a.y),hr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};ks=class ks extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,s=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(jl(o,s.x,l.x,c.x,h.x),jl(o,s.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}};la=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Cc,CubicBezierCurve:zs,CubicBezierCurve3:Ic,EllipseCurve:ma,LineCurve:Vs,LineCurve3:Pc,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:Hs,SplineCurve:ks});Uc=class Uc extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],s=o.getLength(),l=s===0?0:1-a/s;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let l=0;l<s.length;l++){let c=s[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new la[i.type]().fromJSON(i))}return this}};ca=class ca extends Uc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vs(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Gs(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new zs(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,r,a,o,s),this}absellipse(e,t,n,i,r,a,o,s){let l=new ma(e,t,n,i,r,a,o,s);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};fa=class fa extends ht{constructor(e=[new pe(0,-0.5),new pe(0.5,0),new pe(0,0.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mt(i,0,2*Math.PI);let r=[],a=[],o=[],s=[],l=[],c=1/t,h=new P,d=new pe,u=new P,m=new P,v=new P,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=1*p,u.y=-g,u.z=0*p,v.copy(u),u.normalize(),s.push(u.x,u.y,u.z);break;case e.length-1:s.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=1*p,u.y=-g,u.z=0*p,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),s.push(u.x,u.y,u.z),v.copy(m)}for(let _=0;_<=t;_++){let x=n+_*c*i,f=Math.sin(x),T=Math.cos(x);for(let N=0;N<=e.length-1;N++){h.x=e[N].x*f,h.y=e[N].y,h.z=e[N].x*T,a.push(h.x,h.y,h.z),d.x=_/t,d.y=N/(e.length-1),o.push(d.x,d.y);let I=s[3*N+0]*f,O=s[3*N+1],$=s[3*N+0]*T;l.push(I,O,$)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let f=x+_*e.length,T=f,N=f+e.length,I=f+e.length+1,O=f+1;r.push(T,N,O),r.push(I,O,N)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.points,e.segments,e.phiStart,e.phiLength)}};Ws=class Ws extends fa{constructor(e=1,t=1,n=4,i=8){let r=new ca;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,0.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ws(e.radius,e.length,e.capSegments,e.radialSegments)}};Xs=class Xs extends ht{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],s=[],l=new P,c=new pe;a.push(0,0,0),o.push(0,0,1),s.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,s.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.segments,e.thetaStart,e.thetaLength)}};ga=class ga extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,s=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:s};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],u=[],m=0,v=[],g=n/2,p=0;function _(x){let f=m,T=new pe,N=new P,I=0,O=x===!0?e:t,$=x===!0?1:-1;for(let Y=1;Y<=i;Y++)h.push(0,g*$,0),d.push(0,$,0),u.push(0.5,0.5),m++;let z=m;for(let Y=0;Y<=i;Y++){let Z=Y/i*s+o,W=Math.cos(Z),te=Math.sin(Z);N.x=O*te,N.y=g*$,N.z=O*W,h.push(N.x,N.y,N.z),d.push(0,$,0),T.x=0.5*W+0.5,T.y=0.5*te*$+0.5,u.push(T.x,T.y),m++}for(let Y=0;Y<i;Y++){let Z=f+Y,W=z+Y;x===!0?c.push(W,W+1,Z):c.push(W+1,W,Z),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}(function(){let x=new P,f=new P,T=0,N=(t-e)/n;for(let I=0;I<=r;I++){let O=[],$=I/r,z=$*(t-e)+e;for(let Y=0;Y<=i;Y++){let Z=Y/i,W=Z*s+o,te=Math.sin(W),q=Math.cos(W);f.x=z*te,f.y=-$*n+g,f.z=z*q,h.push(f.x,f.y,f.z),x.set(te,N,q).normalize(),d.push(x.x,x.y,x.z),u.push(Z,1-$),O.push(m++)}v.push(O)}for(let I=0;I<i;I++)for(let O=0;O<r;O++){let $=v[O][I],z=v[O+1][I],Y=v[O+1][I+1],Z=v[O][I+1];(e>0||O!==0)&&(c.push($,z,Z),T+=3),(t>0||O!==r-1)&&(c.push(z,Y,Z),T+=3)}l.addGroup(p,T,0),p+=T})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};qs=class qs extends ga{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};ai=class ai extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(d,u,m,v){let g=v+1,p=[];for(let _=0;_<=g;_++){p[_]=[];let x=d.clone().lerp(m,_/g),f=u.clone().lerp(m,_/g),T=g-_;for(let N=0;N<=T;N++)p[_][N]=N===0&&_===g?x:x.clone().lerp(f,N/T)}for(let _=0;_<g;_++)for(let x=0;x<2*(g-_)-1;x++){let f=Math.floor(x/2);x%2==0?(s(p[_][f+1]),s(p[_+1][f]),s(p[_][f])):(s(p[_][f+1]),s(p[_+1][f+1]),s(p[_+1][f]))}}function s(d){r.push(d.x,d.y,d.z)}function l(d,u){let m=3*d;u.x=e[m+0],u.y=e[m+1],u.z=e[m+2]}function c(d,u,m,v){v<0&&d.x===1&&(a[u]=d.x-1),m.x===0&&m.z===0&&(a[u]=v/2/Math.PI+0.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new P,m=new P,v=new P;for(let g=0;g<t.length;g+=3)l(t[g+0],u),l(t[g+1],m),l(t[g+2],v),o(u,m,v,d)})(i),function(d){let u=new P;for(let m=0;m<r.length;m+=3)u.x=r[m+0],u.y=r[m+1],u.z=r[m+2],u.normalize().multiplyScalar(d),r[m+0]=u.x,r[m+1]=u.y,r[m+2]=u.z}(n),function(){let d=new P;for(let m=0;m<r.length;m+=3){d.x=r[m+0],d.y=r[m+1],d.z=r[m+2];let v=h(d)/2/Math.PI+0.5,g=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+0.5);a.push(v,1-g)}var u;(function(){let m=new P,v=new P,g=new P,p=new P,_=new pe,x=new pe,f=new pe;for(let T=0,N=0;T<r.length;T+=9,N+=6){m.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),g.set(r[T+6],r[T+7],r[T+8]),_.set(a[N+0],a[N+1]),x.set(a[N+2],a[N+3]),f.set(a[N+4],a[N+5]),p.copy(m).add(v).add(g).divideScalar(3);let I=h(p);c(_,N+0,m,I),c(x,N+2,v,I),c(f,N+4,g,I)}})(),function(){for(let m=0;m<a.length;m+=6){let v=a[m+0],g=a[m+2],p=a[m+4],_=Math.max(v,g,p),x=Math.min(v,g,p);_>0.9&&x<0.1&&(v<0.2&&(a[m+0]+=1),g<0.2&&(a[m+2]+=1),p<0.2&&(a[m+4]+=1))}}()}(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.vertices,e.indices,e.radius,e.details)}};js=class js extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new js(e.radius,e.detail)}};Kr=new P,ea=new P,gs=new P,ta=new Vt;Lc=class Lc extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(aa*t),a=e.getIndex(),o=e.getAttribute("position"),s=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],h=[,,,],d={},u=[];for(let m=0;m<s;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=ta;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ta.getNormal(gs),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let _=0;_<3;_++){let x=(_+1)%3,f=h[_],T=h[x],N=ta[c[_]],I=ta[c[x]],O=`${f}_${T}`,$=`${T}_${f}`;$ in d&&d[$]?(gs.dot(d[$].normal)<=r&&(u.push(N.x,N.y,N.z),u.push(I.x,I.y,I.z)),d[$]=null):(O in d)||(d[O]={index0:l[_],index1:l[x],normal:gs.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:g}=d[m];Kr.fromBufferAttribute(o,v),ea.fromBufferAttribute(o,g),u.push(Kr.x,Kr.y,Kr.z),u.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Pe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Ys=class Ys extends ca{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ca().fromJSON(i))}return this}};Zs=class Zs extends ht{constructor(e=new Ys([new pe(0.5,0.5),new pe(-0.5,0.5),new pe(-0.5,-0.5),new pe(0.5,-0.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,s=e.length;o<s;o++)a(e[o]);function a(o){let s=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:u-0.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gp,x,f,T,N,I,O=!1;p&&(x=p.getSpacedPoints(c),O=!0,d=!1,f=p.computeFrenetFrames(c,!1),T=new P,N=new P,I=new P),d||(g=0,u=0,m=0,v=0);let $=o.extractPoints(l),z=$.shape,Y=$.holes;if(!Fn.isClockWise(z)){z=z.reverse();for(let C=0,V=Y.length;C<V;C++){let b=Y[C];Fn.isClockWise(b)&&(Y[C]=b.reverse())}}let Z=Fn.triangulateShape(z,Y),W=z;for(let C=0,V=Y.length;C<V;C++){let b=Y[C];z=z.concat(b)}function te(C,V,b){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(V,b)}let q=z.length,ne=Z.length;function re(C,V,b){let M,y,E,U=C.x-V.x,L=C.y-V.y,S=b.x-C.x,R=b.y-C.y,F=U*U+L*L,X=U*R-L*S;if(Math.abs(X)>Number.EPSILON){let G=Math.sqrt(F),H=Math.sqrt(S*S+R*R),B=V.x-L/G,ee=V.y+U/G,he=((b.x-R/H-B)*R-(b.y+S/H-ee)*S)/(U*R-L*S);M=B+U*he-C.x,y=ee+L*he-C.y;let ve=M*M+y*y;if(ve<=2)return new pe(M,y);E=Math.sqrt(ve/2)}else{let G=!1;U>Number.EPSILON?S>Number.EPSILON&&(G=!0):U<-Number.EPSILON?S<-Number.EPSILON&&(G=!0):Math.sign(L)===Math.sign(R)&&(G=!0),G?(M=-L,y=U,E=Math.sqrt(F)):(M=U,y=L,E=Math.sqrt(F/2))}return new pe(M/E,y/E)}let ae=[];for(let C=0,V=W.length,b=V-1,M=C+1;C<V;C++,b++,M++)b===V&&(b=0),M===V&&(M=0),ae[C]=re(W[C],W[b],W[M]);let oe=[],fe,se=ae.concat();for(let C=0,V=Y.length;C<V;C++){let b=Y[C];fe=[];for(let M=0,y=b.length,E=y-1,U=M+1;M<y;M++,E++,U++)E===y&&(E=0),U===y&&(U=0),fe[M]=re(b[M],b[E],b[U]);oe.push(fe),se=se.concat(fe)}for(let C=0;C<g;C++){let V=C/g,b=u*Math.cos(V*Math.PI/2),M=m*Math.sin(V*Math.PI/2)+v;for(let y=0,E=W.length;y<E;y++){let U=te(W[y],ae[y],M);xe(U.x,U.y,-b)}for(let y=0,E=Y.length;y<E;y++){let U=Y[y];fe=oe[y];for(let L=0,S=U.length;L<S;L++){let R=te(U[L],fe[L],M);xe(R.x,R.y,-b)}}}let ue=m+v;for(let C=0;C<q;C++){let V=d?te(z[C],se[C],ue):z[C];O?(N.copy(f.normals[0]).multiplyScalar(V.x),T.copy(f.binormals[0]).multiplyScalar(V.y),I.copy(x[0]).add(N).add(T),xe(I.x,I.y,I.z)):xe(V.x,V.y,0)}for(let C=1;C<=c;C++)for(let V=0;V<q;V++){let b=d?te(z[V],se[V],ue):z[V];O?(N.copy(f.normals[C]).multiplyScalar(b.x),T.copy(f.binormals[C]).multiplyScalar(b.y),I.copy(x[C]).add(N).add(T),xe(I.x,I.y,I.z)):xe(b.x,b.y,h/c*C)}for(let C=g-1;C>=0;C--){let V=C/g,b=u*Math.cos(V*Math.PI/2),M=m*Math.sin(V*Math.PI/2)+v;for(let y=0,E=W.length;y<E;y++){let U=te(W[y],ae[y],M);xe(U.x,U.y,h+b)}for(let y=0,E=Y.length;y<E;y++){let U=Y[y];fe=oe[y];for(let L=0,S=U.length;L<S;L++){let R=te(U[L],fe[L],M);O?xe(R.x,R.y+x[c-1].y,x[c-1].x+b):xe(R.x,R.y,h+b)}}}function ge(C,V){let b=C.length;for(;--b>=0;){let M=b,y=b-1;y<0&&(y=C.length-1);for(let E=0,U=c+2*g;E<U;E++){let L=q*E,S=q*(E+1);ie(V+M+L,V+y+L,V+y+S,V+M+S)}}}function xe(C,V,b){s.push(C),s.push(V),s.push(b)}function me(C,V,b){D(C),D(V),D(b);let M=i.length/3,y=_.generateTopUV(n,i,M-3,M-2,M-1);w(y[0]),w(y[1]),w(y[2])}function ie(C,V,b,M){D(C),D(V),D(M),D(V),D(b),D(M);let y=i.length/3,E=_.generateSideWallUV(n,i,y-6,y-3,y-2,y-1);w(E[0]),w(E[1]),w(E[3]),w(E[1]),w(E[2]),w(E[3])}function D(C){i.push(s[3*C+0]),i.push(s[3*C+1]),i.push(s[3*C+2])}function w(C){r.push(C.x),r.push(C.y)}(function(){let C=i.length/3;if(d){let V=0,b=q*V;for(let M=0;M<ne;M++){let y=Z[M];me(y[2]+b,y[1]+b,y[0]+b)}V=c+2*g,b=q*V;for(let M=0;M<ne;M++){let y=Z[M];me(y[0]+b,y[1]+b,y[2]+b)}}else{for(let V=0;V<ne;V++){let b=Z[V];me(b[2],b[1],b[0])}for(let V=0;V<ne;V++){let b=Z[V];me(b[0]+q*c,b[1]+q*c,b[2]+q*c)}}n.addGroup(C,i.length/3-C,0)})(),function(){let C=i.length/3,V=0;ge(W,V),V+=W.length;for(let b=0,M=Y.length;b<M;b++){let y=Y[b];ge(y,V),V+=y.length}n.addGroup(C,i.length/3-C,1)}()}this.setAttribute("position",new Pe(i,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new la[i.type]().fromJSON(i)),new Zs(n,e.options)}};gp={generateTopUV:function(e,t,n,i,r){let a=t[3*n],o=t[3*n+1],s=t[3*i],l=t[3*i+1],c=t[3*r],h=t[3*r+1];return[new pe(a,o),new pe(s,l),new pe(c,h)]},generateSideWallUV:function(e,t,n,i,r,a){let o=t[3*n],s=t[3*n+1],l=t[3*n+2],c=t[3*i],h=t[3*i+1],d=t[3*i+2],u=t[3*r],m=t[3*r+1],v=t[3*r+2],g=t[3*a],p=t[3*a+1],_=t[3*a+2];return Math.abs(s-h)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-d),new pe(u,1-v),new pe(g,1-_)]:[new pe(s,1-l),new pe(h,1-d),new pe(m,1-v),new pe(p,1-_)]}};$s=class $s extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $s(e.radius,e.detail)}};Js=class Js extends ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Js(e.radius,e.detail)}};Qs=class Qs extends ht{constructor(e=0.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],s=[],l=[],c=[],h=e,d=(t-e)/(i=Math.max(1,i)),u=new P,m=new pe;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=h*Math.cos(p),u.y=h*Math.sin(p),s.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,c.push(m.x,m.y)}h+=d}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,x=_,f=_+n+1,T=_+n+2,N=_+1;o.push(x,f,N),o.push(f,T,N)}}this.setIndex(o),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};Ks=class Ks extends ht{constructor(e=new Ys([new pe(0,0.5),new pe(-0.5,-0.5),new pe(0.5,-0.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,s,c),o+=s,s=0;function l(c){let h=i.length/3,d=c.extractPoints(t),u=d.shape,m=d.holes;Fn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Fn.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=Fn.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];u=u.concat(_)}for(let g=0,p=u.length;g<p;g++){let _=u[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],x=_[0]+h,f=_[1]+h,T=_[2]+h;n.push(x,f,T),s+=3}}this.setIndex(n),this.setAttribute("position",new Pe(i,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new Ks(n,e.curveSegments)}};eo=class eo extends ht{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),l=0,c=[],h=new P,d=new P,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],x=p/n,f=0;p===0&&a===0?f=0.5/t:p===n&&s===Math.PI&&(f=-0.5/t);for(let T=0;T<=t;T++){let N=T/t;h.x=-e*Math.cos(i+N*r)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(i+N*r)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(N+f,1-x),_.push(l++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let x=c[p][_+1],f=c[p][_],T=c[p+1][_],N=c[p+1][_+1];(p!==0||a>0)&&u.push(x,f,N),(p!==n-1||s<Math.PI)&&u.push(f,T,N)}this.setIndex(u),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};to=class to extends ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new to(e.radius,e.detail)}};no=class no extends ht{constructor(e=1,t=0.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],s=[],l=[],c=new P,h=new P,d=new P;for(let u=0;u<=n;u++)for(let m=0;m<=i;m++){let v=m/i*r,g=u/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),d.subVectors(h,c).normalize(),s.push(d.x,d.y,d.z),l.push(m/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=i;m++){let v=(i+1)*u+m-1,g=(i+1)*(u-1)+m-1,p=(i+1)*(u-1)+m,_=(i+1)*u+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};io=class io extends ht{constructor(e=1,t=0.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],s=[],l=[],c=[],h=new P,d=new P,u=new P,m=new P,v=new P,g=new P,p=new P;for(let x=0;x<=n;++x){let f=x/n*r*Math.PI*2;_(f,r,a,e,u),_(f+0.01,r,a,e,m),g.subVectors(m,u),p.addVectors(m,u),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let T=0;T<=i;++T){let N=T/i*Math.PI*2,I=-t*Math.cos(N),O=t*Math.sin(N);h.x=u.x+(I*p.x+O*v.x),h.y=u.y+(I*p.y+O*v.y),h.z=u.z+(I*p.z+O*v.z),s.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/n),c.push(T/i)}}for(let x=1;x<=n;x++)for(let f=1;f<=i;f++){let T=(i+1)*(x-1)+(f-1),N=(i+1)*x+(f-1),I=(i+1)*x+f,O=(i+1)*(x-1)+f;o.push(T,N,O),o.push(N,I,O)}function _(x,f,T,N,I){let O=Math.cos(x),$=Math.sin(x),z=T/f*x,Y=Math.cos(z);I.x=N*(2+Y)*0.5*O,I.y=N*(2+Y)*$*0.5,I.z=N*Math.sin(z)*0.5}this.setIndex(o),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};ro=class ro extends ht{constructor(e=new Hs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,s=new P,l=new pe,c=new P,h=[],d=[],u=[],m=[];function v(g){c=e.getPointAt(g/t,c);let p=a.normals[g],_=a.binormals[g];for(let x=0;x<=i;x++){let f=x/i*Math.PI*2,T=Math.sin(f),N=-Math.cos(f);s.x=N*p.x+T*_.x,s.y=N*p.y+T*_.y,s.z=N*p.z+T*_.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=c.x+n*s.x,o.y=c.y+n*s.y,o.z=c.z+n*s.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(r===!1?t:0),function(){for(let g=0;g<=t;g++)for(let p=0;p<=i;p++)l.x=g/t,l.y=p/i,u.push(l.x,l.y)}(),function(){for(let g=1;g<=t;g++)for(let p=1;p<=i;p++){let _=(i+1)*(g-1)+(p-1),x=(i+1)*g+(p-1),f=(i+1)*g+p,T=(i+1)*(g-1)+p;m.push(_,x,T),m.push(x,f,T)}}()})(),this.setIndex(m),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ro(new la[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Oc=class Oc extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=s.length;l<c;++l){let h=s[l],d=h.start;for(let u=d,m=d+h.count;u<m;u+=3)for(let v=0;v<3;v++){let g=o.getX(u+v),p=o.getX(u+(v+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,p),Ql(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,s=a.count/3;o<s;o++)for(let l=0;l<3;l++){let c=3*o+l,h=3*o+(l+1)%3;i.fromBufferAttribute(a,c),r.fromBufferAttribute(a,h),Ql(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};km=Object.freeze({__proto__:null,BoxGeometry:Ni,CapsuleGeometry:Ws,CircleGeometry:Xs,ConeGeometry:qs,CylinderGeometry:ga,DodecahedronGeometry:js,EdgesGeometry:Lc,ExtrudeGeometry:Zs,IcosahedronGeometry:$s,LatheGeometry:fa,OctahedronGeometry:Js,PlaneGeometry:ri,PolyhedronGeometry:ai,RingGeometry:Qs,ShapeGeometry:Ks,SphereGeometry:eo,TetrahedronGeometry:to,TorusGeometry:no,TorusKnotGeometry:io,TubeGeometry:ro,WireframeGeometry:Oc});Fc=class Fc extends _r{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],s=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+i[1]-i[0];break;default:a=e-1,s=t}let l=0.5*(n-t),c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-0.5+d)*m+1,x=(-1-u)*g+(1.5+u)*v+0.5*m,f=u*g-u*v;for(let T=0;T!==o;++T)r[T]=p*a[c+T]+_*a[l+T]+x*a[s+T]+f*a[h+T];return r}};Bc=class Bc extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[s+d]*c;return r}};zc=class zc extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}};on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=2301;Ri=class Ri extends on{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool",Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=2300,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;Vc=class Vc extends on{};Vc.prototype.ValueTypeName="color";Gc=class Gc extends on{};Gc.prototype.ValueTypeName="number";Hc=class Hc extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,s);return r}};bs=class bs extends on{InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion",bs.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class Ci extends on{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string",Ci.prototype.ValueBufferType=Array,Ci.prototype.DefaultInterpolation=2300,Ci.prototype.InterpolantFactoryMethodLinear=void 0,Ci.prototype.InterpolantFactoryMethodSmooth=void 0;kc=class kc extends on{};kc.prototype.ValueTypeName="vector";vp=new Wc;Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";Wm=new Oe,Xm=new P,qm=new P,jm=new Oe,Ym=new P,Zm=new P,$m=new Oe,Jm=new Oe,Qm=new Oe,Km=new P,ef=new bn,tf=new P,nf=new P,rf=new P,af=new bn,sf=new P,of=new P,xp=new RegExp("["+ao+"]","g"),_s="[^"+ao+"]",yp="[^"+ao.replace("\\.","")+"]",Mp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",_s)+/(WCOD+)?/.source.replace("WCOD",yp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_s)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_s)+"$"),Sp=["material","materials","bones","map"];$e.Composite=class{constructor(e,t,n){let i=n||$e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray],$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lf=new Float32Array(1),cf=new Oe,hf=new pe,uf=new P,df=new P,pf=new P,mf=new P,ff=new Oe,gf=new Oe,_f=new P,vf=new qe,xf=new qe,yf=new P,Mf=new P,Sf=new P,bf=new P,Ef=new ha,Tf=new ln,Af=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});var hn;var oo=At(()=>{hn=[{name:"OpenAI",key:"teal",glow:"#5effd9"},{name:"Claude",key:"orange",glow:"#ff9a5e"},{name:"Gemini",key:"purple",glow:"#8d9bff"}]});function Yc(){return jc||=Ep().catch((e)=>{throw jc=null,e})}async function Ep(){let e=self.PPA;if(!e||!e.ready)throw Error("atlas-data.js is not loaded");await e.ready;let t=e.manifest,n=await Promise.all(t.atlases.map((i)=>createImageBitmap(new Blob([bp(i.parts.map((r)=>e.p[r]).join(""))],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"})));return{man:t,bitmaps:n,fit:Tp(t,n)}}function Tp(e,t){let n=e.frame,i={},r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d",{willReadFrequently:!0});for(let[o,s]of Object.entries(e.anims)){if(!o.startsWith("virus."))continue;a.clearRect(0,0,n,n),a.drawImage(t[s.atlas],s.frames[0][0],s.frames[0][1],n,n,0,0,n,n);let l=a.getImageData(0,0,n,n).data,c=n,h=n,d=-1,u=-1;for(let m=0;m<n;m++)for(let v=0;v<n;v++)if(l[(m*n+v)*4+3]>40){if(v<c)c=v;if(v>d)d=v;if(m<h)h=m;if(m>u)u=m}if(d<0){i[o]={k:1,ox:0,oy:0};continue}i[o]={k:n/Math.max(d-c+1,u-h+1),ox:(c+d+1)/2/n-0.5,oy:(h+u+1)/2/n-0.5}}return i}function Zc({man:e,bitmaps:t}){let n={},i=e.frame;for(let[r,a]of Object.entries(e.anims)){let{width:o,height:s}=t[a.atlas];n[r]={atlas:a.atlas,fps:a.fps,loop:a.loop,dur:a.frames.length/a.fps,rects:a.frames.map(([c,h])=>[(c+1.5)/o,(h+i-1.5)/s,(i-3)/o,-(i-3)/s])}}return n}function $c(e,t){let n=e.rects.length,i=Math.floor(Math.max(0,t)*e.fps);return e.rects[e.loop?i%n:Math.min(n-1,i)]}class Fi{constructor(e,t,n,i,r){this.cap=n,this.n=0;let a=new ri(1,1);this.uv=new Li(new Float32Array(n*4),4),this.col=new Li(new Float32Array(n*4),4);for(let s of[this.uv,this.col])s.setUsage(Es);a.setAttribute("aUv",this.uv),a.setAttribute("aCol",this.col);let o=new Qt({uniforms:{map:{value:t}},vertexShader:Ap,fragmentShader:wp,transparent:!0,depthTest:!1,depthWrite:!1,blending:i?ec:Kl});this.mesh=new Os(a,o,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r,this.mesh.count=0,this.mesh.instanceMatrix.setUsage(Es),this.m=this.mesh.instanceMatrix.array,e.add(this.mesh)}begin(){this.n=0}add(e,t,n,i,r,a=0,o=1,s=1,l=1,c=1){if(this.n>=this.cap)return;let h=this.n++,d=this.m,u=h*16,m=Math.cos(a),v=Math.sin(a);d[u]=m*i,d[u+1]=v*i,d[u+2]=0,d[u+3]=0,d[u+4]=-v*r,d[u+5]=m*r,d[u+6]=0,d[u+7]=0,d[u+8]=0,d[u+9]=0,d[u+10]=1,d[u+11]=0,d[u+12]=t,d[u+13]=-n,d[u+14]=0,d[u+15]=1;let g=this.uv.array,p=this.col.array,_=h*4;g[_]=e[0],g[_+1]=e[1],g[_+2]=e[2],g[_+3]=e[3],p[_]=o,p[_+1]=s,p[_+2]=l,p[_+3]=c}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.uv.needsUpdate=this.col.needsUpdate=!0}}function Jc(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.3,"rgba(255,255,255,.55)"),n.addColorStop(0.65,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new Fs(e)}function Qc(e){let t=new xt(e);return t.flipY=!1,t.generateMipmaps=!0,t.minFilter=nc,t.magFilter=tc,t.anisotropy=4,t.needsUpdate=!0,t}var bp=(e)=>{let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n},jc=null,Ap=`
attribute vec4 aUv; attribute vec4 aCol; varying vec2 vUv; varying vec4 vCol;
void main() { vUv = aUv.xy + uv * aUv.zw; vCol = aCol; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,wp=`
uniform sampler2D map; varying vec2 vUv; varying vec4 vCol;
void main() { vec4 c = texture2D(map, vUv); c.a *= vCol.a; c.rgb *= vCol.rgb; if (c.a < 0.004) discard; gl_FragColor = c; }`;var Kc=At(()=>{so()});function Bi(e,t,n=0){let i={sx:1,sy:1,dx:0,dy:0,rot:0,alpha:1,blink:!1,bt:0};switch(e){case"startled":{let r=Math.min(1,t/0.28);i.dy=-0.14*Math.sin(r*Math.PI),i.rot=t<0.5?Math.sin(t*70)*0.05:0,i.sy=1+0.08*Math.sin(r*Math.PI),i.sx=1/i.sy;break}case"laugh":i.dy=-0.05*Math.abs(Math.sin(t*9+n)),i.rot=Math.sin(t*9+n)*0.05;break;case"dance":{let r=Math.abs(Math.sin(t*6+n));i.dy=-0.1*r,i.sy=1+0.05*(1-r),i.sx=1/i.sy;break}case"pop":{let r=Math.min(1,t/0.45);i.sx=i.sy=1+0.12*r,i.alpha=r<0.5?1:1-(r-0.5)/0.5,i.rot=Math.sin(t*40)*0.06;break}case"spawn":{let r=Math.min(1,t/0.4),a=Math.max(0.001,Rp(r));i.sx=i.sy=a,i.alpha=Math.min(1,r*4);break}default:{let r=t*2.2+n;i.dy=Math.sin(r)*0.015,i.sy=1+0.02*Math.sin(r*2),i.sx=1/i.sy;let a=3.1+n*1.7%2.3,o=(t+n*5)%a;if(o<0.22)i.blink=!0,i.bt=o}}return i}class lo{constructor(e=260){this.items=[],this.max=e}add(e){if(this.items.length>=this.max)this.items.shift();this.items.push({vx:0,vy:0,g:0,rot:0,vr:0,a:1,age:0,env:0,s1:e.s0,...e})}update(e){let t=this.items;for(let n=t.length-1;n>=0;n--){let i=t[n];if(i.age+=e,i.age>=i.life){t.splice(n,1);continue}i.vy+=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.rot+=i.vr*e}}size(e){let t=e.age/e.life;return e.s0+(e.s1-e.s0)*t}alpha(e){let t=e.age/e.life;return e.a*(e.env===1?Math.sin(t*Math.PI):1-t*t)}shatter(e,t,n,i=7){this.add({tex:"glow",c:n,x:e,y:t,s0:40,s1:110,a:0.9,life:0.35});for(let r=0;r<i;r++){let a=Math.random()*zn,o=90+Math.random()*190;this.add({tex:"cube",c:n,x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-120,g:700,rot:Math.random()*zn,vr:(Math.random()-0.5)*14,s0:11+Math.random()*9,s1:3,a:1,life:0.55+Math.random()*0.35})}for(let r=0;r<4;r++){let a=Math.random()*zn,o=30+Math.random()*90;this.add({tex:"spark",c:Math.random()<0.5?n:3,x:e+Math.cos(a)*12,y:t+Math.sin(a)*12,vx:Math.cos(a)*o,vy:Math.sin(a)*o-30,s0:8,s1:18+Math.random()*10,a:1,life:0.45+Math.random()*0.4,env:1,vr:3})}}burst(e,t,n){this.shatter(e,t,n,12),this.add({tex:"glow",c:n,x:e,y:t,s0:30,s1:190,a:0.75,life:0.5});for(let i=0;i<4;i++){let r=Math.random()*zn,a=20+Math.random()*50;this.add({tex:"puff",c:n,x:e+Math.cos(r)*10,y:t+Math.sin(r)*10,vx:Math.cos(r)*a,vy:Math.sin(r)*a-20,s0:40,s1:90,a:0.9,life:0.45+Math.random()*0.2})}for(let i=0;i<6;i++){let r=i*zn/6+Math.random(),a=120+Math.random()*80;this.add({tex:"spark",c:3,x:e,y:t,vx:Math.cos(r)*a,vy:Math.sin(r)*a,s0:12,s1:26,a:1,life:0.6,env:1,vr:4})}}lift(e,t,n){for(let i=0;i<3;i++){let r=-Math.PI/2+(Math.random()-0.5)*2.2,a=50+Math.random()*90;this.add({tex:"cube",c:n,x:e,y:t,vx:Math.cos(r)*a,vy:Math.sin(r)*a,g:90,rot:Math.random()*zn,vr:(Math.random()-0.5)*6,s0:9+Math.random()*6,s1:6,a:1,life:0.6+Math.random()*0.3})}this.add({tex:"spark",c:3,x:e+(Math.random()-0.5)*30,y:t+(Math.random()-0.5)*30,vy:-30,s0:8,s1:22,a:1,life:0.5,env:1,vr:3})}flash(e,t,n){this.add({tex:"glow",c:n,x:e,y:t,s0:50,s1:96,a:0.8,life:0.22,env:1})}confetti(e,t,n){let i=Math.random()*3|0;this.add({tex:Math.random()<0.5?"spark":"cube",c:i,x:e+(Math.random()-0.5)*n,y:t,vx:(Math.random()-0.5)*120,vy:-120-Math.random()*160,g:380,rot:Math.random()*zn,vr:(Math.random()-0.5)*10,s0:10+Math.random()*10,s1:6,a:1,life:1.2+Math.random()*0.8})}}function eh(e,t,n){let i=e<0.5?2*e*e:1-Math.pow(-2*e+2,2)/2;return{x:t.x+(n.x-t.x)*e,y:t.y+(n.y-t.y)*i-Math.sin(e*Math.PI)*40,rot:-zn*e}}var zn,Rp=(e)=>{return 1+2.9*Math.pow(e-1,3)+1.9*Math.pow(e-1,2)};var co=At(()=>{zn=Math.PI*2});function nh(e){let t=e.parentElement,n=rt("div","mx-bg","<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>"),i=rt("div","mx-view"),r=rt("div","mx-rig"),a=rt("div","mx-cab"),o=rt("div","mx-jars l"),s=rt("div","mx-jars r");r.append(o,s,a),i.append(r),t.prepend(n,i),a.innerHTML=`
    <div class="mx-rail l"></div><div class="mx-rail r"></div>
    <div class="mx-box score"><b>SCORE</b><output data-k="score">000000</output></div>
    <div class="mx-box level"><b>LEVEL</b><output data-k="level">00</output></div>
    <div class="mx-box next"><b>NEXT</b></div>
    <div class="mx-stats"><span>TOP <output data-k="top"></output></span><span>SPEED <output data-k="speed"></output></span><span>VIRUS <output data-k="virus"></output></span><span>TIME <output data-k="time"></output></span></div>
    <div class="mx-bezel"></div><div class="mx-board">${"<i></i>".repeat(128)}</div>`;let l=rt("div","mx-rows"),c=rt("div","mx-cols");for(let M=0;M<16;M++)l.append(rt("i","",String(16-M)));for(let M=0;M<8;M++)c.append(rt("i","",String(M+1)));a.append(l,c,e),e.className="mx-canvas",e.removeAttribute("style");let h=rt("div","mx-ov"),d=rt("div","mx-pops"),u=rt("div","mx-btns"),m=rt("div","mx-legend");a.append(h,d,u,m);let v=rt("div","mx-hud",`<div class="hs sc"><b>SCORE</b><output data-k="score"></output></div><div class="hs lv"><b>LEVEL</b><output data-k="level"></output></div>
    <div class="hs vx"><b>VIRUS</b><output data-k="virus"></output></div><div class="hs sp"><b>SPEED</b><output data-k="speed"></output></div><div class="hs nx"><b>NEXT</b><canvas width="64" height="32"></canvas></div>`);t.append(v);let g=v.querySelector("canvas"),p=g.getContext("2d"),_={};for(let M of[...a.querySelectorAll("[data-k]"),...v.querySelectorAll("[data-k]")])(_[M.dataset.k]||=[]).push(M);let x={},f=(M,y)=>{if(x[M]!==y){x[M]=y;for(let E of _[M])if(E.textContent=y,M==="score")E.dataset.long=y.length>6?1:0}},T=[],N=hn.map((M)=>{let y=document.createElement("canvas");y.width=y.height=64,T.push(y);let E=rt("span","mx-leg");return E.append(y,rt("em","",M.name),rt("output","","")),m.append(E),E.lastChild}),I=null,O=(M,y,E,U,L,S)=>{let R=I.at.man.anims[y],F=R.frames.length,X=R.frames[Math.floor(E*R.fps)%F],G=I.at.man.frame,H=I.at.fit[y];if(H)S*=H.k,U-=H.ox*S,L-=H.oy*S;M.drawImage(I.at.bitmaps[R.atlas],X[0],X[1],G,G,U-S/2,L-S/2,S,S)},$="",z=(M)=>{let y=M.next.c1+","+M.next.c2+(I?"a":"");if(!I||y===$)return;$=y,p.clearRect(0,0,64,32),O(p,`tile.${hn[M.next.c1].key}.plain`,0,16,16,36),O(p,`tile.${hn[M.next.c2].key}.plain`,0,48,16,36)};function Y(M){I={at:M},$="",T.forEach((y,E)=>O(y.getContext("2d"),`tile.${hn[E].key}.plain`,0,32,32,64))}let Z=null;for(let M of["ArrowLeft","ArrowRight","KeyX","ArrowDown"]){let y=rt("button","mx-btn",`<svg viewBox="0 0 48 48" aria-hidden="true">${Pp[M]}</svg>`);y.type="button",y.tabIndex=-1,y.dataset.key=M,y.setAttribute("aria-label",{ArrowLeft:"Move left",ArrowRight:"Move right",KeyX:"Rotate",ArrowDown:"Drop"}[M]);let E=!1,U=()=>{if(E)E=!1,y.classList.remove("on"),Z?.release(M)};y.addEventListener("pointerdown",(L)=>{if(L.preventDefault(),E)return;E=!0,y.classList.add("on"),Z?.press(M)});for(let L of["pointerup","pointercancel","pointerleave"])y.addEventListener(L,U);y.addEventListener("contextmenu",(L)=>L.preventDefault()),u.append(y)}let W=Promise.resolve(),te=(...M)=>{for(let y of M)W=W.then(()=>{return Z?.press(y),new Promise((E)=>setTimeout(()=>{Z?.release(y),setTimeout(E,40)},60))})},q=null,ne="";h.addEventListener("pointerdown",(M)=>{let y=M.target.closest("[data-act]");if(!y||!q)return;M.preventDefault();let[E,U]=y.dataset.act.split(":"),L=q.cursor,S=+U;if(E==="start")te("Enter");else if(E==="row")te(...Array(Math.abs(S-L)).fill(S>L?"ArrowDown":"ArrowUp"));else{let R=[...S===L?[]:Array(Math.abs(S-L)).fill(S>L?"ArrowDown":"ArrowUp"),E==="inc"?"ArrowRight":"ArrowLeft"];te(...R)}});function re(M,y){let E=M.frame>>5&1,U=Math.floor(M.stageFrames/Yn),L="",S="";if(!y)L="blur",S="<h2>CLICK TO PLAY</h2><p>ARROWS MOVE &middot; &uarr; / Z / X / SPACE ROTATE &middot; ENTER PAUSE</p>";else if(M.phase==="title")L="title",S=`<h1><span>PILL</span><span>PANIC</span></h1><p class="pulse" data-act="start">PRESS START</p><small>TOP ${String(M.top).padStart(7,"0")}</small>`;else if(M.phase==="options"){L="options";let F=[String(M.startLevel).padStart(2,"0"),th[M.speed],Ip[M.music]];S="<h2>GAME SETUP</h2><ul>"+["VIRUS LEVEL","SPEED","MUSIC"].map((G,H)=>`<li class="${M.cursor===H?"hot":""}" data-act="row:${H}"><span>${G}</span><b data-act="dec:${H}">&lsaquo;</b><output>${F[H]}</output><b data-act="inc:${H}">&rsaquo;</b></li>`).join("")+'</ul><button class="go" data-act="start" tabindex="-1">START</button><small>&uarr;&darr; SELECT &middot; &larr;&rarr; CHANGE &middot; ENTER START &middot; Z BACK</small>'}else if(M.paused)L="pause",S='<h2>PAUSED</h2><p class="pulse" data-act="start">ENTER TO RESUME</p>';else if(M.phase==="win"||M.phase==="stageclear")L="clear",S=`<h2>STAGE CLEAR!</h2><p>LEVEL ${String(M.level).padStart(2,"0")} &middot; ${String(U/60|0).padStart(2,"0")}:${String(U%60).padStart(2,"0")}</p>`+(M.phase==="stageclear"?'<p class="pulse" data-act="start">PRESS START</p>':"");else if(M.phase==="gameover"&&M.over)L="over",S='<h2>GAME OVER</h2><p class="pulse" data-act="start">PRESS START</p>';let R=L+"|"+S;if(R!==ne)ne=R,h.dataset.phase=L,h.innerHTML=S;return E}function ae(M,y){q=M;let E=Math.floor(M.stageFrames/Yn),U=M.screen==="play";f("score",String(M.score).padStart(6,"0")),f("level",String(M.level).padStart(2,"0")),f("top",String(Math.max(M.top,M.score)).padStart(7,"0")),f("speed",th[M.speed]),f("virus",String(M.virusLeft).padStart(2,"0")),f("time",String(E/60|0).padStart(2,"0")+":"+String(E%60).padStart(2,"0"));for(let L=0;L<3;L++){let S=U?String(M.colorLeft[L]):"";if(N[L].textContent!==S)N[L].textContent=S}z(M),re(M,y)}function oe(M,y,E,U="",L){let S=rt("div","mx-pp "+U,M);if(S.style.left=y+"px",S.style.top=E+"px",L)S.style.setProperty("--pc",L);d.append(S),S.addEventListener("animationend",()=>S.remove())}let fe=[];[[o,[0,1,2]],[s,[2,0,1]]].forEach(([M,y])=>y.forEach((E,U)=>{let L=rt("div","mx-jar"),S=document.createElement("canvas");S.width=S.height=120,L.append(rt("i","cap"),S,rt("i","base")),M.append(L),fe.push({ctx:S.getContext("2d"),k:E,seed:U*1.7+E,bub:Array.from({length:5},(R,F)=>({x:20+F*18,y:F*22,v:12+F*4}))})}));let se=0;function ue(M){if(!I||r.dataset.jars!=="1"||M-se<33)return;se=M;let y=M/1000;for(let E of fe){let U=E.ctx;U.clearRect(0,0,120,120);let L=Bi("idle",y,E.seed),S=(y*0.5+E.seed)%3<1,R=`virus.${hn[E.k].key}.${L.blink?"blink":S?"look_"+"lr"[(E.seed|0)&1]:"idle"}`;U.save(),U.translate(60+Math.sin(y*0.8+E.seed)*8,60+Math.sin(y*1.3+E.seed)*8+L.dy*48),U.rotate(Math.sin(y+E.seed)*0.12+L.rot),U.scale(L.sx,L.sy),O(U,R,L.blink?L.bt:y,0,0,96),U.restore(),U.fillStyle="rgba(255,255,255,.55)";for(let F of E.bub){if(F.y-=F.v/30,F.y<-4)F.y=124;U.beginPath(),U.arc(F.x+Math.sin(y*2+F.y*0.05)*3,F.y,2.2,0,7),U.fill()}}}let ge=[],xe=document.documentElement,me=1,ie="",D=null,w=(M)=>{if(M===(h.parentNode===a))return;if(M)a.insertBefore(h,d),a.insertBefore(u,m);else t.append(u,h)};function C(){let{clientWidth:M,clientHeight:y}=t;if(!M||!y)return;let E=y-fn;ie=Cr(M,y);let U=ie==="full",L=(R)=>Math.round(R)+"px";D=el(),xe.dataset.touch=D?"1":"0",w(U);let S;if(U){me=Math.min(M/si,E/zi);let R=(M/me-si)/2,F=(M-si*me)/2,X=(E-zi*me)/2;Object.assign(i.style,{left:"0",top:"0",width:M+"px",height:y+"px"}),r.style.transform=`translate(${F}px, ${X}px) scale(${me})`,r.dataset.jars=R>=150?"1":"0",Vn.x=410,Vn.y=74,S=[F+Ht*me,X+Ct*me,384*me,768*me]}else{let R=Cp[ie],[F,X,G,H]=R.crop,B=E-(D?R.btn:0),ee=R.side+R.gap,he=Math.min((M-ee)/G,B/H),ve=Math.min(M/G,(B-R.top-R.gap)/H),ce=he>=ve,Ee=ce&&Ir(M);me=Math.max(0.05,Ee?Math.min((M-2*ee)/G,B/H):ce?he:ve);let ye=Math.round(G*me),Ce=Math.round(H*me),Se=ce?R.side:Math.max(ye,Math.min(M,220)),je=Ee?ye+2*ee:ce?ye+ee:Se,Xe=ce?Ce:Ce+R.gap+R.top,gt=Math.round((M-je)/2),Te=Math.round((B-Xe)/2),Je=Ee?gt+ee:ce?gt:gt+Math.round((je-ye)/2),ut=ce?Te:Te+R.top+R.gap;Object.assign(i.style,{left:L(Je),top:L(ut),width:ye+"px",height:Ce+"px"}),r.style.transform=`translate(${-F*me}px, ${-X*me}px) scale(${me})`,r.dataset.jars="0",v.style.gridTemplateColumns=Ee?`${R.side}px ${ye+2*R.gap}px ${R.side}px`:"",Object.assign(v.style,Ee?{left:L(gt),top:L(ut),width:je+"px",height:Ce+"px"}:ce?{left:L(Je+ye+R.gap),top:L(ut),width:R.side+"px",height:Ce+"px"}:{left:L(gt),top:L(Te),width:Se+"px",height:R.top+"px"}),xe.dataset.hud=Ee?"split":ce?"side":"top",xe.style.setProperty("--btn",R.btn+"px"),Vn.x=Ht+192,Vn.y=Ct-50,S=[Je+(Ht-F)*me,ut+(Ct-X)*me,384*me,768*me]}$i(ie,S);for(let R of ge)R(me)}let V=new ResizeObserver(C);V.observe(t),window.addEventListener("resize",C);let b=null;try{b=matchMedia("(pointer: coarse)"),b.addEventListener("change",C)}catch(M){b=null}return C(),{cab:a,update:ae,popup:oe,tickJars:ue,attachAtlas:Y,bindInput(M){Z=M},get scale(){return me},get full(){return ie==="full"},onFit(M){ge.push(M),M(me)},destroy(){V.disconnect(),window.removeEventListener("resize",C),b?.removeEventListener("change",C),n.remove(),i.remove(),v.remove(),h.remove(),u.remove();for(let M of["hud","touch"])delete xe.dataset[M];xe.style.removeProperty("--btn")}}}var si=500,zi=1120,Et=48,Ht=76,Ct=168,Vn,Cp,th,Ip,rt=(e,t,n)=>{let i=document.createElement(e);if(t)i.className=t;if(n!=null)i.innerHTML=n;return i},Pp;var ih=At(()=>{Cn();oo();co();Ji();Vn={x:410,y:74},Cp={compact:{crop:[Ht-6,Ct-6,396,780],side:78,top:46,btn:44,gap:6},medium:{crop:[Ht-6,Ct-6,396,780],side:120,top:68,btn:52,gap:10}},th=["LOW","MED","HI"],Ip=["FEVER","CHILL","OFF"],Pp={ArrowLeft:'<path d="M30 8 12 24l18 16z"/>',ArrowRight:'<path d="M18 8l18 16-18 16z"/>',KeyX:'<path d="M38 22a14 14 0 0 0-24-8l-4 4V8M10 26a14 14 0 0 0 24 8l4-4v10" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',ArrowDown:'<path d="M20 6h8v18h9L24 40 11 24h9z"/>'}});var ah={};Vo(ah,{createRenderer:()=>Np});function Np(e){let t=new Ds({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0);let n=nh(e),i=new Ns,r=new da(0,si,0,-zi,1,1000);r.position.z=500,n.onFit((b)=>{let M=Math.min(window.devicePixelRatio||1,2,4096/(Math.max(si,zi)*b));t.setPixelRatio(1),t.setSize(Math.round(si*b*M),Math.round(zi*b*M),!1)});let a=null,o=!1,s=[];Yc().then((b)=>{if(o)return;let M=Zc(b),y=b.bitmaps.map(Qc),E=Jc();s.push(E,...y),a={anims:M,at:b,halo:[new Fi(i,E,160,!0,0),new Fi(i,E,200,!0,3)],norm:y.map((U,L)=>new Fi(i,U,700,!1,1+L*0.1)),add:y.map((U,L)=>new Fi(i,U,320,!0,2+L*0.1))},n.attachAtlas(b),oe.atlasReady=!0}).catch((b)=>{console.error("modern skin: atlas load failed",b)});let l=(b,M,y,E,U,L=0,S=null,R=!1,F=1,X=1)=>{let G=a.anims[b];if(!G)return;let H=a.at.fit[b];if(H)U*=H.k,y-=H.ox*U*F,E-=H.oy*U*X;(R?a.add:a.norm)[G.atlas].add($c(G,M),y,E,U*F,U*X,L,S?S[0]:1,S?S[1]:1,S?S[2]:1,S?S[3]:1)},c=(b,M,y,E,U,L)=>a.halo[b?1:0].add(Lp,M,y,E,E,0,kt[U][0],kt[U][1],kt[U][2],L),h=(b)=>a.anims[b]?.dur||0.4,d=hn.map((b)=>b.key),u=(b)=>"fx.cube."+d[b%3],m=new lo(200),v=new Uint8Array(128).fill(an),g=new Float64Array(128),p=new Float64Array(128).fill(-9),_=new Float64Array(128).fill(-9),x=new Float64Array(128).fill(-9),f=[],T=[],N=[{x:0,y:0,on:!1},{x:0,y:0,on:!1}],I=!1,O=!1,$=0,z=0,Y=0,Z="",W=performance.now(),te={x:Ht+4*Et,y:Ct+8*Et},q=-9,ne=!1,re=0,ae=[],oe=window.__modernStats={n:0,avg:0,max:0,last:0,atlasReady:!1};function fe(b){for(let M of b)if(M==="land")I=!0,O=!1,$=0,z=0;else if(M==="fall"){if(O)$++,O=!1,z=0}else if(M==="clear"){if(O=!0,z++,$>0&&z===1)ae.push({chain:$+1});if(z===2)ae.push({combo:!0})}else if(M==="stageclear")ae.push({party:!0})}let se=(b,M)=>{if(!M)return null;let y=M.x-(b&7),E=M.y-(b>>3);if(Math.abs(y)<0.8&&Math.abs(E)<0.8)return null;return Math.abs(y)>=Math.abs(E)?y>0?"look_r":"look_l":E>0?"look_d":"look_u"};function ue(b,M){let y=b.field,E=b.phase==="gameover",U=[];for(let L=0;L<128;L++){let S=v[L],R=y[L];if(S===R)continue;let F=vr(S),X=R!==an&&!vr(R);if(F&&X){if(U.push(L),f.push({i:L,k:S&3,virus:(S&240)===pt,t0:M,burst:!1}),(S&240)!==pt)m.flash(un(L&7),dn(L>>3),S&3),m.lift(un(L&7),dn(L>>3),S&3)}else if(F&&R===an&&E)T.push({t:M+(L>>3)*45+(L&7)*6,i:L,k:S&3,virus:(S&240)===pt});else if(!F&&vr(R)){if(b.phase==="intro"&&(R&240)===pt)g[L]=M;if(I&&(R&240)!==pt){_[L]=M,m.flash(un(L&7),dn(L>>3),R&3);for(let G=0;G<128;G++)if((y[G]&240)===pt&&Math.abs((G&7)-(L&7))<=2&&Math.abs((G>>3)-(L>>3))<=2)p[G]=M}}v[L]=R}if(I)I=!1;return U}function ge(b,M,y){let E=M/1000,U=b.phase==="gameover",L=b.field;if(M>re){re=M+700+Math.random()*700;let S=Math.random()*128|0;if(vr(L[S])&&(L[S]&240)!==pt)x[S]=M}for(let S=0;S<128;S++){let R=L[S];if(!vr(R))continue;let F=un(S&7),X=dn(S>>3),G=R&3,H=d[G];if((R&240)===pt){let B="idle",ee=E,he=M-p[S],ve=M-g[S];if(ve<400)B="spawn",ee=ve/1000;else if(he<700)B="startled",ee=he/1000;else if(U)B="laugh",ee=E;let ce=Bi(B,ee,S*0.37),Ee="idle",ye=E+S*0.37;if(B==="startled")Ee="startled",ye=ee;else if(B==="laugh")Ee="laugh";else if(B==="idle"){let Ce=se(S,y);if(ce.blink)Ee="blink",ye=ce.bt;else if(Ce)Ee=Ce}l(`virus.${H}.${Ee}`,ye,F+ce.dx*Et,X+ce.dy*Et,Et*rh,ce.rot,[1,1,1,ce.alpha],!1,ce.sx,ce.sy)}else{let B=M-_[S],ee=M-x[S];if(B<400)l(`tile.${H}.lock`,B/1000,F,X,En);else if(ee<500)l(`tile.${H}.shine`,ee/1000,F,X,En);else l(`tile.${H}.plain`,0,F,X,En)}}}function xe(b){for(let M=f.length-1;M>=0;M--){let y=f[M],E=(b-y.t0)/1000,U=un(y.i&7),L=dn(y.i>>3),S=d[y.k];if(y.virus){if(!y.burst)y.burst=!0,m.burst(U,L,y.k);let R=Math.max(0.45,h(`virus.${S}.pop`));if(E>=R){f.splice(M,1);continue}let F=Bi("pop",E,0);l(`virus.${S}.pop`,E,U,L,Et*rh,F.rot,[1,1,1,F.alpha],!1,F.sx,F.sy)}else{if(E>=0.46){f.splice(M,1),m.shatter(U,L,y.k,7);continue}let R=E/0.46,F=Math.sin(R*Math.PI),X=1+0.12*F;c(!1,U,L,Et*(2.4+0.9*F),y.k,0.7+0.3*F),c(!1,U,L,Et*1.5,y.k,0.9),l(`tile.${S}.plain`,0,U,L,En*X,0,[1+0.05*F,1+0.05*F,1+0.05*F,1]),l(`tile.${S}.plain`,0,U,L,En*(X+0.08),0,[kt[y.k][0],kt[y.k][1],kt[y.k][2],0.4*F],!0)}}for(let M=T.length-1;M>=0;M--)if(b>=T[M].t){let y=T.splice(M,1)[0];if(y.virus)m.burst(un(y.i&7),dn(y.i>>3),y.k);else m.shatter(un(y.i&7),dn(y.i>>3),y.k,5)}}function me(b){let M={...b.pill},y={pill:M,field:b.field};for(;;)if(M.y--,M.y<0||!jt(y)){M.y++;break}return Rn(M)}function ie(b,M,y){let E=1-Math.exp(-y*30),U=b.phase==="play"&&!b.paused,L=U&&b.na===0,S=U&&b.na===5&&b.throwFrame>0,R=M/1000,F=R%Dp<0.16?"face_blink":"face";if(L){let B=Rn(b.pill),ee=me(b);for(let he=0;he<2;he++){let ve=ee[he];if(!B.some((Ee)=>Ee.i===ve.i))l(`tile.${d[ve.c]}.plain`,0,un(ve.i&7),dn(ve.i>>3),En,0,[0.85,0.85,0.85,0.3])}for(let he=0;he<2;he++){let ve=B[he],ce=un(ve.i&7),Ee=dn(ve.i>>3),ye=N[he];if(!ye.on)ye.x=ce,ye.y=Ee,ye.on=!0;else ye.x+=(ce-ye.x)*E,ye.y+=(Ee-ye.y)*E;l(`tile.${d[ve.c]}.${F}`,0,ye.x,ye.y,En)}}else N[0].on=N[1].on=!1;let X=(b.phase==="play"||b.phase==="intro")&&!S&&b.screen==="play"&&n.full;if(ne&&!S)q=M;ne=S;let G=Math.min(1,(M-q)/260),H=0.8*(G<1?1-Math.pow(1-G,3)*Math.cos(G*9):1);for(let B=0;B<2;B++){let ee=B?b.next.c2:b.next.c1,he=d[ee];if(X)l(`tile.${he}.plain`,0,Vn.x+(B?0.55:-0.55)*Et,Vn.y+Math.sin(M/600+B)*1.5,En*H);if(S){let ve=Math.min(1,b.throwFrame/Zi),ce=eh(ve,Vn,Up),Ee=0.55*Et*(0.8+0.2*ve),ye=ce.rot,Ce=En*(0.8+0.2*ve);l(`tile.${he}.face`,0,ce.x+(B?1:-1)*Math.cos(ye)*Ee,ce.y+(B?1:-1)*Math.sin(ye)*Ee,Ce,0)}}}function D(b,M){let y=b.phase,E=M/1000,U=y==="title",L=y==="options",S=y==="win"||y==="stageclear",R=y==="gameover"&&b.over;if(!(U||L||S||R)||b.paused)return;for(let F=0;F<3;F++){let X=S?"dance":R?"laugh":"idle",G=Bi(X,E,F*2.1),H=L?96:U?118:140,B=U?Ct+390:L?Ct+78:Ct+120,ee=Ht+64+128*F,he=S?"dance":R?"laugh":G.blink||U&&(E*0.7+F)%4<0.2?"blink":"idle";l(`virus.${d[F]}.${he}`,he==="blink"?G.bt:E+F,ee+G.dx*H+(U?Math.sin(E*0.9+F*2)*14:0),B+G.dy*H+(U?Math.sin(E*1.4+F)*10:0),H,G.rot,null,!1,G.sx,G.sy)}if(S&&Math.random()<0.4)m.confetti(Ht+192,Ct+40,380)}function w(){for(let b of m.items){let M=m.size(b),y=Math.max(0,m.alpha(b)),E=b.age/b.life;if(b.tex==="glow")c(!0,b.x,b.y,M,b.c,y);else if(b.tex==="spark")l("fx.sparkle",E*h("fx.sparkle"),b.x,b.y,M*1.6,b.rot,[kt[b.c][0],kt[b.c][1],kt[b.c][2],y],!0);else if(b.tex==="cube")l(u(b.c),0,b.x,b.y,M*1.5,b.rot,[1,1,1,y]);else l("fx.puff",E*h("fx.puff"),b.x,b.y,M*1.4,b.rot,[kt[b.c][0]*0.5+0.5,kt[b.c][1]*0.5+0.5,kt[b.c][2]*0.5+0.5,y])}}function C(b,M){let y=performance.now(),E=y,U=Math.min(0.05,(E-W)/1000);if(W=E,n.update(b,M),n.tickJars(E),!a)return;let L=ue(b,E);if(L.length){let X=0,G=0;for(let H of L)X+=un(H&7),G+=dn(H>>3);te={x:X/L.length,y:G/L.length}}let S=b.score-Y;if(Y=b.score,S>0)n.popup("+"+S,te.x,te.y-10);for(let X of ae.splice(0))if(X.chain)n.popup("CHAIN x"+X.chain,te.x,te.y-52,"chain",hn[X.chain%3].glow);else if(X.combo)n.popup("COMBO!",te.x,te.y-52,"chain","#ffe27a");if(b.phase!==Z){if(b.phase==="gameover")for(let X=0;X<6;X++)m.add({tex:"glow",c:3,x:Ht+192,y:Ct+384,s0:100,s1:460,a:0.35,life:0.7});Z=b.phase}let R=null;if(b.phase==="play"&&b.na===0){let X=Rn(b.pill);R={x:((X[0].i&7)+(X[1].i&7))/2,y:((X[0].i>>3)+(X[1].i>>3))/2}}for(let X of[...a.halo,...a.norm,...a.add])X.begin();m.update(U),ge(b,E,R),xe(E),ie(b,E,U),D(b,E),w();for(let X of[...a.halo,...a.norm,...a.add])X.end();t.render(i,r);let F=performance.now()-y;if(oe.n++,oe.last=F,oe.avg+=(F-oe.avg)*0.05,oe.n>30&&F>oe.max)oe.max=F}function V(){if(o=!0,n.destroy(),a)for(let b of[...a.halo,...a.norm,...a.add])i.remove(b.mesh),b.mesh.geometry.dispose(),b.mesh.material.dispose(),b.mesh.dispose();for(let b of s)b.dispose();t.dispose(),t.forceContextLoss(),a=null}return{draw:C,events:fe,bindInput:n.bindInput,stats:oe,destroy:V}}var un=(e)=>Ht+(e+0.5)*Et,dn=(e)=>Ct+(e+0.5)*Et,vr=(e)=>e!==an&&(e&240)!==176&&(e&240)!==240,Up,En,rh=1.05,kt,Lp,Dp=3.4;var sh=At(()=>{so();Cn();oo();Kc();co();ih();Up={x:Ht+4*Et,y:Ct+0.5*Et},En=Et/0.88,kt=hn.map((e)=>[1,3,5].map((t)=>parseInt(e.glow.slice(t,t+2),16)/255)).concat([[1,1,1]]),Lp=[0,0,1,1]});var Q,oi="ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Monaco, 'Cascadia Mono', 'Roboto Mono', 'Courier New', monospace",Ot,oh,We=460,st=272,tt=(e,t)=>String(e).padStart(t,"0"),ho=(e)=>"ABCDEFGH"[e&7]+"-"+tt((e>>3)+1,2),He=(e,t)=>{let n=parseInt(e.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${t})`},lh,Vi=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return!1}},li,va;var ci=At(()=>{Q={bg:"#02161e",card:"#151a1c",fg:"#eaebed",muted:"#a0a8ae",faint:"#91989e",border:"#1f2e30",accent:"#ff6268",ok:"#4ade80",warn:"#fbbf24",danger:"#ff635d",info:"#4fc1ff"},Ot=[Q.warn,Q.danger,Q.info],oh=["ALPHA","BRAVO","CHARLIE"],lh=Ot.map((e)=>He(e,0.3)),li=["LOW","MED","HI"],va=["FEVER","CHILL","OFF"]});function hh(e,t){let n=(o,s,l,c,h=8,d="left",u=!1)=>{e.font=`${u?"bold ":""}${h}px ${oi}`,e.textAlign=d,e.textBaseline="top",e.fillStyle=c,e.fillText(o,s,l)},i=(o,s,l,c,h,d,u,m=6)=>{e.save(),e.shadowColor=c,e.shadowBlur=m*t(),n(o,s,l,c,h,d,u),e.restore()};return{txt:n,glow:i,glitch:(o,s,l,c,h,d,u)=>{let m=(v)=>(Math.random()-0.5)*v*u;if(u>0.05)e.globalAlpha=0.7,n(o,s+m(8)-1.5,l+m(2),"#ff0044",h,d,!0),n(o,s+m(8)+1.5,l+m(2),"#00e5ff",h,d,!0),e.globalAlpha=1;if(i(o,s+m(3),l,c,h,d,!0,8),u>0.3&&Math.random()<u)e.fillStyle=He(c,0.9),e.fillRect(s-h*o.length*0.3,l+en(0,h),h*o.length*0.6,1+(Math.random()*2|0))},noise:(o,s,l,c,h,d="#c8f7ff")=>{e.fillStyle=d;let u=l*c*h/3|0;for(let m=0;m<u;m++)e.globalAlpha=en(0.2,0.9),e.fillRect(o+Math.random()*l,s+Math.random()*c,en(1,3),1);e.globalAlpha=1}}}function uh(e,t,n=260){let i=[];return{burst(r,a,o,s,l=60){for(let c=0;c<s&&i.length<n;c++){let h=Math.random()*6.283,d=en(l*0.3,l);i.push({x:r,y:a,vx:Math.cos(h)*d,vy:Math.sin(h)*d,t0:performance.now(),life:en(350,700),ch:xa[Math.random()*xa.length|0],col:o})}},draw(r,a){for(let o=i.length-1;o>=0;o--){let s=i[o],l=r-s.t0;if(l>s.life){i.splice(o,1);continue}s.x+=s.vx*a,s.y+=s.vy*a,s.vx*=0.97,s.vy*=0.97,e.globalAlpha=1-l/s.life,t.txt(s.ch,s.x,s.y,s.col,7,"center")}e.globalAlpha=1},count:()=>i.length}}var xa="01#%@$&?/\\|<>=+*",en=(e,t)=>e+Math.random()*(t-e),hi=(e,t,n,i)=>e.slice(0,Math.max(0,(n-t)/1000*i|0)),ch=(e,t)=>{let n="";for(let i=0;i<e.length;i++)n+=e[i]===" "||i<e.length*t?e[i]:xa[Math.random()*xa.length|0];return n};var ya=At(()=>{ci()});function dh(){return Op.map((e,t)=>e.map((n)=>{let i=document.createElement("canvas");i.width=i.height=8;let r=i.getContext("2d");return r.fillStyle=Ot[t],n.forEach((a,o)=>{for(let s=0;s<8;s++)if(a[s]==="#")r.fillRect(s,o,1,1)}),i}))}function tn(e,t,n,i,r,a,o=1){let s=r===qn,l=r===jn,c=r===ji,h=r===Xo,d=t+(l?0:1),u=n+(h?0:1),m=t+i-(s?0:1),v=n+i-(c?0:1);e.globalAlpha=o,e.fillStyle=lh[a],e.fillRect(d,u,m-d,v-u),e.fillStyle=Ot[a];let g=l?d:d+3,p=s?m:m-3,_=h?u:u+3,x=c?v:v-3;if(e.fillRect(g,_,p-g,x-_),!h)e.fillRect(d,u,m-d,1);if(!c)e.fillRect(d,v-1,m-d,1);if(!l)e.fillRect(d,u,1,v-u);if(!s)e.fillRect(m-1,u,1,v-u);e.globalAlpha=1}var Op,Fp,ui=(e,t,n)=>Fp[(e/(210+t*40)+n*0.37|0)&3];var Ma=At(()=>{Cn();ci();Op=[[[".#....#.","..#..#..",".######.","##.##.##","########",".######.","#.#..#.#",".#....#."],["#......#",".#....#.",".######.","##.##.##","########",".######.",".#.##.#.","#......#"],["..#..#..",".#....#.",".######.","##.##.##","########",".######.","..#..#..",".#....#."]],[[".######.","########","##.##.##","##.##.##","########",".##..##.",".#.##.#.","..#..#.."],[".######.","########","########","##.##.##","########",".##..##.","..####..",".#.##.#."],[".######.","########","##.##.##","##.##.##","########","#.#..#.#",".#.##.#.","..#..#.."]],[["#..##..#",".#.##.#.","..####..",".##..##.","########","#.####.#","#.#..#.#","..#..#.."],[".#.##.#.","#.#..#.#","..####..",".##..##.","########",".#.##.#.","#.#..#.#",".#....#."],["#..##..#",".#.##.#.","..####..",".##..##.","########","#.####.#",".#.##.#.","#......#"]]],Fp=[0,1,0,2]});function mh(e,t){let{g:n,k:i}=e;if(n.globalAlpha=t>Sa-220?Math.max(0,(Sa-t)/220):1,n.fillStyle=Q.bg,n.fillRect(0,0,We,st),ph.forEach(([r,a,o],s)=>{let l=s*190;if(t<l)return;let c=hi(r,l,t,110);if(o)c+="  ["+"#".repeat(Math.min(10,(t-l)/90|0)).padEnd(10,".")+"]";i.txt(c,40,40+s*17,a,9)}),uo(t,220))i.txt("█",40,40+Math.min(ph.length,1+Math.floor(t/190))*17,Q.accent,9);n.globalAlpha=1}function fh(e,t,n,i){let{g:r,k:a}=e,o=n-i,l=Vi()?0:(n/1900|0)%3===0&&n%1900<260?0.9:0.08;a.glitch("PILL PANIC",We/2,52,Q.accent,40,"center",l),a.txt(hi("// VIRAL CONTAINMENT TERMINAL // OPERATION ANTIVIRAL",i,n,70),We/2,104,Q.muted,9,"center");for(let c=0;c<3;c++){let h=(n/40+c*150)%(We+60)-30,d=146+Math.sin(n/300+c*2)*5;r.imageSmoothingEnabled=!1,r.drawImage(e.sprites[c][ui(n,c,c)],h,d,20,20);let u=0.5+0.5*Math.sin(n/200+c);r.strokeStyle=He(Ot[c],u),r.strokeRect(h-4.5,d-4.5,29,29)}if(o>400&&uo(n))a.glow("PRESS ENTER TO BEGIN BRIEFING",We/2,200,Q.fg,10,"center",!0,4);a.txt("TOP SCORE "+tt(t.top,7),We/2,228,Q.info,9,"center")}function gh(e,t,n,i){let{g:r,k:a}=e,l=["> MISSION BRIEFING // OPERATION ANTIVIRAL","> THREAT: HOSTILE VIRAL AGENTS IN SECTOR. NEUTRALIZE ALL.","> CONFIGURE DEPLOYMENT PARAMETERS:",...[["VIRUS LEVEL",tt(t.startLevel,2)],["TEMPO (SPEED)",li[t.speed]],["AUDIO (MUSIC)",va[t.music]]].map((g,p)=>`${t.cursor===p?">":" "} ${g[0].padEnd(15,".")} [ ${g[1]} ]`),`> EST. HOSTILES: ${(Math.min(t.startLevel,20)+1)*4}   SECTOR ${tt(t.startLevel,2)}`,"> UP/DOWN SELECT   LEFT/RIGHT ADJUST   ENTER DEPLOY   Z ABORT"],c=Math.max(0,(n-i)/1000*160|0),h=40,d=44;l.forEach((g,p)=>{if(c<=0)return;let _=g.slice(0,c);c-=g.length+8;let x=44+p*18,f=p>=3&&p<6,T=f&&t.cursor===p-3,N=T?Q.fg:f?Q.muted:p===0?Q.accent:p>=7?Q.faint:Q.info;if(T)r.fillStyle=He(Q.accent,0.12+0.05*Math.sin(n/150)),r.fillRect(34,x-3,We-68,15);if(T)a.glow(_,40,x,N,10,"left",!0,3);else a.txt(_,40,x,N,10);r.font=`10px ${oi}`,h=40+r.measureText(_).width,d=x});let u=c>0||(n-i)/1000*160>l.join("").length+l.length*8,m=u?44+(3+t.cursor)*18:d,v=h;if(u)r.font=`10px ${oi}`,v=40+r.measureText(l[3+t.cursor]).width;if(uo(n,420))r.fillStyle=Q.accent,r.fillRect(v,m,6,10)}var Sa=1500,ph,uo=(e,t=500)=>(e/t|0)&1;var _h=At(()=>{ci();ya();Ma();ph=[["CARNIVORE TACTICAL TERMINAL v1.0",Q.fg],["MEMORY CHECK ............ OK",Q.ok],["UPLINK .................. ESTABLISHED",Q.ok],["LOADING VIRAL SIGNATURES",Q.info,!0],["HOSTILE CLASSES .......... 3",Q.warn],["OPERATOR AUTH ........... GRANTED",Q.ok],["> PRESS ANY KEY",Q.accent]]});function mo(e,t,n,i,r,a,o=6){e.strokeStyle=a,e.beginPath(),e.moveTo(t,n+o),e.lineTo(t,n),e.lineTo(t+o,n),e.moveTo(t+i-o,n),e.lineTo(t+i,n),e.lineTo(t+i,n+o),e.moveTo(t,n+r-o),e.lineTo(t,n+r),e.lineTo(t+o,n+r),e.moveTo(t+i-o,n+r),e.lineTo(t+i,n+r),e.lineTo(t+i,n+r-o),e.stroke()}function vh(e){e.fillStyle=Q.bg,e.fillRect(0,0,We,st),e.strokeStyle=He(Q.ok,0.045),e.lineWidth=0.5,e.beginPath();for(let t=0;t<=We;t+=20)e.moveTo(t,0),e.lineTo(t,st);for(let t=0;t<=st;t+=20)e.moveTo(0,t),e.lineTo(We,t);e.stroke(),e.lineWidth=1,e.fillStyle=He(Q.card,0.8),e.fillRect(0,0,We,18),e.fillStyle=Q.border,e.fillRect(0,18,We,1),mo(e,2.5,2.5,We-5,st-5,He(Q.accent,0.5),10)}function fo(e,t){let n=8*Me,i=16*Me;e.fillStyle="#010c11",e.fillRect(Ye,Ze,n,i),e.strokeStyle=He(Q.ok,0.1),e.beginPath();for(let r=1;r<8;r++)e.moveTo(Ye+r*Me+0.5,Ze),e.lineTo(Ye+r*Me+0.5,Ze+i);for(let r=1;r<16;r++)e.moveTo(Ye,Ze+r*Me+0.5),e.lineTo(Ye+n,Ze+r*Me+0.5);if(e.stroke(),e.strokeStyle=Q.border,e.strokeRect(Ye-1.5,Ze-1.5,n+3,i+3),mo(e,Ye-3.5,Ze-3.5,n+7,i+7,Q.accent,8),t)for(let r=0;r<8;r++)ba(e,"ABCDEFGH"[r],Ye+r*Me+Me/2,Ze-12,Q.faint,7,"center");if(t)for(let r=0;r<16;r++)ba(e,String(r+1).padStart(2,"0"),Ye-5,Ze+r*Me+3,r%4===0?Q.muted:Q.faint,6.5,"right");if(t)ba(e,"GRID A-H / 01-16",Ye+n/2,Ze+i+5,Q.faint,7,"center")}function xh(e){let t=po(e,vh),n=po(e,(r)=>{vh(r);for(let[a,o,s,l,c]of Bp)r.fillStyle=He(Q.card,0.6),r.fillRect(a,o,s,l),r.strokeStyle=Q.border,r.strokeRect(a+0.5,o+0.5,s-1,l-1),r.fillStyle=He(Q.accent,0.1),r.fillRect(a+1,o+1,s-2,11),mo(r,a,o,s,l,He(Q.accent,0.7),4),ba(r,"[ "+c+" ]",a+5,o+2.5,Q.faint,7);fo(r,!0)}),i=po(e,(r)=>{r.fillStyle="rgba(0,0,0,0.16)";for(let o=0;o<st*e;o+=3)r.fillRect(0,o/e,We,1/e);let a=r.createRadialGradient(We/2,st/2,st*0.35,We/2,st/2,We*0.62);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.55)"),r.fillStyle=a,r.fillRect(0,0,We,st)});return{menu:t,play:n,over:i}}var Ye=178,Ze=42,Me=13,Gi=8,Bp,po=(e,t)=>{let n=document.createElement("canvas");n.width=Math.max(1,Math.round(We*e)),n.height=Math.max(1,Math.round(st*e));let i=n.getContext("2d");return i.scale(e,e),t(i),n},ba=(e,t,n,i,r,a,o="left")=>{e.font=`${a}px ${oi}`,e.textAlign=o,e.textBaseline="top",e.fillStyle=r,e.fillText(t,n,i)};var go=At(()=>{ci();Bp=[[8,24,140,92,"RADAR // SECTOR SCAN"],[8,120,140,34,"THREAT LEVEL"],[8,158,140,108,"EVENT LOG"],[312,24,140,48,"SCORE"],[312,76,140,56,"MISSION STATUS"],[312,136,140,64,"HOSTILE ROSTER"],[312,204,140,62,"PILL BAY"]]});function yh(e,t,n){let i=Math.round(e*n),r=Math.round(t*n),o=Math.min(e/xr.side.w,t/xr.side.h)>=Math.min(e/xr.top.w,t/xr.top.h)?Ir(e)?"split":"side":"top",s=xr[o],l=Math.min(e/s.w,t/s.h),c=l*n,h=Math.min(e/nn.w,t/nn.h)*n,d=document.createElement("canvas");d.width=Math.ceil(s.w*c),d.height=Math.ceil(s.h*c);let u=d.getContext("2d");u.scale(c,c),u.translate(-s.x,-s.y),u.fillStyle=Q.bg,u.fillRect(s.x,s.y,s.w,s.h),fo(u,!1);let m=document.createElement("canvas");m.width=i,m.height=r;let v=m.getContext("2d");v.fillStyle="rgba(0,0,0,0.16)";for(let T=0;T<r;T+=3)v.fillRect(0,T,i,1);let g=v.createRadialGradient(i/2,r/2,r*0.35,i/2,r/2,i*0.62);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,0.4)"),v.fillStyle=g,v.fillRect(0,0,i,r);let p=Math.round((i-s.w*c)/2),_=Math.round((r-s.h*c)/2),x=(i-nn.w*h)/2,f=(r-nn.h*h)/2;return{mode:o,V:s,S:c,mS:h,play:d,over:m,bx:p,by:_,mx:x,my:f,px:i,py:r,board:[(p+(Ye-s.x)*c)/n,(_+(Ze-s.y)*c)/n,di*c/n,pi*c/n]}}function Mh(e,t,n,i,r,a){let{g:o,k:s}=e,l=n.V.hud,c=n.V.hud2;for(let p of[l,c])if(p)o.fillStyle=He(Q.card,0.6),o.fillRect(p.x,p.y,p.w,p.h),o.strokeStyle=Q.border,o.strokeRect(p.x+0.5,p.y+0.5,p.w-1,p.h-1);let h=(p,_,x,f,T=Q.fg)=>{s.txt(p,x,f,Q.faint,9),s.txt(_,x,f+10,T,13,"left",!0)},d=(p,_)=>{if(s.txt("NEXT",p,_,Q.faint,9),a)tn(o,p,_+11,16,qn,t.next.c1),tn(o,p+16,_+11,16,jn,t.next.c2)},u=tt(Math.round(i),6),m=tt(t.level,2),v=tt(t.virusLeft,2),g=li[t.speed];if(n.mode==="split"){let p=l.x+8,_=c.x+8,x=l.y+6;if(h("SCORE",u,p,x),h("LEVEL",m,p,x+36),d(_,x),h("VIRUS",v,_,x+44,Q.warn),r)h("SPEED",g,_,x+80)}else if(n.mode==="side"){let p=l.y+6,_=l.x+8,x=r?32:36;if(h("SCORE",u,_,p),p+=x,h("LEVEL",m,_,p),p+=x,h("VIRUS",v,_,p,Q.warn),p+=x,r)h("SPEED",g,_,p),p+=x;d(_,p)}else{let p=l.x+8,_=l.y+4;if(h("SCORE",u,p,_),d(l.x+l.w-8-32,_),h("LEVEL",m,p,_+26),h("VIRUS",v,p+50,_+26,Q.warn),r)h("SPEED",g,p+100,_+26)}}function Sh(e,t,n,i){let{g:r,k:a}=e,o=nn.w/2;if(t.phase==="title"){let l=Vi()?0:(n/1900|0)%3===0&&n%1900<260?0.9:0.08;a.glitch("PILL PANIC",o,10,Q.accent,28,"center",l),a.txt(hi("// VIRAL CONTAINMENT TERMINAL",i,n,70),o,48,Q.muted,9,"center");for(let c=0;c<3;c++){let h=(n/40+c*90)%(nn.w+40)-20,d=70+Math.sin(n/300+c*2)*4;r.imageSmoothingEnabled=!1,r.drawImage(e.sprites[c][ui(n,c,c)],h,d,18,18)}if(n-i>400&&zp(n))a.glow("PRESS ENTER",o,104,Q.fg,11,"center",!0,4);a.txt("TOP "+tt(t.top,7),o,124,Q.info,9,"center");return}a.txt("> MISSION BRIEFING",12,8,Q.accent,10),[["VIRUS LEVEL",tt(t.startLevel,2)],["TEMPO",li[t.speed]],["AUDIO",va[t.music]]].forEach(([l,c],h)=>{let d=28+h*26,u=t.cursor===h;if(u)r.fillStyle=He(Q.accent,0.14+0.05*Math.sin(n/150)),r.fillRect(8,d-4,nn.w-16,20);a.txt(l,14,d,u?Q.fg:Q.muted,11,"left",u),a.txt(`[ ${c} ]`,nn.w-14,d,u?Q.fg:Q.muted,11,"right",u)}),a.txt("UP/DN SELECT   L/R ADJUST",o,110,Q.faint,9,"center"),a.txt("ENTER DEPLOY   Z ABORT",o,123,Q.faint,9,"center")}var di,pi,ot=6,Gn=74,Ea=54,nn,xr,_o=(e,t)=>e.setTransform(t.S,0,0,t.S,t.bx-t.V.x*t.S,t.by-t.V.y*t.S),vo=(e,t)=>e.setTransform(t.mS,0,0,t.mS,t.mx,t.my),zp=(e,t=500)=>(e/t|0)&1;var bh=At(()=>{ci();ya();Ji();Ma();go();Cn();di=8*Me,pi=16*Me,nn={w:220,h:140},xr={side:{x:Ye-ot,y:Ze-ot,w:di+2*ot+Gn+ot,h:pi+2*ot,hud:{x:Ye+di+ot,y:Ze-ot,w:Gn,h:pi+2*ot}},split:{x:Ye-ot-Gn,y:Ze-ot,w:Gn+ot+di+ot+Gn,h:pi+2*ot,hud:{x:Ye-ot-Gn,y:Ze-ot,w:Gn,h:pi+2*ot},hud2:{x:Ye+di+ot,y:Ze-ot,w:Gn,h:pi+2*ot}},top:{x:Ye+di/2-76,y:Ze-ot-Ea-2-2,w:152,h:pi+2*ot+Ea+4,hud:{x:Ye+di/2-76,y:Ze-ot-Ea,w:152,h:Ea}}}});var Eh={};Vo(Eh,{createRenderer:()=>Vp});function Vp(e,t={}){let n=e.getContext("2d");if(!n)throw Error("no 2d context");let i=1,r=null,a=null,o="full",s=hh(n,()=>i),l={g:n,k:s,sprites:dh()},c=uh(n,s),h=Vi(),d=performance.now(),u=!!t.skipBoot,m=d,v=new Uint8Array(128).fill(an),g=-1,p="",_=d,x=5,f=0,T=0,N=1,I=0,O=0,$=d+3000,z=0,Y=0,Z=0,W=[],te=[],q=[],ne=[],re=new Float32Array(128),ae=[],oe="",fe=(S,R=Q.muted,F)=>{if(ae.push({ts:F??"--:--",text:S,col:R,born:performance.now()}),ae.length>40)ae.shift()},se=(S)=>{let R=Math.floor(S.stageFrames/Yn);return tt(R/60|0,2)+":"+tt(R%60,2)},ue=(S)=>S.replace(/^0/,""),ge=()=>{u=!0};window.addEventListener("keydown",ge,{once:!0}),e.addEventListener("pointerdown",ge,{once:!0});function xe(S,R){if(S.phase!==p){let H=S.phase,B=se(S);if(H==="intro")N=1,T=0,W.length=0,te.length=0,q.length=0,fe(`SECTOR ${tt(S.level,2)} ENGAGED`,Q.info,"00:00");else if(H==="play"&&p==="intro")fe(`${S.virusLeft} HOSTILES LOCATED`,Q.warn,"00:00");else if(H==="win")fe("SECTOR CLEARED",Q.ok,B);else if(H==="gameover")fe("MISSION FAILED",Q.danger,B);p=H,_=R}if(S.frame===g)return;if(g=S.frame,S.phase==="intro"||S.phase==="play")N=Math.max(N,S.virusLeft);if(S.speedUps!==f){if(S.speedUps>f)fe("TEMPO ESCALATION",Q.warn,se(S));f=S.speedUps}let F=S.field,X=se(S),G=0;for(let H=0;H<128;H++){let B=v[H],ee=F[H];if(B===ee)continue;let he=ee&240,ve=B&240;if(ve===pt&&he!==pt&&(S.phase==="play"||S.phase==="win"))G++,T++,W.push({i:H,c:B&3,t0:R,kind:"kill"}),fe(`HOSTILE NEUTRALIZED ${ho(H)}`,Ot[B&3],X);else if(ve>=ji&&ve<=Yi&&he>Yi&&he!==pt)W.push({i:H,c:B&3,t0:R,kind:"dissolve"});else if(he===pt&&B===an&&S.phase==="intro")W.push({i:H,c:ee&3,t0:R,kind:"spawn"})}if(G){if(ne.push({text:"NEUTRALIZED",t0:R,dur:900,y:Ze+70,col:Q.ok}),T>=2)ne.push({text:`CHAIN x${T}`,t0:R,dur:1100,y:Ze+92,col:Q.warn}),fe(`CHAIN x${T} CONFIRMED`,Q.warn,X)}if(x===0&&S.na===1){T=0;let H=[];for(let B=0;B<128;B++){let ee=F[B]&240;if(ee>=ji&&ee<=Yi&&v[B]===an)H.push(B)}te.push({idx:H,t0:R});for(let B of H)for(let ee of[B-1,B+1,B-8,B+8])if(ee>=0&&ee<128&&((ee&7)-(B&7))**2<=1&&(F[ee]&240)===pt)re[ee]=R;if(H.length)fe(`PILL LOCKED ${ho(H[0])}`,Q.faint,X)}x=S.na,v.set(F)}let me=(S)=>Ye+(S&7)*Me,ie=(S)=>Ze+(S>>3)*Me;function D(S){let R=S.pill,F=R.y;for(;;)if(R.y--,!jt(S)||R.y===-1){R.y++;break}let X=Rn(R);return R.y=F,X}function w(S,R,F){let X=S.field;n.beginPath(),n.strokeStyle=Q.danger,n.globalAlpha=0.55+0.35*Math.sin(R/260);for(let G=0;G<128;G++){if((X[G]&240)!==pt)continue;let H=me(G),B=ie(G),ee=3.5;n.moveTo(H+0.5,B+ee),n.lineTo(H+0.5,B+0.5),n.lineTo(H+ee,B+0.5),n.moveTo(H+Me-0.5,B+ee),n.lineTo(H+Me-0.5,B+0.5),n.lineTo(H+Me-ee,B+0.5),n.moveTo(H+0.5,B+Me-ee),n.lineTo(H+0.5,B+Me-0.5),n.lineTo(H+ee,B+Me-0.5),n.moveTo(H+Me-0.5,B+Me-ee),n.lineTo(H+Me-0.5,B+Me-0.5),n.lineTo(H+Me-ee,B+Me-0.5)}n.stroke(),n.globalAlpha=1,n.imageSmoothingEnabled=!1;for(let G=0;G<128;G++){let H=X[G],B=H&240;if(H===an||B>Yi&&B!==pt)continue;let ee=me(G),he=ie(G);if(B===pt){let ve=R-re[G];if(ve<320&&!h)ee+=Math.round(en(-1.5,1.5)),he+=Math.round(en(-1,1));if(n.drawImage(l.sprites[H&3][ui(R,H&3,G)],ee+2,he+2,Me-4,Me-4),ve<320)n.fillStyle=He("#ffffff",0.35*(1-ve/320)),n.fillRect(me(G),ie(G),Me,Me)}else tn(n,ee,he,Me,B,H&3)}if(S.phase==="play"&&S.na===0&&!S.paused){let G=Rn(S.pill),H=G.map((B)=>B.i).join(",");if(H!==oe){if(oe=H,q.push({cells:G,t0:R}),q.length>8)q.shift()}n.setLineDash([2,2]),n.lineDashOffset=-R/70,n.lineWidth=1;for(let B of D(S))if(B.i>=0&&B.i<128&&!G.some((ee)=>ee.i===B.i))n.strokeStyle=Ot[B.c],n.strokeRect(me(B.i)+0.5,ie(B.i)+0.5,Me-1,Me-1);n.setLineDash([]);for(let B of q){let ee=1-(R-B.t0)/200;if(ee<=0||B.cells===G)continue;for(let he of B.cells)if(he.i>=0&&he.i<128)tn(n,me(he.i),ie(he.i),Me,he.sh,he.c,ee*0.35)}for(let B of G)if(B.i>=0&&B.i<128)tn(n,me(B.i),ie(B.i),Me,B.sh,B.c)}if(S.phase==="play"&&S.na===5&&S.throwFrame>0){let G=Math.min(1,S.throwFrame/Zi),H=a?Ye+24:358,B=a?Ze-2*Me:224,ee=H+(Ye+3*Me-H)*G,he=B+(Ze-Me-B)*G-Math.sin(G*Math.PI)*26;tn(n,ee,he,Me,qn,S.next.c1),tn(n,ee+Me,he,Me,jn,S.next.c2)}for(let G=te.length-1;G>=0;G--){let H=te[G],B=1-(R-H.t0)/260;if(B<=0){te.splice(G,1);continue}for(let ee of H.idx)n.fillStyle=He("#ffffff",B*0.6),n.fillRect(me(ee),ie(ee),Me,Me),n.strokeStyle=He(Q.fg,B),n.strokeRect(me(ee)-1.5+(1-B)*-2,ie(ee)-1.5+(1-B)*-2,Me+3+(1-B)*4,Me+3+(1-B)*4)}for(let G=W.length-1;G>=0;G--){let H=W[G],B=R-H.t0,ee=me(H.i),he=ie(H.i),ve=Ot[H.c];if(H.kind==="dissolve"){if(B>450){W.splice(G,1);continue}n.fillStyle=He(ve,0.5*(1-B/450)),n.fillRect(ee,he,Me,Me),s.noise(ee,he,Me,Me,1-B/450,ve)}else if(H.kind==="spawn"){if(B>280){W.splice(G,1);continue}let ce=B/280;n.strokeStyle=He(ve,1-ce),n.strokeRect(ee-ce*5,he-ce*5,Me+ce*10,Me+ce*10)}else{if(B>700){W.splice(G,1);continue}if(!H.burst&&B>160)H.burst=!0,c.burst(ee+Me/2,he+Me/2,ve,h?6:16);if(B<160){let ce=1-B/160,Ee=3+ce*14,ye=ee+Me/2,Ce=he+Me/2;n.drawImage(l.sprites[H.c][0],ee+2,he+2,Me-4,Me-4),n.strokeStyle=Q.fg,n.beginPath(),n.arc(ye,Ce,Ee,0,6.283),n.moveTo(ye-Ee-3,Ce),n.lineTo(ye+Ee+3,Ce),n.moveTo(ye,Ce-Ee-3),n.lineTo(ye,Ce+Ee+3),n.stroke()}else{let ce=(B-160)/540;if(B<260)n.fillStyle=He("#ffffff",0.9*(1-(B-160)/100)),n.fillRect(ee-1,he-1,Me+2,Me+2);n.strokeStyle=He(ve,1-ce),n.beginPath(),n.arc(ee+Me/2,he+Me/2,4+ce*20,0,6.283),n.stroke()}}}c.draw(R,F),ne.forEach((G,H)=>{let B=(R-G.t0)/G.dur;if(B>=1)return;n.globalAlpha=B>0.7?(1-B)/0.3:1,s.glitch(G.text,Ye+52,G.y-B*14,G.col,12,"center",h?0:0.8*(1-B)),n.globalAlpha=1});for(let G=ne.length-1;G>=0;G--)if(R-ne[G].t0>ne[G].dur)ne.splice(G,1)}function C(S,R,F){let X=14+S.length*16,G=Ze+96-X/2,H=a?0:24;n.fillStyle=He(Q.bg,0.9),n.fillRect(Ye-H,G,104+2*H,X),n.strokeStyle=F,n.strokeRect(Ye-H+0.5,G+0.5,103+2*H,X-1),S.forEach((B,ee)=>B.fn(Ye+52,G+8+ee*16))}function V(S,R){let F=R-_,X=(R/500|0)&1;if(S.paused)C([{fn:(G,H)=>l.k.glitch("COMMS HOLD",G,H,Q.warn,12,"center",h?0:0.35+0.3*Math.sin(R/90))},{fn:(G,H)=>s.txt("ENTER TO RESUME",G,H+2,Q.muted,8,"center")}],R,Q.warn);else if(S.phase==="win"||S.phase==="stageclear"){let G=Math.min(1,F/700);n.fillStyle=He(Q.ok,0.08*(1-G)),n.fillRect(Ye,Ze,8*Me,16*Me),C([{fn:(H,B)=>s.glow(ch("SECTOR CLEARED",G),H,B,Q.ok,11,"center",!0,8)},{fn:(H,B)=>s.txt(S.phase==="stageclear"&&X?"ENTER: NEXT SECTOR":"ALL HOSTILES DOWN",H,B+2,Q.fg,8,"center")}],R,Q.ok)}else if(S.phase==="gameover"){let G=S.over?1:Math.min(1,F/1200);if(s.noise(Ye,Ze,8*Me,16*Me,0.04+0.32*G*G,Q.danger),S.over)C([{fn:(H,B)=>s.glitch("MISSION FAILED",H,B,Q.danger,11,"center",h?0:0.9)},{fn:(H,B)=>s.txt(X?"ENTER: DEBRIEF":"",H,B+2,Q.fg,8,"center")}],R,Q.danger)}}function b(S,R){let F=se(S),X=S.phase==="intro"||S.phase==="play"||S.phase==="win"||S.phase==="stageclear"||S.phase==="gameover";s.txt("PILL PANIC // OP: ANTIVIRAL",10,4,Q.accent,9,"left",!0),s.txt(`SECTOR ${tt(S.level,2)}`,We/2,4,Q.fg,9,"center",!0),s.txt("T+"+F,We-52,4,Q.info,9,"right");for(let Te=0;Te<4;Te++){let Je=Te<3||(R/700+Te|0)%5!==0;n.fillStyle=Je?Q.ok:Q.border,n.fillRect(We-46+Te*5,12-(Te+1)*2.4,3,(Te+1)*2.4+0.5)}let G=62,H=76,B=34,ee=R/1800%6.283;n.strokeStyle=He(Q.ok,0.35),n.beginPath(),n.arc(G,H,B,0,6.283),n.arc(G,H,B*0.5,0,6.283),n.moveTo(G-B,H),n.lineTo(G+B,H),n.moveTo(G,H-B),n.lineTo(G,H+B),n.stroke();for(let Te=0;Te<14;Te++)n.strokeStyle=He(Q.ok,0.5*(1-Te/14)),n.beginPath(),n.moveTo(G,H),n.lineTo(G+Math.cos(ee-Te*0.05)*B,H+Math.sin(ee-Te*0.05)*B),n.stroke();for(let Te=0;Te<128;Te++){let Je=S.field[Te];if((Je&240)!==pt)continue;let ut=G+((Te&7)-3.5)/4*B*0.9,k=H+((Te>>3)-7.5)/8*B*0.95,mn=((ee-Math.atan2(k-H,ut-G))%6.283+6.283)%6.283;n.fillStyle=He(Ot[Je&3],0.25+0.75*Math.max(0,1-mn/3.2)),n.fillRect(ut-1,k-1,2.2,2.2)}s.txt("CONTACTS",108,52,Q.faint,8),s.glow(tt(S.virusLeft,2),108,62,Q.warn,16,"left",!0,5),s.txt("SWEEP "+tt(Math.round(ee*57.3),3)+"°",108,88,Q.faint,8);let he=X?S.virusLeft/N:0;I+=(he-I)*0.12;let ve=20,ce=Math.round(I*ve),Ee=I>0.66?Q.danger:I>0.33?Q.warn:Q.ok;for(let Te=0;Te<ve;Te++){if(n.fillStyle=Te<ce?Ee:He(Q.border,1),Te===ce-1&&Te<ve)n.globalAlpha=0.6+0.4*Math.sin(R/110);n.fillRect(14+Te*6,140,4.5,8),n.globalAlpha=1}s.txt(tt(Math.round(I*100),3)+"%",142,130,Ee,8,"right");let ye=11,Ce=ae.slice(-Gi),Se=ae[ae.length-1],je=Se?Math.max(0,1-(R-Se.born)/140)*ye:0;if(n.save(),n.beginPath(),n.rect(10,172,136,Gi*ye),n.clip(),Ce.forEach((Te,Je)=>{let ut=172+(Gi-Ce.length+Je)*ye+je,k=Te===Se;n.globalAlpha=0.45+0.55*((Gi-Ce.length+Je+1)/Gi),s.txt(ue(Te.ts)+" "+(k?hi(Te.text,Te.born,R,90):Te.text),12,ut,Te.col,7.5)}),n.restore(),n.globalAlpha=1,(R/450|0)&1)n.fillStyle=Q.ok,n.fillRect(140,256,4,6);if(O+=(S.score-O)*0.2,Math.abs(S.score-O)<1)O=S.score;s.glow(tt(Math.round(O),7),322,34,Q.fg,18,"left",!0,2),s.txt("TOP "+tt(Math.max(S.top,S.score),7),322,58,Q.info,8),s.txt("LEVEL",322,90,Q.faint,8),s.txt(tt(S.level,2),444,90,Q.fg,8,"right"),s.txt("SPEED",322,100,Q.faint,8),s.txt(li[S.speed],444,100,Q.fg,8,"right"),s.txt("VIRUS",322,110,Q.faint,8),s.txt(tt(S.virusLeft,2),444,110,Q.warn,8,"right"),s.txt("CLOCK",322,120,Q.faint,8),s.txt(F,444,120,Q.fg,8,"right"),n.imageSmoothingEnabled=!1;for(let Te=0;Te<3;Te++){let Je=150+Te*16,ut=S.hurt[Te]>0,k=ut&&(R/70|0)&1;n.drawImage(l.sprites[Te][ui(R,Te,Te)],322,Je-1,12,12),n.strokeStyle=He(Ot[Te],0.5+0.5*Math.sin(R/180+Te)),n.strokeRect(320.5,Je-2.5,15,15),s.txt(oh[Te],342,Je+1,k?Q.fg:Ot[Te],8),s.txt(tt(S.colorLeft[Te],2),444,Je+1,k?Q.fg:Q.muted,8,"right")}let Xe=S.phase==="play"&&S.na===5&&S.throwFrame>0,gt=Xe?Math.min(1,S.throwFrame/Zi):1;if(X&&!Xe)tn(n,358,224,14,qn,S.next.c1),tn(n,372,224,14,jn,S.next.c2);n.fillStyle=Q.border,n.fillRect(322,246,124,5),n.fillStyle=gt<1?Q.warn:Q.ok,n.fillRect(322,246,124*gt,5),s.txt(gt<1?"LOADING "+Math.round(gt*100)+"%":"BAY READY",322,254,gt<1?Q.warn:Q.ok,8)}function M(){let S=e.parentElement,R=window.devicePixelRatio||1,F=S.clientWidth,X=S.clientHeight,G=F*R,H=(X-fn)*R;if(!F||!X)return;o=Cr(F,X);let B=e.style;if(o==="full"&&Math.min(F/We,(X-fn)/st)<1.3)o="medium";if(o==="full"){let ee=Math.min(G/We,H/st),he=Math.max(1,Math.floor(We*ee)),ve=Math.max(1,Math.floor(st*ee)),ce=Math.floor((G-he)/2),Ee=Math.floor((H-ve)/2);e.width=he,e.height=ve,i=he/We,a=null,B.setProperty("--w",he/R+"px"),B.setProperty("--h",ve/R+"px"),B.setProperty("--x",ce/R+"px"),B.setProperty("--y",Ee/R+"px"),r=xh(i),$i(o,[(ce+Ye*i)/R,(Ee+Ze*i)/R,8*Me*i/R,16*Me*i/R])}else a=yh(F,X-fn,R),e.width=a.px,e.height=a.py,r={over:a.over},u=!0,B.setProperty("--w",F+"px"),B.setProperty("--h",X-fn+"px"),B.setProperty("--x","0px"),B.setProperty("--y","0px"),$i(o,a.board)}let y=new ResizeObserver(M);y.observe(e.parentElement),window.addEventListener("resize",M),M();function E(S,R,F,X){let G=S.phase==="title"||S.phase==="options",H=o==="medium";n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=Q.bg,n.fillRect(0,0,a.px,a.py);let B=nn.w/2,ee=nn.h/2;if(G)i=a.mS,vo(n,a),Sh(l,S,F,_);else{if(n.drawImage(a.play,a.bx,a.by),i=a.S,_o(n,a),B=a.V.x+a.V.w/2,ee=a.V.y+a.V.h/2,O+=(S.score-O)*0.2,Math.abs(S.score-O)<1)O=S.score;let he=S.phase==="play"&&S.na===5&&S.throwFrame>0;Mh(l,S,a,O,H,!he),w(S,F,X),V(S,F)}if(!R){if(n.setTransform(1,0,0,1,0,0),n.fillStyle=He(Q.bg,0.86),n.fillRect(0,0,a.px,a.py),G)vo(n,a);else _o(n,a);s.glow("LINK IDLE",B,ee-18,Q.fg,13,"center",!0,5),s.txt("CLICK TO ENGAGE",B,ee+2,Q.muted,9,"center"),s.txt("ARROWS MOVE · ↑ Z X ROTATE",B,ee+16,Q.info,7.5,"center")}n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.drawImage(a.over,0,0)}function U(S,R){let F=performance.now(),X=Math.min(0.05,(F-m)/1000);if(m=F,!r)return;if(xe(S,F),a){E(S,R,F,X);return}n.setTransform(1,0,0,1,0,0),n.globalAlpha=1;let G=S.phase==="title"||S.phase==="options";if(n.drawImage(G?r.menu:r.play,0,0),n.setTransform(i,0,0,i,0,0),S.phase==="title")fh(l,S,F,_);else if(S.phase==="options")gh(l,S,F,_);else b(S,F),w(S,F,X),V(S,F);let H=(F/4200%1.2-0.1)*st;if(n.fillStyle=He(Q.ok,h?0.015:0.035),n.fillRect(0,H,We,26),!h&&F>$)z=F+90,Y=en(10,st-20),Z=en(-8,8),$=F+en(3000,7000);if(F<z)n.setTransform(1,0,0,1,0,0),n.drawImage(e,0,Y*i,e.width,5*i,Z*i,Y*i,e.width,5*i),n.setTransform(i,0,0,i,0,0);if(!u&&F-d>=Sa)u=!0;if(!u)mh(l,F-d);if(!R&&u)n.fillStyle=He(Q.bg,0.86),n.fillRect(0,0,We,st),s.glow("LINK IDLE // CLICK TO ENGAGE",We/2,st/2-14,Q.fg,12,"center",!0,5),s.txt("ARROWS MOVE   ↑ / Z / X / SPACE ROTATE   ENTER PAUSE",We/2,st/2+8,Q.muted,8,"center");n.setTransform(1,0,0,1,0,0),n.globalAlpha=h?1:0.94+0.06*Math.sin(F/37)*Math.sin(F/91),n.drawImage(r.over,0,0),n.globalAlpha=1}function L(){y.disconnect(),window.removeEventListener("resize",M),window.removeEventListener("keydown",ge),e.removeEventListener("pointerdown",ge)}return{draw:U,destroy:L}}var Th=At(()=>{Cn();ci();ya();Ma();_h();go();bh();Ji()});Cn();Cn();var hu={ArrowRight:ze.R,ArrowLeft:ze.L,ArrowDown:ze.D,ArrowUp:ze.U,KeyX:ze.A,KeyZ:ze.B,Space:ze.A,Enter:ze.START,NumpadEnter:ze.START};function Jo(e,t=!1){if(e==="ArrowUp"&&t)return ze.A;return hu[e]||0}function Qo(e,t,n=()=>!0,i=()=>!1){let r=0,a=0,o=0,s=new Map,l=()=>{let g=0;for(let p of s.values())g|=p;r=g},c=(g)=>n()&&(g.target===e()||g.target===document.body||g.target===document.documentElement),h=(g,p)=>{if(!p){if(s.delete(g.code))l();return}let _=Jo(g.code,i());if(!_)return;if(!c(g))return;if(g.preventDefault(),!g.repeat)a|=_;s.set(g.code,_),l(),t()},d=(g)=>h(g,!0),u=(g)=>h(g,!1),m=()=>{s.clear(),r=0};window.addEventListener("keydown",d),window.addEventListener("keyup",u),window.addEventListener("blur",m);function v(){let g=0,p=navigator.getGamepads?navigator.getGamepads():[];for(let _ of p){if(!_)continue;let x=(N)=>_.buttons[N]&&_.buttons[N].pressed,f=_.axes[0]||0,T=_.axes[1]||0;if(x(14)||f<-0.5)g|=ze.L;if(x(15)||f>0.5)g|=ze.R;if(x(12)||T<-0.5)g|=ze.U;if(x(13)||T>0.5)g|=ze.D;if(x(1)||x(3))g|=ze.A;if(x(0)||x(2))g|=ze.B;if(x(9))g|=ze.START}o=g}return{poll:v,sample(){let g=r|a|o;return a=0,g},reset(){s.clear(),r=0,a=0,o=0},press(g){let p=Jo(g,!1);if(p)a|=p,s.set("btn:"+g,p),l(),t()},release(g){if(s.delete("btn:"+g))l()}}}var Yt=null;function Ba(){try{if(!Yt){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Yt=new e}if(Yt.state==="suspended")Yt.resume()}catch(e){Yt=null}}function Pt(e,t,n="square",i=0.06,r=0,a=0){let o=Yt.currentTime+r,s=Yt.createOscillator(),l=Yt.createGain();if(s.type=n,s.frequency.setValueAtTime(e,o),a)s.frequency.linearRampToValueAtTime(e+a,o+t);l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(0.0001,o+t),s.connect(l),l.connect(Yt.destination),s.start(o),s.stop(o+t+0.02)}var uu={move:()=>Pt(330,0.04),rotate:()=>Pt(520,0.05,"square",0.06,0,120),land:()=>Pt(110,0.1,"triangle",0.14),fall:()=>Pt(180,0.04,"triangle",0.07),clear:()=>{Pt(660,0.07),Pt(880,0.09,"square",0.06,0.07)},virus:()=>{Pt(440,0.06,"sawtooth"),Pt(660,0.06,"sawtooth",0.06,0.06),Pt(990,0.12,"sawtooth",0.06,0.12)},speedup:()=>{Pt(500,0.06),Pt(750,0.1,"square",0.06,0.07)},stageclear:()=>[523,659,784,1047].forEach((e,t)=>Pt(e,0.16,"square",0.06,t*0.14)),gameover:()=>[392,330,262,196].forEach((e,t)=>Pt(e,0.25,"sawtooth",0.06,t*0.22))};function Ko(e){if(!Yt||Yt.state!=="running")return;for(let t of e){let n=uu[t];if(n)n()}}Ji();var Mr=document.documentElement,bo=document.getElementById("stage"),Hn=document.getElementById("c"),It=jo();if(/[?&]debug\b/.test(location.search))window.__pp=It;var Ch="pillpanic.top";try{let e=parseInt(localStorage.getItem(Ch),10);if(e>It.top)It.top=e}catch(e){}var Ah={classic:()=>import("./render.js"),modern:()=>Promise.resolve().then(() => (sh(),ah)),terminal:()=>Promise.resolve().then(() => (Th(),Eh))},Aa="KeyL",Ih="pillpanic.look",ki=Mr.hasAttribute("data-toggle"),Sr={terminal:"modern",modern:"terminal"},Tn=ki?"terminal":Mr.dataset.skin;if(ki)try{let e=localStorage.getItem(Ih);if(Sr[e])Tn=e}catch(e){}var Hi=null,xo=0,Ta=!0,pn=ki?document.createElement("button"):null;function Gp(){let e=document.createElement("canvas");return e.id="c",e.width=256,e.height=224,e.tabIndex=0,e.setAttribute("aria-label","Pill Panic game"),e}function Ph(){if(!pn)return;let e=Sr[Tn]==="modern"?"3D":"TERM";pn.textContent=Tn==="terminal"?`[${Aa.slice(3)}] ${e}`:`${Aa.slice(3)} · ${e}`,pn.title=pn.ariaLabel=`Switch to the ${Sr[Tn]==="modern"?"3D modern":"military terminal"} look (${Aa.slice(3)})`}async function Uh(e){let t=++xo,n;try{n=await Ah[e]()}catch(r){console.warn("skin failed to load:",e,r),n=null}if(t!==xo)return;let i=null;for(let r of n?[e,"terminal","classic"]:["terminal","classic"]){let a=r===e&&n?n:await Ah[r]();if(t!==xo)return;if(Hi?.destroy?.(),Hi=null,!Ta)Hn.remove(),Hn=Gp(),bo.prepend(Hn);Mr.dataset.skin=r;try{i=a.createRenderer(Hn,{skipBoot:!Ta}),Tn=Sr[r]?r:Tn;break}catch(o){console.warn("skin failed, falling back:",r,o),Ta=!1}}if(Ta=!1,Hi=i,Ph(),i){if(i.bindInput?.(wa),ki&&document.hasFocus())Hn.focus()}}function wh(){if(!ki)return;let e=Sr[Tn];Tn=e,Ph();try{localStorage.setItem(Ih,e)}catch(t){}Uh(e)}if(ki){Mr.style.setProperty("--bar",fn+"px");let e=document.createElement("div");e.id="bar";let t=document.createElement("div");t.id="keys",t.setAttribute("aria-label","Game controls"),t.innerHTML='<span class="k-mv"><kbd class="k-std">&larr;&rarr;</kbd><kbd class="k-nar">&larr;&darr;&rarr;</kbd><em>MOVE</em></span><span class="k-rot"><kbd>&uarr;</kbd><kbd>Z</kbd><kbd>X</kbd><kbd class="k-wide">SPACE</kbd><em>ROTATE</em></span><span class="k-drp"><kbd>&darr;</kbd><em>DROP</em></span><span class="k-pau"><kbd>ENTER</kbd><em>PAUSE</em></span>',pn.id="look",pn.type="button",pn.tabIndex=-1,pn.addEventListener("click",wh),e.append(t,pn),bo.append(e),window.addEventListener("keydown",(n)=>{if(n.code!==Aa||n.repeat||n.ctrlKey||n.metaKey||n.altKey||!br)return;if(![Hn,document.body,Mr,pn].includes(n.target))return;n.preventDefault(),wh()})}var wa=Qo(()=>Hn,()=>{Ba()},()=>br,()=>It.phase==="play"&&!It.paused),br=document.hasFocus();Uh(Tn);var Er=(e)=>{if(br=e,!e){if(wa.reset(),It.phase==="play")It.paused=!0}};window.addEventListener("focus",()=>Er(!0));window.addEventListener("blur",()=>Er(!1));bo.addEventListener("pointerdown",()=>{Ba(),window.focus(),Hn.focus(),Er(!0)});var Mo=!1;document.addEventListener("visibilitychange",()=>{if(document.hidden)Er(!1);else Er(document.hasFocus()),Mo=!0});var Rh=1000/Yn,So=0,yr=0,yo=It.top;function Lh(e){requestAnimationFrame(Lh);let t=Mo?0:Math.min(e-So,250);if(So=e,Mo=!1,br&&!document.hidden){yr+=t,wa.poll();let n=0;while(yr>=Rh&&n<5)$o(It,wa.sample()),Ko(It.events),Hi?.events?.(It.events),yr-=Rh,n++;if(n===5)yr=0;if(It.top!==yo){yo=It.top;try{localStorage.setItem(Ch,String(yo))}catch(i){}}}else yr=0;if(Hi)Hi.draw(It,br)}requestAnimationFrame((e)=>{So=e,Lh(e)});})();
