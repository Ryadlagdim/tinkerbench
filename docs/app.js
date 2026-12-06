(()=>{var N0=class{constructor(){this.reset()}reset(){this.mode=new Array(20).fill(0),this.duty=new Array(20).fill(0),this.freq=new Array(20).fill(0),this.pulseUs=new Array(20).fill(0),this.dirty=!0}setMode(t,n){this.mode[t]!==n&&(this.mode[t]=n,this.dirty=!0)}setDuty(t,n){this.duty[t]!==n&&(this.duty[t]=n,this.dirty=!0)}};var y1=(e,t,n)=>{switch((n%360+360)%360){case 90:return[-t,e];case 180:return[-e,-t];case 270:return[t,-e];default:return[e,t]}},at=[];["AREF","GND.1","D13","D12","D11","D10","D9","D8",null,"D7","D6","D5","D4","D3","D2","D1","D0"].forEach((n,r)=>{n&&at.push({n,x:22+r*14,y:10,label:n.replace(".1",""),side:"top"})}),["RESET","3V3","5V","GND.2","GND.3","VIN",null,"A0","A1","A2","A3","A4","A5"].forEach((n,r)=>{n&&at.push({n,x:62+r*14,y:170,label:n.replace(/\.\d/,""),side:"bottom"})});var L={uno:{name:"Arduino Uno",w:270,h:180,ox:0,oy:0,pins:at,fixed:!0,defaults:{}},led:{name:"LED",pins:[{n:"A",x:6,y:34,label:"A"},{n:"C",x:-6,y:34,label:"C"}],defaults:{color:"red"},colors:["red","green","blue","yellow","white"]},rgb:{name:"RGB LED",pins:[{n:"R",x:-15,y:34,label:"R"},{n:"COM",x:-5,y:34,label:"-"},{n:"G",x:5,y:34,label:"G"},{n:"B",x:15,y:34,label:"B"}],defaults:{}},resistor:{name:"Resistor",pins:[{n:"1",x:-32,y:0},{n:"2",x:32,y:0}],defaults:{ohms:220}},button:{name:"Pushbutton",pins:[{n:"1",x:-28,y:0},{n:"2",x:28,y:0}],defaults:{}},switch:{name:"Slide switch",pins:[{n:"1",x:-12,y:24},{n:"2",x:0,y:24},{n:"3",x:12,y:24}],defaults:{on:!1}},pot:{name:"Potentiometer",pins:[{n:"GND",x:-14,y:36,label:"GND"},{n:"SIG",x:0,y:36,label:"SIG"},{n:"VCC",x:14,y:36,label:"VCC"}],defaults:{ohms:1e4,pos:.5}},buzzer:{name:"Buzzer",pins:[{n:"1",x:-8,y:32,label:"+"},{n:"2",x:8,y:32,label:"-"}],defaults:{}},servo:{name:"Servo",pins:[{n:"GND",x:-10,y:26,label:"GND"},{n:"V+",x:0,y:26,label:"V+"},{n:"PWM",x:10,y:26,label:"PWM"}],defaults:{}},seg7:{name:"7-segment",pins:["a","b","c","d","e","f","g","dp","COM"].map((e,t)=>({n:e,x:-48+t*12,y:52,label:e})),defaults:{}},gnd:{name:"GND",pins:[{n:"P",x:0,y:0}],defaults:{}},vcc:{name:"5V",pins:[{n:"P",x:0,y:0}],defaults:{}}};function m1(e,t){return L[e].pins.find(n=>n.n===t)}function g0(e,t){let n=m1(e.type,t);if(!n)return null;if(e.type==="uno")return[e.x+n.x,e.y+n.y];let[r,s]=y1(n.x,n.y,e.rot||0);return[e.x+r,e.y+s]}var Vt=.01,Nt=1e9,ct={uno:{},gnd:{ties:()=>[["P","GND"]]},vcc:{ties:()=>[["P","VCC5"]]},resistor:{elements:e=>[{k:"r",a:"1",b:"2",ohms:+e.props.ohms||1}]},led:{elements:e=>[{k:"d",a:"A",c:"C",vf:E0[e.props.color]||2,name:"L"}]},rgb:{elements:()=>[{k:"d",a:"R",c:"COM",vf:E0.red,name:"R"},{k:"d",a:"G",c:"COM",vf:E0.green,name:"G"},{k:"d",a:"B",c:"COM",vf:E0.blue,name:"B"}]},button:{elements:e=>[{k:"r",a:"1",b:"2",ohms:e.state&&e.state.pressed?Vt:Nt}]},switch:{elements:e=>[{k:"r",a:"2",b:e.props.on?"3":"1",ohms:Vt},{k:"r",a:"2",b:e.props.on?"1":"3",ohms:Nt}]},pot:{elements:e=>{let t=+e.props.ohms||1e4,n=Math.min(1,Math.max(0,+e.props.pos));return[{k:"r",a:"GND",b:"SIG",ohms:Math.max(t*n,1)},{k:"r",a:"SIG",b:"VCC",ohms:Math.max(t*(1-n),1)}]}},buzzer:{elements:()=>[{k:"r",a:"1",b:"2",ohms:1e3}]},servo:{elements:()=>[{k:"r",a:"V+",b:"GND",ohms:100}]},seg7:{elements:()=>["a","b","c","d","e","f","g","dp"].map(e=>({k:"d",a:e,c:"COM",vf:E0.red,name:e}))}};var Et=class{constructor(){this.p=new Map}find(t){this.p.has(t)||this.p.set(t,t);let n=t;for(;this.p.get(n)!==n;)n=this.p.get(n);for(;this.p.get(t)!==n;){let r=this.p.get(t);this.p.set(t,n),t=r}return n}union(t,n){let r=this.find(t),s=this.find(n);r!==s&&this.p.set(r,s)}},E0={red:1.8,yellow:2,green:2.1,blue:3,white:3,orange:1.9},S1=25,w1=35e3,b1=1e-9;function R1(e,t){let n=t.length;for(let s=0;s<n;s++){let i=s;for(let o=s+1;o<n;o++)Math.abs(e[o][s])>Math.abs(e[i][s])&&(i=o);if(!(Math.abs(e[i][s])<1e-30)){[e[s],e[i]]=[e[i],e[s]],[t[s],t[i]]=[t[i],t[s]];for(let o=s+1;o<n;o++){let a=e[o][s]/e[s][s];if(a!==0){for(let F=s;F<n;F++)e[o][F]-=a*e[s][F];t[o]-=a*t[s]}}}}let r=new Array(n).fill(0);for(let s=n-1;s>=0;s--){let i=t[s];for(let o=s+1;o<n;o++)i-=e[s][o]*r[o];r[s]=Math.abs(e[s][s])<1e-30?0:i/e[s][s]}return r}var H0=class{constructor(){this.parts=[],this.wires=[],this.result=null}load(t,n){this.parts=t,this.wires=n,this.result=null,this.uf=null}buildNets(){let t=new Et;for(let n of["uno.GND.1","uno.GND.2","uno.GND.3"])t.union(n,"GND");t.union("uno.5V","VCC5");for(let n of this.wires)t.union(n.a,n.b);for(let n of this.parts){let r=ct[n.type];if(r&&r.ties)for(let[s,i]of r.ties(n))t.union(n.id+"."+s,i)}return this.uf=t,t}netOf(t){return this.uf?this.uf.find(t):t}unoPinsOn(t){this.uf||this.buildNets();let n=this.uf.find(t),r=[];for(let s=0;s<20;s++){let i="uno."+(s<14?"D"+s:"A"+(s-14));this.uf.find(i)===n&&r.push(s)}return r}solve(t){this.buildNets();let n=[];for(let r=0;r<20;r++)t.mode[r]===1&&t.duty[r]>0&&t.duty[r]<1&&n.push(r);if(n.length===0||n.length>4)this.result=this.solveState(t,t.duty);else{let r=[];for(let i=0;i<1<<n.length;i++){let o=t.duty.slice(),a=1;n.forEach((F,E)=>{let C=i>>E&1;o[F]=C,a*=C?t.duty[F]:1-t.duty[F]}),a>0&&r.push([a,this.solveState(t,o)])}let s={};for(let[i,o]of r)for(let a in o.current)s[a]=(s[a]||0)+i*o.current[a];this.result={current:s,volt:i=>r.reduce((o,[a,F])=>o+a*F.volt(i),0)}}return t.dirty=!1,this.result}solveState(t,n){let r=this.uf,s=r.find("GND"),i=new Map,o=u=>{let x=r.find(u);return x===s?-1:(i.has(x)||i.set(x,i.size),i.get(x))},a=[],F=[],E=[],C=(u,x,b)=>a.push([o(u),o(x),1/Math.max(b,.001)]);E.push([o("uno.5V"),5,100]),E.push([o("uno.3V3"),3.3,100]);for(let u=0;u<20;u++){let x="uno."+(u<14?"D"+u:"A"+(u-14)),b=t.mode[u];b===1?E.push([o(x),5*n[u],1/S1]):b===2?E.push([o(x),5,1/w1]):o(x)}C("uno.D13","uno.L",1e3),F.push({a:o("uno.L"),c:-1,vf:E0.orange,id:"uno:L"});for(let u of this.parts){let x=ct[u.type];if(!(!x||!x.elements))for(let b of x.elements(u)){let Y=V0=>u.id+"."+V0;b.k==="r"?C(Y(b.a),Y(b.b),b.ohms):b.k==="d"&&F.push({a:o(Y(b.a)),c:o(Y(b.c)),vf:b.vf,id:u.id+":"+(b.name||"")})}}let c=i.size,l=new Array(F.length).fill(!1),D=2,w=new Array(c).fill(0),O={};for(let u=0;u<40;u++){let x=Array.from({length:c},()=>new Array(c).fill(0)),b=new Array(c).fill(0);for(let A=0;A<c;A++)x[A][A]+=b1;let Y=(A,P,U)=>{A>=0&&(x[A][A]+=U),P>=0&&(x[P][P]+=U),A>=0&&P>=0&&(x[A][P]-=U,x[P][A]-=U)};for(let[A,P,U]of a)Y(A,P,U);for(let[A,P,U]of E)A>=0&&(x[A][A]+=U,b[A]+=U*P);F.forEach((A,P)=>{if(!l[P])return;let U=1/D;Y(A.a,A.c,U),A.a>=0&&(b[A.a]+=U*A.vf),A.c>=0&&(b[A.c]-=U*A.vf)}),w=c?R1(x,b):[];let V0=!1;if(F.forEach((A,P)=>{let U=A.a>=0?w[A.a]:0,Wt=A.c>=0?w[A.c]:0,Lt=l[P]?U-Wt>A.vf-1e-6:U-Wt>A.vf+1e-6;Lt!==l[P]&&(l[P]=Lt,V0=!0)}),!V0)break}return F.forEach((u,x)=>{let b=u.a>=0?w[u.a]:0,Y=u.c>=0?w[u.c]:0;O[u.id]=l[x]?Math.max(0,(b-Y-u.vf)/D):0}),{volt:u=>{let x=o(u);return x<0?0:w[x]||0},current:O}}voltage(t,n){return(!this.result||t.dirty)&&this.solve(t),this.result.volt(n)}};var Z=class extends Error{constructor(t,n){super(t),this.line=n}},G0=new Set(["void","int","long","short","byte","bool","boolean","char","float","double","String","unsigned","signed","uint8_t","uint16_t","uint32_t","int8_t","int16_t","int32_t","size_t","Servo","word"]),lt=new Set(["const","static","volatile","extern","register"]);function Ht(e){var o,a;let t=[],n=0,r=1,s=e.length,i=(F,E,C)=>t.push({t:F,v:E,line:r,...C});for(;n<s;){let F=e[n];if(F===`
`){r++,n++;continue}if(/\s/.test(F)){n++;continue}if(F==="/"&&e[n+1]==="/"){for(;n<s&&e[n]!==`
`;)n++;continue}if(F==="/"&&e[n+1]==="*"){for(n+=2;n<s&&!(e[n]==="*"&&e[n+1]==="/");)e[n]===`
`&&r++,n++;n+=2;continue}if(F==="#"){let c=n;for(;c<s&&e[c]!==`
`;)c++;let l=e.slice(n,c),D=/^#\s*define\s+([A-Za-z_]\w*)(\(?)\s*(.*)$/.exec(l);if(D){if(D[2]==="(")throw new Z("Function-like #define macros are not supported",r);i("define",D[1],{body:D[3]})}else if(!/^#\s*(include|ifndef|ifdef|endif|pragma|if|else|undef)\b/.test(l))throw new Z("Unsupported preprocessor line: "+l.trim(),r);n=c;continue}if(/[0-9]/.test(F)||F==="."&&/[0-9]/.test(e[n+1]||"")){let c=n,l=!1,D;if(F==="0"&&/[xX]/.test(e[n+1])){for(c=n+2;/[0-9a-fA-F]/.test(e[c]||"");)c++;D=parseInt(e.slice(n+2,c),16)}else if(F==="0"&&/[bB]/.test(e[n+1])){for(c=n+2;/[01]/.test(e[c]||"");)c++;D=parseInt(e.slice(n+2,c),2)}else{for(;/[0-9]/.test(e[c]||"");)c++;if(e[c]===".")for(l=!0,c++;/[0-9]/.test(e[c]||"");)c++;if(/[eE]/.test(e[c]||"")&&/[-+0-9]/.test(e[c+1]||""))for(l=!0,c+=2;/[0-9]/.test(e[c]||"");)c++;D=parseFloat(e.slice(n,c))}let w="";for(;/[uUlLfF]/.test(e[c]||"");)w+=e[c].toLowerCase(),c++;w.includes("f")&&(l=!0),i("num",D,{float:l,ulong:w.includes("u")&&w.includes("l"),long:w.includes("l"),unsigned:w.includes("u")}),n=c;continue}if(/[A-Za-z_]/.test(F)){let c=n;for(;/\w/.test(e[c]||"");)c++;i("id",e.slice(n,c)),n=c;continue}if(F==='"'){let c=n+1,l="";for(;c<s&&e[c]!=='"';)e[c]==="\\"?(c++,l+=(o={n:`
`,t:"	",r:"\r",0:"\0","\\":"\\",'"':'"',"'":"'"}[e[c]])!=null?o:e[c]):l+=e[c],c++;i("str",l),n=c+1;continue}if(F==="'"){let c=n+1,l;if(e[c]==="\\"?(c++,l=(a={n:`
`,t:"	",r:"\r",0:"\0","\\":"\\","'":"'"}[e[c]])!=null?a:e[c]):l=e[c],c++,e[c]!=="'")throw new Z("Bad character literal",r);i("chr",l.charCodeAt(0)),n=c+1;continue}let E=e.substr(n,3),C=e.substr(n,2);if(E==="<<="||E===">>="){i("op",E),n+=3;continue}if(["==","!=","<=",">=","&&","||","++","--","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","->"].includes(C)){i("op",C),n+=2;continue}if("+-*/%=<>!&|^~?:;,.(){}[]".includes(F)){i("op",F),n++;continue}throw new Z("Unexpected character "+JSON.stringify(F),r)}return i("eof",""),t}function T1(e){let t=new Map,n=[];for(let s of e)s.t==="define"&&t.set(s.v,Ht(s.body).slice(0,-1).map(i=>({...i,line:s.line})));let r=(s,i)=>{if(s.t==="id"&&t.has(s.v)&&i<6)for(let o of t.get(s.v))r({...o,line:s.line},i+1);else n.push(s)};for(let s of e)s.t!=="define"&&r(s,0);return n}var I1=new Set(["int","uint","long","ulong","byte","char","bool"]),Gt=e=>I1.has(e),K0={int:2,uint:2,long:4,ulong:4,byte:1,char:1,bool:1,float:4};function z(e,t){switch(e){case"int":return`((${t})<<16>>16)`;case"uint":return`((${t})&65535)`;case"long":return`((${t})|0)`;case"ulong":return`((${t})>>>0)`;case"byte":return`((${t})&255)`;case"char":return`((${t})<<24>>24)`;case"bool":return`((${t})?1:0)`;default:return t}}function o0(e,t,n){return n===t?e:n==="String"?t==="cstr"?e:`rt.str(${e},'${t}')`:Gt(n)?t==="float"?z(n,`Math.trunc(${e})`):n==="bool"?`((${e})?1:0)`:t==="String"||t==="cstr"?e:z(n,e):e}function y0(e,t){return e==="ulong"||t==="ulong"?"ulong":e==="long"||t==="long"?"long":e==="uint"||t==="uint"?"uint":"int"}var m0={HIGH:1,LOW:0,INPUT:0,OUTPUT:1,INPUT_PULLUP:2,LED_BUILTIN:13,true:1,false:0,A0:14,A1:15,A2:16,A3:17,A4:18,A5:19,PI:Math.PI,HEX:16,DEC:10,BIN:2,OCT:8,MSBFIRST:1,LSBFIRST:0,SDA:18,SCL:19};for(let e=0;e<20;e++)m0["PIN_"+e]=e;var k1=new Set(["PI"]),v1={pinMode:["void",e=>`rt.pinMode(${e})`],digitalWrite:["void",e=>`rt.digitalWrite(${e})`],digitalRead:["int",e=>`rt.digitalRead(${e})`],analogRead:["int",e=>`rt.analogRead(${e})`],analogWrite:["void",e=>`rt.analogWrite(${e})`],analogReference:["void",()=>"0"],delay:["void",e=>`(await rt.delay(${e}))`],delayMicroseconds:["void",e=>`(await rt.delay((${e})/1000))`],millis:["ulong",()=>"rt.millis()"],micros:["ulong",()=>"rt.micros()"],tone:["void",e=>`rt.tone(${e})`],noTone:["void",e=>`rt.noTone(${e})`],randomSeed:["void",e=>`rt.randomSeed(${e})`],random:["long",e=>`rt.random(${e})`],map:["long",e=>`Math.trunc(rt.map(${e}))`],sqrt:["float",e=>`Math.sqrt(${e})`],pow:["float",e=>`Math.pow(${e})`],sin:["float",e=>`Math.sin(${e})`],cos:["float",e=>`Math.cos(${e})`],tan:["float",e=>`Math.tan(${e})`],log:["float",e=>`Math.log(${e})`],exp:["float",e=>`Math.exp(${e})`],floor:["float",e=>`Math.floor(${e})`],ceil:["float",e=>`Math.ceil(${e})`],round:["long",e=>`Math.round(${e})`],sq:["same",e=>`((${e})*(${e}))`],abs:["same",e=>`Math.abs(${e})`],min:["same2",e=>`Math.min(${e})`],max:["same2",e=>`Math.max(${e})`],constrain:["same3",e=>`rt.constrain(${e})`],bitRead:["int",e=>`rt.bitRead(${e})`],lowByte:["byte",e=>`((${e})&255)`],highByte:["byte",e=>`(((${e})>>8)&255)`],digitalPinToInterrupt:["int",e=>`(${e})`]},Ct=class{constructor(t){this.toks=T1(Ht(t)),this.p=0,this.scopes=[new Map],this.funcs=new Map,this.tempCount=0,this.out=[],this.curFn=null}get tok(){return this.toks[this.p]}peek(t=1){return this.toks[Math.min(this.p+t,this.toks.length-1)]}err(t,n=this.tok){throw new Z(t,n.line)}isOp(t){return this.tok.t==="op"&&this.tok.v===t}eat(t){return this.isOp(t)?(this.p++,!0):!1}expect(t){this.eat(t)||this.err(`Expected '${t}' but found '${this.tok.v||"end of file"}'`)}ident(){return this.tok.t!=="id"&&this.err("Expected a name"),this.toks[this.p++].v}declare(t,n){this.scopes[this.scopes.length-1].set(t,n)}lookup(t){for(let n=this.scopes.length-1;n>=0;n--)if(this.scopes[n].has(t))return this.scopes[n].get(t)}temp(){let t="__t"+this.tempCount++;return this.temps.push(t),t}atType(){let t=0;for(;this.peek(t).t==="id"&&lt.has(this.peek(t).v);)t++;let n=this.peek(t);return n.t==="id"&&G0.has(n.v)}parseType(){for(;this.tok.t==="id"&&lt.has(this.tok.v);)this.p++;let t=!1,n=[];for(;this.tok.t==="id"&&G0.has(this.tok.v);){let i=this.toks[this.p++].v;if(i==="unsigned"?t=!0:i==="signed"||n.push(i),n.length&&!["long","short","int"].includes(i)&&i!=="unsigned")break}let r=n.filter(i=>i!=="int").pop()||(n.length,"int");n.length===0&&!t&&this.err("Expected a type");let s;switch(r){case"void":s="void";break;case"int":case"short":case"int16_t":s=t?"uint":"int";break;case"word":case"uint16_t":s="uint";break;case"long":case"int32_t":s=t?"ulong":"long";break;case"uint32_t":case"size_t":s="ulong";break;case"byte":case"uint8_t":s="byte";break;case"char":case"int8_t":s=t?"byte":"char";break;case"bool":case"boolean":s="bool";break;case"float":case"double":s="float";break;case"String":s="String";break;case"Servo":s="Servo";break;default:s="int"}return this.isOp("*")&&(this.p++,s!=="char"&&this.err("Pointers are not supported (only char* strings)"),s="String"),s}prescan(){let t=this.p,n=0;for(this.p=0;this.tok.t!=="eof";){let r=this.tok;if(r.t==="op"&&r.v==="{"&&n++,r.t==="op"&&r.v==="}"&&n--,n===0&&this.atType()){let s=this.p;try{let i=this.parseType();if(this.tok.t==="id"&&this.peek().t==="op"&&this.peek().v==="("){let o=this.ident();this.funcs.set(o,{ret:i,name:o})}}catch{}this.p=Math.max(s+1,this.p);continue}this.p++}this.p=t}compile(){this.prescan(),this.temps=[];let t=[];for(;this.tok.t!=="eof";)t.push(this.topLevel());if(!this.funcs.has("setup"))throw new Z("The sketch needs a 'void setup()' function",1);if(!this.funcs.has("loop"))throw new Z("The sketch needs a 'void loop()' function",1);return`${this.temps.length?`var ${this.temps.join(",")};
`:""}${t.join(`
`)}
return { setup: u_setup, loop: u_loop };`}topLevel(){if(this.eat(";"))return"";this.atType()||this.err(`Unexpected '${this.tok.v}' at top level`);let t=this.tok,n=this.parseType(),r=this.ident();return this.isOp("(")?this.funcDef(n,r):(this.p-=1,this.varDecl(n,!0,t))}funcDef(t,n){this.expect("(");let r=[];if(!this.isOp(")"))if(this.tok.t==="id"&&this.tok.v==="void"&&this.peek().v===")")this.p++;else do{let E=this.parseType(),C=this.ident();this.isOp("[")&&this.err("Array parameters are not supported"),r.push([C,E])}while(this.eat(","));this.expect(")");let s=this.funcs.get(n)||{ret:t,name:n};if(s.params=r.map(E=>E[1]),this.funcs.set(n,s),this.eat(";"))return"";this.scopes.push(new Map),r.forEach(([E,C])=>this.declare(E,C));let i=this.curFn;this.curFn={ret:t,name:n};let o=this.temps,a=this.block(!0);this.curFn=i,this.scopes.pop();let F=r.map(([E])=>"v_"+E).join(",");return`async function u_${n}(${F}){${a}}`}block(t=!1){this.expect("{"),t||this.scopes.push(new Map);let n=[];for(;!this.isOp("}");)this.tok.t==="eof"&&this.err("Missing '}'"),n.push(this.statement());return this.p++,t||this.scopes.pop(),n.join("")}varDecl(t,n,r){let s=[];do{let i=this.ident(),o=null,a=!1;this.eat("[")&&(a=!0,this.isOp("]")||(o=this.expr().code),this.expect("]"),this.isOp("[")&&this.err("Multi-dimensional arrays are not supported"));let F=null,E=null;if(this.eat("="))if(a){this.expect("{");let c=[];if(!this.isOp("}"))do{if(this.isOp("}"))break;let l=this.assign();c.push(o0(l.code,l.type,t))}while(this.eat(","));this.expect("}"),F=`[${c.join(",")}]`,o===null&&(o=String(c.length)),c.length&&(F=`rt.arr(${o},${z(t,"0")},[${c.join(",")}])`)}else{let c=this.assign();F=t==="String"?c.type==="String"||c.type==="cstr"?c.code:`rt.str(${c.code},'${c.type}')`:o0(c.code,c.type,t),E=c.type}else t==="Servo"&&this.isOp("(")&&this.err("Unexpected (");let C=t==="String"?"''":t==="Servo"?"new rt.Servo()":"0";a?(o===null&&this.err("Array size missing"),this.declare(i,{arr:t,len:o}),s.push(`${n?"var":"let"} v_${i}=${F||`rt.arr(${o},${C},[])`};`)):(this.declare(i,t),s.push(`${n?"var":"let"} v_${i}=${F!=null?F:C};`))}while(this.eat(","));return this.expect(";"),s.join("")}chk(){return"if(++rt.ops>1000){rt.ops=0;await rt.busy();}"}statement(){let t=this.tok;if(t.t==="op"){if(t.v==="{")return`{${this.block()}}`;if(t.v===";")return this.p++,""}if(t.t==="id"){switch(t.v){case"if":{this.p++,this.expect("(");let r=this.expr();this.expect(")");let s=this.scoped(()=>this.statement()),i=`if(${r.code}){${s}}`;if(this.tok.t==="id"&&this.tok.v==="else"){this.p++;let o=this.scoped(()=>this.statement());i+=`else{${o}}`}return i}case"while":{this.p++,this.expect("(");let r=this.expr();this.expect(")");let s=this.scoped(()=>this.statement());return`while(${r.code}){${this.chk()}${s}}`}case"do":{this.p++;let r=this.scoped(()=>this.statement());this.tok.t==="id"&&this.tok.v==="while"||this.err("Expected 'while' after do-block"),this.p++,this.expect("(");let s=this.expr();return this.expect(")"),this.expect(";"),`do{${this.chk()}${r}}while(${s.code});`}case"for":{this.p++,this.expect("("),this.scopes.push(new Map);let r="";if(this.atType()){let a=this.parseType();r=this.varDecl(a,!1).replace(/;$/,""),r=r.replace(/;let /g,",").replace(/;$/,"")}else this.isOp(";")||(r=this.expr().code),this.expect(";");let s="true";this.isOp(";")||(s=this.expr().code),this.expect(";");let i="";if(!this.isOp(")"))for(i=this.expr().code;this.eat(",");)i+=","+this.expr().code;this.expect(")");let o=this.scoped(()=>this.statement());return this.scopes.pop(),`for(${r};${s};${i}){${this.chk()}${o}}`}case"return":{if(this.p++,this.eat(";"))return"return;";let r=this.expr();this.expect(";");let s=this.curFn?this.curFn.ret:"int";return`return ${o0(r.code,r.type,s)};`}case"break":return this.p++,this.expect(";"),"break;";case"continue":return this.p++,this.expect(";"),"continue;";case"switch":{this.p++,this.expect("(");let r=this.expr();this.expect(")"),this.expect("{"),this.scopes.push(new Map);let s=`switch(${r.code}){`;for(;!this.isOp("}");)if(this.tok.t==="id"&&this.tok.v==="case"){this.p++;let i=this.ternary();this.expect(":"),s+=`case ${i.code}:`}else this.tok.t==="id"&&this.tok.v==="default"?(this.p++,this.expect(":"),s+="default:"):s+=this.statement();return this.p++,this.scopes.pop(),s+"}"}case"goto":this.err("goto is not supported")}if(this.atType()){let r=this.parseType();return this.varDecl(r,!1)}}let n=this.expr();return this.expect(";"),n.code+";"}scoped(t){this.scopes.push(new Map);let n=t();return this.scopes.pop(),n}expr(){let t=this.assign();for(;this.isOp(",")&&this._commaOk;){this.p++;let n=this.assign();t={code:`(${t.code},${n.code})`,type:n.type}}return t}lvalueInfo(t){return t.lv||null}assign(){let t=this.ternary();if(this.tok.t==="op"&&["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="].includes(this.tok.v)){let n=this.toks[this.p++].v;t.lv||this.err("Left side of assignment is not a variable");let r=this.assign(),s=t.type;if(n==="=")return s==="String"?{code:`(${t.code}=${r.type==="String"||r.type==="cstr"?r.code:`rt.str(${r.code},'${r.type}')`})`,type:s}:{code:`(${t.code}=${o0(r.code,r.type,s)})`,type:s};let i=this.binop(n.slice(0,-1),t,r);return s==="String"?{code:`(${t.code}=${i.code})`,type:s}:{code:`(${t.code}=${o0(i.code,i.type,s)})`,type:s}}return t}ternary(){let t=this.binary(0);if(this.eat("?")){let n=this.assign();this.expect(":");let r=this.assign(),s=n.type==="float"||r.type==="float"?"float":n.type;return{code:`(${t.code}?${n.code}:${r.code})`,type:s}}return t}binary(t){let n={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},r=this.unary();for(;;){let s=this.tok;if(s.t!=="op"||!(s.v in n)||n[s.v]<t)break;let i=n[s.v];this.p++;let o=this.binary(i+1);r=this.binop(s.v,r,o)}return r}binop(t,n,r){let s=a=>a.type==="String"||a.type==="cstr";if(t==="&&")return{code:`((${n.code})&&(${r.code})?1:0)`,type:"bool"};if(t==="||")return{code:`((${n.code})||(${r.code})?1:0)`,type:"bool"};if(["==","!=","<",">","<=",">="].includes(t)){let a=t==="=="?"===":t==="!="?"!==":t;return{code:`((${n.code})${a}(${r.code})?1:0)`,type:"bool"}}if(t==="+"&&(s(n)||s(r))){let a=F=>s(F)?F.code:`rt.str(${F.code},'${F.type}')`;return{code:`(${a(n)}+${a(r)})`,type:"String"}}if((s(n)||s(r))&&this.err(`Operator ${t} cannot be used on strings`),n.type==="float"||r.type==="float")return["%","&","|","^","<<",">>"].includes(t)&&this.err(`Operator ${t} needs integer operands`),{code:`(${n.code}${t}${r.code})`,type:"float"};let o=y0(n.type,r.type);switch(t){case"/":return{code:`rt.idiv(${n.code},${r.code})`,type:o};case"%":return{code:`rt.imod(${n.code},${r.code})`,type:o};case"*":return{code:z(o,`rt.mul(${n.code},${r.code})`),type:o};case"+":case"-":return{code:z(o,`(${n.code}${t}${r.code})`),type:o};case"<<":return{code:z(n.type==="byte"||n.type==="char"||n.type==="bool"?"int":n.type,`(${n.code}<<${r.code})`),type:n.type==="byte"||n.type==="char"||n.type==="bool"?"int":n.type};case">>":return{code:`(${n.code}>>${r.code})`,type:n.type};default:return{code:z(o,`(${n.code}${t}${r.code})`),type:o}}}unary(){let t=this.tok;if(t.t==="op"){if(t.v==="!")return this.p++,{code:`(${this.unary().code}?0:1)`,type:"bool"};if(t.v==="-"){this.p++;let n=this.unary();return{code:`(-${n.code})`,type:n.type==="byte"||n.type==="bool"||n.type==="char"?"int":n.type}}if(t.v==="+")return this.p++,this.unary();if(t.v==="~"){this.p++;let n=this.unary(),r=y0(n.type,"int");return{code:z(r,`(~${n.code})`),type:r}}if(t.v==="++"||t.v==="--"){this.p++;let n=this.unary();return n.lv||this.err("++/-- needs a variable"),{code:`(${n.code}=${z(n.type,`${n.code}${t.v[0]}1`)})`,type:n.type}}if(t.v==="("&&this.castAhead()){this.p++;let n=this.parseType();this.expect(")");let r=this.unary();return{code:o0(r.code,r.type,n),type:n}}}return this.postfix()}castAhead(){let t=1;for(;this.peek(t).t==="id"&&lt.has(this.peek(t).v);)t++;let n=this.peek(t);if(!(n.t==="id"&&G0.has(n.v)))return!1;for(;this.peek(t).t==="id"&&G0.has(this.peek(t).v);)t++;return this.peek(t).t==="op"&&this.peek(t).v==="*"&&t++,this.peek(t).t==="op"&&this.peek(t).v===")"}postfix(){let t=this.primary();for(;;)if(this.isOp("[")){this.p++;let n=this.expr();this.expect("]"),t.arrOf||this.err("Only arrays can be indexed"),t={code:`${t.code}[rt.idx(${n.code},${t.len})]`,type:t.arrOf,lv:!0}}else if(this.isOp("++")||this.isOp("--")){let n=this.toks[this.p++].v;t.lv||this.err("++/-- needs a variable");let r=this.temp();t={code:`(${r}=${t.code},${t.code}=${z(t.type,`${r}${n[0]}1`)},${r})`,type:t.type}}else if(this.isOp(".")){this.p++;let n=this.ident();t=this.method(t,n)}else break;return t}args(){this.expect("(");let t=[];if(!this.isOp(")"))do t.push(this.assign());while(this.eat(","));return this.expect(")"),t}method(t,n){if(t.serial){let r=this.args(),s=(i,o="void")=>({code:`rt.${i}`,type:o});switch(n){case"begin":case"end":case"flush":case"setTimeout":return{code:"0",type:"void"};case"print":case"println":{let i=n==="println";if(r.length===0)return s(`serialPrint('',0,${i})`);let o=r[0],a=Gt(o.type)?o.type==="char"?"c":"i":o.type==="float"?"f":"s",F=r[1]?r[1].code:a==="f"?2:10;return s(`serialPrint(${o.code},'${a}',${i},${F})`)}case"write":return s(`serialPrint(${r[0].code},'c',false,10)`);case"available":return s("serialAvailable()","int");case"read":return s("serialRead()","int");case"peek":return s("serialPeek()","int");case"parseInt":return s("serialParseInt()","long");case"parseFloat":return s("serialParseFloat()","float");case"readString":return s("serialReadString()","String");case"readStringUntil":return s(`serialReadUntil(${r[0].code})`,"String");default:this.err(`Serial.${n}() is not supported`)}}if(t.type==="Servo"){let r=this.args();return["attach","detach","write","writeMicroseconds","read","attached"].includes(n)||this.err(`Servo.${n}() is not supported`),{code:`${t.code}.${n}(${r.map(i=>i.code).join(",")})`,type:n==="read"?"int":n==="attached"?"bool":"void"}}if(t.type==="String"||t.type==="cstr"){let r=this.args(),s=t.code,i=r.map(o=>o.code).join(",");switch(n){case"length":return{code:`${s}.length`,type:"int"};case"charAt":return{code:`rt.charAt(${s},${i})`,type:"char"};case"substring":return{code:`${s}.substring(${i})`,type:"String"};case"indexOf":return{code:`${s}.indexOf(${r[0].type==="char"?`String.fromCharCode(${r[0].code})`:r[0].code})`,type:"int"};case"toInt":return{code:`(parseInt(${s})||0)`,type:"long"};case"toFloat":return{code:`(parseFloat(${s})||0)`,type:"float"};case"equals":return{code:`(${s}===${i}?1:0)`,type:"bool"};case"startsWith":return{code:`(${s}.startsWith(${i})?1:0)`,type:"bool"};case"endsWith":return{code:`(${s}.endsWith(${i})?1:0)`,type:"bool"};case"trim":if(t.lv)return{code:`(${s}=${s}.trim())`,type:"void"};break;case"toUpperCase":if(t.lv)return{code:`(${s}=${s}.toUpperCase())`,type:"void"};break;case"toLowerCase":if(t.lv)return{code:`(${s}=${s}.toLowerCase())`,type:"void"};break;case"concat":if(t.lv)return{code:`(${s}+=rt.str(${i},'${r[0].type}'))`,type:"void"};break;case"isEmpty":return{code:`(${s}.length===0?1:0)`,type:"bool"}}this.err(`String.${n}() is not supported`)}this.err(`Unknown method .${n}()`)}primary(){let t=this.tok;if(t.t==="num"){if(this.p++,t.float)return{code:String(t.v),type:"float"};let n=t.ulong?"ulong":t.long||t.v>32767?t.unsigned||t.v>2147483647?"ulong":"long":t.unsigned?"uint":"int";return{code:String(t.v),type:n}}if(t.t==="chr")return this.p++,{code:String(t.v),type:"char"};if(t.t==="str")return this.p++,{code:JSON.stringify(t.v),type:"cstr"};if(t.t==="op"&&t.v==="("){this.p++;let n=this._commaOk;this._commaOk=!0;let r=this.expr();return this._commaOk=n,this.expect(")"),{code:`(${r.code})`,type:r.type,lv:!1}}if(t.t==="id"){let n=t.v;if(n==="Serial")return this.p++,{code:"rt",type:"Serial",serial:!0};if(n==="sizeof"){this.p++,this.expect("(");let s;if(this.atType()){let i=this.parseType();s=K0[i]||2}else{let i=this.ident(),o=this.lookup(i);this.eat("[")?(this.expr(),this.expect("]"),s=K0[o&&o.arr]||2):o&&o.arr?s=`(${o.len})*${K0[o.arr]||2}`:s=K0[o]||2}return this.expect(")"),{code:`(${s})`,type:"uint"}}if(this.atType()&&this.peek().t==="op"&&this.peek().v==="("){let s=this.parseType(),i=this.args();return{code:o0(i[0].code,i[0].type,s),type:s}}let r=this.lookup(n);if(r!==void 0)return this.p++,r&&r.arr?{code:"v_"+n,type:"ptr",arrOf:r.arr,len:r.len,lv:!1}:{code:"v_"+n,type:r,lv:!0};if(this.peek().t==="op"&&this.peek().v==="("){this.p++;let s=this.args();if(this.funcs.has(n)){let F=this.funcs.get(n),E=s.map((C,c)=>{let l=F.params&&F.params[c];return l==="String"&&C.type!=="String"&&C.type!=="cstr"?`rt.str(${C.code},'${C.type}')`:l?o0(C.code,C.type,l):C.code});return{code:`(await u_${n}(${E.join(",")}))`,type:F.ret}}let i=v1[n];i||this.err(`Unknown function '${n}'. It may not be supported by the simulator's sketch mode.`,t);let o=i[0],a=s.map(F=>F.type);return o==="same"?o=a[0]==="float"?"float":y0(a[0],"int"):(o==="same2"||o==="same3")&&(o=a.includes("float")?"float":y0(a[0],a[1])),{code:i[1](s.map(F=>F.code).join(",")),type:o}}if(n in m0)return this.p++,{code:String(m0[n]),type:k1.has(n)?"float":n==="true"||n==="false"?"bool":"int"};this.err(`'${n}' was not declared in this scope`,t)}this.err(`Unexpected '${t.v||"end of file"}'`)}};m0.true=1;m0.false=0;function Kt(e){return new Ct(e).compile()}var z0=class{constructor(t,n){this.io=t,this.onSerial=n||(()=>{}),this.now=0,this.sleepers=[],this.inbuf=[],this.ops=0,this.seed=12345,this.running=!1;let r=this;this.Servo=class{constructor(){this.pin=-1,this.angle=90}attach(s){this.pin=s,r.io.servoPulse(s,this.us())}detach(){r.io.servoPulse(this.pin,0),this.pin=-1}write(s){this.angle=Math.min(180,Math.max(0,s)),this.pin>=0&&r.io.servoPulse(this.pin,this.us())}writeMicroseconds(s){this.angle=Math.min(180,Math.max(0,(s-544)*180/1856)),this.pin>=0&&r.io.servoPulse(this.pin,s)}read(){return Math.round(this.angle)}attached(){return this.pin>=0?1:0}us(){return Math.round(544+1856*this.angle/180)}}}millis(){return Math.floor(this.now)>>>0}micros(){return Math.floor(this.now*1e3)>>>0}delay(t){return t=Math.max(0,+t||0),new Promise(n=>{this.sleepers.push({at:this.now+t,res:n})})}busy(){return this.delay(2)}schedule(t,n){this.sleepers.push({at:this.now+t,res:n,cb:!0})}async advance(t){await J();let n=this.now+t;for(;;){let r=-1;for(let i=0;i<this.sleepers.length;i++)this.sleepers[i].at<=n&&(r<0||this.sleepers[i].at<this.sleepers[r].at)&&(r=i);if(r<0)break;let s=this.sleepers.splice(r,1)[0];this.now=Math.max(this.now,s.at),this.onTime&&this.onTime(this.now),s.res(),s.cb||await J()}this.now=n,this.onTime&&this.onTime(this.now)}pinMode(t,n){this.io.pinMode(t,n)}digitalWrite(t,n){this.io.digitalWrite(t,n?1:0)}digitalRead(t){return this.io.digitalRead(t)?1:0}analogRead(t){return this.io.analogRead(t>=14?t:t+14)}analogWrite(t,n){this.io.analogWrite(t,Math.min(255,Math.max(0,n)))}tone(t,n,r){if(this.io.tone(t,n),r){let s=this.toneTok=(this.toneTok||0)+1;this.schedule(r,()=>{this.toneTok===s&&this.io.noTone(t)})}}noTone(t){this.toneTok=(this.toneTok||0)+1,this.io.noTone(t)}idiv(t,n){return n===0?0:Math.trunc(t/n)}imod(t,n){return n===0?0:t%n}mul(t,n){let r=t*n;return Math.abs(r)<2**52?r:Math.imul(t,n)}map(t,n,r,s,i){return r===n?s:(t-n)*(i-s)/(r-n)+s}constrain(t,n,r){return t<n?n:t>r?r:t}bitRead(t,n){return t>>n&1}randomSeed(t){this.seed=t>>>0||1}rand(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}random(t,n){return n===void 0&&(n=t,t=0),n<=t?t:t+Math.floor(this.rand()*(n-t))}idx(t,n){if(t<0||t>=n)throw new Error(`Array index ${t} is out of range (size ${n})`);return t}arr(t,n,r){let s=new Array(t).fill(n);return r.forEach((i,o)=>{s[o]=i}),s}charAt(t,n){return n>=0&&n<t.length?t.charCodeAt(n):0}str(t,n){return typeof t=="string"?t:n==="char"?String.fromCharCode(t):n==="float"?Number(t).toFixed(2):String(t)}serialPrint(t,n,r,s){let i;n==="c"?i=typeof t=="string"?t:String.fromCharCode(t):n==="f"?i=Number(t).toFixed(s):n==="i"?(i=s===10?String(t):(t>>>0).toString(s).toUpperCase(),s!==10&&t<0&&(i=(t>>>0).toString(s).toUpperCase())):i=String(t),this.onSerial(i+(r?`\r
`:""))}pushSerialIn(t){for(let n of t)this.inbuf.push(n.charCodeAt(0))}serialAvailable(){return this.inbuf.length}serialRead(){return this.inbuf.length?this.inbuf.shift():-1}serialPeek(){return this.inbuf.length?this.inbuf[0]:-1}serialParseInt(){for(;this.inbuf.length&&!/[-0-9]/.test(String.fromCharCode(this.inbuf[0]));)this.inbuf.shift();let t="";for(;this.inbuf.length&&/[-0-9]/.test(String.fromCharCode(this.inbuf[0]));)t+=String.fromCharCode(this.inbuf.shift());return parseInt(t,10)||0}serialParseFloat(){for(;this.inbuf.length&&!/[-0-9.]/.test(String.fromCharCode(this.inbuf[0]));)this.inbuf.shift();let t="";for(;this.inbuf.length&&/[-0-9.]/.test(String.fromCharCode(this.inbuf[0]));)t+=String.fromCharCode(this.inbuf.shift());return parseFloat(t)||0}serialReadString(){let t="";for(;this.inbuf.length;)t+=String.fromCharCode(this.inbuf.shift());return t}serialReadUntil(t){let n="";for(;this.inbuf.length;){let r=this.inbuf.shift();if(r===t)break;n+=String.fromCharCode(r)}return n}load(t){let n=Object.getPrototypeOf(async function(){}).constructor;return this.program=new n("rt",t)(this),this.program}async start(){this.running=!0,this.error=null;try{let t=await this.program;for(await t.setup();this.running;){let n=this.now;await t.loop(),this.now===n&&await this.delay(.1)}}catch(t){if(t&&t.stopped)return;this.error=t,this.running=!1,this.onSerial(`\r
[runtime error] ${t&&t.message?t.message:t}\r
`)}}stop(){this.running=!1,this.sleepers=[]}};function J(){return typeof setImmediate!="undefined"?new Promise(e=>setImmediate(e)):typeof MessageChannel!="undefined"?new Promise(e=>{J.ch||(J.ch=new MessageChannel,J.q=[],J.ch.port1.onmessage=()=>{let t=J.q.shift();t&&t()}),J.q.push(e),J.ch.port2.postMessage(0)}):new Promise(e=>typeof setImmediate!="undefined"?setImmediate(e):setTimeout(e,0))}function ht(e,t){let n=e.dataView.getUint16(93,!0);e.data[n]=e.pc&255,e.data[n-1]=e.pc>>8&255,e.pc22Bits&&(e.data[n-2]=e.pc>>16&255),e.dataView.setUint16(93,n-(e.pc22Bits?3:2),!0),e.data[95]&=127,e.cycles+=2,e.pc=t}var P1=256,U1=128,S0=class{constructor(t,n=8192){this.progMem=t,this.sramBytes=n,this.data=new Uint8Array(this.sramBytes+P1),this.data16=new Uint16Array(this.data.buffer),this.dataView=new DataView(this.data.buffer),this.progBytes=new Uint8Array(this.progMem.buffer),this.readHooks=[],this.writeHooks=[],this.pendingInterrupts=new Array(U1),this.nextClockEvent=null,this.clockEventPool=[],this.pc22Bits=this.progBytes.length>131072,this.gpioPorts=new Set,this.gpioByPort=[],this.onWatchdogReset=()=>{},this.pc=0,this.cycles=0,this.nextInterrupt=-1,this.maxInterrupt=0,this.reset()}reset(){this.SP=this.data.length-1,this.pc=0,this.pendingInterrupts.fill(null),this.nextInterrupt=-1,this.nextClockEvent=null}readData(t){return t>=32&&this.readHooks[t]?this.readHooks[t](t):this.data[t]}writeData(t,n,r=255){let s=this.writeHooks[t];s&&s(n,this.data[t],t,r)||(this.data[t]=n)}get SP(){return this.dataView.getUint16(93,!0)}set SP(t){this.dataView.setUint16(93,t,!0)}get SREG(){return this.data[95]}get interruptsEnabled(){return!!(this.SREG&128)}setInterruptFlag(t){let{flagRegister:n,flagMask:r,enableRegister:s,enableMask:i}=t;t.inverseFlag?this.data[n]&=~r:this.data[n]|=r,this.data[s]&i&&this.queueInterrupt(t)}updateInterruptEnable(t,n){let{enableMask:r,flagRegister:s,flagMask:i,inverseFlag:o}=t;if(n&r){let a=this.data[s]&i;(o?!a:a)&&this.queueInterrupt(t)}else this.clearInterrupt(t,!1)}queueInterrupt(t){let{address:n}=t;this.pendingInterrupts[n]=t,(this.nextInterrupt===-1||this.nextInterrupt>n)&&(this.nextInterrupt=n),n>this.maxInterrupt&&(this.maxInterrupt=n)}clearInterrupt({address:t,flagRegister:n,flagMask:r},s=!0){s&&(this.data[n]&=~r);let{pendingInterrupts:i,maxInterrupt:o}=this;if(i[t]&&(i[t]=null,this.nextInterrupt===t)){this.nextInterrupt=-1;for(let a=t+1;a<=o;a++)if(i[a]){this.nextInterrupt=a;break}}}clearInterruptByFlag(t,n){let{flagRegister:r,flagMask:s}=t;n&s&&(this.data[r]&=~s,this.clearInterrupt(t))}addClockEvent(t,n){let{clockEventPool:r}=this;n=this.cycles+Math.max(1,n);let s=r.pop(),i=s!=null?s:{cycles:n,callback:t,next:null};i.cycles=n,i.callback=t;let{nextClockEvent:o}=this,a=null;for(;o&&o.cycles<n;)a=o,o=o.next;return a?(a.next=i,i.next=o):(this.nextClockEvent=i,i.next=o),t}updateClockEvent(t,n){return this.clearClockEvent(t)?(this.addClockEvent(t,n),!0):!1}clearClockEvent(t){let{nextClockEvent:n}=this;if(!n)return!1;let{clockEventPool:r}=this,s=null;for(;n;){if(n.callback===t)return s?s.next=n.next:this.nextClockEvent=n.next,r.length<10&&r.push(n),!0;s=n,n=n.next}return!1}tick(){let{nextClockEvent:t}=this;t&&t.cycles<=this.cycles&&(t.callback(),this.nextClockEvent=t.next,this.clockEventPool.length<10&&this.clockEventPool.push(t));let{nextInterrupt:n}=this;if(this.interruptsEnabled&&n>=0){let r=this.pendingInterrupts[n];ht(this,r.address),r.constant||this.clearInterrupt(r)}}};function w0(e){return(e&65039)===36864||(e&65039)===37376||(e&65038)===37902||(e&65038)===37900}function dt(e){let t=e.progMem[e.pc];if((t&64512)===7168){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=n+r+(e.data[95]&1),i=s&255;e.data[(t&496)>>4]=i;let o=e.data[95]&192;o|=i?0:2,o|=128&i?4:0,o|=(i^r)&(n^i)&128?8:0,o|=o>>2&1^o>>3&1?16:0,o|=s&256?1:0,o|=1&(n&r|r&~i|~i&n)?32:0,e.data[95]=o}else if((t&64512)===3072){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=n+r&255;e.data[(t&496)>>4]=s;let i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=(s^r)&(s^n)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=n+r&256?1:0,i|=1&(n&r|r&~s|~s&n)?32:0,e.data[95]=i}else if((t&65280)===38400){let n=2*((t&48)>>4)+24,r=e.dataView.getUint16(n,!0),s=r+(t&15|(t&192)>>2)&65535;e.dataView.setUint16(n,s,!0);let i=e.data[95]&224;i|=s?0:2,i|=32768&s?4:0,i|=~r&s&32768?8:0,i|=i>>2&1^i>>3&1?16:0,i|=~s&r&32768?1:0,e.data[95]=i,e.cycles++}else if((t&64512)===8192){let n=e.data[(t&496)>>4]&e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&61440)===28672){let n=e.data[((t&240)>>4)+16]&(t&15|(t&3840)>>4);e.data[((t&240)>>4)+16]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&65039)===37893){let n=e.data[(t&496)>>4],r=n>>>1|128&n;e.data[(t&496)>>4]=r;let s=e.data[95]&224;s|=r?0:2,s|=128&r?4:0,s|=n&1,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if((t&65423)===38024)e.data[95]&=~(1<<((t&112)>>4));else if((t&65032)===63488){let n=t&7,r=(t&496)>>4;e.data[r]=~(1<<n)&e.data[r]|(e.data[95]>>6&1)<<n}else if((t&64512)===62464)e.data[95]&1<<(t&7)||(e.pc=e.pc+(((t&504)>>3)-(t&512?64:0)),e.cycles++);else if((t&64512)===61440)e.data[95]&1<<(t&7)&&(e.pc=e.pc+(((t&504)>>3)-(t&512?64:0)),e.cycles++);else if((t&65423)===37896)e.data[95]|=1<<((t&112)>>4);else if((t&65032)===64e3){let n=e.data[(t&496)>>4],r=t&7;e.data[95]=e.data[95]&191|(n>>r&1?64:0)}else if((t&65038)===37902){let n=e.progMem[e.pc+1]|(t&1)<<16|(t&496)<<13,r=e.pc+2,s=e.dataView.getUint16(93,!0),{pc22Bits:i}=e;e.data[s]=255&r,e.data[s-1]=r>>8&255,i&&(e.data[s-2]=r>>16&255),e.dataView.setUint16(93,s-(i?3:2),!0),e.pc=n-1,e.cycles+=i?4:3}else if((t&65280)===38912){let n=t&248,r=t&7,s=e.readData((n>>3)+32),i=1<<r;e.writeData((n>>3)+32,s&~i,i)}else if((t&65039)===37888){let n=(t&496)>>4,r=255-e.data[n];e.data[n]=r;let s=e.data[95]&225|1;s|=r?0:2,s|=128&r?4:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if((t&64512)===5120){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=n-r,i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=(n^r)&(n^s)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=r>n?1:0,i|=1&(~n&r|r&s|s&~n)?32:0,e.data[95]=i}else if((t&64512)===1024){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=e.data[95],i=n-r-(s&1);s=s&192|(!i&&s>>1&1?2:0)|(r+(s&1)>n?1:0),s|=128&i?4:0,s|=(n^r)&(n^i)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=s}else if((t&61440)===12288){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,s=n-r,i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=(n^r)&(n^s)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=r>n?1:0,i|=1&(~n&r|r&s|s&~n)?32:0,e.data[95]=i}else if((t&64512)===4096){if(e.data[(t&496)>>4]===e.data[t&15|(t&512)>>5]){let n=e.progMem[e.pc+1],r=w0(n)?2:1;e.pc+=r,e.cycles+=r}}else if((t&65039)===37898){let n=e.data[(t&496)>>4],r=n-1;e.data[(t&496)>>4]=r;let s=e.data[95]&225;s|=r?0:2,s|=128&r?4:0,s|=n===128?8:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if(t===38169){let n=e.pc+1,r=e.dataView.getUint16(93,!0),s=e.data[92];e.data[r]=n&255,e.data[r-1]=n>>8&255,e.data[r-2]=n>>16&255,e.dataView.setUint16(93,r-3,!0),e.pc=(s<<16|e.dataView.getUint16(30,!0))-1,e.cycles+=3}else if(t===37913){let n=e.data[92];e.pc=(n<<16|e.dataView.getUint16(30,!0))-1,e.cycles++}else if(t===38360){let n=e.data[91];e.data[0]=e.progBytes[n<<16|e.dataView.getUint16(30,!0)],e.cycles+=2}else if((t&65039)===36870){let n=e.data[91];e.data[(t&496)>>4]=e.progBytes[n<<16|e.dataView.getUint16(30,!0)],e.cycles+=2}else if((t&65039)===36871){let n=e.data[91],r=e.dataView.getUint16(30,!0);e.data[(t&496)>>4]=e.progBytes[n<<16|r],e.dataView.setUint16(30,r+1,!0),r===65535&&(e.data[91]=(n+1)%(e.progBytes.length>>16)),e.cycles+=2}else if((t&64512)===9216){let n=e.data[(t&496)>>4]^e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&65416)===776){let n=e.data[((t&112)>>4)+16],r=e.data[(t&7)+16],s=n*r<<1;e.dataView.setUint16(0,s,!0),e.data[95]=e.data[95]&252|(65535&s?0:2)|(n*r&32768?1:0),e.cycles++}else if((t&65416)===896){let n=e.dataView.getInt8(((t&112)>>4)+16),r=e.dataView.getInt8((t&7)+16),s=n*r<<1;e.dataView.setInt16(0,s,!0),e.data[95]=e.data[95]&252|(65535&s?0:2)|(n*r&32768?1:0),e.cycles++}else if((t&65416)===904){let n=e.dataView.getInt8(((t&112)>>4)+16),r=e.data[(t&7)+16],s=n*r<<1;e.dataView.setInt16(0,s,!0),e.data[95]=e.data[95]&252|(65535&s?2:0)|(n*r&32768?1:0),e.cycles++}else if(t===38153){let n=e.pc+1,r=e.dataView.getUint16(93,!0),{pc22Bits:s}=e;e.data[r]=n&255,e.data[r-1]=n>>8&255,s&&(e.data[r-2]=n>>16&255),e.dataView.setUint16(93,r-(s?3:2),!0),e.pc=e.dataView.getUint16(30,!0)-1,e.cycles+=s?3:2}else if(t===37897)e.pc=e.dataView.getUint16(30,!0)-1,e.cycles++;else if((t&63488)===45056){let n=e.readData((t&15|(t&1536)>>5)+32);e.data[(t&496)>>4]=n}else if((t&65039)===37891){let n=e.data[(t&496)>>4],r=n+1&255;e.data[(t&496)>>4]=r;let s=e.data[95]&225;s|=r?0:2,s|=128&r?4:0,s|=n===127?8:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if((t&65038)===37900)e.pc=(e.progMem[e.pc+1]|(t&1)<<16|(t&496)<<13)-1,e.cycles+=2;else if((t&65039)===37382){let n=(t&496)>>4,r=e.data[n],s=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),s&255-r),e.data[n]=s}else if((t&65039)===37381){let n=(t&496)>>4,r=e.data[n],s=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),s|r),e.data[n]=s}else if((t&65039)===37383){let n=e.data[(t&496)>>4],r=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),n^r),e.data[(t&496)>>4]=r}else if((t&61440)===57344)e.data[((t&240)>>4)+16]=t&15|(t&3840)>>4;else if((t&65039)===36864){e.cycles++;let n=e.readData(e.progMem[e.pc+1]);e.data[(t&496)>>4]=n,e.pc++}else if((t&65039)===36876)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(26,!0));else if((t&65039)===36877){let n=e.dataView.getUint16(26,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(26,n+1,!0)}else if((t&65039)===36878){let n=e.dataView.getUint16(26,!0)-1;e.dataView.setUint16(26,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&65039)===32776)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(28,!0));else if((t&65039)===36873){let n=e.dataView.getUint16(28,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(28,n+1,!0)}else if((t&65039)===36874){let n=e.dataView.getUint16(28,!0)-1;e.dataView.setUint16(28,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&53768)===32776&&t&7|(t&3072)>>7|(t&8192)>>8)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if((t&65039)===32768)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(30,!0));else if((t&65039)===36865){let n=e.dataView.getUint16(30,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(30,n+1,!0)}else if((t&65039)===36866){let n=e.dataView.getUint16(30,!0)-1;e.dataView.setUint16(30,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&53768)===32768&&t&7|(t&3072)>>7|(t&8192)>>8)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if(t===38344)e.data[0]=e.progBytes[e.dataView.getUint16(30,!0)],e.cycles+=2;else if((t&65039)===36868)e.data[(t&496)>>4]=e.progBytes[e.dataView.getUint16(30,!0)],e.cycles+=2;else if((t&65039)===36869){let n=e.dataView.getUint16(30,!0);e.data[(t&496)>>4]=e.progBytes[n],e.dataView.setUint16(30,n+1,!0),e.cycles+=2}else if((t&65039)===37894){let n=e.data[(t&496)>>4],r=n>>>1;e.data[(t&496)>>4]=r;let s=e.data[95]&224;s|=r?0:2,s|=n&1,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if((t&64512)===11264)e.data[(t&496)>>4]=e.data[t&15|(t&512)>>5];else if((t&65280)===256){let n=2*(t&15),r=2*((t&240)>>4);e.data[r]=e.data[n],e.data[r+1]=e.data[n+1]}else if((t&64512)===39936){let n=e.data[(t&496)>>4]*e.data[t&15|(t&512)>>5];e.dataView.setUint16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65280)===512){let n=e.dataView.getInt8(((t&240)>>4)+16)*e.dataView.getInt8((t&15)+16);e.dataView.setInt16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65416)===768){let n=e.dataView.getInt8(((t&112)>>4)+16)*e.data[(t&7)+16];e.dataView.setInt16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65039)===37889){let n=(t&496)>>4,r=e.data[n],s=0-r;e.data[n]=s;let i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=s===128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=s?1:0,i|=1&(s|r)?32:0,e.data[95]=i}else if(t!==0){if((t&64512)===10240){let n=e.data[(t&496)>>4]|e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&61440)===24576){let n=e.data[((t&240)>>4)+16]|(t&15|(t&3840)>>4);e.data[((t&240)>>4)+16]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&63488)===47104)e.writeData((t&15|(t&1536)>>5)+32,e.data[(t&496)>>4]);else if((t&65039)===36879){let n=e.dataView.getUint16(93,!0)+1;e.dataView.setUint16(93,n,!0),e.data[(t&496)>>4]=e.data[n],e.cycles++}else if((t&65039)===37391){let n=e.dataView.getUint16(93,!0);e.data[n]=e.data[(t&496)>>4],e.dataView.setUint16(93,n-1,!0),e.cycles++}else if((t&61440)===53248){let n=(t&2047)-(t&2048?2048:0),r=e.pc+1,s=e.dataView.getUint16(93,!0),{pc22Bits:i}=e;e.data[s]=255&r,e.data[s-1]=r>>8&255,i&&(e.data[s-2]=r>>16&255),e.dataView.setUint16(93,s-(i?3:2),!0),e.pc+=n,e.cycles+=i?3:2}else if(t===38152){let{pc22Bits:n}=e,r=e.dataView.getUint16(93,!0)+(n?3:2);e.dataView.setUint16(93,r,!0),e.pc=(e.data[r-1]<<8)+e.data[r]-1,n&&(e.pc|=e.data[r-2]<<16),e.cycles+=n?4:3}else if(t===38168){let{pc22Bits:n}=e,r=e.dataView.getUint16(93,!0)+(n?3:2);e.dataView.setUint16(93,r,!0),e.pc=(e.data[r-1]<<8)+e.data[r]-1,n&&(e.pc|=e.data[r-2]<<16),e.cycles+=n?4:3,e.data[95]|=128}else if((t&61440)===49152)e.pc=e.pc+((t&2047)-(t&2048?2048:0)),e.cycles++;else if((t&65039)===37895){let n=e.data[(t&496)>>4],r=n>>>1|(e.data[95]&1)<<7;e.data[(t&496)>>4]=r;let s=e.data[95]&224;s|=r?0:2,s|=128&r?4:0,s|=1&n?1:0,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,e.data[95]=s}else if((t&64512)===2048){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=e.data[95],i=n-r-(s&1);e.data[(t&496)>>4]=i,s=s&192|(!i&&s>>1&1?2:0)|(r+(s&1)>n?1:0),s|=128&i?4:0,s|=(n^r)&(n^i)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=s}else if((t&61440)===16384){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,s=e.data[95],i=n-r-(s&1);e.data[((t&240)>>4)+16]=i,s=s&192|(!i&&s>>1&1?2:0)|(r+(s&1)>n?1:0),s|=128&i?4:0,s|=(n^r)&(n^i)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=s}else if((t&65280)===39424){let n=((t&248)>>3)+32,r=1<<(t&7);e.writeData(n,e.readData(n)|r,r),e.cycles++}else if((t&65280)===39168){if(!(e.readData(((t&248)>>3)+32)&1<<(t&7))){let r=e.progMem[e.pc+1],s=w0(r)?2:1;e.cycles+=s,e.pc+=s}}else if((t&65280)===39680){if(e.readData(((t&248)>>3)+32)&1<<(t&7)){let r=e.progMem[e.pc+1],s=w0(r)?2:1;e.cycles+=s,e.pc+=s}}else if((t&65280)===38656){let n=2*((t&48)>>4)+24,r=e.dataView.getUint16(n,!0),s=t&15|(t&192)>>2,i=r-s;e.dataView.setUint16(n,i,!0);let o=e.data[95]&192;o|=i?0:2,o|=32768&i?4:0,o|=r&~i&32768?8:0,o|=o>>2&1^o>>3&1?16:0,o|=s>r?1:0,o|=1&(~r&s|s&i|i&~r)?32:0,e.data[95]=o,e.cycles++}else if((t&65032)===64512){if(!(e.data[(t&496)>>4]&1<<(t&7))){let n=e.progMem[e.pc+1],r=w0(n)?2:1;e.cycles+=r,e.pc+=r}}else if((t&65032)===65024){if(e.data[(t&496)>>4]&1<<(t&7)){let n=e.progMem[e.pc+1],r=w0(n)?2:1;e.cycles+=r,e.pc+=r}}else if(t!==38280){if(t!==38376){if(t!==38392){if((t&65039)===37376){let n=e.data[(t&496)>>4],r=e.progMem[e.pc+1];e.writeData(r,n),e.pc++,e.cycles++}else if((t&65039)===37388)e.writeData(e.dataView.getUint16(26,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)===37389){let n=e.dataView.getUint16(26,!0);e.writeData(n,e.data[(t&496)>>4]),e.dataView.setUint16(26,n+1,!0),e.cycles++}else if((t&65039)===37390){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(26,!0)-1;e.dataView.setUint16(26,r,!0),e.writeData(r,n),e.cycles++}else if((t&65039)===33288)e.writeData(e.dataView.getUint16(28,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)===37385){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(28,!0);e.writeData(r,n),e.dataView.setUint16(28,r+1,!0),e.cycles++}else if((t&65039)===37386){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(28,!0)-1;e.dataView.setUint16(28,r,!0),e.writeData(r,n),e.cycles++}else if((t&53768)===33288&&t&7|(t&3072)>>7|(t&8192)>>8)e.writeData(e.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)===33280)e.writeData(e.dataView.getUint16(30,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)===37377){let n=e.dataView.getUint16(30,!0);e.writeData(n,e.data[(t&496)>>4]),e.dataView.setUint16(30,n+1,!0),e.cycles++}else if((t&65039)===37378){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(30,!0)-1;e.dataView.setUint16(30,r,!0),e.writeData(r,n),e.cycles++}else if((t&53768)===33280&&t&7|(t&3072)>>7|(t&8192)>>8)e.writeData(e.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),e.data[(t&496)>>4]),e.cycles++;else if((t&64512)===6144){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],s=n-r;e.data[(t&496)>>4]=s;let i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=(n^r)&(n^s)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=r>n?1:0,i|=1&(~n&r|r&s|s&~n)?32:0,e.data[95]=i}else if((t&61440)===20480){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,s=n-r;e.data[((t&240)>>4)+16]=s;let i=e.data[95]&192;i|=s?0:2,i|=128&s?4:0,i|=(n^r)&(n^s)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=r>n?1:0,i|=1&(~n&r|r&s|s&~n)?32:0,e.data[95]=i}else if((t&65039)===37890){let n=(t&496)>>4,r=e.data[n];e.data[n]=(15&r)<<4|(240&r)>>>4}else if(t===38312)e.onWatchdogReset();else if((t&65039)===37380){let n=(t&496)>>4,r=e.data[n],s=e.data[e.dataView.getUint16(30,!0)];e.data[e.dataView.getUint16(30,!0)]=r,e.data[n]=s}}}}}e.pc=(e.pc+1)%e.progMem.length,e.cycles++}var V;(function(e){e[e.AVCC=0]="AVCC",e[e.AREF=1]="AREF",e[e.Internal1V1=2]="Internal1V1",e[e.Internal2V56=3]="Internal2V56",e[e.Reserved=4]="Reserved"})(V||(V={}));var T;(function(e){e[e.SingleEnded=0]="SingleEnded",e[e.Differential=1]="Differential",e[e.Constant=2]="Constant",e[e.Temperature=3]="Temperature"})(T||(T={}));var qt={0:{type:T.SingleEnded,channel:0},1:{type:T.SingleEnded,channel:1},2:{type:T.SingleEnded,channel:2},3:{type:T.SingleEnded,channel:3},4:{type:T.SingleEnded,channel:4},5:{type:T.SingleEnded,channel:5},6:{type:T.SingleEnded,channel:6},7:{type:T.SingleEnded,channel:7},8:{type:T.Temperature},14:{type:T.Constant,voltage:1.1},15:{type:T.Constant,voltage:0}},M1={type:T.Constant,voltage:0},Bt={ADMUX:124,ADCSRA:122,ADCSRB:123,ADCL:120,ADCH:121,DIDR0:126,adcInterrupt:42,numChannels:8,muxInputMask:15,muxChannels:qt,adcReferences:[V.AREF,V.AVCC,V.Reserved,V.Internal1V1]},O1=7,$1=8,_1=16,zt=64,ft=128,W1=31,L1=32,V1=8,N1=8,H1=3,G1=6,b0=class{constructor(t,n){this.cpu=t,this.config=n,this.channelValues=new Array(this.config.numChannels),this.avcc=5,this.aref=5,this.onADCRead=r=>{var s;let i=0;switch(r.type){case T.Constant:i=r.voltage;break;case T.SingleEnded:i=(s=this.channelValues[r.channel])!==null&&s!==void 0?s:0;break;case T.Differential:i=r.gain*((this.channelValues[r.positiveChannel]||0)-(this.channelValues[r.negativeChannel]||0));break;case T.Temperature:i=.378125;break}let o=i/this.referenceVoltage*1024,a=Math.min(Math.max(Math.floor(o),0),1023);this.cpu.addClockEvent(()=>this.completeADCRead(a),this.sampleCycles)},this.converting=!1,this.conversionCycles=25,this.ADC={address:this.config.adcInterrupt,flagRegister:this.config.ADCSRA,flagMask:_1,enableRegister:this.config.ADCSRA,enableMask:$1},t.writeHooks[n.ADCSRA]=(r,s)=>{var i;if(r&ft&&!(s&ft)&&(this.conversionCycles=25),t.data[n.ADCSRA]=r,t.updateInterruptEnable(this.ADC,r),!this.converting&&r&zt){if(!(r&ft))return this.cpu.addClockEvent(()=>this.completeADCRead(0),this.sampleCycles),!0;let o=this.cpu.data[this.config.ADMUX]&W1;t.data[n.ADCSRB]&V1&&(o|=32),o&=n.muxInputMask;let a=(i=n.muxChannels[o])!==null&&i!==void 0?i:M1;return this.converting=!0,this.onADCRead(a),!0}}}completeADCRead(t){let{ADCL:n,ADCH:r,ADMUX:s,ADCSRA:i}=this.config;this.converting=!1,this.conversionCycles=13,this.cpu.data[s]&L1?(this.cpu.data[n]=t<<6&255,this.cpu.data[r]=t>>2):(this.cpu.data[n]=t&255,this.cpu.data[r]=t>>8&3),this.cpu.data[i]&=~zt,this.cpu.setInterruptFlag(this.ADC)}get prescaler(){let{ADCSRA:t}=this.config;switch(this.cpu.data[t]&O1){case 0:case 1:return 2;case 2:return 4;case 3:return 8;case 4:return 16;case 5:return 32;case 6:return 64;case 7:default:return 128}}get referenceVoltageType(){var t;let{ADMUX:n,adcReferences:r}=this.config,s=this.cpu.data[n]>>G1&H1;return r.length>4&&this.cpu.data[n]&N1&&(s|=4),(t=r[s])!==null&&t!==void 0?t:V.Reserved}get referenceVoltage(){switch(this.referenceVoltageType){case V.AVCC:return this.avcc;case V.AREF:return this.aref;case V.Internal1V1:return 1.1;case V.Internal2V56:return 2.56;default:return this.avcc}}get sampleCycles(){return this.conversionCycles*this.prescaler}};var K1=2,z1=4,q1=8,X1=16,j1=32,Ve=K1|z1|q1|X1|j1;var Xt={EICR:105,EIMSK:61,EIFR:60,index:0,iscOffset:0,interrupt:2},jt={EICR:105,EIMSK:61,EIFR:60,index:1,iscOffset:2,interrupt:4},Yt={PCIE:0,PCICR:104,PCIFR:59,PCMSK:107,pinChangeInterrupt:6,mask:255,offset:0},Jt={PCIE:1,PCICR:104,PCIFR:59,PCMSK:108,pinChangeInterrupt:8,mask:255,offset:0},Zt={PCIE:2,PCICR:104,PCIFR:59,PCMSK:109,pinChangeInterrupt:10,mask:255,offset:0};var C0={PIN:35,DDR:36,PORT:37,pinChange:Yt,externalInterrupts:[]},pt={PIN:38,DDR:39,PORT:40,pinChange:Jt,externalInterrupts:[]},Q={PIN:41,DDR:42,PORT:43,pinChange:Zt,externalInterrupts:[null,null,Xt,jt]};var K;(function(e){e[e.Low=0]="Low",e[e.High=1]="High",e[e.Input=2]="Input",e[e.InputPullUp=3]="InputPullUp"})(K||(K={}));var g;(function(e){e[e.None=0]="None",e[e.Enable=1]="Enable",e[e.Set=2]="Set",e[e.Clear=3]="Clear",e[e.Toggle=4]="Toggle"})(g||(g={}));var l0;(function(e){e[e.LowLevel=0]="LowLevel",e[e.Change=1]="Change",e[e.FallingEdge=2]="FallingEdge",e[e.RisingEdge=3]="RisingEdge"})(l0||(l0={}));var R0=class{constructor(t,n){var r,s,i,o;this.cpu=t,this.portConfig=n,this.externalClockListeners=[],this.listeners=[],this.pinValue=0,this.overrideMask=255,this.overrideValue=0,this.lastValue=0,this.lastDdr=0,this.lastPin=0,this.openCollector=0,t.gpioPorts.add(this),t.gpioByPort[n.PORT]=this,t.writeHooks[n.DDR]=l=>{let D=t.data[n.PORT];return t.data[n.DDR]=l,this.writeGpio(D,l),this.updatePinRegister(l),!0},t.writeHooks[n.PORT]=l=>{let D=t.data[n.DDR];return t.data[n.PORT]=l,this.writeGpio(l,D),this.updatePinRegister(D),!0},t.writeHooks[n.PIN]=(l,D,w,O)=>{let I=t.data[n.PORT],u=t.data[n.DDR],x=I^l&O;return t.data[n.PORT]=x,this.writeGpio(x,u),this.updatePinRegister(u),!0};let{externalInterrupts:a}=n;this.externalInts=a.map(l=>l?{address:l.interrupt,flagRegister:l.EIFR,flagMask:1<<l.index,enableRegister:l.EIMSK,enableMask:1<<l.index}:null);let F=new Set(a.map(l=>l==null?void 0:l.EICR));for(let l of F)this.attachInterruptHook(l||0);let E=(s=(r=a.find(l=>l&&l.EIMSK))===null||r===void 0?void 0:r.EIMSK)!==null&&s!==void 0?s:0;this.attachInterruptHook(E,"mask");let C=(o=(i=a.find(l=>l&&l.EIFR))===null||i===void 0?void 0:i.EIFR)!==null&&o!==void 0?o:0;this.attachInterruptHook(C,"flag");let{pinChange:c}=n;if(this.PCINT=c?{address:c.pinChangeInterrupt,flagRegister:c.PCIFR,flagMask:1<<c.PCIE,enableRegister:c.PCICR,enableMask:1<<c.PCIE}:null,c){let{PCIFR:l,PCMSK:D}=c;t.writeHooks[l]=w=>{for(let O of this.cpu.gpioPorts){let{PCINT:I}=O;I&&t.clearInterruptByFlag(I,w)}return!0},t.writeHooks[D]=w=>{t.data[D]=w;for(let O of this.cpu.gpioPorts){let{PCINT:I}=O;I&&t.updateInterruptEnable(I,w)}return!0}}}addListener(t){this.listeners.push(t)}removeListener(t){this.listeners=this.listeners.filter(n=>n!==t)}pinState(t){let n=this.cpu.data[this.portConfig.DDR],r=this.cpu.data[this.portConfig.PORT],s=1<<t,i=r&s?K.InputPullUp:K.Input,o=this.openCollector&s?i:K.High;return n&s?this.lastValue&s?o:K.Low:i}setPin(t,n){let r=1<<t;this.pinValue&=~r,n&&(this.pinValue|=r),this.updatePinRegister(this.cpu.data[this.portConfig.DDR])}timerOverridePin(t,n){let{cpu:r,portConfig:s}=this,i=1<<t;if(n===g.None)this.overrideMask|=i,this.overrideValue&=~i;else switch(this.overrideMask&=~i,n){case g.Enable:this.overrideValue&=~i,this.overrideValue|=r.data[s.PORT]&i;break;case g.Set:this.overrideValue|=i;break;case g.Clear:this.overrideValue&=~i;break;case g.Toggle:this.overrideValue^=i;break}let o=r.data[s.DDR];this.writeGpio(r.data[s.PORT],o),this.updatePinRegister(o)}updatePinRegister(t){var n,r;let s=this.pinValue&~t|this.lastValue&t;if(this.cpu.data[this.portConfig.PIN]=s,this.lastPin!==s){for(let i=0;i<8;i++)if((s&1<<i)!==(this.lastPin&1<<i)){let o=!!(s&1<<i);this.toggleInterrupt(i,o),(r=(n=this.externalClockListeners)[i])===null||r===void 0||r.call(n,o)}this.lastPin=s}}toggleInterrupt(t,n){let{cpu:r,portConfig:s,externalInts:i,PCINT:o}=this,{externalInterrupts:a,pinChange:F}=s,E=a[t],C=i[t];if(C&&E){let{EIMSK:c,index:l,EICR:D,iscOffset:w}=E;if(r.data[c]&1<<l){let O=r.data[D]>>w&3,I=!1;switch(C.constant=!1,O){case l0.LowLevel:I=!n,C.constant=!0;break;case l0.Change:I=!0;break;case l0.FallingEdge:I=!n;break;case l0.RisingEdge:I=n;break}I?r.setInterruptFlag(C):C.constant&&r.clearInterrupt(C,!0)}}if(F&&o&&F.mask&1<<t){let{PCMSK:c}=F;r.data[c]&1<<t+F.offset&&r.setInterruptFlag(o)}}attachInterruptHook(t,n="other"){if(!t)return;let{cpu:r}=this;r.writeHooks[t]=s=>{n!=="flag"&&(r.data[t]=s);for(let i of r.gpioPorts){for(let o of i.externalInts)o&&n==="mask"&&r.updateInterruptEnable(o,s),o&&!o.constant&&n==="flag"&&r.clearInterruptByFlag(o,s);i.checkExternalInterrupts()}return!0}}checkExternalInterrupts(){let{cpu:t}=this,{externalInterrupts:n}=this.portConfig;for(let r=0;r<8;r++){let s=n[r];if(!s)continue;let i=!!(this.lastPin&1<<r),{EIFR:o,EIMSK:a,index:F,EICR:E,iscOffset:C,interrupt:c}=s;if(!(t.data[a]&1<<F)||i)continue;(t.data[E]>>C&3)===l0.LowLevel&&t.queueInterrupt({address:c,flagRegister:o,flagMask:1<<F,enableRegister:a,enableMask:1<<F,constant:!0})}}writeGpio(t,n){let r=(t&this.overrideMask|this.overrideValue)&n|t&~n,s=this.lastValue;if(r!==s||n!==this.lastDdr){this.lastValue=r,this.lastDdr=n;for(let i of this.listeners)i(r,s)}}};var e1={0:0,1:1,2:8,3:64,4:256,5:1024,6:0,7:0},T0;(function(e){e[e.FallingEdge=6]="FallingEdge",e[e.RisingEdge=7]="RisingEdge"})(T0||(T0={}));var ut={TOV:1,OCFA:2,OCFB:4,OCFC:0,TOIE:1,OCIEA:2,OCIEB:4,OCIEC:0},At=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:28,compBInterrupt:30,compCInterrupt:0,ovfInterrupt:32,TIFR:53,OCRA:71,OCRB:72,OCRC:0,ICR:0,TCNT:70,TCCRA:68,TCCRB:69,TCCRC:0,TIMSK:110,dividers:e1,compPortA:Q.PORT,compPinA:6,compPortB:Q.PORT,compPinB:5,compPortC:0,compPinC:0,externalClockPort:Q.PORT,externalClockPin:4},ut),xt=Object.assign({bits:16,captureInterrupt:20,compAInterrupt:22,compBInterrupt:24,compCInterrupt:0,ovfInterrupt:26,TIFR:54,OCRA:136,OCRB:138,OCRC:0,ICR:134,TCNT:132,TCCRA:128,TCCRB:129,TCCRC:130,TIMSK:111,dividers:e1,compPortA:C0.PORT,compPinA:1,compPortB:C0.PORT,compPinB:2,compPortC:0,compPinC:0,externalClockPort:Q.PORT,externalClockPin:5},ut),gt=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:14,compBInterrupt:16,compCInterrupt:0,ovfInterrupt:18,TIFR:55,OCRA:179,OCRB:180,OCRC:0,ICR:0,TCNT:178,TCCRA:176,TCCRB:177,TCCRC:0,TIMSK:112,dividers:{0:0,1:1,2:8,3:32,4:64,5:128,6:256,7:1024},compPortA:C0.PORT,compPinA:3,compPortB:Q.PORT,compPinB:3,compPortC:0,compPinC:0,externalClockPort:0,externalClockPin:0},ut),u0;(function(e){e[e.Normal=0]="Normal",e[e.PWMPhaseCorrect=1]="PWMPhaseCorrect",e[e.CTC=2]="CTC",e[e.FastPWM=3]="FastPWM",e[e.PWMPhaseFrequencyCorrect=4]="PWMPhaseFrequencyCorrect",e[e.Reserved=5]="Reserved"})(u0||(u0={}));var y;(function(e){e[e.Max=0]="Max",e[e.Top=1]="Top",e[e.Bottom=2]="Bottom"})(y||(y={}));var p;(function(e){e[e.Immediate=0]="Immediate",e[e.Top=1]="Top",e[e.Bottom=2]="Bottom"})(p||(p={}));var t0=1,D0=2,h0=1,{Normal:yt,PWMPhaseCorrect:q,CTC:q0,FastPWM:X,Reserved:Dt,PWMPhaseFrequencyCorrect:I0}=u0,Y1=[[yt,255,p.Immediate,y.Max,0],[q,255,p.Top,y.Bottom,0],[q0,t0,p.Immediate,y.Max,0],[X,255,p.Bottom,y.Max,0],[Dt,255,p.Immediate,y.Max,0],[q,t0,p.Top,y.Bottom,h0],[Dt,255,p.Immediate,y.Max,0],[X,t0,p.Bottom,y.Top,h0]],J1=[[yt,65535,p.Immediate,y.Max,0],[q,255,p.Top,y.Bottom,0],[q,511,p.Top,y.Bottom,0],[q,1023,p.Top,y.Bottom,0],[q0,t0,p.Immediate,y.Max,0],[X,255,p.Bottom,y.Top,0],[X,511,p.Bottom,y.Top,0],[X,1023,p.Bottom,y.Top,0],[I0,D0,p.Bottom,y.Bottom,0],[I0,t0,p.Bottom,y.Bottom,h0],[q,D0,p.Top,y.Bottom,0],[q,t0,p.Top,y.Bottom,h0],[q0,D0,p.Immediate,y.Max,0],[Dt,65535,p.Immediate,y.Max,0],[X,D0,p.Bottom,y.Top,h0],[X,t0,p.Bottom,y.Top,h0]];function Z1(e){switch(e){case 1:return g.Toggle;case 2:return g.Clear;case 3:return g.Set;default:return g.Enable}}var Qt=128,t1=64,Q1=32,d0=class{constructor(t,n){if(this.cpu=t,this.config=n,this.MAX=this.config.bits===16?65535:255,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.hasOCRC=this.config.OCRC>0,this.ocrC=0,this.nextOcrC=0,this.ocrUpdateMode=p.Immediate,this.tovUpdateMode=y.Max,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.updateDivider=!1,this.countingUp=!0,this.divider=0,this.externalClockRisingEdge=!1,this.highByteTemp=0,this.OVF={address:this.config.ovfInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.TOV,enableRegister:this.config.TIMSK,enableMask:this.config.TOIE},this.OCFA={address:this.config.compAInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFA,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEA},this.OCFB={address:this.config.compBInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFB,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEB},this.OCFC={address:this.config.compCInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFC,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEC},this.count=(r=!0,s=!1)=>{let{divider:i,lastCycle:o,cpu:a}=this,{cycles:F}=a,E=F-o;if(i&&E>=i||s){let C=s?1:Math.floor(E/i);this.lastCycle+=C*i;let c=this.tcnt,{timerMode:l,TOP:D}=this,w=l===q||l===I0,O=w?this.phasePwmCount(c,C):(c+C)%(D+1),I=c+C>D;if(this.tcntUpdated||(this.tcnt=O,w||this.timerUpdated(O,c)),!w){if(l===X&&I){let{compA:u,compB:x}=this;u&&this.updateCompPin(u,"A",!0),x&&this.updateCompPin(x,"B",!0)}this.ocrUpdateMode==p.Bottom&&I&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),I&&(this.tovUpdateMode==y.Top||D===this.MAX)&&a.setInterruptFlag(this.OVF)}}if(this.tcntUpdated&&(this.tcnt=this.tcntNext,this.tcntUpdated=!1,(this.tcnt===0&&this.ocrUpdateMode===p.Bottom||this.tcnt===this.TOP&&this.ocrUpdateMode===p.Top)&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)),this.updateDivider){let{CS:C}=this,{externalClockPin:c}=this.config,l=this.config.dividers[C];this.lastCycle=l?this.cpu.cycles:0,this.updateDivider=!1,this.divider=l,this.config.externalClockPort&&!this.externalClockPort&&(this.externalClockPort=this.cpu.gpioByPort[this.config.externalClockPort]),this.externalClockPort&&(this.externalClockPort.externalClockListeners[c]=null),l?a.addClockEvent(this.count,this.lastCycle+l-a.cycles):this.externalClockPort&&(C===T0.FallingEdge||C===T0.RisingEdge)&&(this.externalClockPort.externalClockListeners[c]=this.externalClockCallback,this.externalClockRisingEdge=C===T0.RisingEdge);return}r&&i&&a.addClockEvent(this.count,this.lastCycle+i-a.cycles)},this.externalClockCallback=r=>{r===this.externalClockRisingEdge&&this.count(!1,!0)},this.updateWGMConfig(),this.cpu.readHooks[n.TCNT]=r=>(this.count(!1),this.config.bits===16&&(this.cpu.data[r+1]=this.tcnt>>8),this.cpu.data[r]=this.tcnt&255),this.cpu.writeHooks[n.TCNT]=r=>{this.tcntNext=this.highByteTemp<<8|r,this.countingUp=!0,this.tcntUpdated=!0,this.cpu.updateClockEvent(this.count,0),this.divider&&this.timerUpdated(this.tcntNext,this.tcntNext)},this.cpu.writeHooks[n.OCRA]=r=>{this.nextOcrA=this.highByteTemp<<8|r,this.ocrUpdateMode===p.Immediate&&(this.ocrA=this.nextOcrA)},this.cpu.writeHooks[n.OCRB]=r=>{this.nextOcrB=this.highByteTemp<<8|r,this.ocrUpdateMode===p.Immediate&&(this.ocrB=this.nextOcrB)},this.hasOCRC&&(this.cpu.writeHooks[n.OCRC]=r=>{this.nextOcrC=this.highByteTemp<<8|r,this.ocrUpdateMode===p.Immediate&&(this.ocrC=this.nextOcrC)}),this.config.bits===16){this.cpu.writeHooks[n.ICR]=i=>{this.icr=this.highByteTemp<<8|i};let r=i=>{this.highByteTemp=i},s=(i,o,a)=>(this.highByteTemp=i&this.ocrMask>>8,t.data[a]=this.highByteTemp,!0);this.cpu.writeHooks[n.TCNT+1]=r,this.cpu.writeHooks[n.OCRA+1]=s,this.cpu.writeHooks[n.OCRB+1]=s,this.hasOCRC&&(this.cpu.writeHooks[n.OCRC+1]=s),this.cpu.writeHooks[n.ICR+1]=r}t.writeHooks[n.TCCRA]=r=>(this.cpu.data[n.TCCRA]=r,this.updateWGMConfig(),!0),t.writeHooks[n.TCCRB]=r=>(n.TCCRC||(this.checkForceCompare(r),r&=~(Qt|t1)),this.cpu.data[n.TCCRB]=r,this.updateDivider=!0,this.cpu.clearClockEvent(this.count),this.cpu.addClockEvent(this.count,0),this.updateWGMConfig(),!0),n.TCCRC&&(t.writeHooks[n.TCCRC]=r=>{this.checkForceCompare(r)}),t.writeHooks[n.TIFR]=r=>(this.cpu.data[n.TIFR]=r,this.cpu.clearInterruptByFlag(this.OVF,r),this.cpu.clearInterruptByFlag(this.OCFA,r),this.cpu.clearInterruptByFlag(this.OCFB,r),!0),t.writeHooks[n.TIMSK]=r=>{this.cpu.updateInterruptEnable(this.OVF,r),this.cpu.updateInterruptEnable(this.OCFA,r),this.cpu.updateInterruptEnable(this.OCFB,r)}}reset(){this.divider=0,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.ocrC=0,this.nextOcrC=0,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.countingUp=!1,this.updateDivider=!0}get TCCRA(){return this.cpu.data[this.config.TCCRA]}get TCCRB(){return this.cpu.data[this.config.TCCRB]}get TIMSK(){return this.cpu.data[this.config.TIMSK]}get CS(){return this.TCCRB&7}get WGM(){let t=this.config.bits===16?24:8;return(this.TCCRB&t)>>1|this.TCCRA&3}get TOP(){switch(this.topValue){case t0:return this.ocrA;case D0:return this.icr;default:return this.topValue}}get ocrMask(){switch(this.topValue){case t0:case D0:return 65535;default:return this.topValue}}get debugTCNT(){return this.tcnt}updateWGMConfig(){let{config:t,WGM:n}=this,r=t.bits===16?J1:Y1,s=this.cpu.data[t.TCCRA],[i,o,a,F,E]=r[n];this.timerMode=i,this.topValue=o,this.ocrUpdateMode=a,this.tovUpdateMode=F;let C=i===X||i===q||i===I0,c=this.compA;this.compA=s>>6&3,this.compA===1&&C&&!(E&h0)&&(this.compA=0),!!c!=!!this.compA&&this.updateCompA(this.compA?g.Enable:g.None);let l=this.compB;if(this.compB=s>>4&3,this.compB===1&&C&&(this.compB=0),!!l!=!!this.compB&&this.updateCompB(this.compB?g.Enable:g.None),this.hasOCRC){let D=this.compC;this.compC=s>>2&3,this.compC===1&&C&&(this.compC=0),!!D!=!!this.compC&&this.updateCompC(this.compC?g.Enable:g.None)}}phasePwmCount(t,n){let{ocrA:r,ocrB:s,ocrC:i,hasOCRC:o,TOP:a,MAX:F,tcntUpdated:E}=this;for(!t&&!a&&(n=0,this.ocrUpdateMode===p.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC));n>0;)this.countingUp?(t++,t===a&&!E&&(this.countingUp=!1,this.ocrUpdateMode===p.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))):(t--,!t&&!E&&(this.countingUp=!0,this.cpu.setInterruptFlag(this.OVF),this.ocrUpdateMode===p.Bottom&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))),E||(t===r&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),t===s&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),o&&t===i&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))),n--;return t&F}timerUpdated(t,n){let{ocrA:r,ocrB:s,ocrC:i,hasOCRC:o}=this,a=n>t;((n<r||a)&&t>=r||n<r&&a)&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),((n<s||a)&&t>=s||n<s&&a)&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),o&&((n<i||a)&&t>=i||n<i&&a)&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))}checkForceCompare(t){this.timerMode==u0.FastPWM||this.timerMode==u0.PWMPhaseCorrect||this.timerMode==u0.PWMPhaseFrequencyCorrect||(t&Qt&&this.updateCompPin(this.compA,"A"),t&t1&&this.updateCompPin(this.compB,"B"),this.config.compPortC&&t&Q1&&this.updateCompPin(this.compC,"C"))}updateCompPin(t,n,r=!1){let s=g.None,i=t===3,o=this.countingUp===i;switch(this.timerMode){case yt:case q0:s=Z1(t);break;case X:t===1?s=r?g.None:g.Toggle:s=i!==r?g.Set:g.Clear;break;case q:case I0:t===1?s=g.Toggle:s=o?g.Set:g.Clear;break}s!==g.None&&(n==="A"?this.updateCompA(s):n==="B"?this.updateCompB(s):this.updateCompC(s))}updateCompA(t){let{compPortA:n,compPinA:r}=this.config,s=this.cpu.gpioByPort[n];s==null||s.timerOverridePin(r,t)}updateCompB(t){let{compPortB:n,compPinB:r}=this.config,s=this.cpu.gpioByPort[n];s==null||s.timerOverridePin(r,t)}updateCompC(t){let{compPortC:n,compPinC:r}=this.config,s=this.cpu.gpioByPort[n];s==null||s.timerOverridePin(r,t)}};var St={rxCompleteInterrupt:36,dataRegisterEmptyInterrupt:38,txCompleteInterrupt:40,UCSRA:192,UCSRB:193,UCSRC:194,UBRRL:196,UBRRH:197,UDR:198},te=128,ee=64,n1=32;var mt=2,ne=1,r1=mt,re=128,se=64,ie=32,X0=16,j0=8,F1=4;var s1=F1|X0|j0;var oe=32,Fe=16,ae=8,i1=4,o1=2;var ce={5:31,6:63,7:127,8:255,9:255},k0=class{constructor(t,n,r){this.cpu=t,this.config=n,this.freqHz=r,this.onByteTransmit=null,this.onLineTransmit=null,this.onRxComplete=null,this.onConfigurationChange=null,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer="",this.RXC={address:this.config.rxCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:te,enableRegister:this.config.UCSRB,enableMask:re,constant:!0},this.UDRE={address:this.config.dataRegisterEmptyInterrupt,flagRegister:this.config.UCSRA,flagMask:n1,enableRegister:this.config.UCSRB,enableMask:ie},this.TXC={address:this.config.txCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:ee,enableRegister:this.config.UCSRB,enableMask:se},this.reset(),this.cpu.writeHooks[n.UCSRA]=(s,i)=>{var o;return t.data[n.UCSRA]=s&(ne|mt),t.clearInterruptByFlag(this.TXC,s),(s&r1)!==(i&r1)&&((o=this.onConfigurationChange)===null||o===void 0||o.call(this)),!0},this.cpu.writeHooks[n.UCSRB]=(s,i)=>{var o;return t.updateInterruptEnable(this.RXC,s),t.updateInterruptEnable(this.UDRE,s),t.updateInterruptEnable(this.TXC,s),s&X0&&i&X0&&t.clearInterrupt(this.RXC),s&j0&&!(i&j0)&&t.setInterruptFlag(this.UDRE),t.data[n.UCSRB]=s,(s&s1)!==(i&s1)&&((o=this.onConfigurationChange)===null||o===void 0||o.call(this)),!0},this.cpu.writeHooks[n.UCSRC]=s=>{var i;return t.data[n.UCSRC]=s,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0},this.cpu.readHooks[n.UDR]=()=>{var s;let i=(s=ce[this.bitsPerChar])!==null&&s!==void 0?s:255,o=this.rxByte&i;return this.rxByte=0,this.cpu.clearInterrupt(this.RXC),o},this.cpu.writeHooks[n.UDR]=s=>{if(this.onByteTransmit&&this.onByteTransmit(s),this.onLineTransmit){let i=String.fromCharCode(s);i===`
`?(this.onLineTransmit(this.lineBuffer),this.lineBuffer=""):this.lineBuffer+=i}this.cpu.addClockEvent(()=>{t.setInterruptFlag(this.UDRE),t.setInterruptFlag(this.TXC)},this.cyclesPerChar),this.cpu.clearInterrupt(this.TXC),this.cpu.clearInterrupt(this.UDRE)},this.cpu.writeHooks[n.UBRRH]=s=>{var i;return this.cpu.data[n.UBRRH]=s,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0},this.cpu.writeHooks[n.UBRRL]=s=>{var i;return this.cpu.data[n.UBRRL]=s,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0}}reset(){this.cpu.data[this.config.UCSRA]=n1,this.cpu.data[this.config.UCSRB]=0,this.cpu.data[this.config.UCSRC]=i1|o1,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer=""}get rxBusy(){return this.rxBusyValue}writeByte(t,n=!1){var r;let{cpu:s}=this;if(this.rxBusyValue||!this.rxEnable)return!1;if(n)this.rxByte=t,s.setInterruptFlag(this.RXC),(r=this.onRxComplete)===null||r===void 0||r.call(this);else return this.rxBusyValue=!0,s.addClockEvent(()=>{this.rxBusyValue=!1,this.writeByte(t,!0)},this.cyclesPerChar),!0}get cyclesPerChar(){let t=1+this.bitsPerChar+this.stopBits+(this.parityEnabled?1:0);return(this.UBRR+1)*this.multiplier*t}get UBRR(){let{UBRRH:t,UBRRL:n}=this.config;return this.cpu.data[t]<<8|this.cpu.data[n]}get multiplier(){return this.cpu.data[this.config.UCSRA]&mt?8:16}get rxEnable(){return!!(this.cpu.data[this.config.UCSRB]&X0)}get txEnable(){return!!(this.cpu.data[this.config.UCSRB]&j0)}get baudRate(){return Math.floor(this.freqHz/(this.multiplier*(1+this.UBRR)))}get bitsPerChar(){switch((this.cpu.data[this.config.UCSRC]&(i1|o1))>>1|this.cpu.data[this.config.UCSRB]&F1){case 0:return 5;case 1:return 6;case 2:return 7;case 3:return 8;default:case 7:return 9}}get stopBits(){return this.cpu.data[this.config.UCSRC]&ae?2:1}get parityEnabled(){return!!(this.cpu.data[this.config.UCSRC]&oe)}get parityOdd(){return!!(this.cpu.data[this.config.UCSRC]&Fe)}};var v0=16e6;function J0(e){let t=new Uint8Array(32768).fill(255),n=0,r=0,s=!1,i=e.split(/\r?\n/);for(let o=0;o<i.length;o++){let a=i[o].trim();if(!a)continue;if(a[0]!==":")throw new Error(`HEX line ${o+1}: expected ':'`);let F=[];for(let l=1;l+1<a.length;l+=2)F.push(parseInt(a.substr(l,2),16));if(F.some(l=>Number.isNaN(l)))throw new Error(`HEX line ${o+1}: invalid characters`);let E=F[0];if(F.length!==E+5)throw new Error(`HEX line ${o+1}: wrong length`);if(F.reduce((l,D)=>l+D,0)&255)throw new Error(`HEX line ${o+1}: checksum mismatch`);let C=F[1]<<8|F[2],c=F[3];if(c===0)for(let l=0;l<E;l++){let D=n+C+l;if(D>=t.length)throw new Error("HEX file is larger than the ATmega328P flash (32 KB)");t[D]=F[4+l],r=Math.max(r,D+1)}else if(c===1){s=!0;break}else c===2?n=(F[4]<<8|F[5])<<4:c===4&&(n=(F[4]<<8|F[5])<<16)}if(!s)throw new Error("HEX file has no end-of-file record");if(!r)throw new Error("HEX file is empty");return t}var Ee=[{cfg:Q,base:0,n:8},{cfg:C0,base:8,n:6},{cfg:pt,base:14,n:6}],Y0=class{constructor(t,n,r,{onSerial:s}={}){this.board=n,this.circuit=r,this.onSerial=s||(()=>{});let i=J0(t),o=new Uint16Array(i.buffer.slice(0)),a=this.cpu=new S0(o);this.timers=[new d0(a,At),new d0(a,xt),new d0(a,gt)],this.adc=new b0(a,Bt),this.usart=new k0(a,St,v0),this.usart.onByteTransmit=F=>this.onSerial(String.fromCharCode(F)),this.rx=[],this.stat=Array.from({length:20},()=>({level:!1,last:0,high:0,rise:0,edges:0,fwin:0})),this.ports=Ee.map(F=>({...F,port:new R0(a,F.cfg)}));for(let F of this.ports)F.port.addListener(()=>this.pinsChanged(F));this.winStart=0,n.reset()}pinsChanged(t){let n=this.cpu.cycles;for(let r=0;r<t.n;r++){let s=t.base+r,i=t.port.pinState(r),o=this.stat[s],a=i===K.Input?0:i===K.InputPullUp?2:1;this.board.setMode(s,a);let F=i===K.High;if(a===1&&F!==o.level){if(o.level&&(o.high+=n-o.last),o.last=n,o.level=F,F)o.rise=n,o.edges++;else if(o.rise){let E=(n-o.rise)/(v0/1e6);E>300&&E<2800&&(this.board.pulseUs[s]=E)}}else a!==1&&o.level&&(o.high+=n-o.last,o.last=n,o.level=!1)}}sendSerial(t){for(let n of t)this.rx.push(n.charCodeAt(0))}step(t){let{cpu:n,board:r,circuit:s}=this;for(let E of this.ports)for(let C=0;C<E.n;C++){let c=E.base+C;if(r.mode[c]!==1){let l="uno."+(c<14?"D"+c:"A"+(c-14));E.port.setPin(C,s.voltage(r,l)>2.5)}}for(let E=0;E<6;E++)this.adc.channelValues[E]=s.voltage(r,"uno.A"+E);for(;this.rx.length&&!this.usart.rxBusy&&this.usart.writeByte(this.rx[0])!==!1;)this.rx.shift();let i=n.cycles,o=i+Math.round(t*(v0/1e3)),a=this.winStart||i;for(let E of this.stat)E.high=0,E.last=i;for(let E of this.ports)this.pinsChanged(E);for(let E of this.stat)E.high=0,E.last=i;for(;n.cycles<o;)dt(n),n.tick();let F=n.cycles-i||1;for(let E=0;E<20;E++){let C=this.stat[E];if(C.level&&(C.high+=n.cycles-C.last,C.last=n.cycles),r.mode[E]===1){let c=Math.round(C.high/F*100)/100;r.setDuty(E,c)}if(C.fwin+=F,C.fwin>v0*.08){let c=Math.round(C.edges/(C.fwin/v0));r.freq[E]=C.edges>=3?c:0,C.edges=0,C.fwin=0}}this.winStart=n.cycles,r.dirty=!0}};var Z0=class{constructor(){this.board=new N0,this.circuit=new H0,this.parts=[],this.wires=[],this.running=!1,this.engine=null,this.time=0,this.onSerial=()=>{},this.error=null}setCircuit(t,n){this.parts=t,this.wires=n,this.circuit.load(t,n),this.board.dirty=!0}touch(){this.board.dirty=!0}solve(){return this.circuit.solve(this.board)}voltage(t){return this.circuit.voltage(this.board,t)}start({engine:t,code:n,hex:r}){this.stop(),this.board.reset(),this.time=0,this.error=null;let s=this.board,i=o=>this.voltage("uno."+(o<14?"D"+o:"A"+(o-14)));if(t==="avr")this.avr=new Y0(r,s,this.circuit,{onSerial:o=>this.onSerial(o)});else{let o={pinMode:(F,E)=>s.setMode(F,E),digitalWrite:(F,E)=>{s.mode[F]===1?s.setDuty(F,E):s.mode[F]===0&&E?s.setMode(F,2):s.mode[F]===2&&!E&&s.setMode(F,0)},digitalRead:F=>i(F)>2.5,analogRead:F=>Math.max(0,Math.min(1023,Math.round(i(F)/5*1023))),analogWrite:(F,E)=>{s.setMode(F,1),s.setDuty(F,Math.round(E/255*1e3)/1e3)},tone:(F,E)=>{s.setMode(F,1),s.freq[F]=E,s.setDuty(F,.5)},noTone:F=>{s.freq[F]=0,s.setDuty(F,0)},servoPulse:(F,E)=>{s.setMode(F,1),s.pulseUs[F]=E,s.setDuty(F,E?.07:0)}},a=Kt(n);this.rt=new z0(o,F=>this.onSerial(F)),this.rt.load(a),this.rt.start().then(()=>{this.rt&&this.rt.error&&(this.error=this.rt.error,this.running=!1)})}this.engine=t,this.running=!0}stop(){this.rt&&this.rt.stop(),this.rt=null,this.avr=null,this.running=!1}sendSerial(t){this.rt&&this.rt.pushSerialIn(t),this.avr&&this.avr.sendSerial(t)}async tick(t){this.running&&(this.board.dirty=!0,this.avr?this.avr.step(t):this.rt&&(await this.rt.advance(t),this.rt&&!this.rt.running&&(this.running=!1)),this.time+=t)}ledLevel(t,n="L"){(!this.circuit.result||this.board.dirty)&&this.solve();let r=this.circuit.result.current[t+":"+n]||0;return Math.min(1,Math.sqrt(r/.012))}freqOn(t){let n=this.circuit.unoPinsOn(t);return Math.max(0,...n.map(r=>this.board.mode[r]===1?this.board.freq[r]:0))}servoAngle(t){let n=this.circuit.unoPinsOn(t);for(let r of n){let s=this.board.pulseUs[r];if(s&&this.board.mode[r]===1)return Math.max(0,Math.min(180,(s-544)*180/1856))}return null}};var le={red:"#ff3b3b",green:"#27e06b",blue:"#3b82ff",yellow:"#ffd23b",white:"#f4f4f4",orange:"#ff9b3b"},bt=e=>le[e]||e,wt=["#000","#8b4513","#e22","#f90","#ee0","#2a2","#22d","#92d","#888","#fff"];function Ce(e){let t=Math.max(1,Math.round(+e||1)),n=0;for(;t>=100;)t=Math.round(t/10),n++;t<10&&(t*=10,n--);let r=String(t),s=n<0?"#c9b037":wt[Math.min(n,9)];return[wt[+r[0]],wt[+r[1]],s]}function he(e){return e=+e,e>=1e6?+(e/1e6).toFixed(2)+"M":e>=1e3?+(e/1e3).toFixed(2)+"k":e+""}var v=(e,t,n)=>`<line x1="${e}" y1="${t}" x2="${e}" y2="${n}" stroke="#c9ced3" stroke-width="2"/>`,P0=(e,t,n,r)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" fill="transparent" data-drag="1"/>`;function Rt(e){let t=e.type,n=e.props||{};switch(t){case"led":{let r=bt(n.color);return`${v(-6,12,34)}${v(6,12,34)}<g data-drag="1">
        <circle class="lg" r="24" fill="${r}" opacity="0" style="filter:blur(5px)"/>
        <rect x="-11" y="0" width="22" height="13" fill="${r}" opacity=".5"/>
        <circle r="11" cy="0" fill="${r}" opacity=".55"/><circle class="lb" r="11" fill="#fff" opacity="0"/>
        <rect x="-13" y="10" width="26" height="4" rx="1" fill="${r}" opacity=".7"/></g>${P0(-14,-14,28,30)}
        <text class="partname" y="-18">${e.id}</text>`}case"rgb":return`${v(-15,12,34)}${v(-5,12,34)}${v(5,12,34)}${v(15,12,34)}<g data-drag="1">
        <circle class="lgR" r="26" fill="#ff2020" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgG" r="26" fill="#20ff40" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgB" r="26" fill="#2050ff" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <rect x="-14" y="0" width="28" height="13" fill="#dfe6ee" opacity=".45"/><circle r="14" fill="#dfe6ee" opacity=".5"/>
        <circle class="lbR" r="9" fill="#f33" opacity="0" style="mix-blend-mode:screen"/><circle class="lbG" r="9" fill="#3f4" opacity="0" style="mix-blend-mode:screen"/><circle class="lbB" r="9" fill="#35f" opacity="0" style="mix-blend-mode:screen"/></g>${P0(-18,-16,36,32)}
        <text class="partname" y="-20">${e.id}</text>`;case"resistor":{let r=Ce(n.ohms);return`        <line x1="-32" y1="0" x2="32" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <rect x="-22" y="-7" width="44" height="14" rx="6" fill="#d9b98a" data-drag="1"/>
        <rect x="-14" y="-7" width="4" height="14" fill="${r[0]}"/><rect x="-6" y="-7" width="4" height="14" fill="${r[1]}"/><rect x="2" y="-7" width="4" height="14" fill="${r[2]}"/><rect x="12" y="-7" width="3" height="14" fill="#c9b037"/>
        ${P0(-24,-9,48,18)}<text class="partname" y="-14">${he(n.ohms)}&#937;</text>`}case"button":return`<line x1="-28" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="28" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <rect x="-17" y="-17" width="34" height="34" rx="5" fill="#3a3f46" data-drag="1"/>
        <circle class="bcap" r="10" fill="#d33" stroke="#711" stroke-width="2" data-act="press" style="cursor:pointer"/>
        <text class="partname" y="-22">${e.id}</text>`;case"switch":return`${v(-12,10,24)}${v(0,10,24)}${v(12,10,24)}
        <rect x="-18" y="-10" width="36" height="22" rx="3" fill="#2d3238" data-drag="1"/>
        <rect x="-12" y="-4" width="24" height="8" rx="2" fill="#111"/>
        <rect class="lever" x="${n.on?2:-12}" y="-8" width="10" height="16" rx="2" fill="#ccd" data-act="toggle" style="cursor:pointer"/>
        <text class="partname" y="-15">${e.id}</text>`;case"pot":return`${v(-14,18,36)}${v(0,18,36)}${v(14,18,36)}
        <rect x="-24" y="-24" width="48" height="44" rx="6" fill="#2f5d94" data-drag="1"/>
        <circle r="15" fill="#d9dee3" stroke="#8b96a1" stroke-width="2" data-act="turn" style="cursor:grab"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-12" stroke="#2f5d94" stroke-width="3" stroke-linecap="round" data-act="turn" transform="rotate(${-135+270*(+n.pos||0)})"/>
        <text class="partname" y="-29">${e.id}</text>`;case"buzzer":return`${v(-8,10,32)}${v(8,10,32)}
        <circle r="19" fill="#1b1d20" stroke="#444" stroke-width="2" data-drag="1"/><circle r="4" fill="#000"/>
        <g class="bw" opacity="0" fill="none" stroke="#9fe" stroke-width="2"><path d="M22 -8 a14 14 0 0 1 0 16"/><path d="M28 -13 a22 22 0 0 1 0 26"/></g>
        <text x="-8" y="-6" fill="#aaa" font-size="8" text-anchor="middle">+</text><text class="partname" y="-25">${e.id}</text>`;case"servo":return`${v(-10,16,26)}${v(0,16,26)}${v(10,16,26)}
        <rect x="-38" y="-16" width="76" height="32" rx="4" fill="#2c3e50" data-drag="1"/>
        <rect x="-44" y="-4" width="8" height="8" fill="#2c3e50"/>
        <circle cx="-20" cy="0" r="9" fill="#1a252f"/>
        <g class="horn" transform="translate(-20 0) rotate(-90)"><rect x="-3" y="-3" width="30" height="6" rx="3" fill="#eee"/><circle r="4" fill="#bbb"/></g>
        <text class="partname" y="-22">${e.id}</text>`;case"seg7":return`<rect x="-58" y="-46" width="116" height="92" rx="6" fill="#16181b" data-drag="1"/>
        ${Object.entries({a:[-14,-32,28,6],g:[-14,-3,28,6],d:[-14,26,28,6],f:[-20,-28,6,28],b:[14,-28,6,28],e:[-20,2,6,28],c:[14,2,6,28]}).map(([s,[i,o,a,F]])=>`<rect class="sg-${s}" x="${i}" y="${o}" width="${a}" height="${F}" rx="2" fill="#3a1717"/>`).join("")}
        <circle class="sg-dp" cx="28" cy="29" r="3.5" fill="#3a1717"/>
        <line x1="-48" y1="46" x2="-48" y2="52" stroke="#c9ced3" stroke-width="2"/>${[-36,-24,-12,0,12,24,36,48].map(s=>`<line x1="${s}" y1="46" x2="${s}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <text class="partname" y="-52">${e.id}</text>`;case"gnd":return`<line x1="0" y1="0" x2="0" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-10" y1="8" x2="10" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-6" y1="12" x2="6" y2="12" stroke="#ccc" stroke-width="2"/><line x1="-2" y1="16" x2="2" y2="16" stroke="#ccc" stroke-width="2"/>${P0(-12,0,24,18)}`;case"vcc":return`<line x1="0" y1="0" x2="0" y2="-8" stroke="#e74c3c" stroke-width="2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="#e74c3c" stroke-width="2"/><text y="-14" fill="#e74c3c" font-size="9" text-anchor="middle">5V</text>${P0(-12,-18,24,18)}`;case"uno":{let r=L.uno.pins,s=i=>i.startsWith("D")?i.slice(1):i==="AREF"?"AR":i.startsWith("GND")?"G":i==="3V3"?"3V":i==="RESET"?"RS":i;return`<rect width="270" height="180" rx="10" fill="#0e7490" data-drag="1"/>
        <rect x="-18" y="48" width="42" height="40" rx="3" fill="#aab" opacity=".85"/>
        <rect x="-10" y="112" width="34" height="34" rx="3" fill="#222"/>
        <rect x="22" y="3" width="228" height="14" rx="2" fill="#111"/><rect x="62" y="163" width="170" height="14" rx="2" fill="#111"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="#222"/><text x="150" y="83" fill="#aaa" font-size="9" text-anchor="middle">ATmega328P</text>
        <text x="140" y="130" fill="#e6f7fb" font-size="15" font-weight="700" text-anchor="middle">ARDUINO UNO</text>
        <circle class="lg" cx="222" cy="40" r="10" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="222" cy="40" r="4" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="222" cy="40" r="4" fill="#fff" opacity="0"/>
        <text x="222" y="56" fill="#e6f7fb" font-size="8" text-anchor="middle">L</text>
        ${r.map(i=>`<text class="pinlbl" x="${i.x}" y="${i.side==="top"?29:156}">${s(i.n)}</text>`).join("")}`}}return""}var Q0=[{id:"blink",title:"Blink",desc:"The classic. Blinks the on-board LED and an external LED.",code:`// Blink: the classic. The external LED is on pin 8 (through a 220 ohm resistor),
// the small orange LED on the board is wired to pin 13.
int count = 0;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  pinMode(8, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  digitalWrite(8, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  digitalWrite(8, LOW);
  delay(500);
  count++;
  Serial.print("blinks: ");
  Serial.println(count);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"r1",type:"resistor",x:440,y:190,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:520,y:110,rot:0,props:{color:"red"}}],wires:[{a:"uno.D8",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C9467020C9485000C94D7020C94B102B6\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C94850000000008000201003B\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B00010200102040810200E0411241FBECFEFEF\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0EAECF8E09F\r
:1000D00002C005900D92AE31B107D9F721E0AEE133\r
:1000E000B1E001C01D92A63CB207E1F710E0CDE5FA\r
:1000F000D0E004C02197FE010E945D04CC35D107F9\r
:10010000C9F70E9409030C9463040C94000090E06A\r
:10011000FC01EC55FF4F249180579F4FFC018491C7\r
:10012000882399F090E0880F991FFC01EA57FF4F50\r
:10013000A591B491FC01E458FF4F859194918FB73C\r
:10014000F894EC91E22BEC938FBF089590E0FC01C2\r
:10015000E859FF4F2491FC01EC55FF4F3491FC010D\r
:10016000E057FF4FE491EE23C9F0222339F023300A\r
:1001700001F1A8F4213019F1223029F1F0E0EE0F5D\r
:10018000FF1FE458FF4FA591B4918FB7F894EC91FD\r
:10019000611126C030953E233C938FBF08952730D0\r
:1001A000A9F02830C9F0243049F7809180008F7D74\r
:1001B00003C0809180008F7780938000DFCF84B56B\r
:1001C0008F7784BDDBCF84B58F7DFBCF8091B0006E\r
:1001D0008F778093B000D2CF8091B0008F7DF9CF20\r
:1001E0003E2BDACF3FB7F8948091250190912601FC\r
:1001F000A0912701B091280126B5A89B05C02F3FEB\r
:1002000019F00196A11DB11D3FBFBA2FA92F982F3C\r
:100210008827BC01CD01620F711D811D911D42E037\r
:10022000660F771F881F991F4A95D1F708958F92FF\r
:100230009F92AF92BF92CF92DF92EF92FF920E9475\r
:10024000F2004B015C0184EFC82EDD24D394E12C35\r
:10025000F12C0E94F200681979098A099B09683E0D\r
:10026000734081059105A8F321E0C21AD108E10885\r
:10027000F10888EE880E83E0981EA11CB11CC11401\r
:10028000D104E104F10429F7FF90EF90DF90CF90C3\r
:10029000BF90AF909F908F900895AF92BF92CF92F2\r
:1002A000DF92EF92FF920F931F93CF93DF936C0136\r
:1002B0007B018B01040F151FEB015E01AE18BF0817\r
:1002C000C017D10759F06991D601ED91FC910190C9\r
:1002D000F081E02DC6010995892B79F7C501DF91E1\r
:1002E000CF911F910F91FF90EF90DF90CF90BF9033\r
:1002F000AF900895FC01538D448D252F30E0842F5D\r
:1003000090E0821B930B541710F0CF96089501973D\r
:100310000895FC01918D828D981761F0A28DAE0F2A\r
:10032000BF2FB11D5D968C91928D9F5F9F73928FB1\r
:1003300090E008958FEF9FEF0895FC01918D828DDD\r
:10034000981731F0828DE80FF11D858D90E00895AA\r
:100350008FEF9FEF0895FC01918D228D892F90E002\r
:10036000805C9F4F821B91098F739927089589E2C2\r
:1003700091E00E94AB0121E0892B09F420E0822F5B\r
:10038000089580E090E0892B29F00E94B701811147\r
:100390000C9400000895FC01A48DA80FB92FB11D85\r
:1003A000A35ABF4F2C91848D90E001968F739927AB\r
:1003B000848FA689B7892C93A089B1898C91837089\r
:1003C00080648C93938D848D981306C00288F38982\r
:1003D000E02D80818F7D80830895EF92FF920F93AF\r
:1003E0001F93CF93DF93EC0181E0888F9B8D8C8DE1\r
:1003F00098131AC0E889F989808185FF15C09FB7D5\r
:10040000F894EE89FF896083E889F9898081837097\r
:10041000806480839FBF81E090E0DF91CF911F9146\r
:100420000F91FF90EF900895F62E0B8D10E00F5F67\r
:100430001F4F0F731127E02E8C8D8E110CC00FB63D\r
:1004400007FCFACFE889F989808185FFF5CFCE01D5\r
:100450000E94CB01F1CFEB8DEC0FFD2FF11DE35A84\r
:10046000FF4FF0829FB7F8940B8FEA89FB89808158\r
:100470008062CFCFCF93DF93EC01888D8823B9F0D2\r
:10048000AA89BB89E889F9898C9185FD03C080819F\r
:1004900086FD0DC00FB607FCF7CF8C9185FFF2CF1C\r
:1004A000808185FFEDCFCE010E94CB01E9CFDF91A6\r
:1004B000CF910895FC0101900020E9F73197AF0139\r
:1004C000481B590BBC0189E291E00C944D011F922D\r
:1004D0000F920FB60F9211242F933F938F939F93F8\r
:1004E000AF93BF938091210190912201A0912301AC\r
:1004F000B09124013091200123E0230F2D3758F5CE\r
:100500000196A11DB11D209320018093210190939C\r
:100510002201A0932301B0932401809125019091A1\r
:100520002601A0912701B09128010196A11DB11DBE\r
:100530008093250190932601A0932701B093280171\r
:10054000BF91AF919F918F913F912F910F900FBECF\r
:100550000F901F90189526E8230F0296A11DB11D3C\r
:10056000D2CF1F920F920FB60F9211242F933F9369\r
:100570004F935F936F937F938F939F93AF93BF93AB\r
:10058000EF93FF9389E291E00E94CB01FF91EF91FD\r
:10059000BF91AF919F918F917F916F915F914F919B\r
:1005A0003F912F910F900FBE0F901F9018951F92A3\r
:1005B0000F920FB60F9211242F938F939F93EF9367\r
:1005C000FF93E0913901F0913A018081E0913F0180\r
:1005D000F091400182FD1BC09081809142018F5FAC\r
:1005E0008F7320914301821741F0E0914201F0E0C6\r
:1005F000E75DFE4F958F80934201FF91EF919F91B0\r
:100600008F912F910F900FBE0F901F9018958081A2\r
:10061000F4CFCF93DF93CDB7DEB7A1970FB6F894A1\r
:10062000DEBF0FBECDBF789484B5826084BD84B533\r
:10063000816084BD85B5826085BD85B5816085BDDD\r
:1006400080916E00816080936E0010928100809195\r
:10065000810082608093810080918100816080931D\r
:100660008100809180008160809380008091B10042\r
:1006700084608093B1008091B00081608093B0006D\r
:1006800080917A00846080937A0080917A00826001\r
:1006900080937A0080917A00816080937A008091C3\r
:1006A0007A00806880937A001092C1008DE00E94E9\r
:1006B000870088E00E948700E0913901F0913A01BB\r
:1006C00082E08083E0913501F09136011082E09163\r
:1006D0003701F09138018FEC808310924101E09155\r
:1006E0003D01F0913E0186E08083E0913B01F09175\r
:1006F0003C01808180618083E0913B01F0913C016D\r
:10070000808188608083E0913B01F0913C01808191\r
:1007100080688083E0913B01F0913C0180818F7D76\r
:1007200080838AE0882E912CA12CB12C00E010E06F\r
:1007300061E08DE00E94A60061E088E00E94A600D2\r
:100740000E94170160E08DE00E94A60060E088E052\r
:100750000E94A6000E94170180911E0190911F0126\r
:10076000019690931F0180931E0182E191E00E9407\r
:100770005A02C0901E01D0901F010D2C000CEE08F3\r
:10078000FF08F7FE35C06DE289E291E00E94ED01BD\r
:1007900022273327A9012C193D094E095F0919A207\r
:1007A000CE0181967C01CA01B901A50194010E9484\r
:1007B0003B04605DF70162937F012115310541051E\r
:1007C000510589F7E114F10419F0C7010E945A029A\r
:1007D0008BE191E00E945A020115110509F4A8CF9E\r
:1007E0000E94B701882309F4A3CF0E940000A0CF84\r
:1007F000A701960119A2CE0181967C01CA01B90117\r
:10080000A50194010E943B04605DF70162937F01A2\r
:10081000211531054105510589F7D4CFE9E2F1E011\r
:100820001382128288EE93E0A0E0B0E08483958387\r
:10083000A683B78384E091E09183808385EC90E088\r
:100840009587848784EC90E09787868780EC90E09A\r
:10085000918B808B81EC90E0938B828B82EC90E08B\r
:10086000958B848B86EC90E0978B868B118E128E05\r
:10087000138E148E0895A1E21A2EAA1BBB1BFD0134\r
:100880000DC0AA1FBB1FEE1FFF1FA217B307E4076F\r
:10089000F50720F0A21BB30BE40BF50B661F771FC7\r
:1008A000881F991F1A9469F76095709580959095A7\r
:1008B0009B01AC01BD01CF010895EE0FFF1F059014\r
:0A08C000F491E02D0994F894FFCFA5\r
:1008CA0000000000ED014D017A013A02AB018901F5\r
:0E08DA009D01626C696E6B733A20000D0A007E\r
:00000001FF`},{id:"button",title:"Button and LED",desc:"Pushbutton with internal pull-up lights an LED.",code:`// Pushbutton on pin 2 (to GND, using the internal pull-up) switches an LED on pin 8.
// Click and hold the button in the circuit. Presses are counted on the serial monitor.
const int BUTTON = 2;
const int LED = 8;
int presses = 0;
int last = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Press the button");
}

void loop() {
  int now = digitalRead(BUTTON);
  digitalWrite(LED, now == LOW ? HIGH : LOW);
  if (last == HIGH && now == LOW) {
    presses++;
    Serial.print("Pressed ");
    Serial.print(presses);
    Serial.println(" times");
  }
  last = now;
  delay(10);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"btn1",type:"button",x:560,y:200,rot:0,props:{}},{id:"r1",type:"resistor",x:440,y:160,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"green"}}],wires:[{a:"uno.D2",b:"btn1.1",color:"#f39c12"},{a:"btn1.2",b:"uno.GND.1",color:"#222"},{a:"uno.D8",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C9462000C948A000C948A000C948A0070\r
:100010000C948A000C948A000C948A000C948A0038\r
:100020000C948A000C948A000C948A000C948A0028\r
:100030000C948A000C948A000C948A000C948A0018\r
:100040000C94F4010C948A000C9464020C943E020B\r
:100050000C948A000C948A000C948A000C948A00F8\r
:100060000C948A000C948A000000000024002700F1\r
:100070002A000000000023002600290000000000E4\r
:10008000250028002B0004040404040404040202D4\r
:100090000202020203030303030301020408102007\r
:1000A0004080010204081020010204081020000012\r
:1000B0000008000201000003040700000000000027\r
:1000C0000000410411241FBECFEFD8E0DEBFCDBF3A\r
:1000D00011E0A0E0B1E0E0E3F9E002C005900D928C\r
:1000E000A833B107D9F721E0A8E3B1E001C01D9220\r
:1000F000A03EB207E1F710E0C2E6D0E004C02197CD\r
:10010000FE010E949004C136D107C9F70E949602F1\r
:100110000C9496040C940000833081F028F4813014\r
:1001200099F08230A9F008958730A9F08830C9F09D\r
:100130008430B1F4809180008F7D03C08091800075\r
:100140008F7780938000089584B58F7784BD08955C\r
:1001500084B58F7DFBCF8091B0008F778093B00006\r
:1001600008958091B0008F7DF9CF3FB7F8948091CA\r
:100170003F0190914001A0914101B091420126B50B\r
:10018000A89B05C02F3F19F00196A11DB11D3FBFCF\r
:10019000BA2FA92F982F8827BC01CD01620F711D9E\r
:1001A000811D911D42E0660F771F881F991F4A9598\r
:1001B000D1F70895AF92BF92CF92DF92EF92FF9264\r
:1001C0000F931F93CF93DF936C017B018B01040F7F\r
:1001D000151FEB015E01AE18BF08C017D10759F01B\r
:1001E0006991D601ED91FC910190F081E02DC6015D\r
:1001F0000995892B79F7C501DF91CF911F910F9157\r
:10020000FF90EF90DF90CF90BF90AF900895FC01EA\r
:10021000538D448D252F30E0842F90E0821B930B6B\r
:10022000541710F0CF96089501970895FC01918D11\r
:10023000828D981761F0A28DAE0FBF2FB11D5D9614\r
:100240008C91928D9F5F9F73928F90E008958FEFB6\r
:100250009FEF0895FC01918D828D981731F0828D6A\r
:10026000E80FF11D858D90E008958FEF9FEF0895C1\r
:10027000FC01918D228D892F90E0805C9F4F821B25\r
:1002800091098F739927089583E491E00E943801C2\r
:1002900021E0892B09F420E0822F089580E090E08E\r
:1002A000892B29F00E94440181110C9400000895CB\r
:1002B000FC01A48DA80FB92FB11DA35ABF4F2C91DB\r
:1002C000848D90E001968F739927848FA689B789D2\r
:1002D0002C93A089B1898C91837080648C93938DC9\r
:1002E000848D981306C00288F389E02D80818F7D6C\r
:1002F00080830895EF92FF920F931F93CF93DF9324\r
:10030000EC0181E0888F9B8D8C8D98131AC0E88951\r
:10031000F989808185FF15C09FB7F894EE89FF8920\r
:100320006083E889F98980818370806480839FBFBE\r
:1003300081E090E0DF91CF911F910F91FF90EF90BE\r
:100340000895F62E0B8D10E00F5F1F4F0F731127CE\r
:10035000E02E8C8D8E110CC00FB607FCFACFE88909\r
:10036000F989808185FFF5CFCE010E945801F1CF38\r
:10037000EB8DEC0FFD2FF11DE35AFF4FF0829FB77D\r
:10038000F8940B8FEA89FB8980818062CFCFCF936D\r
:10039000DF93EC01888D8823B9F0AA89BB89E889AD\r
:1003A000F9898C9185FD03C0808186FD0DC00FB653\r
:1003B00007FCF7CF8C9185FFF2CF808185FFEDCFD1\r
:1003C000CE010E945801E9CFDF91CF910895FC0141\r
:1003D00001900020E9F73197AF01481B590BBC0190\r
:1003E00083E491E00C94DA001F920F920FB60F9203\r
:1003F00011242F933F938F939F93AF93BF9380913B\r
:100400003B0190913C01A0913D01B0913E013091A2\r
:100410003A0123E0230F2D3758F50196A11DB11D98\r
:1004200020933A0180933B0190933C01A0933D01BE\r
:10043000B0933E0180913F0190914001A091410114\r
:10044000B09142010196A11DB11D80933F0190938F\r
:100450004001A0934101B0934201BF91AF919F91A0\r
:100460008F913F912F910F900FBE0F901F90189575\r
:1004700026E8230F0296A11DB11DD2CF1F920F9225\r
:100480000FB60F9211242F933F934F935F936F9367\r
:100490007F938F939F93AF93BF93EF93FF9383E4E7\r
:1004A00091E00E945801FF91EF91BF91AF919F9110\r
:1004B0008F917F916F915F914F913F912F910F900D\r
:1004C0000FBE0F901F9018951F920F920FB60F92AC\r
:1004D00011242F938F939F93EF93FF93E0915301F8\r
:1004E000F09154018081E0915901F0915A0182FD0F\r
:1004F0001BC0908180915C018F5F8F7320915D01A3\r
:10050000821741F0E0915C01F0E0ED5BFE4F958FCA\r
:1005100080935C01FF91EF919F918F912F910F90AC\r
:100520000FBE0F901F9018958081F4CFCF93DF936B\r
:10053000CDB7DEB7A1970FB6F894DEBF0FBECDBF23\r
:10054000789484B5826084BD84B5816084BD85B5AE\r
:10055000826085BD85B5816085BD80916E008160BA\r
:1005600080936E0010928100809181008260809360\r
:100570008100809181008160809381008091800062\r
:100580008160809380008091B10084608093B1008D\r
:100590008091B00081608093B00080917A00846087\r
:1005A00080937A0080917A00826080937A008091B3\r
:1005B0007A00816080937A0080917A0080688093CD\r
:1005C0007A001092C100ECE9F0E0249178E8272E3F\r
:1005D00070E0372EF10184918823C9F090E0880FF4\r
:1005E000991FFC01E859FF4FA591B491FC01E45813\r
:1005F000FF4F459154919FB7F8943C91822F80957D\r
:1006000083238C93FA018081282B20839FBFE2EA09\r
:10061000F0E02491EEE8F0E08491882399F090E0F6\r
:10062000880F991FFC01E859FF4FA591B491FC0177\r
:10063000E458FF4F859194918FB7F8949C91292BA2\r
:100640002C938FBFE0915301F091540182E080839D\r
:10065000E0914F01F09150011082E0915101F09131\r
:1006600052018FEC808310925B01E0915701F09171\r
:10067000580186E08083E0915501F0915601808118\r
:1006800080618083E0915501F091560180818860FE\r
:100690008083E0915501F0915601808180688083CC\r
:1006A000E0915501F091560180818F7D808384E136\r
:1006B00091E00E94E70185E291E00E94E7014AE0B3\r
:1006C000842E912CA12CB12CE0EBF0E08491ECE98C\r
:1006D000F0E00491F10114911111A7C0F12CE12C6B\r
:1006E00077247394E6EBF0E08491E2EAF0E0049181\r
:1006F000EEE8F0E014911123A1F081110E948C002A\r
:10070000E12FF0E0EE0FFF1FE458FF4FA591B491E9\r
:100710008FB7F8949C9171109CC0009509230C939D\r
:100720008FBF8091000190910101019709F048C0AD\r
:10073000E114F10409F044C080913801909139012D\r
:100740000196909339018093380188E291E00E94EC\r
:10075000E7014090380150903901052C000C6608E3\r
:10076000770877FE78C06DE283E491E00E947A0119\r
:1007700022273327A901241935094609570919A247\r
:100780008E010F5D1F4FCA01B901A50194010E949E\r
:100790006E04605DF80162938F01211531054105FA\r
:1007A000510589F70115110519F0C8010E94E701EB\r
:1007B00081E391E00E94E70185E291E00E94E70178\r
:1007C000F0920101E09200010E94B5006B017C01F2\r
:1007D0008AE0482E512C612C712C0E94B5006C19B6\r
:1007E0007D098E099F09683E734081059105A8F334\r
:1007F000F1E04F1A51086108710828EEC20E23E09B\r
:10080000D21EE11CF11C411451046104710429F74A\r
:1008100080E090E0892B09F457CF0E94440188239F\r
:1008200009F452CF0E9400004FCF81110E948C002A\r
:10083000E12FF0E0EE0FFF1FEE58FF4FA591B491AE\r
:100840008C91082309F44ACFEE24E394F12C712C07\r
:1008500049CF092B64CFA301920119A28E010F5D2C\r
:100860001F4FCA01B901A50194010E946E04605D89\r
:10087000F80162938F01211531054105510589F772\r
:1008800091CFE3E4F1E01382128288EE93E0A0E0DE\r
:10089000B0E084839583A683B78386E091E091835B\r
:1008A000808385EC90E09587848784EC90E097873F\r
:1008B000868780EC90E0918B808B81EC90E0938B2D\r
:1008C000828B82EC90E0958B848B86EC90E0978B0A\r
:1008D000868B118E128E138E148E0895A1E21A2E1D\r
:1008E000AA1BBB1BFD010DC0AA1FBB1FEE1FFF1FD4\r
:1008F000A217B307E407F50720F0A21BB30BE40B24\r
:10090000F50B661F771F881F991F1A9469F760956A\r
:100910007095809590959B01AC01BD01CF01089524\r
:10092000EE0FFF1F0590F491E02D0994F894FFCF8E\r
:100930000100000000007A01DA000701C701380158\r
:1009400016012A0150726573732074686520627500\r
:1009500074746F6E000D0A005072657373656420C5\r
:08096000002074696D6573004D\r
:00000001FF`},{id:"pot",title:"Potentiometer dimmer",desc:"analogRead on A0 sets PWM brightness.",code:`// Potentiometer on A0 sets the brightness of an LED on pin 9 (PWM).
// Turn the knob (select it and use the slider, or drag the knob).
int lastShown = -1;

void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(A0);
  analogWrite(9, value / 4);
  if (abs(value - lastShown) > 8) {
    Serial.print("A0 = ");
    Serial.println(value);
    lastShown = value;
  }
  delay(20);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"pot1",type:"pot",x:560,y:520,rot:0,props:{ohms:1e4,pos:.5}},{id:"r1",type:"resistor",x:440,y:170,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"yellow"}}],wires:[{a:"pot1.SIG",b:"uno.A0",color:"#f39c12"},{a:"pot1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"pot1.GND",b:"uno.GND.3",color:"#222"},{a:"uno.D9",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C942A020C9485000C949A020C9474026D\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C94850000000008000201003B\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B00010200102040810204F0411241FBECFEFAE\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0ECE4F9E0A4\r
:1000D00002C005900D92AE31B107D9F721E0AEE133\r
:1000E000B1E001C01D92A43CB207E1F710E0CDE5FC\r
:1000F000D0E004C02197FE010E949E04CC35D107B8\r
:10010000C9F70E94CC020C94A4040C940000EDEA00\r
:10011000F0E02491E9E9F0E08491882399F090E0FF\r
:10012000880F991FFC01EA57FF4FA591B491FC017C\r
:10013000E458FF4F859194918FB7F894EC91E22B9E\r
:10014000EC938FBF0895E1E7F0E02491EDEAF0E051\r
:100150009491E9E9F0E0E491EE23C9F0222339F02B\r
:10016000233001F1A8F4213019F1223029F1F0E017\r
:10017000EE0FFF1FE458FF4FA591B4912FB7F894ED\r
:10018000EC91811126C090959E239C932FBF0895DA\r
:100190002730A9F02830C9F0243049F72091800099\r
:1001A0002F7D03C0209180002F7720938000DFCF28\r
:1001B00024B52F7724BDDBCF24B52F7DFBCF209135\r
:1001C000B0002F772093B000D2CF2091B0002F7DC8\r
:1001D000F9CF9E2BDACF3FB7F8948091230190910D\r
:1001E0002401A0912501B091260126B5A89B05C048\r
:1001F0002F3F19F00196A11DB11D3FBFBA2FA92FA6\r
:10020000982F8827BC01CD01620F711D811D911DA2\r
:1002100042E0660F771F881F991F4A95D1F708950E\r
:10022000AF92BF92CF92DF92EF92FF920F931F9304\r
:10023000CF93DF936C017B018B01040F151FEB0142\r
:100240005E01AE18BF08C017D10759F06991D601F9\r
:10025000ED91FC910190F081E02DC6010995892B6B\r
:1002600079F7C501DF91CF911F910F91FF90EF902A\r
:10027000DF90CF90BF90AF900895FC01538D448DD7\r
:10028000252F30E0842F90E0821B930B541710F041\r
:10029000CF96089501970895FC01918D828D98174E\r
:1002A00061F0A28DAE0FBF2FB11D5D968C91928D26\r
:1002B0009F5F9F73928F90E008958FEF9FEF089557\r
:1002C000FC01918D828D981731F0828DE80FF11D20\r
:1002D000858D90E008958FEF9FEF0895FC01918D3B\r
:1002E000228D892F90E0805C9F4F821B91098F7334\r
:1002F0009927089587E291E00E946E0121E0892B01\r
:1003000009F420E0822F089580E090E0892B29F005\r
:100310000E947A0181110C9400000895FC01A48DC3\r
:10032000A80FB92FB11DA35ABF4F2C91848D90E017\r
:1003300001968F739927848FA689B7892C93A089FA\r
:10034000B1898C91837080648C93938D848D981384\r
:1003500006C00288F389E02D80818F7D8083089517\r
:10036000EF92FF920F931F93CF93DF93EC0181E005\r
:10037000888F9B8D8C8D98131AC0E889F9898081AC\r
:1003800085FF15C09FB7F894EE89FF896083E889DF\r
:10039000F98980818370806480839FBF81E090E0D1\r
:1003A000DF91CF911F910F91FF90EF900895F62E5E\r
:1003B0000B8D10E00F5F1F4F0F731127E02E8C8DF8\r
:1003C0008E110CC00FB607FCFACFE889F98980813D\r
:1003D00085FFF5CFCE010E948E01F1CFEB8DEC0FA2\r
:1003E000FD2FF11DE35AFF4FF0829FB7F8940B8F5A\r
:1003F000EA89FB8980818062CFCFCF93DF93EC01C4\r
:10040000888D8823B9F0AA89BB89E889F9898C91FC\r
:1004100085FD03C0808186FD0DC00FB607FCF7CFB8\r
:100420008C9185FFF2CF808185FFEDCFCE010E94B8\r
:100430008E01E9CFDF91CF910895FC01019000205A\r
:10044000E9F73197AF01481B590BBC0187E291E0F6\r
:100450000C9410011F920F920FB60F9211242F933C\r
:100460003F938F939F93AF93BF9380911F01909180\r
:100470002001A0912101B091220130911E0123E0C1\r
:10048000230F2D3758F50196A11DB11D20931E0194\r
:1004900080931F0190932001A0932101B09322012A\r
:1004A0008091230190912401A0912501B091260112\r
:1004B0000196A11DB11D8093230190932401A09367\r
:1004C0002501B0932601BF91AF919F918F913F91EC\r
:1004D0002F910F900FBE0F901F90189526E8230FB5\r
:1004E0000296A11DB11DD2CF1F920F920FB60F928F\r
:1004F00011242F933F934F935F936F937F938F9329\r
:100500009F93AF93BF93EF93FF9387E291E00E9495\r
:100510008E01FF91EF91BF91AF919F918F917F914C\r
:100520006F915F914F913F912F910F900FBE0F9060\r
:100530001F9018951F920F920FB60F9211242F93B0\r
:100540008F939F93EF93FF93E0913701F0913801E0\r
:100550008081E0913D01F0913E0182FD1BC09081C0\r
:10056000809140018F5F8F7320914101821741F08C\r
:10057000E0914001F0E0E95DFE4F958F80934001EE\r
:10058000FF91EF919F918F912F910F900FBE0F9040\r
:100590001F9018958081F4CFCF93DF93CDB7DEB74E\r
:1005A000A1970FB6F894DEBF0FBECDBF789484B587\r
:1005B000826084BD84B5816084BD85B5826085BD5F\r
:1005C00085B5816085BD80916E00816080936E00ED\r
:1005D00010928100809181008260809381008091DF\r
:1005E0008100816080938100809180008160809390\r
:1005F00080008091B10084608093B1008091B00050\r
:1006000081608093B00080917A00846080937A004A\r
:1006100080917A00826080937A0080917A00816074\r
:1006200080937A0080917A00806880937A0010929B\r
:10063000C1000E948700E0913701F091380182E00B\r
:100640008083E0913301F09134011082E091350113\r
:10065000F09136018FEC808310923F01E0913B01D5\r
:10066000F0913C0186E08083E0913901F0913A01FC\r
:10067000808180618083E0913901F0913A0180812D\r
:1006800088608083E0913901F0913A01808180682F\r
:100690008083E0913901F0913A0180818F7D8083E0\r
:1006A00021E7222E20E0322E3AE0832E912CA12C3D\r
:1006B000B12C20E420937C0080917A0080648093A8\r
:1006C0007A0080917A0086FDFCCFE0907800F0906F\r
:1006D00079008701F7FE02C00D5F1F4F1595079542\r
:1006E000159507950E9487000115110509F07BC03B\r
:1006F00080E00E94A3008091000190910101970188\r
:10070000281B390BC90137FF03C0919581959109C9\r
:100710000997C4F184E191E00E941D0227010F2C8A\r
:10072000000C6608770877FEA4C06DE287E291E0CE\r
:100730000E94B00122273327A9012419350946094F\r
:10074000570919A28E010F5D1F4FCA01B901A501FA\r
:1007500094010E947C04605DF80162938F01211571\r
:1007600031054105510589F70115110519F0C80139\r
:100770000E941D028AE191E00E941D02F092010197\r
:10078000E09200010E94EB006B017C0184E1482EA5\r
:10079000512C612C712C0E94EB006C197D098E0983\r
:1007A0009F09683E734081059105A8F3F1E04F1A57\r
:1007B00051086108710828EEC20E23E0D21EE11C28\r
:1007C000F11C411451046104710429F780E090E0A8\r
:1007D000892B09F46ECF0E947A01882309F469CF2E\r
:1007E0000E94000066CF0F3F110511F481E081CF18\r
:1007F000F1018491833019F140F48130B1F08230FD\r
:10080000C9F00038110594F773CF873011F18830A3\r
:1008100041F18430B1F78091800080628093800044\r
:1008200010938B0000938A0066CF84B5806884BDE6\r
:1008300007BD61CF84B5806284BD08BD5CCF809167\r
:100840008000806880938000109389000093880066\r
:1008500052CF8091B00080688093B0000093B300C5\r
:100860004ACF8091B00080628093B0000093B400C2\r
:1008700042CFA301920119A28E010F5D1F4FCA0141\r
:10088000B901A50194010E947C04605DF8016293A6\r
:100890008F01211531054105510589F765CFE7E243\r
:1008A000F1E01382128288EE93E0A0E0B0E084834E\r
:1008B0009583A683B78386E091E09183808385EC5E\r
:1008C00090E09587848784EC90E09787868780EC1A\r
:1008D00090E0918B808B81EC90E0938B828B82EC0B\r
:1008E00090E0958B848B86EC90E0978B868B118EB5\r
:1008F000128E138E148E0895A1E21A2EAA1BBB1B12\r
:10090000FD010DC0AA1FBB1FEE1FFF1FA217B307DB\r
:10091000E407F50720F0A21BB30BE40BF50B661FF1\r
:10092000771F881F991F1A9469F7609570958095B5\r
:1009300090959B01AC01BD01CF010895EE0FFF1F03\r
:0C0940000590F491E02D0994F894FFCF8D\r
:10094C00FFFF00000000B00110013D01FD016E0130\r
:0E095C004C0160014130203D20000D0A0000DA\r
:00000001FF`},{id:"serial",title:"Serial echo",desc:"Type into the serial monitor; l toggles the LED.",code:`// Serial echo. Type a letter into the serial monitor: it is sent back in upper case,
// and the letter 'l' toggles the LED on pin 8.
bool ledOn = false;

void setup() {
  pinMode(8, OUTPUT);
  Serial.begin(9600);
  Serial.println("Hello! Type something.");
}

void loop() {
  while (Serial.available() > 0) {
    char c = Serial.read();
    if (c == '\\n' || c == '\\r') continue;
    if (c == 'l') {
      ledOn = !ledOn;
      digitalWrite(8, ledOn);
    }
    if (c >= 'a' && c <= 'z') c = c - 32;
    Serial.print("You typed: ");
    Serial.println(c);
  }
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"r1",type:"resistor",x:440,y:190,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:520,y:110,rot:0,props:{color:"blue"}}],wires:[{a:"uno.D8",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C94A1010C9485000C9411020C94EB010A\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C9485000000000024002700FB\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B00000000000000000006A0311241FBECFEF03\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0EEE3F7E0A5\r
:1000D00002C005900D92A833B107D9F721E0A8E33B\r
:1000E000B1E001C01D92AF3DB207E1F710E0CDE5F0\r
:1000F000D0E004C02197FE010E949703CC35D107C0\r
:10010000C9F70E9443020C949D030C940000AF9227\r
:10011000BF92CF92DF92EF92FF920F931F93CF93F4\r
:10012000DF936C017B018B01040F151FEB015E0156\r
:10013000AE18BF08C017D10759F06991D601ED91EB\r
:10014000FC910190F081E02DC6010995892B79F78A\r
:10015000C501DF91CF911F910F91FF90EF90DF903C\r
:10016000CF90BF90AF900895FC01538D448D252F03\r
:1001700030E0842F90E0821B930B541710F0CF9641\r
:10018000089501970895FC01918D828D981761F073\r
:10019000A28DAE0FBF2FB11D5D968C91928D9F5F8A\r
:1001A0009F73928F90E008958FEF9FEF0895FC0169\r
:1001B000918D828D981731F0828DE80FF11D858D1C\r
:1001C00090E008958FEF9FEF0895FC01918D228DAF\r
:1001D000892F90E0805C9F4F821B91098F73992734\r
:1001E000089582E491E00E94E50021E0892B09F462\r
:1001F00020E0822F089580E090E0892B29F00E9472\r
:10020000F10081110C9400000895FC01A48DA80F49\r
:10021000B92FB11DA35ABF4F2C91848D90E0019648\r
:100220008F739927848FA689B7892C93A089B18968\r
:100230008C91837080648C93938D848D981306C009\r
:100240000288F389E02D80818F7D80830895EF926D\r
:10025000FF920F931F93CF93DF93EC0181E0888F80\r
:100260009B8D8C8D98131AC0E889F989808185FF50\r
:1002700015C09FB7F894EE89FF896083E889F989F2\r
:1002800080818370806480839FBF81E090E0DF91F4\r
:10029000CF911F910F91FF90EF900895F62E0B8D47\r
:1002A00010E00F5F1F4F0F731127E02E8C8D8E1102\r
:1002B0000CC00FB607FCFACFE889F989808185FF69\r
:1002C000F5CFCE010E940501F1CFEB8DEC0FFD2F94\r
:1002D000F11DE35AFF4FF0829FB7F8940B8FEA8924\r
:1002E000FB8980818062CFCFCF93DF93EC01888D33\r
:1002F0008823B9F0AA89BB89E889F9898C9185FDA1\r
:1003000003C0808186FD0DC00FB607FCF7CF8C912E\r
:1003100085FFF2CF808185FFEDCFCE010E940501E0\r
:10032000E9CFDF91CF910895FC0101900020E9F71A\r
:100330003197AF01481B590BBC0182E491E00C944A\r
:1003400087001F920F920FB60F9211242F933F93A5\r
:100350008F939F93AF93BF9380913E0190913F0104\r
:10036000A0914001B091410130913D0123E0230F64\r
:100370002D3758F50196A11DB11D20933D018093A5\r
:100380003E0190933F01A0934001B09341018091C1\r
:10039000390190913A01A0913B01B0913C01019645\r
:1003A000A11DB11D8093390190933A01A0933B01A7\r
:1003B000B0933C01BF91AF919F918F913F912F914D\r
:1003C0000F900FBE0F901F90189526E8230F0296EE\r
:1003D000A11DB11DD2CF1F920F920FB60F92112403\r
:1003E0002F933F934F935F936F937F938F939F933D\r
:1003F000AF93BF93EF93FF9382E491E00E940501D6\r
:10040000FF91EF91BF91AF919F918F917F916F91EC\r
:100410005F914F913F912F910F900FBE0F901F90C2\r
:1004200018951F920F920FB60F9211242F938F934E\r
:100430009F93EF93FF93E0915201F09153018081DC\r
:10044000E0915801F091590182FD1BC0908180918B\r
:100450005B018F5F8F7320915C01821741F0E09107\r
:100460005B01F0E0EE5BFE4F958F80935B01FF91A7\r
:10047000EF919F918F912F910F900FBE0F901F9032\r
:1004800018958081F4CF789484B5826084BD84B55A\r
:10049000816084BD85B5826085BD85B5816085BD7F\r
:1004A00080916E00816080936E0010928100809137\r
:1004B00081008260809381008091810081608093BF\r
:1004C0008100809180008160809380008091B100E4\r
:1004D00084608093B1008091B00081608093B0000F\r
:1004E00080917A00846080937A0080917A008260A3\r
:1004F00080937A0080917A00816080937A00809165\r
:100500007A00806880937A001092C100C8E9D0E038\r
:10051000FE01249104E810E0F8018491882399F009\r
:1005200090E0880F991FFC01E859FF4FA591B49105\r
:10053000FC01EE58FF4F859194918FB7F8949C91F0\r
:10054000292B2C938FBFE0915201F091530182E04F\r
:100550008083E0914E01F0914F011082E0915001B3\r
:10056000F09151018FEC808310925A01E091560175\r
:10057000F091570186E08083E0915401F09155019C\r
:10058000808180618083E0915401F09155018081E8\r
:1005900088608083E0915401F091550180818068EA\r
:1005A0008083E0915401F091550180818F7D80839B\r
:1005B00082E191E00E94940189E291E00E9494011D\r
:1005C000AA24A3943CEAC32E30E0D32E40E0E42ECC\r
:1005D00040E0F42E82E491E00E94E500181619062E\r
:1005E0000CF06CC082E491E00E94C300B82E8A3007\r
:1005F00089F38D3079F38C3641F5309138013A2505\r
:1006000030933801F6012491FE019491F801449150\r
:100610004423D9F0222341F02330B1F158F52130A1\r
:10062000C9F1223009F43AC0E42FF0E0EE0FFF1FC9\r
:10063000EE58FF4FA591B4912FB7F89431113BC0FC\r
:100640003C91909593239C932FBF9FE9980F9A31EB\r
:1006500018F490EEB92EB80E8CE291E00E9494014D\r
:100660006B2D82E491E00E94270189E291E00E94D3\r
:100670009401B0CF2730A9F02830C9F02430A1F67A\r
:10068000209180002F7D03C0209180002F77209340\r
:100690008000CACF24B52F7724BDC6CF24B52F7DC7\r
:1006A000FBCF2091B0002F772093B000BDCF2091D9\r
:1006B000B0002F7DF9CF3C91932BC5CFE114F1040D\r
:1006C00009F488CF0E94F100882309F483CF0E94A7\r
:1006D000000080CFE2E4F1E01382128288EE93E022\r
:1006E000A0E0B0E084839583A683B78384E091E0A3\r
:1006F0009183808385EC90E09587848784EC90E0FB\r
:100700009787868780EC90E0918B808B81EC90E0DE\r
:10071000938B828B82EC90E0958B848B86EC90E0BF\r
:10072000978B868B118E128E138E148E0895EE0F7A\r
:0E073000FF1F0590F491E02D0994F894FFCF7F\r
:10073E000000000027018700B4007401E500C3002B\r
:10074E00D70048656C6C6F21205479706520736FEB\r
:10075E006D657468696E672E000D0A00596F7520FD\r
:08076E0074797065643A200003\r
:00000001FF`},{id:"rgb",title:"RGB colour fade",desc:"Three PWM pins fade an RGB LED.",code:`// RGB LED on pins 9 (red), 10 (green), 11 (blue). Fades through the colour wheel.
const int RED = 9;
const int GREEN = 10;
const int BLUE = 11;

void setColor(int r, int g, int b) {
  analogWrite(RED, r);
  analogWrite(GREEN, g);
  analogWrite(BLUE, b);
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(BLUE, OUTPUT);
}

void loop() {
  for (int i = 0; i < 255; i += 5) { setColor(255, i, 0); delay(20); }
  for (int i = 255; i > 0; i -= 5) { setColor(i, 255, 0); delay(20); }
  for (int i = 0; i < 255; i += 5) { setColor(0, 255, i); delay(20); }
  for (int i = 255; i > 0; i -= 5) { setColor(0, i, 255); delay(20); }
  for (int i = 0; i < 255; i += 5) { setColor(i, 0, 255); delay(20); }
  for (int i = 255; i > 0; i -= 5) { setColor(255, 0, i); delay(20); }
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"rgb1",type:"rgb",x:520,y:90,rot:0,props:{}},{id:"r1",type:"resistor",x:360,y:170,rot:0,props:{ohms:220}},{id:"r2",type:"resistor",x:440,y:140,rot:0,props:{ohms:220}},{id:"r3",type:"resistor",x:360,y:110,rot:0,props:{ohms:220}}],wires:[{a:"uno.D9",b:"r1.1",color:"#e74c3c"},{a:"r1.2",b:"rgb1.R",color:"#e74c3c"},{a:"uno.D10",b:"r2.1",color:"#27ae60"},{a:"r2.2",b:"rgb1.G",color:"#27ae60"},{a:"uno.D11",b:"r3.1",color:"#2e86de"},{a:"r3.2",b:"rgb1.B",color:"#2e86de"},{a:"rgb1.COM",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945C000C946E000C946E000C946E00CA\r
:100010000C946E000C946E000C946E000C946E00A8\r
:100020000C946E000C946E000C946E000C946E0098\r
:100030000C946E000C946E000C946E000C946E0088\r
:100040000C94A7010C946E000C946E000C946E003E\r
:100050000C946E000C946E000C946E000C946E0068\r
:100060000C946E000C946E00000000080002010069\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B000102001020408102011241FBECFEFD8E049\r
:1000C000DEBFCDBF21E0A0E0B1E001C01D92A930AC\r
:1000D000B207E1F70E94F1010C9490020C94000029\r
:1000E00090E0FC01EC55FF4F249180579F4FFC019D\r
:1000F0008491882399F090E0880F991FFC01EA57BA\r
:10010000FF4FA591B491FC01E458FF4F8591949164\r
:100110008FB7F894EC91E22BEC938FBF089590E0A9\r
:10012000FC01E859FF4F2491FC01EC55FF4F34913D\r
:10013000FC01E057FF4FE491EE23C9F0222339F090\r
:10014000233001F1A8F4213019F1223029F1F0E037\r
:10015000EE0FFF1FE458FF4FA591B4918FB7F894AD\r
:10016000EC91611126C030953E233C938FBF0895DA\r
:100170002730A9F02830C9F0243049F78091800059\r
:100180008F7D03C0809180008F7780938000DFCFC8\r
:1001900084B58F7784BDDBCF84B58F7DFBCF809115\r
:1001A000B0008F778093B000D2CF8091B0008F7D68\r
:1001B000F9CF3E2BDACF1F93CF93DF93182FEB01AC\r
:1001C0000E947000209739F460E0812FDF91CF9179\r
:1001D0001F910C948F00CF3FD10511F461E0F5CF52\r
:1001E000E12FF0E0E859FF4FE491E33031F140F4C2\r
:1001F000E130B1F0E230E1F0C038D1057CF7E4CF76\r
:10020000E73029F1E83059F1E430B1F7809180000E\r
:10021000806280938000D0938B00C0938A0004C0DA\r
:1002200084B5806884BDC7BDDF91CF911F910895CB\r
:1002300084B5806284BDC8BDF7CF8091800080689E\r
:1002400080938000D0938900C0938800EDCF809187\r
:10025000B00080688093B000C093B300E5CF809178\r
:10026000B00080628093B000C093B400DDCF3FB790\r
:10027000F8948091050190910601A0910701B09139\r
:10028000080126B5A89B05C02F3F19F00196A11DB6\r
:10029000B11D3FBFBA2FA92F982F8827BC01CD01D0\r
:1002A000620F711D811D911D42E0660F771F881F2F\r
:1002B000991F4A95D1F708958F929F92AF92BF925E\r
:1002C000CF92DF92EF92FF920E9437014B015C01C7\r
:1002D00084E1C82ED12CE12CF12C0E943701681941\r
:1002E00079098A099B09683E734081059105A8F345\r
:1002F00021E0C21AD108E108F10888EE880E83E0F7\r
:10030000981EA11CB11CC114D104E104F10429F709\r
:10031000FF90EF90DF90CF90BF90AF909F908F9025\r
:1003200008950F931F93CF93DF938B01EA01BC01D4\r
:1003300089E00E94DB00B8018AE00E94DB00BE0178\r
:100340008BE0DF91CF911F910F910C94DB001F92F6\r
:100350000F920FB60F9211242F933F938F939F9379\r
:10036000AF93BF938091010190910201A09103018D\r
:10037000B09104013091000123E0230F2D3758F58F\r
:100380000196A11DB11D209300018093010190935E\r
:100390000201A0930301B0930401809105019091A3\r
:1003A0000601A0910701B09108010196A11DB11DA0\r
:1003B0008093050190930601A0930701B093080173\r
:1003C000BF91AF919F918F913F912F910F900FBE51\r
:1003D0000F901F90189526E8230F0296A11DB11DBE\r
:1003E000D2CF789484B5826084BD84B5816084BDA9\r
:1003F00085B5826085BD85B5816085BD80916E00C3\r
:10040000816080936E0010928100809181008260F3\r
:100410008093810080918100816080938100809130\r
:1004200080008160809380008091B100846080931F\r
:10043000B1008091B00081608093B00080917A001B\r
:10044000846080937A0080917A00826080937A0041\r
:1004500080917A00816080937A0080917A00806830\r
:1004600080937A001092C10089E00E9470008AE0B7\r
:100470000E9470008BE00E94700000E010E0D0E06D\r
:10048000C0E050E040E0BE018FEF90E00E9491019B\r
:100490000E945C012596CF3FD10599F750E040E0DE\r
:1004A0006FEF70E0CE010E9491010E945C012597E0\r
:1004B000A9F7AE016FEF70E090E080E00E9491013B\r
:1004C0000E945C012596CF3FD10599F74FEF50E090\r
:1004D000BE0190E080E00E9491010E945C0125979E\r
:1004E000A9F74FEF50E070E060E0CE010E9491016B\r
:1004F0000E945C012596CF3FD10599F7AE0170E0CF\r
:1005000060E08FEF90E00E9491010E945C012597CE\r
:10051000A9F70115110509F4B2CF0E940000AFCF71\r
:04052000F894FFCF7D\r
:00000001FF`},{id:"traffic",title:"Traffic light",desc:"Three LEDs in sequence.",code:`// Traffic light: red on 10, yellow on 9, green on 8.
void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
}

void light(int r, int y, int g) {
  digitalWrite(10, r);
  digitalWrite(9, y);
  digitalWrite(8, g);
}

void loop() {
  light(HIGH, LOW, LOW);  delay(3000);
  light(HIGH, HIGH, LOW); delay(1000);
  light(LOW, LOW, HIGH);  delay(3000);
  light(LOW, HIGH, LOW);  delay(1000);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"r1",type:"resistor",x:380,y:200,rot:0,props:{ohms:220}},{id:"r2",type:"resistor",x:380,y:150,rot:0,props:{ohms:220}},{id:"r3",type:"resistor",x:380,y:100,rot:0,props:{ohms:220}},{id:"red",type:"led",x:500,y:40,rot:0,props:{color:"red"}},{id:"yel",type:"led",x:560,y:40,rot:0,props:{color:"yellow"}},{id:"grn",type:"led",x:620,y:40,rot:0,props:{color:"green"}}],wires:[{a:"uno.D10",b:"r1.1",color:"#e74c3c"},{a:"r1.2",b:"red.A",color:"#e74c3c"},{a:"uno.D9",b:"r2.1",color:"#f1c40f"},{a:"r2.2",b:"yel.A",color:"#f1c40f"},{a:"uno.D8",b:"r3.1",color:"#27ae60"},{a:"r3.2",b:"grn.A",color:"#27ae60"},{a:"red.C",b:"uno.GND.1",color:"#222"},{a:"yel.C",b:"uno.GND.1",color:"#222"},{a:"grn.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945C000C946E000C946E000C946E00CA\r
:100010000C946E000C946E000C946E000C946E00A8\r
:100020000C946E000C946E000C946E000C946E0098\r
:100030000C946E000C946E000C946E000C946E0088\r
:100040000C9444010C946E000C946E000C946E00A1\r
:100050000C946E000C946E000C946E000C946E0068\r
:100060000C946E000C946E00000000080002010069\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B000102001020408102011241FBECFEFD8E049\r
:1000C000DEBFCDBF21E0A0E0B1E001C01D92A930AC\r
:1000D000B207E1F70E948E010C9419020C94000003\r
:1000E00090E0FC01EC55FF4F249180579F4FFC019D\r
:1000F0008491882399F090E0880F991FFC01EA57BA\r
:10010000FF4FA591B491FC01E458FF4F8591949164\r
:100110008FB7F894EC91E22BEC938FBF089590E0A9\r
:10012000FC01E859FF4F2491FC01EC55FF4F34913D\r
:10013000FC01E057FF4FE491EE23C9F0222339F090\r
:10014000233001F1A8F4213019F1223029F1F0E037\r
:10015000EE0FFF1FE458FF4FA591B4918FB7F894AD\r
:10016000EC91611126C030953E233C938FBF0895DA\r
:100170002730A9F02830C9F0243049F78091800059\r
:100180008F7D03C0809180008F7780938000DFCFC8\r
:1001900084B58F7784BDDBCF84B58F7DFBCF809115\r
:1001A000B0008F778093B000D2CF8091B0008F7D68\r
:1001B000F9CF3E2BDACF3FB7F894809105019091AB\r
:1001C0000601A0910701B091080126B5A89B05C0C2\r
:1001D0002F3F19F00196A11DB11D3FBFBA2FA92FC6\r
:1001E000982F8827BC01CD01620F711D811D911DC3\r
:1001F00042E0660F771F881F991F4A95D1F708952F\r
:100200008F929F92AF92BF92CF92DF92EF92FF9226\r
:100210004B015C010E94DB006B017C010E94DB0052\r
:100220006C197D098E099F09683E7340810591050F\r
:10023000A8F321E0821A9108A108B10888EEC80E3F\r
:1002400083E0D81EE11CF11C81149104A104B104C7\r
:1002500029F7FF90EF90DF90CF90BF90AF909F90E5\r
:100260008F900895CF93DF93D62FC42F682F8AE005\r
:100270000E948F006D2F89E00E948F006C2F88E014\r
:10028000DF91CF910C948F001F920F920FB60F92B7\r
:1002900011242F933F938F939F93AF93BF9380919C\r
:1002A000010190910201A0910301B09104013091EC\r
:1002B000000123E0230F2D3758F50196A11DB11D34\r
:1002C000209300018093010190930201A093030108\r
:1002D000B09304018091050190910601A09107015E\r
:1002E000B09108010196A11DB11D80930501909365\r
:1002F0000601A0930701B0930801BF91AF919F91B0\r
:100300008F913F912F910F900FBE0F901F901895D6\r
:1003100026E8230F0296A11DB11DD2CF789484B593\r
:10032000826084BD84B5816084BD85B5826085BDF1\r
:1003300085B5816085BD80916E00816080936E007F\r
:100340001092810080918100826080938100809171\r
:100350008100816080938100809180008160809322\r
:1003600080008091B10084608093B1008091B000E2\r
:1003700081608093B00080917A00846080937A00DD\r
:1003800080917A00826080937A0080917A00816007\r
:1003900080937A0080917A00806880937A0010922E\r
:1003A000C10088E00E94700089E00E9470008AE02D\r
:1003B0000E947000C0E0D0E050E040E070E060E0FB\r
:1003C00081E090E00E94320168EB7BE080E090E009\r
:1003D0000E94000150E040E061E070E081E090E0C8\r
:1003E0000E94320168EE73E080E090E00E9400011C\r
:1003F00041E050E070E060E090E080E00E94320177\r
:1004000068EB7BE080E090E00E94000150E040E07B\r
:1004100061E070E090E080E00E94320168EE73E0FD\r
:1004200080E090E00E940001209731F20E940000DD\r
:06043000C3CFF894FFCFDA\r
:00000001FF`},{id:"melody",title:"Buzzer melody",desc:"tone() and noTone() on a buzzer.",code:`// Buzzer on pin 8 plays a short melody. Press Run and turn Sound on in the toolbar.
int notes[] = {262, 262, 392, 392, 440, 440, 392, 349, 349, 330, 330, 294, 294, 262};
int beats[] = {1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2};

void setup() {
  Serial.begin(9600);
  Serial.println("Playing");
}

void loop() {
  for (int i = 0; i < 14; i++) {
    int ms = beats[i] * 300;
    tone(8, notes[i], ms * 0.9);
    delay(ms);
  }
  noTone(8);
  delay(1500);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"bz1",type:"buzzer",x:480,y:130,rot:0,props:{}}],wires:[{a:"uno.D8",b:"bz1.1",color:"#2e86de"},{a:"bz1.2",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945E000C9486000C9486000C94860080\r
:100010000C9486000C9486000C9486000C94AD021F\r
:100020000C9486000C9486000C9486000C94860038\r
:100030000C9486000C9486000C9486000C94860028\r
:100040000C9463020C9486000C942F030C94090307\r
:100050000C9486000C9486000C9486000C94860008\r
:100060000C9486000C948600000000080002010039\r
:100070000003040700000000000000000000000072\r
:10008000240027002A0001020408102040800102F9\r
:1000900004081020010204081020000000002500C0\r
:1000A00028002B00040404040404040402020202D5\r
:1000B000020203030303030302005C0611241FBEB4\r
:1000C000CFEFD8E0DEBFCDBF11E0A0E0B1E0ECE2C1\r
:1000D000F0E102C005900D92A635B107D9F722E0F4\r
:1000E000A6E5B1E001C01D92AD30B207E1F710E026\r
:1000F000CEE5D0E004C02197FE010E94FF07CD3578\r
:10010000D107C9F70E9461030C9414080C940000F5\r
:100110003FB7F8948091090290910A02A0910B02D6\r
:10012000B0910C0226B5A89B05C02F3F19F001968F\r
:10013000A11DB11D3FBFBA2FA92F982F8827BC0141\r
:10014000CD01620F711D811D911D42E0660F771F69\r
:10015000881F991F4A95D1F708958F929F92AF9269\r
:10016000BF92CF92DF92EF92FF926B017C010E94CF\r
:1001700088004B015C01C114D104E104F104B9F021\r
:100180000E948800681979098A099B09683E7340B2\r
:100190008105910580F321E0C21AD108E108F10838\r
:1001A00088EE880E83E0981EA11CB11CE4CFFF905E\r
:1001B000EF90DF90CF90BF90AF909F908F90089579\r
:1001C0009091000189130DC0E8EBF0E0E4919FEFFE\r
:1001D00090930001E13009F431C068F1E23009F494\r
:1001E00033C090E0FC01E859FF4F2491FC01EA572D\r
:1001F000FF4F3491FC01EC55FF4FE491EE23D1F019\r
:10020000222351F0233009F43AC078F5213009F463\r
:100210003CC0223009F43DC0F0E0EE0FFF1FE6566F\r
:10022000FF4FA591B4918FB7F894EC9130953E2390\r
:100230003C938FBF089510926E00D3CF90916F00C2\r
:100240009D7F90936F00CDCF909170009D7F909394\r
:10025000700091E09093B0009091B100987F94600D\r
:100260009093B1001092B300BCCF2730A9F0283092\r
:10027000C9F0243089F6809180008F7D03C0809181\r
:1002800080008F7780938000C7CF84B58F7784BD3F\r
:10029000C3CF84B58F7DFBCF8091B0008F778093E3\r
:1002A000B000BACF8091B0008F7DF9CFAF92BF92EE\r
:1002B000CF92DF92EF92FF920F931F93CF93DF9332\r
:1002C0006C017B018B01040F151FEB015E01AE1861\r
:1002D000BF08C017D10759F06991D601ED91FC9183\r
:1002E0000190F081E02DC6010995892B79F7C501B0\r
:1002F000DF91CF911F910F91FF90EF90DF90CF9002\r
:10030000BF90AF900895FC01538D448D252F30E0B0\r
:10031000842F90E0821B930B541710F0CF96089512\r
:1003200001970895FC01918D828D981761F0A28D3F\r
:10033000AE0FBF2FB11D5D968C91928D9F5F9F7305\r
:10034000928F90E008958FEF9FEF0895FC01918DBB\r
:10035000828D981731F0828DE80FF11D858D90E028\r
:1003600008958FEF9FEF0895FC01918D228D892FC5\r
:1003700090E0805C9F4F821B91098F7399270895AD\r
:1003800086E591E00E94B40121E0892B09F420E088\r
:10039000822F089580E090E0892B29F00E94C0010F\r
:1003A00081110C9400000895FC01A48DA80FB92FB1\r
:1003B000B11DA35ABF4F2C91848D90E001968F738D\r
:1003C0009927848FA689B7892C93A089B1898C91AC\r
:1003D000837080648C93938D848D981306C00288FB\r
:1003E000F389E02D80818F7D80830895EF92FF92C5\r
:1003F0000F931F93CF93DF93EC0181E0888F9B8D48\r
:100400008C8D98131AC0E889F989808185FF15C001\r
:100410009FB7F894EE89FF896083E889F989808124\r
:100420008370806480839FBF81E090E0DF91CF91F3\r
:100430001F910F91FF90EF900895F62E0B8D10E015\r
:100440000F5F1F4F0F731127E02E8C8D8E110CC084\r
:100450000FB607FCFACFE889F989808185FFF5CFCF\r
:10046000CE010E94D401F1CFEB8DEC0FFD2FF11DD9\r
:10047000E35AFF4FF0829FB7F8940B8FEA89FB890C\r
:1004800080818062CFCFCF93DF93EC01888D88236A\r
:10049000B9F0AA89BB89E889F9898C9185FD03C0E7\r
:1004A000808186FD0DC00FB607FCF7CF8C9185FFCC\r
:1004B000F2CF808185FFEDCFCE010E94D401E9CF3C\r
:1004C000DF91CF9108951F920F920FB60F921124D2\r
:1004D0002F933F938F939F93AF93BF938091050288\r
:1004E00090910602A0910702B09108023091040297\r
:1004F00023E0230F2D3758F50196A11DB11D209340\r
:1005000004028093050290930602A0930702B09321\r
:1005100008028091090290910A02A0910B02B09109\r
:100520000C020196A11DB11D8093090290930A024D\r
:10053000A0930B02B0930C02BF91AF919F918F914A\r
:100540003F912F910F900FBE0F901F90189526E8A6\r
:10055000230F0296A11DB11DD2CF1F920F920FB68D\r
:100560000F9211242F933F934F935F936F937F9339\r
:100570008F939F93AF93BF93EF93FF938091F80175\r
:100580009091F901A091FA01B091FB01892B8A2B7E\r
:100590008B2BD1F19091F301E091F401F091F501F1\r
:1005A0008081892780838091F8019091F901A09141\r
:1005B000FA01B091FB01181619061A061B069CF4E5\r
:1005C0008091F8019091F901A091FA01B091FB019D\r
:1005D0000197A109B1098093F8019093F901A093C3\r
:1005E000FA01B093FB01FF91EF91BF91AF919F9101\r
:1005F0008F917F916F915F914F913F912F910F90CC\r
:100600000FBE0F901F901895809100010E94E0008E\r
:10061000EACF1F920F920FB60F9211242F933F93A0\r
:100620004F935F936F937F938F939F93AF93BF93FA\r
:10063000EF93FF9386E591E00E94D401FF91EF9143\r
:10064000BF91AF919F918F917F916F915F914F91EA\r
:100650003F912F910F900FBE0F901F9018951F92F2\r
:100660000F920FB60F9211242F938F939F93EF93B6\r
:10067000FF93E0916601F09167018081E0916C0148\r
:10068000F0916D0182FD1BC0908180916F018F5FA1\r
:100690008F7320917001821741F0E0916F01F0E0BB\r
:1006A000EA5AFE4F958F80936F01FF91EF919F91D2\r
:1006B0008F912F910F900FBE0F901F9018958081F2\r
:1006C000F4CFCF93DF93CDB7DEB72B970FB6F89467\r
:1006D000DEBF0FBECDBF789484B5826084BD84B583\r
:1006E000816084BD85B5826085BD85B5816085BD2D\r
:1006F00080916E00816080936E00109281008091E5\r
:10070000810082608093810080918100816080936C\r
:100710008100809180008160809380008091B10091\r
:1007200084608093B1008091B00081608093B000BC\r
:1007300080917A00846080937A0080917A00826050\r
:1007400080937A0080917A00816080937A00809112\r
:100750007A00806880937A001092C100E09166016F\r
:10076000F091670182E08083E0916201F091630182\r
:100770001082E0916401F09165018FEC808310920A\r
:100780006E01E0916A01F0916B0186E08083E09157\r
:100790006801F0916901808180618083E091680146\r
:1007A000F0916901808188608083E0916801F09117\r
:1007B0006901808180688083E0916801F09169011E\r
:1007C00080818F7D808347E050E06BE471E086E5B7\r
:1007D00091E00E94560142E050E063E571E086E559\r
:1007E00091E00E9456010FE211E043E151E05E8387\r
:1007F0004D83F801219131918F014CE251E0249F0A\r
:10080000C001259F900D349F900D1124ED81FE8134\r
:1008100021903190FE83ED8320910001AC01990F6E\r
:10082000660B770B4F83588769877A87283041F5A5\r
:10083000E8EBF0E0F491FB87FB85F7FF6EC06F817A\r
:10084000788589859A850E94AD00EBE4F1E0E01798\r
:10085000F10779F688E00E94E0006CED75E080E039\r
:1008600090E00E94AD0080E090E0892B09F4BBCFBE\r
:100870000E94C001882309F4B6CF0E940000B3CFC4\r
:100880002F3FE9F688E080930001E8EBF0E0F49177\r
:10089000FB87FF3FA1F2F13009F41DC128F1F230CE\r
:1008A00059F61092B0001092B1008091B0008260B1\r
:1008B0008093B0008091B10081608093B100ECEA38\r
:1008C000F0E08491E82FF0E0EE0FFF1FE656FF4FB7\r
:1008D000859194919093F5018093F401EEE8F0E016\r
:1008E00084918093F30119C014BC15BC84B5826057\r
:1008F00084BD85B5816085BDECEAF0E08491E82F88\r
:10090000F0E0EE0FFF1FE656FF4F85919491EEE861\r
:10091000F0E084918093F7011B86EEE8F0E04491CB\r
:10092000ECEAF0E08491882399F090E0880F991F19\r
:10093000FC01E458FF4FA591B491FC01E656FF4F2E\r
:10094000259134918FB7F8949C91492B4C938FBF8C\r
:100950006F81788589859A850E94BA0626E636E6F3\r
:1009600046E65FE30E941E070E9489062B013C01B8\r
:100970004101B12CA12C60E072E18AE790E0A50171\r
:1009800091010E94D50729833A834B835C836901D7\r
:100990007A01F1E0CF1AD108E108F1088B858D7F4B\r
:1009A00009F030C14FEFC416D104E104F10409F09D\r
:1009B0000CF4FDC060E472E48FE090E0A5019101C9\r
:1009C0000E94D50769017A0161E0C61AD108E108E1\r
:1009D000F1087B85723009F09DC08FEFC816D104F5\r
:1009E000E104F10409F00CF465C160E970ED83E005\r
:1009F00090E0A50191010E94D50769017A0191E07B\r
:100A0000C91AD108E108F10883E0EFEFCE16D1044E\r
:100A1000E104F10409F00CF457C068E478EE81E0D9\r
:100A200090E0A50191010E94D50769017A0161E07A\r
:100A3000C61AD108E108F10884E07FEFC716D10497\r
:100A4000E104F10409F00CF43FC064E274EF80E0CB\r
:100A500090E0A50194010E94D50769017A0181E027\r
:100A6000C81AD108E108F10885E0FFEFCF16D104DC\r
:100A7000E104F10449F140F162E17AE780E090E0BD\r
:100A8000A50194010E94D50769017A0191E0C91A74\r
:100A9000D108E108F10886E0EFEFCE16D104E104B9\r
:100AA000F10491F088F0C980DA80EB80FC808AE064\r
:100AB000F594E794D794C7948A95D1F741E0C41A86\r
:100AC000D108E108F10887E09091B100987F892B67\r
:100AD0008093B10074C010928000109281008091C8\r
:100AE0008100886080938100809181008160809383\r
:100AF0008100ECEAF0E08491E82FF0E0EE0FFF1FB8\r
:100B0000E656FF4F85919491EEE8F0E08491809352\r
:100B1000F60103CFFFEFCF16D104E104F10409F091\r
:100B20000CF46EC068E478EE81E090E0A5019101DC\r
:100B30000E94D50769017A0161E0C61AD108E1086F\r
:100B4000F1087B8584E0711190CF8FEFC816D10436\r
:100B5000E104F10409F014F483E02DC062E17AE7C6\r
:100B600080E090E0A50194010E94D50769017A0117\r
:100B700091E0C91AD108E108F10884E0EFEFCE1640\r
:100B8000D104E104F104B9F0B0F0C980DA80EB805F\r
:100B9000FC809AE0F594E794D794C7949A95D1F79E\r
:100BA000F1E0CF1AD108E108F10885E004C081E046\r
:100BB000FB85F11189CF95B5987F892B85BD2FEFE6\r
:100BC0003FEFA901411451046104710409F042C0CE\r
:100BD0008B85813009F44CC0823009F45BC08111EF\r
:100BE0002ECEC7BC20930002309301024093020234\r
:100BF0005093030280916E00826080936E001FCE3E\r
:100C000082E0D6CF91E0C114D10441E0E406F104C2\r
:100C100084F068E478EE81E090E0A50191010E9403\r
:100C2000D50769017A0161E0C61AD108E108F10827\r
:100C300093E07B85713019F680918100887F892B44\r
:100C4000809381002FEF3FEFA9014114510461040B\r
:100C5000710471F0D101AA0FBB1FA30192010E9480\r
:100C6000F40728EE33E040E050E00E94B307B0CF35\r
:100C7000D0928900C09288002093FC013093FD013E\r
:100C80004093FE015093FF0180916F00826080933A\r
:100C90006F00D5CDC092B3002093F8013093F901D5\r
:100CA0004093FA015093FB01809170008260809321\r
:100CB0007000C5CD82E008CFE6E5F1E01382128234\r
:100CC00088EE93E0A0E0B0E084839583A683B783A9\r
:100CD00085E091E09183808385EC90E0958784871F\r
:100CE00084EC90E09787868780EC90E0918B808BF6\r
:100CF00081EC90E0938B828B82EC90E0958B848BDF\r
:100D000086EC90E0978B868B118E128E138E148E4C\r
:100D100008950E94FD0688F09F5798F0B92F9927F3\r
:100D2000B751B0F0E1F0660F771F881F991F1AF0D6\r
:100D3000BA95C9F714C0B13091F00E941707B1E01D\r
:100D400008950C941707672F782F8827B85F39F01C\r
:100D5000B93FCCF3869577956795B395D9F73EF46F\r
:100D600090958095709561957F4F8F4F9F4F089517\r
:100D7000E89409C097FB3EF4909580957095619535\r
:100D80007F4F8F4F9F4F9923A9F0F92F96E9BB27EB\r
:100D90009395F695879577956795B795F111F8CF67\r
:100DA000FAF4BB0F11F460FF1BC06F5F7F4F8F4FD2\r
:100DB0009F4F16C0882311F096E911C0772321F0C8\r
:100DC0009EE8872F762F05C0662371F096E8862F60\r
:100DD00070E060E02AF09A95660F771F881FDAF7B7\r
:100DE000880F9695879597F9089557FD9058440F69\r
:100DF000551F59F05F3F71F04795880F97FB991F7A\r
:100E000061F09F3F79F08795089512161306140636\r
:100E1000551FF2CF4695F1DF08C0161617061806C3\r
:100E2000991FF1CF86957105610508940895E8949E\r
:100E3000BB2766277727CB0197F908950E943107D2\r
:100E40000C94A2070E94940738F00E949B0720F0A0\r
:100E5000952311F00C948B070C94910711240C949A\r
:100E600018070E94F50670F3959FC1F3950F50E0A7\r
:100E7000551F629FF001729FBB27F00DB11D639F4C\r
:100E8000AA27F00DB11DAA1F649F6627B00DA11DF2\r
:100E9000661F829F2227B00DA11D621F739FB00D98\r
:100EA000A11D621F839FA00D611D221F749F332708\r
:100EB000A00D611D231F849F600D211D822F762FA1\r
:100EC0006A2F11249F5750409AF0F1F088234AF07E\r
:100ED000EE0FFF1FBB1F661F771F881F91505040EA\r
:100EE000A9F79E3F510580F00C948B070C941807CE\r
:100EF0005F3FE4F3983ED4F3869577956795B79571\r
:100F0000F795E7959F5FC1F7FE2B880F911D96958A\r
:100F1000879597F9089597F99F6780E870E060E0FA\r
:100F200008959FEF80EC089500240A941616170682\r
:100F300018060906089500240A94121613061406CA\r
:100F400005060895092E0394000C11F4882352F02D\r
:100F5000BB0F40F4BF2B11F460FF04C06F5F7F4FE5\r
:100F60008F4F9F4F0895A1E21A2EAA1BBB1BFD01B4\r
:100F70000DC0AA1FBB1FEE1FFF1FA217B307E40778\r
:100F8000F50720F0A21BB30BE40BF50B661F771FD0\r
:100F9000881F991F1A9469F76095709580959095B0\r
:100FA0009B01AC01BD01CF010895052E97FB1EF4F6\r
:100FB00000940E94EC0757FD07D00E94B30707FC7E\r
:100FC00003D04EF40C94EC07509540953095219544\r
:100FD0003F4F4F4F5F4F0895909580957095619565\r
:100FE0007F4F8F4F9F4F08950E940508A59F900D3A\r
:100FF000B49F900DA49F800D911D11240895EE0FB4\r
:10100000FF1F0590F491E02D0994A29FB001B39FBA\r
:10101000C001A39F700D811D1124911DB29F700D01\r
:0C102000811D1124911D0895F894FFCF4C\r
:10102C00FF00000000F601560183014302B4019257\r
:10103C0001A6010601060188018801B801B80188E2\r
:10104C00015D015D014A014A0126012601060101EB\r
:10105C00000100010001000100010002000100017B\r
:10106C000001000100010001000200506C6179696F\r
:06107C006E67000D0A0082\r
:00000001FF`},{id:"seg7",title:"7-segment counter",desc:"Drive a 7-segment display with bit patterns.",code:`// 7-segment display (common cathode). Segments a..g are on pins 2..8. Counts 0 to 9.
// bit 0 = a ... bit 6 = g
const byte digits[10] = {
  0b0111111, 0b0000110, 0b1011011, 0b1001111, 0b1100110,
  0b1101101, 0b1111101, 0b0000111, 0b1111111, 0b1101111
};

void show(int d) {
  for (int s = 0; s < 7; s++) {
    digitalWrite(2 + s, (digits[d] >> s) & 1);
  }
}

void setup() {
  for (int p = 2; p <= 8; p++) pinMode(p, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  for (int d = 0; d < 10; d++) {
    show(d);
    Serial.println(d);
    delay(700);
  }
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"s7",type:"seg7",x:560,y:80,rot:0,props:{}},{id:"r1",type:"resistor",x:330,y:150,rot:0,props:{ohms:220}}],wires:[{a:"uno.D2",b:"s7.a",color:"#e74c3c"},{a:"uno.D3",b:"s7.b",color:"#e67e22"},{a:"uno.D4",b:"s7.c",color:"#f1c40f"},{a:"uno.D5",b:"s7.d",color:"#27ae60"},{a:"uno.D6",b:"s7.e",color:"#2e86de"},{a:"uno.D7",b:"s7.f",color:"#8e44ad"},{a:"uno.D8",b:"s7.g",color:"#7f8c8d"},{a:"s7.COM",b:"r1.2",color:"#222"},{a:"r1.1",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C94B9010C9485000C9429020C940302C1\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C9485000000000024002700FB\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B0000000000000000000BC0311241FBECFEFB1\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0E2EEF7E0A6\r
:1000D00002C005900D92A032B107D9F721E0A0E24D\r
:1000E000B1E001C01D92A63CB207E1F710E0CDE5FA\r
:1000F000D0E004C02197FE010E94E903CC35D1076E\r
:10010000C9F70E945B020C94EF030C9400003FB708\r
:10011000F8948091C2019091C301A091C401B09163\r
:10012000C50126B5A89B05C02F3F19F00196A11D5A\r
:10013000B11D3FBFBA2FA92F982F8827BC01CD0131\r
:10014000620F711D811D911D42E0660F771F881F90\r
:10015000991F4A95D1F70895AF92BF92CF92DF923F\r
:10016000EF92FF920F931F93CF93DF936C017B016C\r
:100170008B01040F151FEB015E01AE18BF08C017FD\r
:10018000D10759F06991D601ED91FC910190F08170\r
:10019000E02DC6010995892B79F7C501DF91CF9133\r
:1001A0001F910F91FF90EF90DF90CF90BF90AF9095\r
:1001B0000895FC01538D448D252F30E0842F90E06D\r
:1001C000821B930B541710F0CF9608950197089552\r
:1001D000FC01918D828D981761F0A28DAE0FBF2F1B\r
:1001E000B11D5D968C91928D9F5F9F73928F90E071\r
:1001F00008958FEF9FEF0895FC01918D828D9817E0\r
:1002000031F0828DE80FF11D858D90E008958FEF1C\r
:100210009FEF0895FC01918D228D892F90E0805CE5\r
:100220009F4F821B91098F739927089580E291E077\r
:100230000E940A0121E0892B09F420E0822F089511\r
:1002400080E090E0892B29F00E94160181110C9426\r
:1002500000000895FC01A48DA80FB92FB11DA35A69\r
:10026000BF4F2C91848D90E001968F739927848FD6\r
:10027000A689B7892C93A089B1898C9183708064F9\r
:100280008C93938D848D981306C00288F389E02D9A\r
:1002900080818F7D80830895EF92FF920F931F934B\r
:1002A000CF93DF93EC0181E0888F9B8D8C8D981329\r
:1002B0001AC0E889F989808185FF15C09FB7F89435\r
:1002C000EE89FF896083E889F98980818370806481\r
:1002D00080839FBF81E090E0DF91CF911F910F91CC\r
:1002E000FF90EF900895F62E0B8D10E00F5F1F4FDB\r
:1002F0000F731127E02E8C8D8E110CC00FB607FCEA\r
:10030000FACFE889F989808185FFF5CFCE010E9477\r
:100310002A01F1CFEB8DEC0FFD2FF11DE35AFF4FBA\r
:10032000F0829FB7F8940B8FEA89FB898081806205\r
:10033000CFCFCF93DF93EC01888D8823B9F0AA89C2\r
:10034000BB89E889F9898C9185FD03C0808186FD90\r
:100350000DC00FB607FCF7CF8C9185FFF2CF8081DF\r
:1003600085FFEDCFCE010E942A01E9CFDF91CF9129\r
:1003700008951F920F920FB60F9211242F933F935F\r
:100380008F939F93AF93BF938091BE019091BF01D4\r
:10039000A091C001B091C1013091BD0123E0230FB4\r
:1003A0002D3758F50196A11DB11D2093BD018093F5\r
:1003B000BE019093BF01A093C001B093C101809191\r
:1003C000C2019091C301A091C401B091C5010196F1\r
:1003D000A11DB11D8093C2019093C301A093C401DC\r
:1003E000B093C501BF91AF919F918F913F912F9194\r
:1003F0000F900FBE0F901F90189526E8230F0296BE\r
:10040000A11DB11DD2CF1F920F920FB60F921124D2\r
:100410002F933F934F935F936F937F938F939F930C\r
:10042000AF93BF93EF93FF9380E291E00E942A0184\r
:10043000FF91EF91BF91AF919F918F917F916F91BC\r
:100440005F914F913F912F910F900FBE0F901F9092\r
:1004500018951F920F920FB60F9211242F938F931E\r
:100460009F93EF93FF93E0913001F09131018081F0\r
:10047000E0913601F091370182FD1BC0908180919F\r
:1004800039018F5F8F7320913A01821741F0E0911B\r
:100490003901F0E0E05EFE4F958F80933901FF91C6\r
:1004A000EF919F918F912F910F900FBE0F901F9002\r
:1004B00018958081F4CFCF93DF93CDB7DEB7A197A6\r
:1004C0000FB6F894DEBF0FBECDBF789484B58260BE\r
:1004D00084BD84B5816084BD85B5826085BD85B5E8\r
:1004E000816085BD80916E00816080936E00109266\r
:1004F00081008091810082608093810080918100E1\r
:100500008160809381008091800081608093800071\r
:100510008091B10084608093B1008091B0008160CF\r
:100520008093B00080917A00846080937A008091FB\r
:100530007A00826080937A0080917A008160809353\r
:100540007A0080917A00806880937A001092C100CE\r
:1005500022E030E0F901E057FF4F4491F901E458FF\r
:10056000FF4F8491882399F090E0880F991FFC0138\r
:10057000E859FF4FA591B491FC01EE58FF4F8591CA\r
:1005800094918FB7F894EC91E42BEC938FBF2F5F8D\r
:100590003F4F29303105F1F6E0913001F091310102\r
:1005A00082E08083E0912C01F0912D011082E09196\r
:1005B0002E01F0912F018FEC808310923801E09191\r
:1005C0003401F091350186E08083E0913201F091B1\r
:1005D0003301808180618083E0913201F0913301A9\r
:1005E000808188608083E0913201F09133018081C5\r
:1005F00080688083E0913201F091330180818F7DAA\r
:1006000080838E01005E1F4F60E0C62E60E0D62E14\r
:1006100042E1E42E41E0F42E50E3352E90E080E0FC\r
:10062000FC01EA55FF4F3491FC01EE56FF4F249137\r
:10063000FC01E258FF4FE491EE2331F1D7014C91D8\r
:10064000332359F0333009F47EC008F071C03130E3\r
:1006500009F47FC0323009F480C0F0E0EE0FFF1FD4\r
:10066000EE58FF4FA591B4913FB7F89450E0082E93\r
:1006700002C0559547950A94E2F7EC9140FD7AC087\r
:1006800020952E232C933FBF01968730910509F0CA\r
:10069000C7CF19A238A2F80101900020E9F73197DD\r
:1006A000AF01401B510BB80180E291E00E94AC0009\r
:1006B00042E050E06CE171E080E291E00E94AC0029\r
:1006C0000E9487004B015C018CEB482E82E0582E83\r
:1006D000612C712C0E948700681979098A099B098D\r
:1006E000683E734081059105A8F3B1E04B1A5108AB\r
:1006F0006108710828EE820E23E0921EA11CB11C35\r
:10070000411451046104710429F73394BFEFEB1ACB\r
:10071000FB0A2AE3321282CFC114D10409F478CF44\r
:100720000E941601882309F473CF0E94000070CF45\r
:100730003730B1F03830D1F0343009F08ECF30910D\r
:1007400080003F7D03C0309180003F773093800070\r
:1007500084CF34B53F7734BD80CF34B53F7DFBCFF8\r
:100760003091B0003F773093B00077CF3091B00038\r
:100770003F7DF9CF2E2B86CFE0E2F1E0138212828B\r
:1007800088EE93E0A0E0B0E084839583A683B783EE\r
:1007900084E091E09183808385EC90E09587848765\r
:1007A00084EC90E09787868780EC90E0918B808B3B\r
:1007B00081EC90E0938B828B82EC90E0958B848B24\r
:1007C00086EC90E0978B868B118E128E138E148E92\r
:1007D0000895EE0FFF1F0590F491E02D0994F89411\r
:0207E000FFCF49\r
:1007E200000000004C01AC00D90099010A01E800A8\r
:1007F200FC003F065B4F666D7D077F6F0D0A0000B0\r
:00000001FF`},{id:"servo",title:"Servo sweep",desc:"The Servo library sweeping 0 to 180 degrees.",code:`// Servo on pin 9 sweeps back and forth.
#include <Servo.h>

Servo arm;

void setup() {
  arm.attach(9);
  Serial.begin(9600);
}

void loop() {
  for (int a = 0; a <= 180; a += 2) { arm.write(a); delay(15); }
  Serial.println("180");
  for (int a = 180; a >= 0; a -= 2) { arm.write(a); delay(15); }
  Serial.println("0");
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"sv1",type:"servo",x:520,y:110,rot:0,props:{}}],wires:[{a:"uno.D9",b:"sv1.PWM",color:"#f39c12"},{a:"sv1.V+",b:"uno.5V",color:"#e74c3c"},{a:"sv1.GND",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9452036C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C94B0020C9485000C9420030C94FA02DA\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C9485000000000024002700FB\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B00000000000000000000E0411241FBECFEF5E\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0ECEFFBE097\r
:1000D00002C005900D92AA31B107D9F721E0AAE13B\r
:1000E000B1E001C01D92A93EB207E1F710E0CDE5F5\r
:1000F000D0E004C02197FE010E94F605CC35D1075F\r
:10010000C9F70E946B040C94FC050C9400008F92BC\r
:100110009F92AF92BF92FF920F931F93CF93DF9363\r
:10012000F090E6012BE02F1508F455C02091E8016E\r
:1001300008E512E0021B110927FD1395000F111F9E\r
:10014000000F111F2091E701C8E8D0E0C21BD109C0\r
:1001500027FDD395CC0FDD1FCC0FDD1F4E010D2EDB\r
:10016000000CAA08BB08DC01853B910514F0A4EB48\r
:10017000B0E0B7FF02C0B0E0A0E09801012E000C93\r
:10018000440B550B281939094A095B090E94B1052E\r
:1001900024EB30E040E050E00E948705820E931E81\r
:1001A000A41EB51E8C169D062CF0E8018016910643\r
:1001B0000CF4E4012297CC0FDD1F2FB7F8948F2D9C\r
:1001C00090E0FC01EE0FFF1FE80FF91FEF53FE4F09\r
:1001D000D283C1832FBFDF91CF911F910F91FF90E9\r
:1001E000BF90AF909F908F90089590E0FC01EC55E8\r
:1001F000FF4F2491FC01E057FF4F3491FC01E4587C\r
:10020000FF4FE491EE23C9F0222339F0233001F1AE\r
:10021000A8F4213019F1223029F1F0E0EE0FFF1F90\r
:10022000EE58FF4FA591B4918FB7F894EC916111FE\r
:1002300026C030953E233C938FBF08952730A9F008\r
:100240002830C9F0243049F7809180008F7D03C0A9\r
:10025000809180008F7780938000DFCF84B58F7787\r
:1002600084BDDBCF84B58F7DFBCF8091B0008F77CD\r
:100270008093B000D2CF8091B0008F7DF9CF3E2B1C\r
:10028000DACF3FB7F8948091200190912101A0919D\r
:100290002201B091230126B5A89B05C02F3F19F07C\r
:1002A0000196A11DB11D3FBFBA2FA92F982F8827F6\r
:1002B000BC01CD01620F711D811D911D42E0660FD1\r
:1002C000771F881F991F4A95D1F708958F929F92A3\r
:1002D000AF92BF92CF92DF92EF92FF920E944101C4\r
:1002E0004B015C018FE0C82ED12CE12CF12C0E9437\r
:1002F0004101681979098A099B09683E73408105A3\r
:100300009105A8F321E0C21AD108E108F10888EEAE\r
:10031000880E83E0981EA11CB11CC114D104E10415\r
:10032000F10429F7FF90EF90DF90CF90BF90AF904E\r
:100330009F908F900895AF92BF92CF92DF92EF92ED\r
:10034000FF920F931F93CF93DF936C017B018B017F\r
:10035000040F151FEB015E01AE18BF08C017D107CF\r
:1003600059F06991D601ED91FC910190F081E02D59\r
:10037000C6010995892B79F7C501DF91CF911F91AE\r
:100380000F91FF90EF90DF90CF90BF90AF900895C6\r
:10039000FC01538D448D252F30E0842F90E0821B8B\r
:1003A000930B541710F0CF96089501970895FC0110\r
:1003B000918D828D981761F0A28DAE0FBF2FB11D68\r
:1003C0005D968C91928D9F5F9F73928F90E00895C0\r
:1003D0008FEF9FEF0895FC01918D828D981731F07A\r
:1003E000828DE80FF11D858D90E008958FEF9FEFCE\r
:1003F0000895FC01918D228D892F90E0805C9F4FA4\r
:10040000821B91098F739927089584E291E00E94DD\r
:10041000F90121E0892B09F420E0822F089580E082\r
:1004200090E0892B29F00E94050281110C940000B4\r
:100430000895FC01A48DA80FB92FB11DA35ABF4F79\r
:100440002C91848D90E001968F739927848FA689D3\r
:10045000B7892C93A089B1898C91837080648C9327\r
:10046000938D848D981306C00288F389E02D8081D6\r
:100470008F7D80830895EF92FF920F931F93CF9308\r
:10048000DF93EC0181E0888F9B8D8C8D98131AC0CF\r
:10049000E889F989808185FF15C09FB7F894EE89B6\r
:1004A000FF896083E889F989808183708064808313\r
:1004B0009FBF81E090E0DF91CF911F910F91FF905E\r
:1004C000EF900895F62E0B8D10E00F5F1F4F0F7306\r
:1004D0001127E02E8C8D8E110CC00FB607FCFACFC1\r
:1004E000E889F989808185FFF5CFCE010E94190244\r
:1004F000F1CFEB8DEC0FFD2FF11DE35AFF4FF08292\r
:100500009FB7F8940B8FEA89FB8980818062CFCFF7\r
:10051000CF93DF93EC01888D8823B9F0AA89BB893A\r
:10052000E889F9898C9185FD03C0808186FD0DC025\r
:100530000FB607FCF7CF8C9185FFF2CF808185FF46\r
:10054000EDCFCE010E941902E9CFDF91CF9108953E\r
:1005500042E050E062E171E084E291E00C949B01A2\r
:100560001F920F920FB60F9211242F933F938F93E8\r
:100570009F93AF93BF9380911C0190911D01A09117\r
:100580001E01B0911F0130911B0123E0230F2D3775\r
:1005900058F50196A11DB11D20931B0180931C01EC\r
:1005A00090931D01A0931E01B0931F018091200123\r
:1005B00090912101A0912201B09123010196A11DEA\r
:1005C000B11D8093200190932101A0932201B0934B\r
:1005D0002301BF91AF919F918F913F912F910F90E8\r
:1005E0000FBE0F901F90189526E8230F0296A11DAD\r
:1005F000B11DD2CF1F920F920FB60F9211242F93DD\r
:100600003F934F935F936F937F938F939F93AF939A\r
:10061000BF93EF93FF9384E291E00E941902FF9150\r
:10062000EF91BF91AF919F918F917F916F915F916A\r
:100630004F913F912F910F900FBE0F901F901895E3\r
:100640001F920F920FB60F9211242F938F939F93A7\r
:10065000EF93FF93E0913401F09135018081E091B7\r
:100660003A01F0913B0182FD1BC0908180913D01D8\r
:100670008F5F8F7320913E01821741F0E0913D0121\r
:10068000F0E0EC5DFE4F958F80933D01FF91EF917F\r
:100690009F918F912F910F900FBE0F901F901895E3\r
:1006A0008081F4CF1F920F920FB60F9211242F93D7\r
:1006B0003F934F935F936F937F938F939F93AF93EA\r
:1006C000BF93CF93DF93EF93FF9380911A01C09173\r
:1006D000E501D0E087FF24C01092850010928400CD\r
:1006E00080911A018F5F80931A0180911A01082E60\r
:1006F000000C990B8C179D0724F480911A018C3003\r
:10070000C4F18091840090918500049680349C49C6\r
:1007100008F47AC08091840090918500049676C098\r
:1007200080911A01082E000C990B8C179D07C4F6B6\r
:10073000E0911A018E2FEE0F990BFC01EE0FFF1FB7\r
:10074000E80FF91FEF53FE4F808186FFC9CFE0917C\r
:100750001A018E2FEE0F990BFC01EE0FFF1FE80F11\r
:10076000F91FEF53FE4F808160E08F730E94F50008\r
:10077000B7CF2091840030918500E0911A018E2F2F\r
:10078000EE0F990BFC01EE0FFF1FE80FF91FEF535F\r
:10079000FE4F81819281820F931F909389008093F5\r
:1007A0008800E0911A018E2FEE0F990BFC01EE0FDD\r
:1007B000FF1FE80FF91FEF53FE4F808186FF11C026\r
:1007C000E0911A018E2FEE0F990BFC01EE0FFF1F27\r
:1007D000E80FF91FEF53FE4F808161E08F730E9495\r
:1007E000F500FF91EF91DF91CF91BF91AF919F9174\r
:1007F0008F917F916F915F914F913F912F910F90CA\r
:100800000FBE0F901F90189580E49CE9909389008B\r
:10081000809388008FEF80931A01E3CF1092270115\r
:100820001092260188EE93E0A0E0B0E080932801CA\r
:1008300090932901A0932A01B0932B0184E091E0C9\r
:10084000909325018093240185EC90E090933101F1\r
:100850008093300184EC90E09093330180933201D7\r
:1008600080EC90E0909335018093340181EC90E02E\r
:10087000909337018093360182EC90E09093390198\r
:100880008093380186EC90E090933B0180933A018D\r
:1008900010923D0110923E0110923F0110924001D2\r
:1008A0008091E5018C3098F491E0980F9093E501E8\r
:1008B0008093E60190E0FC01EE0FFF1FE80FF91FA7\r
:1008C000EF53FE4F88EB9BE09283818308958FEF77\r
:1008D0008093E6010895789484B5826084BD84B5E0\r
:1008E000816084BD85B5826085BD85B5816085BD2B\r
:1008F00080916E00816080936E00109281008091E3\r
:10090000810082608093810080918100816080936A\r
:100910008100809180008160809380008091B1008F\r
:1009200084608093B1008091B00081608093B000BA\r
:1009300080917A00846080937A0080917A0082604E\r
:1009400080937A0080917A00816080937A00809110\r
:100950007A00806880937A001092C1008091E6014D\r
:100960008C3008F068C0E9E9F0E02491E5E8F0E0B7\r
:100970008491882399F090E0880F991FFC01E85931\r
:10098000FF4FA591B491FC01EE58FF4F85919491D2\r
:100990008FB7F894EC91E22BEC938FBF8091E60136\r
:1009A000282F30E0F901EE0FFF1FE20FF31FEF5386\r
:1009B000FE4F9081907C996090831092E701109295\r
:1009C000E8012CE0622F0E94EA05829FB001112409\r
:1009D00030E020E0AB01420F531FFA01EE0FFF1F82\r
:1009E000E40FF51FEF53FE4F908196FD16C02F5F69\r
:1009F0003F4F2C30310571F781110FC010928000EC\r
:100A000082E0809381001092850010928400B19A58\r
:100A100080916F00826080936F00E091E6018E2FDD\r
:100A200090E0FC01EE0FFF1FE80FF91FEF53FE4FA0\r
:100A3000808180648083E0913401F091350182E00F\r
:100A40008083E0913001F09131011082E091320118\r
:100A5000F09133018FEC808310923C01E0913801DA\r
:100A6000F091390186E08083E0913601F091370101\r
:100A7000808180618083E0913601F091370180812F\r
:100A800088608083E0913601F09137018081806831\r
:100A90008083E0913601F091370180818F7D8083E2\r
:100AA00000E010E0D0E0C0E0CE010E9487000E948C\r
:100AB00066012296C63BD105B9F743E050E065E1F7\r
:100AC00071E084E291E00E949B010E94A802C4EBC5\r
:100AD000D0E0CE010E9487000E9466012297CE3F9F\r
:100AE0008FEFD807B1F741E050E067E171E084E2B1\r
:100AF00091E00E949B010E94A8020115110591F24C\r
:100B00000E940502882371F20E940000CBCF052EBF\r
:100B100097FB1EF400940E949E0557FD07D00E948B\r
:100B2000B90507FC03D04EF40C949E0550954095F2\r
:100B3000309521953F4F4F4F5F4F08959095809589\r
:100B4000709561957F4F8F4F9F4F08950E94DB05F1\r
:100B5000A59F900DB49F900DA49F800D911D112411\r
:100B60000895B7FF0C94A6050E94A605821B930B5F\r
:100B70000895A1E21A2EAA1BBB1BFD010DC0AA1FDE\r
:100B8000BB1FEE1FFF1FA217B307E407F50720F0F6\r
:100B9000A21BB30BE40BF50B661F771F881F991F71\r
:100BA0001A9469F760957095809590959B01AC01BA\r
:100BB000BD01CF010895A29FB001B39FC001A39FC3\r
:100BC000700D811D1124911DB29F700D811D112486\r
:100BD000911D0895991B79E004C0991F961708F09C\r
:100BE000961B881F7A95C9F780950895EE0FFF1F11\r
:0C0BF0000590F491E02D0994F894FFCFDB\r
:100BFC00000000003B029B01C8018802F901D701EB\r
:0A0C0C00EB010D0A00313830000042\r
:00000001FF`}];var h=e=>document.getElementById(e),de="http://www.w3.org/2000/svg",f=new Z0,vt=()=>({id:"uno",type:"uno",x:300,y:260,rot:0,props:{}}),d={name:"Untitled",code:"",hex:null,engine:"sketch",exampleId:null,parts:[vt()],wires:[]},S=null,$=null,m={x:120,y:0,w:700,h:560},fe=["#e74c3c","#f39c12","#f1c40f","#27ae60","#2e86de","#8e44ad","#ecf0f1","#222222"],Pt="#2e86de";var et=e=>JSON.parse(JSON.stringify(e)),h1=e=>{let t=1;for(;d.parts.some(n=>n.id===e+t);)t++;return e+t},r0=e=>d.parts.find(t=>t.id===e);function s0(){d.parts.forEach(e=>{e.state=e.state||{}}),f.setCircuit(d.parts,d.wires)}var j="";function d1(e){j+=e.replace(/\r/g,""),j.length>3e4&&(j=j.slice(-2e4));let t=h("serialOut"),n=t.scrollTop+t.clientHeight>=t.scrollHeight-8;t.textContent=j,n&&(t.scrollTop=t.scrollHeight),Be()}function Be(){let e=document.querySelector("[data-tab=serial]");e&&!h("serial").classList.contains("on")&&j&&(e.textContent="Serial \u2022")}f.onSerial=d1;function _0(e){let t=h("src").value.split(`
`).length,n="";for(let r=1;r<=t;r++)n+=r===e?`<span class="eline">${r}</span>
`:r+`
`;h("gutter").innerHTML=n,h("gutter").scrollTop=h("src").scrollTop}h("src").addEventListener("input",()=>{d.code=h("src").value,_0(),Ot(),nt()});h("src").addEventListener("scroll",()=>{h("gutter").scrollTop=h("src").scrollTop});h("src").addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();let t=e.target,n=t.selectionStart;t.value=t.value.slice(0,n)+"  "+t.value.slice(t.selectionEnd),t.selectionStart=t.selectionEnd=n+2,t.dispatchEvent(new Event("input"))}if(e.key==="Enter"){let t=e.target,n=t.selectionStart,r=t.value.slice(0,n).split(`
`).pop(),s=/^\s*/.exec(r)[0]+(/\{\s*$/.test(r)?"  ":"");e.preventDefault(),t.value=t.value.slice(0,n)+`
`+s+t.value.slice(t.selectionEnd),t.selectionStart=t.selectionEnd=n+1+s.length,t.dispatchEvent(new Event("input"))}});function nt(){let e=Q0.find(n=>n.id===d.exampleId),t=e&&e.code!==d.code;h("hexLabel").textContent=d.hex?t?"hex loaded (does not match edited code)":"hex loaded":"no hex",h("engine").querySelector("[value=avr]").disabled=!d.hex}var R=h("svg"),W={},f0=new Map;function $0(){R.setAttribute("viewBox",`${m.x} ${m.y} ${m.w} ${m.h}`)}function st(){let e=1e9,t=1e9,n=-1e9,r=-1e9;for(let F of d.parts){let E=F.type==="uno"?270:130,C=F.type==="uno"?180:60,c=F.type==="uno"?0:-E/2-10,l=F.type==="uno"?0:-50;e=Math.min(e,F.x+c-10),t=Math.min(t,F.y+l-10),n=Math.max(n,F.x+c+E+30),r=Math.max(r,F.y+l+C+80)}let s=R.getBoundingClientRect(),i=(s.width||700)/(s.height||500),o=n-e,a=r-t;o/a<i?o=a*i:a=o/i,m={x:(e+n)/2-o/2,y:(t+r)/2-a/2,w:o,h:a},$0()}function Tt(e,t){let n=L[e.type].pins.find(i=>i.n===t),r;e.type==="uno"?r=n.side==="top"?[0,-1]:[0,1]:e.type==="vcc"?r=[0,-1]:Math.abs(n.y)<12?r=[Math.sign(n.x)||1,0]:r=[0,Math.sign(n.y)||1];let s=((e.rot||0)%360+360)%360;for(let i=0;i<s/90;i++)r=[-r[1],r[0]];return r}function pe(e){let[t,n]=e.a.split(".",2).length?A0(e.a):[],[r,s]=A0(e.b),i=r0(t),o=r0(r);if(!i||!o)return"";let a=g0(i,n),F=g0(o,s);if(!a||!F)return"";let E=Tt(i,n),C=Tt(o,s),c=Math.max(30,Math.min(80,Math.hypot(a[0]-F[0],a[1]-F[1])/2));return`M${a[0]} ${a[1]} C${a[0]+E[0]*c} ${a[1]+E[1]*c} ${F[0]+C[0]*c} ${F[1]+C[1]*c} ${F[0]} ${F[1]}`}function A0(e){let t=e.indexOf(".");return[e.slice(0,t),e.slice(t+1)]}function M(e,t={},n){let r=document.createElementNS(de,e);for(let s in t)r.setAttribute(s,t[s]);return n&&n.appendChild(r),r}function n0(){R.innerHTML="",W={hits:M("g",{},R),parts:M("g",{},R),wires:M("g",{},R),pins:M("g",{},R),over:M("g",{},R)},f0=new Map;for(let e of d.parts){let t=M("g",{"data-part":e.id,transform:`translate(${e.x} ${e.y}) rotate(${e.type==="uno"?0:e.rot||0})`},W.parts);t.innerHTML=Rt(e),f0.set(e.id,t)}B0(),F0(),x0(),W0(),c0()}function B0(){W.wires.innerHTML="",W.hits.innerHTML="";for(let e of d.wires){let t=pe(e);if(!t)continue;M("path",{d:t,class:"wire"+(S&&S.kind==="wire"&&S.id===e.id?" sel":""),stroke:e.color||"#2e86de"},W.wires);let n=M("g",{"data-wire":e.id},W.hits);M("path",{d:t,class:"wirehit"},n)}}function F0(){W.pins.innerHTML="";for(let e of d.parts)for(let t of L[e.type].pins){let[n,r]=g0(e,t.n),s=e.id+"."+t.n;if(M("circle",{cx:n,cy:r,r:4,class:"pin"+($===s?" hot":""),"data-pin":s},W.pins),M("circle",{cx:n,cy:r,r:9,class:"pinhit","data-pin":s},W.pins),e.type!=="uno"&&t.label&&L[e.type].pins.length>1&&e.type!=="seg7"){let[o,a]=Tt(e,t.n),F=M("text",{x:n+o*9,y:r+a*9+2,class:"pinlbl","font-size":6},W.pins);F.textContent=t.label,F.style.fill="#9fb0c0"}}}function x0(){if(W.over.innerHTML="",S&&S.kind==="part"){let e=r0(S.id);if(!e)return;let t=f0.get(e.id),n=t.getBBox();M("rect",{class:"sel-frame",x:n.x-4,y:n.y-4,width:n.width+8,height:n.height+8,transform:t.getAttribute("transform")},W.over).setAttribute("rx",4)}}var _=null,H=null,U0=!1;function c0(){(!f.circuit.result||f.board.dirty)&&f.solve();for(let e of d.parts){let t=f0.get(e.id);if(!t)continue;let n=r=>t.querySelector(r);switch(e.type){case"led":{let r=f.ledLevel(e.id);n(".lg").setAttribute("opacity",(r*.9).toFixed(2)),n(".lb").setAttribute("opacity",(r*.6).toFixed(2));break}case"uno":{let r=f.ledLevel("uno","L");n(".lg").setAttribute("opacity",(r*.9).toFixed(2)),n(".lb").setAttribute("opacity",(r*.7).toFixed(2));break}case"rgb":for(let r of"RGB"){let s=f.ledLevel(e.id,r);n(".lg"+r).setAttribute("opacity",(s*.8).toFixed(2)),n(".lb"+r).setAttribute("opacity",s.toFixed(2))}break;case"seg7":for(let r of"abcdefg")n(".sg-"+r).setAttribute("fill",a1(f.ledLevel(e.id,r)));n(".sg-dp").setAttribute("fill",a1(f.ledLevel(e.id,"dp")));break;case"button":n(".bcap").setAttribute("r",e.state.pressed?8:10),n(".bcap").setAttribute("fill",e.state.pressed?"#a22":"#d33");break;case"servo":{let r=f.running?f.servoAngle(e.id+".PWM"):null;r!==null&&n(".horn").setAttribute("transform",`translate(-20 0) rotate(${r-180})`);break}case"buzzer":{let r=f.running?f.freqOn(e.id+".1"):0;n(".bw").setAttribute("opacity",r>20?.9:0),e.state.freq=r;break}}}De()}var a1=e=>e<.02?"#3a1717":`rgb(${Math.round(58+197*e)},${Math.round(23+40*e)},${Math.round(23+40*e)})`;function De(){let e=0;if(U0&&f.running)for(let t of d.parts)t.type==="buzzer"&&t.state.freq>e&&(e=t.state.freq);if(_)if(e>20&&e<2e4){if(!H){H=_.createOscillator();let t=_.createGain();t.gain.value=.04,H.type="square",H.connect(t),t.connect(_.destination),H.start()}H.frequency.value=e}else H&&(H.stop(),H=null)}h("sound").addEventListener("click",()=>{if(U0=!U0,U0&&!_)try{_=new(window.AudioContext||window.webkitAudioContext)}catch{_=null}_&&_.state==="suspended"&&_.resume(),h("sound").innerHTML=U0?"&#128266; Sound on":"&#128263; Sound off"});function W0(){let e=h("props");e.innerHTML="";let t=s=>{let i=document.createElement("span");return i.innerHTML=s,e.appendChild(i),i};if(!S){e.innerHTML='<span class="muted">Select a part or wire to edit it. Tap a part button above to add one.</span>';return}if(S.kind==="wire"){let s=d.wires.find(o=>o.id===S.id);if(!s)return;t("<b>Wire</b>"),fe.forEach(o=>{let a=document.createElement("button");a.className="swatch"+(s.color===o?" on":""),a.style.background=o,a.title=o,a.onclick=()=>{s.color=o,Pt=o,G(),n0()},e.appendChild(a)});let i=document.createElement("button");i.textContent="Delete",i.onclick=It,e.appendChild(i);return}let n=r0(S.id);if(!n)return;t(`<b>${L[n.type].name}</b> <span class="muted">${n.id}</span>`);let r=(s,i)=>{let o=t(s),a=o.querySelector("input,select");return a&&a.addEventListener("input",()=>i(a)),o};if(n.type==="led"&&L.led.colors.forEach(s=>{let i=document.createElement("button");i.className="swatch"+(n.props.color===s?" on":""),i.style.background=bt(s),i.title=s,i.onclick=()=>{n.props.color=s,G(),n0()},e.appendChild(i)}),n.type==="resistor"&&r(`<label>Ohms <input type="number" min="1" step="1" value="${n.props.ohms}"></label>`,s=>{n.props.ohms=Math.max(1,+s.value||1),f.touch(),G();let i=f0.get(n.id);i.innerHTML=Rt(n),c0()}),n.type==="pot"&&r(`<label>Position <input type="range" min="0" max="1" step="0.005" value="${n.props.pos}"></label>`,s=>{f1(n,+s.value)}),n.type==="switch"&&r(`<label><input type="checkbox" ${n.props.on?"checked":""}> On</label>`,s=>{n.props.on=s.checked,f.touch(),n0(),G()}),n.type==="button"&&t('<span class="muted">Click and hold the red cap in the circuit.</span>'),n.type!=="uno"){let s=document.createElement("button");s.textContent="Rotate",s.onclick=()=>B1(),e.appendChild(s);let i=document.createElement("button");i.textContent="Duplicate",i.onclick=Ae,e.appendChild(i);let o=document.createElement("button");o.textContent="Delete",o.onclick=It,e.appendChild(o)}else t('<span class="muted">The board cannot be moved or deleted. The orange L LED is wired to pin 13.</span>')}function f1(e,t){e.props.pos=Math.min(1,Math.max(0,t)),f.touch();let n=f0.get(e.id);n&&n.querySelector(".pk").setAttribute("transform",`rotate(${-135+270*e.props.pos})`),G()}function tt(e){S=e?{kind:"part",id:e}:null,x0(),B0(),W0()}function ue(e){S={kind:"wire",id:e},x0(),B0(),W0()}function It(){if(S){if(S.kind==="wire")d.wires=d.wires.filter(e=>e.id!==S.id);else{let e=r0(S.id);if(!e||e.type==="uno")return;d.parts=d.parts.filter(t=>t!==e),d.wires=d.wires.filter(t=>!t.a.startsWith(e.id+".")&&!t.b.startsWith(e.id+"."))}S=null,s0(),n0(),G()}}function B1(){let e=S&&S.kind==="part"&&r0(S.id);!e||e.type==="uno"||(e.rot=((e.rot||0)+90)%360,s0(),n0(),G())}function Ae(){let e=S&&S.kind==="part"&&r0(S.id);if(!e||e.type==="uno")return;let t=et({...e,state:void 0});t.id=h1(e.type),t.x+=30,t.y+=30,t.state={},d.parts.push(t),S={kind:"part",id:t.id},s0(),n0(),G()}function xe(e){let t=m.x+m.w/2,n=m.y+m.h/2,r=d.parts.length,s={id:h1(e),type:e,x:Math.round((t+r%5*14-28)/10)*10,y:Math.round((n-120+r%4*14)/10)*10,rot:0,props:et(L[e].defaults),state:{}};d.parts.push(s),S={kind:"part",id:s.id},s0(),n0(),G()}function p1(e,t){if(e===t||d.wires.some(r=>r.a===e&&r.b===t||r.a===t&&r.b===e))return;let n=1;for(;d.wires.some(r=>r.id==="w"+n);)n++;d.wires.push({id:"w"+n,a:e,b:t,color:Pt}),s0(),B0(),G()}var ge=[["led","LED"],["rgb","RGB LED"],["resistor","Resistor"],["button","Button"],["switch","Switch"],["pot","Potentiometer"],["buzzer","Buzzer"],["servo","Servo"],["seg7","7-segment"],["gnd","GND"],["vcc","5V"]];for(let[e,t]of ge){let n=document.createElement("button");n.textContent="+ "+t,n.onclick=()=>xe(e),h("palette").appendChild(n)}function Ut(e){let t=R.createSVGPoint();t.x=e.clientX,t.y=e.clientY;let n=R.getScreenCTM();return n?t.matrixTransform(n.inverse()):{x:0,y:0}}var B=null,O0=null,e0=new Map,N=null;R.addEventListener("pointerdown",e=>{if(e0.set(e.pointerId,{x:e.clientX,y:e.clientY}),e0.size===2){let[o,a]=[...e0.values()];N={d:Math.hypot(o.x-a.x,o.y-a.y),view:{...m}},B=null;return}let t=e.target,n=t.closest&&t.closest("[data-pin]"),r=Ut(e);if(n){let o=n.getAttribute("data-pin");if($&&$!==o){p1($,o),$=null,F0();return}if($===o){$=null,F0();return}B={kind:"wire",from:o,moved:!1,pid:e.pointerId},O0=M("path",{class:"wire",stroke:Pt,"stroke-dasharray":"5 4"},W.over),R.setPointerCapture(e.pointerId);return}let s=t.closest&&t.closest("[data-wire]");if(s){$=null,ue(s.getAttribute("data-wire")),F0();return}let i=t.closest&&t.closest("[data-part]");if(i){let o=i.getAttribute("data-part"),a=r0(o);$=null;let F=t.getAttribute&&t.getAttribute("data-act");if(F==="press"){a.state.pressed=!0,f.touch(),c0(),B={kind:"press",p:a,pid:e.pointerId},R.setPointerCapture(e.pointerId),tt(o);return}if(F==="toggle"){a.props.on=!a.props.on,f.touch(),tt(o),n0(),G();return}if(F==="turn"){B={kind:"turn",p:a,y0:e.clientY,x0:e.clientX,v0:+a.props.pos,pid:e.pointerId},R.setPointerCapture(e.pointerId),tt(o);return}tt(o),a.type!=="uno"&&(B={kind:"move",p:a,dx:r.x-a.x,dy:r.y-a.y,moved:!1,pid:e.pointerId},R.setPointerCapture(e.pointerId));return}$=null,S=null,x0(),B0(),F0(),W0(),B={kind:"pan",x:e.clientX,y:e.clientY,view:{...m},pid:e.pointerId},R.setPointerCapture(e.pointerId)});R.addEventListener("pointermove",e=>{if(e0.has(e.pointerId)&&e0.set(e.pointerId,{x:e.clientX,y:e.clientY}),N&&e0.size===2){let[n,r]=[...e0.values()],s=Math.hypot(n.x-r.x,n.y-r.y),i=N.d/(s||1),o=N.view.x+N.view.w/2,a=N.view.y+N.view.h/2;m={x:o-N.view.w*i/2,y:a-N.view.h*i/2,w:N.view.w*i,h:N.view.h*i},$0();return}if(!B)return;let t=Ut(e);if(B.kind==="wire"){B.moved=!0;let n=r0(A0(B.from)[0]),r=g0(n,A0(B.from)[1]);O0.setAttribute("d",`M${r[0]} ${r[1]} L${t.x} ${t.y}`)}else if(B.kind==="move"){let n=Math.round((t.x-B.dx)/10)*10,r=Math.round((t.y-B.dy)/10)*10;(n!==B.p.x||r!==B.p.y)&&(B.moved=!0,B.p.x=n,B.p.y=r,f0.get(B.p.id).setAttribute("transform",`translate(${n} ${r}) rotate(${B.p.rot||0})`),B0(),F0(),x0())}else if(B.kind==="turn"){let n=(e.clientX-B.x0-(e.clientY-B.y0))/160;f1(B.p,B.v0+n);let r=h("props").querySelector("input[type=range]");r&&(r.value=B.p.props.pos),c0()}else if(B.kind==="pan"){let n=R.getBoundingClientRect();m.x=B.view.x-(e.clientX-B.x)*B.view.w/n.width,m.y=B.view.y-(e.clientY-B.y)*B.view.h/n.height,$0()}});function D1(e){if(e0.delete(e.pointerId),e0.size<2&&(N=null),!B)return;let t=B;if(B=null,t.kind==="wire"){O0&&(O0.remove(),O0=null);let n=document.elementFromPoint(e.clientX,e.clientY),r=n&&n.closest&&n.closest("[data-pin]");r&&r.getAttribute("data-pin")!==t.from?p1(t.from,r.getAttribute("data-pin")):t.moved||($=t.from,F0())}else t.kind==="press"?(t.p.state.pressed=!1,f.touch(),c0()):t.kind==="move"&&t.moved&&(s0(),G())}R.addEventListener("pointerup",D1);R.addEventListener("pointercancel",D1);R.addEventListener("wheel",e=>{e.preventDefault();let t=Ut(e),n=e.deltaY>0?1.12:1/1.12;m={x:t.x-(t.x-m.x)*n,y:t.y-(t.y-m.y)*n,w:m.w*n,h:m.h*n},$0()},{passive:!1});var u1=e=>{let t=m.x+m.w/2,n=m.y+m.h/2;m={x:t-m.w*e/2,y:n-m.h*e/2,w:m.w*e,h:m.h*e},$0()};h("zin").onclick=()=>u1(1/1.25);h("zout").onclick=()=>u1(1.25);h("zfit").onclick=st;document.addEventListener("keydown",e=>{let t=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault(),it();return}t||(e.key==="Delete"||e.key==="Backspace"?(It(),e.preventDefault()):e.key==="r"||e.key==="R"?B1():e.key==="Escape"&&($=null,S=null,F0(),x0(),B0(),W0()))});function a0(e,t=""){let n=h("status");n.textContent=e,n.className=t}function A1(e){let t=e&&e.line;h("errors").textContent=(t?`Line ${t}: `:"")+(e&&e.message?e.message:String(e)),_0(t),a0("Error","err")}function Mt(){h("errors").textContent="",_0()}function it(){Mt();let e=h("engine").value;try{if(e==="avr"&&!d.hex)throw new Error("No .hex loaded. Load an example, or import a compiled .hex (see the README).");s0(),j="",h("serialOut").textContent="",f.start({engine:e,code:d.code,hex:d.hex}),d.engine=e,a0(e==="avr"?"Running (ATmega328P @ 16 MHz)":"Running (interpreted sketch)","run"),kt=performance.now(),_&&_.state==="suspended"&&_.resume()}catch(t){f.stop(),A1(t)}document.documentElement.clientWidth<=900&&!h("circuit").classList.contains("on")&&_t("circuit")}function ot(){f.stop(),a0("Stopped"),H&&(H.stop(),H=null),f.board.reset(),f.touch(),c0()}function ye(){ot(),j="",h("serialOut").textContent="";for(let e of d.parts)e.state={};s0(),Mt(),c0()}h("run").onclick=it;h("stop").onclick=ot;h("reset").onclick=ye;h("engine").addEventListener("change",()=>{d.engine=h("engine").value,f.running&&it(),Ot()});var kt=performance.now(),c1=0;async function x1(e){let t=Math.min(e-kt,100);if(kt=e,f.running){try{await f.tick(t)}catch(n){f.stop(),A1(n)}!f.running&&f.error?(a0("Runtime error","err"),d1("")):f.running||a0("Sketch stopped"),f.running&&e-c1>500&&(c1=e,a0(`${d.engine==="avr"?"AVR":"Sketch"} running, ${(f.time/1e3).toFixed(1)} s`,"run"))}(f.running||f.board.dirty)&&c0(),requestAnimationFrame(x1)}var E1=null;function Ot(){clearTimeout(E1),E1=setTimeout(rt,400)}var G=Ot;function $t(){return{app:"tinkerbench",version:1,name:d.name,code:d.code,hex:d.hex,engine:h("engine").value,exampleId:d.exampleId,parts:d.parts.map(e=>({id:e.id,type:e.type,x:e.x,y:e.y,rot:e.rot||0,props:e.props})),wires:d.wires.map(e=>({id:e.id,a:e.a,b:e.b,color:e.color}))}}function rt(){try{localStorage.setItem("tinkerbench:autosave",JSON.stringify($t()))}catch{}}function me(e){if(!e||typeof e!="object"||!Array.isArray(e.parts)||!Array.isArray(e.wires))throw new Error("Not a Tinkerbench project file.");for(let n of e.parts)if(!L[n.type])throw new Error("Unknown part type: "+n.type);let t=new Set(e.parts.map(n=>n.id));e.wires=e.wires.filter(n=>t.has(A0(n.a)[0])&&t.has(A0(n.b)[0])),e.parts.some(n=>n.type==="uno")||e.parts.unshift(vt()),e.hex&&J0(e.hex)}function L0(e){me(e),ot(),d={name:e.name||"Untitled",code:e.code||"",hex:e.hex||null,engine:e.engine||"sketch",exampleId:e.exampleId||null,parts:e.parts.map(t=>({...t,rot:t.rot||0,props:{...L[t.type].defaults,...t.props||{}},state:{}})),wires:e.wires.map((t,n)=>({id:t.id||"w"+(n+1),a:t.a,b:t.b,color:t.color||"#2e86de"}))},S=null,$=null,h("src").value=d.code,h("engine").value=d.hex&&d.engine==="avr"?"avr":"sketch",j="",h("serialOut").textContent="",Mt(),nt(),s0(),n0(),st(),rt()}function g1(e){let t=Q0.find(n=>n.id===e);t&&L0({name:t.title,code:t.code,hex:t.hex,engine:"sketch",exampleId:t.id,parts:et(t.circuit.parts),wires:et(t.circuit.wires)})}var M0=h("examples");M0.innerHTML='<option value="">Examples...</option>'+Q0.map(e=>`<option value="${e.id}">${e.title}</option>`).join("");M0.onchange=()=>{M0.value&&g1(M0.value),M0.value=""};function l1(e,t,n="application/json"){let r=document.createElement("a");r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),2e3)}var C1=()=>(d.name||"project").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"project";function Ft(e,t){h("dlgBody").innerHTML=e,t&&t(h("dlgBody")),h("dlg").open||h("dlg").showModal()}h("newBtn").onclick=()=>L0({name:"Untitled",code:`void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
`,parts:[vt()],wires:[]});h("saveBtn").onclick=()=>{Ft('<h3>Save project</h3><p class="muted">Saved in this browser (localStorage).</p><div class="row"><input id="pname" style="flex:1"><button id="pdo">Save</button></div>',e=>{e.querySelector("#pname").value=d.name,e.querySelector("#pdo").onclick=()=>{d.name=e.querySelector("#pname").value.trim()||"Untitled";let t=JSON.parse(localStorage.getItem("tinkerbench:projects")||"{}");t[d.name]=$t();try{localStorage.setItem("tinkerbench:projects",JSON.stringify(t))}catch{alert("Could not save: browser storage is full or blocked.");return}h("dlg").close(),a0('Saved "'+d.name+'"')}})};h("openBtn").onclick=()=>{let e=JSON.parse(localStorage.getItem("tinkerbench:projects")||"{}"),t=Object.keys(e);Ft("<h3>Open project</h3>"+(t.length?t.map((n,r)=>`<div class="row"><span>${n.replace(/</g,"&lt;")}</span><button data-o="${r}">Open</button><button data-d="${r}">Delete</button></div>`).join(""):'<p class="muted">No saved projects yet.</p>'),n=>{n.querySelectorAll("[data-o]").forEach(r=>{r.onclick=()=>{try{L0(e[t[r.dataset.o]]),h("dlg").close()}catch(s){alert(s.message)}}}),n.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{delete e[t[r.dataset.d]],localStorage.setItem("tinkerbench:projects",JSON.stringify(e)),h("openBtn").onclick()}})})};h("exportBtn").onclick=()=>{Ft('<h3>Export</h3><div class="row"><span>Project (.json: code, circuit, hex)</span><button id="e1">Download</button></div><div class="row"><span>Sketch (.ino)</span><button id="e2">Download</button></div>',e=>{e.querySelector("#e1").onclick=()=>l1(C1()+".tinkerbench.json",JSON.stringify($t(),null,2)),e.querySelector("#e2").onclick=()=>l1(C1()+".ino",d.code,"text/plain")})};h("importBtn").onclick=()=>h("importFile").click();h("importFile").onchange=async e=>{let t=e.target.files[0];if(e.target.value="",!t)return;let n=await t.text();try{/\.hex$/i.test(t.name)?(J0(n),d.hex=n.trim(),d.exampleId=null,h("engine").value="avr",d.engine="avr",nt(),rt(),a0("Loaded "+t.name+". Engine switched to AVR. Press Run.")):/\.(ino|cpp|txt)$/i.test(t.name)?(d.code=n,h("src").value=n,d.exampleId=null,_0(),nt(),rt()):L0(JSON.parse(n))}catch(r){Ft("<h3>Import failed</h3><p>"+String(r.message).replace(/</g,"&lt;")+"</p>")}};h("clearSerial").onclick=()=>{j="",h("serialOut").textContent=""};h("serialForm").onsubmit=e=>{e.preventDefault();let t=h("serialIn").value+h("eol").value;t&&(f.sendSerial(t),h("serialIn").value="")};function _t(e){document.querySelectorAll(".pane").forEach(t=>t.classList.toggle("on",t.id===e)),document.querySelectorAll("#tabs button").forEach(t=>t.classList.toggle("on",t.dataset.tab===e)),e==="serial"&&(document.querySelector("[data-tab=serial]").textContent="Serial"),e==="circuit"&&requestAnimationFrame(()=>{st()}),e==="code"&&_0()}document.querySelectorAll("#tabs button").forEach(e=>{e.onclick=()=>_t(e.dataset.tab)});window.addEventListener("resize",()=>{document.documentElement.clientWidth>900&&document.querySelectorAll(".pane").forEach(e=>e.classList.add("on"))});(function(){let t=!1;try{let n=localStorage.getItem("tinkerbench:autosave");n&&(L0(JSON.parse(n)),t=!0)}catch{t=!1}t||g1("blink"),document.documentElement.clientWidth>900?document.querySelectorAll(".pane").forEach(n=>n.classList.add("on")):_t("code"),requestAnimationFrame(()=>{st(),requestAnimationFrame(x1)}),window.tinkerbench={sim:f,get state(){return d},run:it,stop:ot}})();})();
