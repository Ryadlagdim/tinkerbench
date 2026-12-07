(()=>{var r1=class{constructor(){this.reset()}reset(){this.mode=new Array(22).fill(0),this.duty=new Array(22).fill(0),this.freq=new Array(22).fill(0),this.pulseUs=new Array(22).fill(0),this.level=new Array(22).fill(0),this.dirty=!0}writeLevel(F,t,e){t=t?1:0,this.level[F]!==t&&(this.level[F]=t,this.onEdge&&this.onEdge(F,t,e))}setMode(F,t){this.mode[F]!==t&&(this.mode[F]=t,this.dirty=!0)}setDuty(F,t){this.duty[F]!==t&&(this.duty[F]=t,this.dirty=!0)}};var cF=(n,F,t)=>{switch((t%360+360)%360){case 90:return[-F,n];case 180:return[-n,-F];case 270:return[F,-n];default:return[n,F]}},v1=[];["AREF","GND.1","D13","D12","D11","D10","D9","D8",null,"D7","D6","D5","D4","D3","D2","D1","D0"].forEach((t,e)=>{t&&v1.push({n:t,x:22+e*14,y:10,label:t.replace(".1",""),side:"top"})}),["RESET","3V3","5V","GND.2","GND.3","VIN",null,"A0","A1","A2","A3","A4","A5"].forEach((t,e)=>{t&&v1.push({n:t,x:62+e*14,y:170,label:t.replace(/\.\d/,""),side:"bottom"})});var R1=[];["D13","3V3","AREF","A0","A1","A2","A3","A4","A5","A6","A7","5V","RESET","GND.2","VIN"].forEach((t,e)=>R1.push({n:t,x:24+e*14,y:10,label:t.replace(/\.\d/,""),side:"top"})),["D12","D11","D10","D9","D8","D7","D6","D5","D4","D3","D2","GND.1","D0","D1"].forEach((t,e)=>R1.push({n:t,x:24+e*14,y:66,label:t.replace(/\.\d/,""),side:"bottom"}));var L=n=>n.type==="uno"||n.type==="nano",A9=12,U0={a:-48,b:-36,c:-24,d:-12,e:0,f:24,g:36,h:48,i:60,j:72},O0={"T+":-84,"T-":-72,"B+":96,"B-":108},I1=[];for(let n=1;n<=30;n++)for(let F in U0)I1.push({n:F+n,x:(n-15.5)*A9,y:U0[F]});for(let n in O0)for(let F=1;F<=25;F++)I1.push({n:n+F,x:(F-13)*A9,y:O0[n]});var b={uno:{name:"Arduino Uno",w:270,h:180,ox:0,oy:0,pins:v1,fixed:!0,defaults:{}},nano:{name:"Arduino Nano",w:230,h:76,ox:0,oy:0,pins:R1,fixed:!0,defaults:{}},led:{name:"LED",pins:[{n:"A",x:6,y:34,label:"A"},{n:"C",x:-6,y:34,label:"C"}],defaults:{color:"red"},colors:["red","green","blue","yellow","white"]},rgb:{name:"RGB LED",pins:[{n:"R",x:-18,y:34,label:"R"},{n:"COM",x:-6,y:34,label:"-"},{n:"G",x:6,y:34,label:"G"},{n:"B",x:18,y:34,label:"B"}],defaults:{}},resistor:{name:"Resistor",pins:[{n:"1",x:-36,y:0},{n:"2",x:36,y:0}],defaults:{ohms:220}},button:{name:"Pushbutton",pins:[{n:"1",x:-36,y:0},{n:"2",x:36,y:0}],defaults:{}},switch:{name:"Slide switch",pins:[{n:"1",x:-12,y:24},{n:"2",x:0,y:24},{n:"3",x:12,y:24}],defaults:{on:!1}},pot:{name:"Potentiometer",pins:[{n:"GND",x:-12,y:36,label:"GND"},{n:"SIG",x:0,y:36,label:"SIG"},{n:"VCC",x:12,y:36,label:"VCC"}],defaults:{ohms:1e4,pos:.5}},buzzer:{name:"Buzzer",pins:[{n:"1",x:-6,y:32,label:"+"},{n:"2",x:6,y:32,label:"-"}],defaults:{}},servo:{name:"Servo",pins:[{n:"GND",x:-12,y:26,label:"GND"},{n:"V+",x:0,y:26,label:"V+"},{n:"PWM",x:12,y:26,label:"PWM"}],defaults:{}},seg7:{name:"7-segment",pins:["a","b","c","d","e","f","g","dp","COM"].map((n,F)=>({n,x:-48+F*12,y:52,label:n})),defaults:{}},lcd1602:{name:"LCD 1602",w:200,pins:["VSS","VDD","RS","RW","E","D4","D5","D6","D7"].map((n,F)=>({n,x:-48+F*12,y:44,label:n})),defaults:{}},ldr:{name:"Photoresistor (LDR)",pins:[{n:"1",x:-6,y:34,label:"1"},{n:"2",x:6,y:34,label:"2"}],defaults:{lux:100}},bb:{name:"Breadboard",pins:I1,defaults:{}},neo:{name:"NeoPixel strip",pins:[{n:"GND",x:-12,y:30,label:"GND"},{n:"VCC",x:0,y:30,label:"5V"},{n:"DIN",x:12,y:30,label:"DIN"}],defaults:{n:8}},hcsr04:{name:"HC-SR04 ultrasonic",pins:[{n:"VCC",x:-18,y:34,label:"VCC"},{n:"TRIG",x:-6,y:34,label:"TRIG"},{n:"ECHO",x:6,y:34,label:"ECHO"},{n:"GND",x:18,y:34,label:"GND"}],defaults:{cm:100}},dht22:{name:"DHT22",pins:[{n:"VCC",x:-18,y:34,label:"VCC"},{n:"DATA",x:-6,y:34,label:"DATA"},{n:"NC",x:6,y:34,label:"NC"},{n:"GND",x:18,y:34,label:"GND"}],defaults:{temp:24,hum:40}},dht11:{name:"DHT11",pins:[{n:"VCC",x:-18,y:34,label:"VCC"},{n:"DATA",x:-6,y:34,label:"DATA"},{n:"NC",x:6,y:34,label:"NC"},{n:"GND",x:18,y:34,label:"GND"}],defaults:{temp:24,hum:40}},sr595:{name:"74HC595 shift register",pins:[...["VCC","Q0","DS","OE","STCP","SHCP","MR","Q7S"].map((n,F)=>({n,x:-42+F*12,y:0,label:n})),...["Q1","Q2","Q3","Q4","Q5","Q6","Q7","GND"].map((n,F)=>({n,x:-42+F*12,y:24,label:n}))],defaults:{}},keypad:{name:"Keypad 4x4",pins:[...[1,2,3,4].map(n=>({n:"R"+n,x:-42+(n-1)*12,y:74,label:"R"+n})),...[1,2,3,4].map(n=>({n:"C"+n,x:6+(n-1)*12,y:74,label:"C"+n}))],defaults:{}},stepper:{name:"Stepper 28BYJ-48 + ULN2003",pins:["IN1","IN2","IN3","IN4","GND","VCC"].map((n,F)=>({n,x:-30+F*12,y:50,label:n})),defaults:{}},oled:{name:"OLED SSD1306 (I2C)",pins:["GND","VCC","SCL","SDA"].map((n,F)=>({n,x:-18+F*12,y:58,label:n})),defaults:{addr:60}},diode:{name:"Diode 1N4148",pins:[{n:"A",x:-36,y:0,label:"A"},{n:"C",x:36,y:0,label:"K"}],defaults:{}},ntc:{name:"Thermistor (NTC 10k)",pins:[{n:"1",x:-36,y:0},{n:"2",x:36,y:0}],defaults:{temp:25}},tmp36:{name:"TMP36 temperature",pins:[{n:"VCC",x:-12,y:34,label:"+VS"},{n:"OUT",x:0,y:34,label:"OUT"},{n:"GND",x:12,y:34,label:"GND"}],defaults:{temp:25}},pir:{name:"PIR motion sensor",pins:[{n:"VCC",x:-12,y:42,label:"VCC"},{n:"OUT",x:0,y:42,label:"OUT"},{n:"GND",x:12,y:42,label:"GND"}],defaults:{motion:!1}},joystick:{name:"Joystick module",pins:[{n:"GND",x:-24,y:46,label:"GND"},{n:"VCC",x:-12,y:46,label:"+5V"},{n:"VRX",x:0,y:46,label:"VRx"},{n:"VRY",x:12,y:46,label:"VRy"},{n:"SW",x:24,y:46,label:"SW"}],defaults:{x:.5,y:.5}},relay:{name:"Relay module",pins:[{n:"VCC",x:-36,y:32,label:"VCC"},{n:"IN",x:-24,y:32,label:"IN"},{n:"GND",x:-12,y:32,label:"GND"},{n:"NC",x:12,y:32,label:"NC"},{n:"COM",x:24,y:32,label:"COM"},{n:"NO",x:36,y:32,label:"NO"}],defaults:{}},ledbar:{name:"LED bar graph",pins:[...Array.from({length:10},(n,F)=>({n:"L"+(F+1),x:-54+F*12,y:30,label:""+(F+1)})),{n:"COM",x:66,y:30,label:"-"}],defaults:{}},dcmotor:{name:"DC motor",pins:[{n:"1",x:-18,y:26,label:"+"},{n:"2",x:18,y:26,label:"-"}],defaults:{}},seg4:{name:"7-segment x4 (mux)",pins:[...["a","b","c","d","e","f","g","dp"].map((n,F)=>({n,x:-42+F*12,y:52,label:n})),...["D1","D2","D3","D4"].map((n,F)=>({n,x:54+F*12,y:52,label:n}))],defaults:{}},gnd:{name:"GND",pins:[{n:"P",x:0,y:0}],defaults:{}},vcc:{name:"5V",pins:[{n:"P",x:0,y:0}],defaults:{}}},D9=new Map;function DF(n,F){let t=D9.get(n);return t||(t=new Map(b[n].pins.map(e=>[e.n,e])),D9.set(n,t)),t.get(F)}function e1(n){let F=n.filter(r=>r.type==="bb");if(!F.length)return[];let t=new Map;for(let r of F)for(let i of b.bb.pins){let[E,s]=i0(r,i.n);t.set(Math.round(E)+","+Math.round(s),r.id+"."+i.n)}let e=[];for(let r of n)if(!(r.type==="bb"||L(r)))for(let i of b[r.type].pins){let[E,s]=i0(r,i.n),o=t.get(Math.round(E)+","+Math.round(s));o&&e.push([r.id+"."+i.n,o])}return e}function i0(n,F){let t=DF(n.type,F);if(!t)return null;if(L(n))return[n.x+t.x,n.y+t.y];let[e,r]=cF(t.x,t.y,n.rot||0);return[n.x+e,n.y+r]}var AF=n=>Math.min(2e6,Math.max(100,1e4*Math.pow(100/Math.max(+n||.1,.1),.8))),hF=n=>Math.min(1e7,Math.max(10,1e4*Math.exp(3950*(1/(+n+273.15)-1/298.15)))),w0=.01,S0=1e9,P1={uno:{},bb:{elements:()=>[],ties:n=>{let F=[];for(let t=1;t<=30;t++)for(let e in U0)F.push([e+t,n.id+"#"+t+(e<"f"?"t":"b")]);for(let t in O0)for(let e=1;e<=25;e++)F.push([t+e,n.id+"#"+t]);return F}},neo:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:400}]},hcsr04:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:1e3}]},dht22:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:5e3},{k:"r",a:"VCC",b:"DATA",ohms:1e4}]},dht11:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:5e3},{k:"r",a:"VCC",b:"DATA",ohms:1e4}]},sr595:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:2e4}]},stepper:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:2e3}]},oled:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:3e3}]},keypad:{elements:n=>{let F=[];for(let t=1;t<=4;t++)for(let e=1;e<=4;e++)F.push({k:"r",a:"R"+t,b:"C"+e,ohms:n.state&&n.state.keys&&n.state.keys[t+""+e]?w0:S0});return F}},nano:{},gnd:{ties:()=>[["P","GND"]]},vcc:{ties:()=>[["P","VCC5"]]},resistor:{elements:n=>[{k:"r",a:"1",b:"2",ohms:+n.props.ohms||1}]},led:{elements:n=>[{k:"d",a:"A",c:"C",vf:e0[n.props.color]||2,name:"L"}]},rgb:{elements:()=>[{k:"d",a:"R",c:"COM",vf:e0.red,name:"R"},{k:"d",a:"G",c:"COM",vf:e0.green,name:"G"},{k:"d",a:"B",c:"COM",vf:e0.blue,name:"B"}]},button:{elements:n=>[{k:"r",a:"1",b:"2",ohms:n.state&&n.state.pressed?w0:S0}]},switch:{elements:n=>[{k:"r",a:"2",b:n.props.on?"3":"1",ohms:w0},{k:"r",a:"2",b:n.props.on?"1":"3",ohms:S0}]},pot:{elements:n=>{let F=+n.props.ohms||1e4,t=Math.min(1,Math.max(0,+n.props.pos));return[{k:"r",a:"GND",b:"SIG",ohms:Math.max(F*t,1)},{k:"r",a:"SIG",b:"VCC",ohms:Math.max(F*(1-t),1)}]}},ldr:{elements:n=>[{k:"r",a:"1",b:"2",ohms:AF(n.props.lux)}]},diode:{elements:()=>[{k:"d",a:"A",c:"C",vf:.7,name:""}]},ntc:{elements:n=>[{k:"r",a:"1",b:"2",ohms:hF(n.props.temp)}]},tmp36:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:5e4}]},pir:{elements:()=>[{k:"r",a:"VCC",b:"GND",ohms:5e3}]},joystick:{elements:n=>{let t=Math.min(1,Math.max(0,n.props.x==null?.5:+n.props.x)),e=Math.min(1,Math.max(0,n.props.y==null?.5:+n.props.y)),r=[{k:"r",a:"VCC",b:"VRX",ohms:Math.max(1e4*(1-t),1)},{k:"r",a:"VRX",b:"GND",ohms:Math.max(1e4*t,1)},{k:"r",a:"VCC",b:"VRY",ohms:Math.max(1e4*(1-e),1)},{k:"r",a:"VRY",b:"GND",ohms:Math.max(1e4*e,1)}];return r.push({k:"r",a:"SW",b:"GND",ohms:n.state&&n.state.pressed?w0:S0}),r}},relay:{elements:n=>{let F=!!(n.state&&n.state.on);return[{k:"r",a:"VCC",b:"GND",ohms:1e4},{k:"r",a:"IN",b:"GND",ohms:1e3},{k:"r",a:"COM",b:"NO",ohms:F?w0:S0},{k:"r",a:"COM",b:"NC",ohms:F?S0:w0}]}},ledbar:{elements:()=>Array.from({length:10},(n,F)=>({k:"d",a:"L"+(F+1),c:"COM",vf:e0.red,name:"L"+(F+1)}))},dcmotor:{elements:()=>[{k:"r",a:"1",b:"2",ohms:12}]},seg4:{elements:()=>{let n=[];for(let F=1;F<=4;F++)for(let t of["a","b","c","d","e","f","g","dp"])n.push({k:"d",a:t,c:"D"+F,vf:e0.red,name:t+F});return n}},lcd1602:{elements:()=>[]},buzzer:{elements:()=>[{k:"r",a:"1",b:"2",ohms:1e3}]},servo:{elements:()=>[{k:"r",a:"V+",b:"GND",ohms:100}]},seg7:{elements:()=>["a","b","c","d","e","f","g","dp"].map(n=>({k:"d",a:n,c:"COM",vf:e0.red,name:n}))}};var M1=class{constructor(){this.p=new Map}find(F){this.p.has(F)||this.p.set(F,F);let t=F;for(;this.p.get(t)!==t;)t=this.p.get(t);for(;this.p.get(F)!==t;){let e=this.p.get(F);this.p.set(F,t),F=e}return t}union(F,t){let e=this.find(F),r=this.find(t);e!==r&&this.p.set(e,r)}},e0={red:1.8,yellow:2,green:2.1,blue:3,white:3,orange:1.9},dF=25,pF=35e3,fF=1e-9;function uF(n,F){let t=F.length;for(let r=0;r<t;r++){let i=r;for(let E=r+1;E<t;E++)Math.abs(n[E][r])>Math.abs(n[i][r])&&(i=E);if(!(Math.abs(n[i][r])<1e-30)){[n[r],n[i]]=[n[i],n[r]],[F[r],F[i]]=[F[i],F[r]];for(let E=r+1;E<t;E++){let s=n[E][r]/n[r][r];if(s!==0){for(let o=r;o<t;o++)n[E][o]-=s*n[r][o];F[E]-=s*F[r]}}}}let e=new Array(t).fill(0);for(let r=t-1;r>=0;r--){let i=F[r];for(let E=r+1;E<t;E++)i-=n[r][E]*e[E];e[r]=Math.abs(n[r][r])<1e-30?0:i/n[r][r]}return e}var i1=class{constructor(){this.parts=[],this.wires=[],this.result=null}load(F,t){this.parts=F,this.wires=t,this.result=null,this.uf=null}buildNets(){let F=new M1;for(let t of["uno.GND.1","uno.GND.2","uno.GND.3"])F.union(t,"GND");F.union("uno.5V","VCC5");for(let t of this.wires)F.union(t.a,t.b);for(let[t,e]of e1(this.parts))F.union(t,e);for(let t of this.parts){let e=P1[t.type];if(e&&e.ties)for(let[r,i]of e.ties(t))F.union(t.id+"."+r,i)}return this.uf=F,F}netOf(F){return this.uf?this.uf.find(F):F}unoPinsOn(F){this.uf||this.buildNets();let t=this.uf.find(F),e=[];for(let r=0;r<22;r++){let i="uno."+(r<14?"D"+r:"A"+(r-14));this.uf.find(i)===t&&e.push(r)}return e}poweredNets(F){let t=this.uf,e=r=>t.find(F.id+"."+r);return e("GND")!==t.find("GND")?!1:e("VCC")===t.find("VCC5")||e("VCC")===t.find("uno.3V3")}srDriven(F,t,e){let r=this.uf,i=E=>r.find(F.id+"."+E);if(i("GND")!==r.find("GND")||i("VCC")!==r.find("VCC5")&&i("VCC")!==r.find("uno.3V3")||i("OE")===r.find("VCC5"))return!1;for(let E of this.unoPinsOn(F.id+".OE"))if(t.mode[E]===1&&e[E]>.5)return!1;return!0}solve(F){this.buildNets();let t=[];for(let e=0;e<22;e++)F.mode[e]===1&&F.duty[e]>0&&F.duty[e]<1&&t.push(e);if(t.length===0||t.length>4)this.result=this.solveState(F,F.duty);else{let e=[];for(let i=0;i<1<<t.length;i++){let E=F.duty.slice(),s=1;t.forEach((o,C)=>{let l=i>>C&1;E[o]=l,s*=l?F.duty[o]:1-F.duty[o]}),s>0&&e.push([s,this.solveState(F,E)])}let r={};for(let[i,E]of e)for(let s in E.current)r[s]=(r[s]||0)+i*E.current[s];this.result={current:r,volt:i=>e.reduce((E,[s,o])=>E+s*o.volt(i),0)}}return F.dirty=!1,this.result}solveState(F,t){let e=this.uf,r=e.find("GND"),i=new Map,E=d=>{let u=e.find(d);return u===r?-1:(i.has(u)||i.set(u,i.size),i.get(u))},s=[],o=[],C=[],l=(d,u,I)=>s.push([E(d),E(u),1/Math.max(I,.001)]);C.push([E("uno.5V"),5,100]),C.push([E("uno.3V3"),3.3,100]);for(let d=0;d<22;d++){let u="uno."+(d<14?"D"+d:"A"+(d-14)),I=F.mode[d];I===1?C.push([E(u),5*t[d],1/dF]):I===2?C.push([E(u),5,1/pF]):E(u)}for(let d of this.parts)if(d.type==="hcsr04"&&d.state&&d.state.echo&&C.push([E(d.id+".ECHO"),5,100]),(d.type==="dht22"||d.type==="dht11")&&d.state&&d.state.line&&C.push([E(d.id+".DATA"),0,100]),d.type==="tmp36"&&this.poweredNets(d)&&C.push([E(d.id+".OUT"),Math.min(3,Math.max(0,((+d.props.temp||0)+50)*.01)),.01]),d.type==="pir"&&this.poweredNets(d)&&C.push([E(d.id+".OUT"),d.props.motion?3.3:0,.01]),d.type==="sr595"&&this.srDriven(d,F,t)){let u=d.state||{},I=u.q||0;for(let _=0;_<8;_++)C.push([E(d.id+".Q"+_),I>>_&1?5:0,1/60]);C.push([E(d.id+".Q7S"),u.q7s|0?5:0,1/60])}l("uno.D13","uno.L",1e3),o.push({a:E("uno.L"),c:-1,vf:e0.orange,id:"uno:L"});for(let d of this.parts){let u=P1[d.type];if(!(!u||!u.elements))for(let I of u.elements(d)){let _=n1=>d.id+"."+n1;I.k==="r"?l(_(I.a),_(I.b),I.ohms):I.k==="d"&&o.push({a:E(_(I.a)),c:E(_(I.c)),vf:I.vf,id:d.id+":"+(I.name||"")})}}let a=i.size,B=new Array(o.length).fill(!1),A=2,f=new Array(a).fill(0),T={};for(let d=0;d<40;d++){let u=Array.from({length:a},()=>new Array(a).fill(0)),I=new Array(a).fill(0);for(let y=0;y<a;y++)u[y][y]+=fF;let _=(y,U,O)=>{y>=0&&(u[y][y]+=O),U>=0&&(u[U][U]+=O),y>=0&&U>=0&&(u[y][U]-=O,u[U][y]-=O)};for(let[y,U,O]of s)_(y,U,O);for(let[y,U,O]of C)y>=0&&(u[y][y]+=O,I[y]+=O*U);o.forEach((y,U)=>{if(!B[U])return;let O=1/A;_(y.a,y.c,O),y.a>=0&&(I[y.a]+=O*y.vf),y.c>=0&&(I[y.c]-=O*y.vf)}),f=a?uF(u,I):[];let n1=!1;if(o.forEach((y,U)=>{let O=y.a>=0?f[y.a]:0,B9=y.c>=0?f[y.c]:0,c9=B[U]?O-B9>y.vf-1e-6:O-B9>y.vf+1e-6;c9!==B[U]&&(B[U]=c9,n1=!0)}),!n1)break}return o.forEach((d,u)=>{let I=d.a>=0?f[d.a]:0,_=d.c>=0?f[d.c]:0;T[d.id]=B[u]?Math.max(0,(I-_-d.vf)/A):0}),{volt:d=>{let u=E(d);return u<0?0:f[u]||0},current:T}}voltage(F,t){return(!this.result||F.dirty)&&this.solve(F),this.result.volt(t)}};var h9=new Uint8Array([0,0,0,0,0,62,91,79,91,62,62,107,79,107,62,28,62,124,62,28,24,60,126,60,24,28,87,125,87,28,28,94,127,94,28,0,24,60,24,0,255,231,195,231,255,0,24,36,24,0,255,231,219,231,255,48,72,58,6,14,38,41,121,41,38,64,127,5,5,7,64,127,5,37,63,90,60,231,60,90,127,62,28,28,8,8,28,28,62,127,20,34,127,34,20,95,95,0,95,95,6,9,127,1,127,0,102,137,149,106,96,96,96,96,96,148,162,255,162,148,8,4,126,4,8,16,32,126,32,16,8,8,42,28,8,8,28,42,8,8,30,16,16,16,16,12,30,12,30,12,48,56,62,56,48,6,14,62,14,6,0,0,0,0,0,0,0,95,0,0,0,7,0,7,0,20,127,20,127,20,36,42,127,42,18,35,19,8,100,98,54,73,86,32,80,0,8,7,3,0,0,28,34,65,0,0,65,34,28,0,42,28,127,28,42,8,8,62,8,8,0,128,112,48,0,8,8,8,8,8,0,0,96,96,0,32,16,8,4,2,62,81,73,69,62,0,66,127,64,0,114,73,73,73,70,33,65,73,77,51,24,20,18,127,16,39,69,69,69,57,60,74,73,73,49,65,33,17,9,7,54,73,73,73,54,70,73,73,41,30,0,0,20,0,0,0,64,52,0,0,0,8,20,34,65,20,20,20,20,20,0,65,34,20,8,2,1,89,9,6,62,65,93,89,78,124,18,17,18,124,127,73,73,73,54,62,65,65,65,34,127,65,65,65,62,127,73,73,73,65,127,9,9,9,1,62,65,65,81,115,127,8,8,8,127,0,65,127,65,0,32,64,65,63,1,127,8,20,34,65,127,64,64,64,64,127,2,28,2,127,127,4,8,16,127,62,65,65,65,62,127,9,9,9,6,62,65,81,33,94,127,9,25,41,70,38,73,73,73,50,3,1,127,1,3,63,64,64,64,63,31,32,64,32,31,63,64,56,64,63,99,20,8,20,99,3,4,120,4,3,97,89,73,77,67,0,127,65,65,65,2,4,8,16,32,0,65,65,65,127,4,2,1,2,4,64,64,64,64,64,0,3,7,8,0,32,84,84,120,64,127,40,68,68,56,56,68,68,68,40,56,68,68,40,127,56,84,84,84,24,0,8,126,9,2,24,164,164,156,120,127,8,4,4,120,0,68,125,64,0,32,64,64,61,0,127,16,40,68,0,0,65,127,64,0,124,4,120,4,120,124,8,4,4,120,56,68,68,68,56,252,24,36,36,24,24,36,36,24,252,124,8,4,4,8,72,84,84,84,36,4,4,63,68,36,60,64,64,32,124,28,32,64,32,28,60,64,48,64,60,68,40,16,40,68,76,144,144,144,124,68,100,84,76,68,0,8,54,65,0,0,0,119,0,0,0,65,54,8,0,2,1,2,4,2,60,38,35,38,60,30,161,161,97,18,58,64,64,32,122,56,84,84,85,89,33,85,85,121,65,34,84,84,120,66,33,85,84,120,64,32,84,85,121,64,12,30,82,114,18,57,85,85,85,89,57,84,84,84,89,57,85,84,84,88,0,0,69,124,65,0,2,69,125,66,0,1,69,124,64,125,18,17,18,125,240,40,37,40,240,124,84,85,69,0,32,84,84,124,84,124,10,9,127,73,50,73,73,73,50,58,68,68,68,58,50,74,72,72,48,58,65,65,33,122,58,66,64,32,120,0,157,160,160,125,61,66,66,66,61,61,64,64,64,61,60,36,255,36,36,72,126,73,67,102,43,47,252,47,43,255,9,41,246,32,192,136,126,9,3,32,84,84,121,65,0,0,68,125,65,48,72,72,74,50,56,64,64,34,122,0,122,10,10,114,125,13,25,49,125,38,41,41,47,40,38,41,41,41,38,48,72,77,64,32,56,8,8,8,8,8,8,8,8,56,47,16,200,172,186,47,16,40,52,250,0,0,123,0,0,8,20,42,20,34,34,20,42,20,8,85,0,85,0,85,170,85,170,85,170,255,85,255,85,255,0,0,0,255,0,16,16,16,255,0,20,20,20,255,0,16,16,255,0,255,16,16,240,16,240,20,20,20,252,0,20,20,247,0,255,0,0,255,0,255,20,20,244,4,252,20,20,23,16,31,16,16,31,16,31,20,20,20,31,0,16,16,16,240,0,0,0,0,31,16,16,16,16,31,16,16,16,16,240,16,0,0,0,255,16,16,16,16,16,16,16,16,16,255,16,0,0,0,255,20,0,0,255,0,255,0,0,31,16,23,0,0,252,4,244,20,20,23,16,23,20,20,244,4,244,0,0,255,0,247,20,20,20,20,20,20,20,247,0,247,20,20,20,23,20,16,16,31,16,31,20,20,20,244,20,16,16,240,16,240,0,0,31,16,31,0,0,0,31,20,0,0,0,252,20,0,0,240,16,240,16,16,255,16,255,20,20,20,255,20,16,16,16,31,0,0,0,0,240,16,255,255,255,255,255,240,240,240,240,240,255,255,255,0,0,0,0,0,255,255,15,15,15,15,15,56,68,68,56,68,252,74,74,74,52,126,2,2,6,6,2,126,2,126,2,99,85,73,65,99,56,68,68,60,4,64,126,32,30,32,6,2,126,2,2,153,165,231,165,153,28,42,73,42,28,76,114,1,114,76,48,74,77,77,48,48,72,120,72,48,188,98,90,70,61,62,73,73,73,0,126,1,1,1,126,42,42,42,42,42,68,68,95,68,68,64,81,74,68,64,64,68,74,81,64,0,0,255,1,3,224,128,255,0,0,8,8,107,107,8,54,18,54,36,54,6,15,9,15,6,0,0,24,24,0,0,0,16,16,0,48,64,255,1,1,0,31,1,1,30,0,25,29,23,18,0,60,60,60,60,0,0,0,0,0]);var s0=class extends Error{constructor(F,t){super(F),this.line=t}},E1=new Set(["void","int","long","short","byte","bool","boolean","char","float","double","String","unsigned","signed","uint8_t","uint16_t","uint32_t","int8_t","int16_t","int32_t","size_t","Servo","LiquidCrystal","Adafruit_NeoPixel","DHT","Stepper","Adafruit_SSD1306","word"]),L0={LiquidCrystal:"LiquidCrystal needs 6 pins: LiquidCrystal(rs, en, d4, d5, d6, d7)",Adafruit_NeoPixel:"Adafruit_NeoPixel(count, pin, flags) needs at least a count and a pin",DHT:"DHT(pin, type) needs a pin and a type (DHT22 or DHT11)",Stepper:"Stepper(steps, pin1, pin2, pin3, pin4) needs the steps per revolution and four pins",Adafruit_SSD1306:"Adafruit_SSD1306(width, height, &Wire, reset) needs a width and a height"},$1=new Set(["const","static","volatile","extern","register"]);function d9(n){var E,s;let F=[],t=0,e=1,r=n.length,i=(o,C,l)=>F.push({t:o,v:C,line:e,...l});for(;t<r;){let o=n[t];if(o===`
`){e++,t++;continue}if(/\s/.test(o)){t++;continue}if(o==="/"&&n[t+1]==="/"){for(;t<r&&n[t]!==`
`;)t++;continue}if(o==="/"&&n[t+1]==="*"){for(t+=2;t<r&&!(n[t]==="*"&&n[t+1]==="/");)n[t]===`
`&&e++,t++;t+=2;continue}if(o==="#"){let a=t;for(;a<r&&n[a]!==`
`;)a++;let B=n.slice(t,a),A=/^#\s*define\s+([A-Za-z_]\w*)(\(?)\s*(.*)$/.exec(B);if(A){if(A[2]==="(")throw new s0("Function-like #define macros are not supported",e);i("define",A[1],{body:A[3]})}else if(!/^#\s*(include|ifndef|ifdef|endif|pragma|if|else|undef)\b/.test(B))throw new s0("Unsupported preprocessor line: "+B.trim(),e);t=a;continue}if(/[0-9]/.test(o)||o==="."&&/[0-9]/.test(n[t+1]||"")){let a=t,B=!1,A;if(o==="0"&&/[xX]/.test(n[t+1])){for(a=t+2;/[0-9a-fA-F]/.test(n[a]||"");)a++;A=parseInt(n.slice(t+2,a),16)}else if(o==="0"&&/[bB]/.test(n[t+1])){for(a=t+2;/[01]/.test(n[a]||"");)a++;A=parseInt(n.slice(t+2,a),2)}else{for(;/[0-9]/.test(n[a]||"");)a++;if(n[a]===".")for(B=!0,a++;/[0-9]/.test(n[a]||"");)a++;if(/[eE]/.test(n[a]||"")&&/[-+0-9]/.test(n[a+1]||""))for(B=!0,a+=2;/[0-9]/.test(n[a]||"");)a++;A=parseFloat(n.slice(t,a))}let f="";for(;/[uUlLfF]/.test(n[a]||"");)f+=n[a].toLowerCase(),a++;f.includes("f")&&(B=!0),i("num",A,{float:B,ulong:f.includes("u")&&f.includes("l"),long:f.includes("l"),unsigned:f.includes("u")}),t=a;continue}if(/[A-Za-z_]/.test(o)){let a=t;for(;/\w/.test(n[a]||"");)a++;i("id",n.slice(t,a)),t=a;continue}if(o==='"'){let a=t+1,B="";for(;a<r&&n[a]!=='"';)n[a]==="\\"?(a++,B+=(E={n:`
`,t:"	",r:"\r",0:"\0","\\":"\\",'"':'"',"'":"'"}[n[a]])!=null?E:n[a]):B+=n[a],a++;i("str",B),t=a+1;continue}if(o==="'"){let a=t+1,B;if(n[a]==="\\"?(a++,B=(s={n:`
`,t:"	",r:"\r",0:"\0","\\":"\\","'":"'"}[n[a]])!=null?s:n[a]):B=n[a],a++,n[a]!=="'")throw new s0("Bad character literal",e);i("chr",B.charCodeAt(0)),t=a+1;continue}let C=n.substr(t,3),l=n.substr(t,2);if(C==="<<="||C===">>="){i("op",C),t+=3;continue}if(["==","!=","<=",">=","&&","||","++","--","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","->"].includes(l)){i("op",l),t+=2;continue}if("+-*/%=<>!&|^~?:;,.(){}[]".includes(o)){i("op",o),t++;continue}throw new s0("Unexpected character "+JSON.stringify(o),e)}return i("eof",""),F}function xF(n){let F=new Map,t=[];for(let r of n)r.t==="define"&&F.set(r.v,d9(r.body).slice(0,-1).map(i=>({...i,line:r.line})));let e=(r,i)=>{if(r.t==="id"&&F.has(r.v)&&i<6)for(let E of F.get(r.v))e({...E,line:r.line},i+1);else t.push(r)};for(let r of n)r.t!=="define"&&e(r,0);return t}var gF=new Set(["int","uint","long","ulong","byte","char","bool"]),p9=n=>gF.has(n),s1={int:2,uint:2,long:4,ulong:4,byte:1,char:1,bool:1,float:4};function Z(n,F){switch(n){case"int":return`((${F})<<16>>16)`;case"uint":return`((${F})&65535)`;case"long":return`((${F})|0)`;case"ulong":return`((${F})>>>0)`;case"byte":return`((${F})&255)`;case"char":return`((${F})<<24>>24)`;case"bool":return`((${F})?1:0)`;default:return F}}function D0(n,F,t){return t===F?n:t==="String"?F==="cstr"?n:`rt.str(${n},'${F}')`:p9(t)?F==="float"?Z(t,`Math.trunc(${n})`):t==="bool"?`((${n})?1:0)`:F==="String"||F==="cstr"?n:Z(t,n):n}function N0(n,F){return n==="ulong"||F==="ulong"?"ulong":n==="long"||F==="long"?"long":n==="uint"||F==="uint"?"uint":"int"}var _0={HIGH:1,LOW:0,INPUT:0,OUTPUT:1,INPUT_PULLUP:2,LED_BUILTIN:13,true:1,false:0,A0:14,A1:15,A2:16,A3:17,A4:18,A5:19,A6:20,A7:21,PI:Math.PI,HEX:16,DEC:10,BIN:2,OCT:8,MSBFIRST:1,LSBFIRST:0,SDA:18,SCL:19,NEO_GRB:82,NEO_RGB:6,NEO_RGBW:27,NEO_GRBW:82,NEO_KHZ800:0,NEO_KHZ400:256,DHT11:11,DHT21:21,DHT22:22,NAN:NaN,SSD1306_BLACK:0,SSD1306_WHITE:1,SSD1306_INVERSE:2,BLACK:0,WHITE:1,INVERSE:2,SSD1306_SWITCHCAPVCC:2,SSD1306_EXTERNALVCC:1};for(let n=0;n<20;n++)_0["PIN_"+n]=n;var yF=new Set(["PI"]),mF={pinMode:["void",n=>`rt.pinMode(${n})`],digitalWrite:["void",n=>`rt.digitalWrite(${n})`],digitalRead:["int",n=>`rt.digitalRead(${n})`],analogRead:["int",n=>`rt.analogRead(${n})`],analogWrite:["void",n=>`rt.analogWrite(${n})`],analogReference:["void",()=>"0"],delay:["void",n=>`(await rt.delay(${n}))`],delayMicroseconds:["void",n=>`(await rt.delay((${n})/1000))`],millis:["ulong",()=>"rt.millis()"],micros:["ulong",()=>"rt.micros()"],pulseIn:["ulong",n=>`(await rt.pulseIn(${n}))`],pulseInLong:["ulong",n=>`(await rt.pulseIn(${n}))`],isnan:["bool",n=>`(Number.isNaN(${n})?1:0)`],shiftOut:["void",n=>`rt.shiftOut(${n})`],shiftIn:["byte",n=>`rt.shiftIn(${n})`],tone:["void",n=>`rt.tone(${n})`],noTone:["void",n=>`rt.noTone(${n})`],randomSeed:["void",n=>`rt.randomSeed(${n})`],random:["long",n=>`rt.random(${n})`],map:["long",n=>`Math.trunc(rt.map(${n}))`],sqrt:["float",n=>`Math.sqrt(${n})`],pow:["float",n=>`Math.pow(${n})`],sin:["float",n=>`Math.sin(${n})`],cos:["float",n=>`Math.cos(${n})`],tan:["float",n=>`Math.tan(${n})`],log:["float",n=>`Math.log(${n})`],exp:["float",n=>`Math.exp(${n})`],floor:["float",n=>`Math.floor(${n})`],ceil:["float",n=>`Math.ceil(${n})`],round:["long",n=>`Math.round(${n})`],sq:["same",n=>`((${n})*(${n}))`],abs:["same",n=>`Math.abs(${n})`],min:["same2",n=>`Math.min(${n})`],max:["same2",n=>`Math.max(${n})`],constrain:["same3",n=>`rt.constrain(${n})`],bitRead:["int",n=>`rt.bitRead(${n})`],lowByte:["byte",n=>`((${n})&255)`],highByte:["byte",n=>`(((${n})>>8)&255)`],digitalPinToInterrupt:["int",n=>`(${n})`]},U1=class{constructor(F){this.toks=xF(d9(F)),this.toks=this.toks.flatMap((t,e,r)=>t.t==="op"&&t.v==="&"&&r[e+1]&&r[e+1].t==="id"&&r[e+1].v==="Wire"?[{...t,t:"num",v:0}]:t.t==="id"&&t.v==="Wire"&&e&&r[e-1].t==="op"&&r[e-1].v==="&"?[]:[t]),this.p=0,this.scopes=[new Map],this.funcs=new Map,this.tempCount=0,this.out=[],this.curFn=null}get tok(){return this.toks[this.p]}peek(F=1){return this.toks[Math.min(this.p+F,this.toks.length-1)]}err(F,t=this.tok){throw new s0(F,t.line)}isOp(F){return this.tok.t==="op"&&this.tok.v===F}eat(F){return this.isOp(F)?(this.p++,!0):!1}expect(F){this.eat(F)||this.err(`Expected '${F}' but found '${this.tok.v||"end of file"}'`)}ident(){return this.tok.t!=="id"&&this.err("Expected a name"),this.toks[this.p++].v}declare(F,t){this.scopes[this.scopes.length-1].set(F,t)}lookup(F){for(let t=this.scopes.length-1;t>=0;t--)if(this.scopes[t].has(F))return this.scopes[t].get(F)}temp(){let F="__t"+this.tempCount++;return this.temps.push(F),F}atType(){let F=0;for(;this.peek(F).t==="id"&&$1.has(this.peek(F).v);)F++;let t=this.peek(F);return t.t==="id"&&E1.has(t.v)}parseType(){for(;this.tok.t==="id"&&$1.has(this.tok.v);)this.p++;let F=!1,t=[];for(;this.tok.t==="id"&&E1.has(this.tok.v);){let i=this.toks[this.p++].v;if(i==="unsigned"?F=!0:i==="signed"||t.push(i),t.length&&!["long","short","int"].includes(i)&&i!=="unsigned")break}let e=t.filter(i=>i!=="int").pop()||(t.length,"int");t.length===0&&!F&&this.err("Expected a type");let r;switch(e){case"void":r="void";break;case"int":case"short":case"int16_t":r=F?"uint":"int";break;case"word":case"uint16_t":r="uint";break;case"long":case"int32_t":r=F?"ulong":"long";break;case"uint32_t":case"size_t":r="ulong";break;case"byte":case"uint8_t":r="byte";break;case"char":case"int8_t":r=F?"byte":"char";break;case"bool":case"boolean":r="bool";break;case"float":case"double":r="float";break;case"String":r="String";break;case"Servo":r="Servo";break;case"LiquidCrystal":case"Adafruit_NeoPixel":case"DHT":case"Stepper":case"Adafruit_SSD1306":r=e;break;default:r="int"}return this.isOp("*")&&(this.p++,r!=="char"&&this.err("Pointers are not supported (only char* strings)"),r="String"),r}prescan(){let F=this.p,t=0;for(this.p=0;this.tok.t!=="eof";){let e=this.tok;if(e.t==="op"&&e.v==="{"&&t++,e.t==="op"&&e.v==="}"&&t--,t===0&&this.atType()){let r=this.p;try{let i=this.parseType();if(this.tok.t==="id"&&this.peek().t==="op"&&this.peek().v==="("){let E=this.ident();this.funcs.set(E,{ret:i,name:E})}}catch{}this.p=Math.max(r+1,this.p);continue}this.p++}this.p=F}compile(){this.prescan(),this.temps=[];let F=[];for(;this.tok.t!=="eof";)F.push(this.topLevel());if(!this.funcs.has("setup"))throw new s0("The sketch needs a 'void setup()' function",1);if(!this.funcs.has("loop"))throw new s0("The sketch needs a 'void loop()' function",1);return`${this.temps.length?`var ${this.temps.join(",")};
`:""}${F.join(`
`)}
return { setup: u_setup, loop: u_loop };`}topLevel(){if(this.eat(";"))return"";this.atType()||this.err(`Unexpected '${this.tok.v}' at top level`);let F=this.tok,t=this.parseType(),e=this.ident();return this.isOp("(")&&!L0[t]?this.funcDef(t,e):(this.p-=1,this.varDecl(t,!0,F))}funcDef(F,t){this.expect("(");let e=[];if(!this.isOp(")"))if(this.tok.t==="id"&&this.tok.v==="void"&&this.peek().v===")")this.p++;else do{let C=this.parseType(),l=this.ident();this.isOp("[")&&this.err("Array parameters are not supported"),e.push([l,C])}while(this.eat(","));this.expect(")");let r=this.funcs.get(t)||{ret:F,name:t};if(r.params=e.map(C=>C[1]),this.funcs.set(t,r),this.eat(";"))return"";this.scopes.push(new Map),e.forEach(([C,l])=>this.declare(C,l));let i=this.curFn;this.curFn={ret:F,name:t};let E=this.temps,s=this.block(!0);this.curFn=i,this.scopes.pop();let o=e.map(([C])=>"v_"+C).join(",");return`async function u_${t}(${o}){${s}}`}block(F=!1){this.expect("{"),F||this.scopes.push(new Map);let t=[];for(;!this.isOp("}");)this.tok.t==="eof"&&this.err("Missing '}'"),t.push(this.statement());return this.p++,F||this.scopes.pop(),t.join("")}varDecl(F,t,e){let r=[];do{let i=this.ident(),E=null,s=!1;this.eat("[")&&(s=!0,this.isOp("]")||(E=this.expr().code),this.expect("]"),this.isOp("[")&&this.err("Multi-dimensional arrays are not supported"));let o=null,C=null;if(L0[F]&&this.isOp("=")&&this.peek().t==="id"&&this.peek().v===F&&this.peek(2).v==="("){this.p+=3;let a=[];if(!this.isOp(")"))do a.push(this.assign().code);while(this.eat(","));this.expect(")"),(F==="LiquidCrystal"?a.length!==6:a.length<2)&&this.err(L0[F]),o=`new rt.${F}(${a.join(",")})`}else if(this.eat("="))if(s){this.expect("{");let a=[];if(!this.isOp("}"))do{if(this.isOp("}"))break;let B=this.assign();a.push(D0(B.code,B.type,F))}while(this.eat(","));this.expect("}"),o=`[${a.join(",")}]`,E===null&&(E=String(a.length)),a.length&&(o=`rt.arr(${E},${Z(F,"0")},[${a.join(",")}])`)}else{let a=this.assign();o=F==="String"?a.type==="String"||a.type==="cstr"?a.code:`rt.str(${a.code},'${a.type}')`:D0(a.code,a.type,F),C=a.type}else if(L0[F]&&this.eat("(")){let a=[];if(!this.isOp(")"))do a.push(this.assign().code);while(this.eat(","));this.expect(")"),(F==="LiquidCrystal"?a.length!==6:a.length<2)&&this.err(L0[F]),o=`new rt.${F}(${a.join(",")})`}else F==="Servo"&&this.isOp("(")&&this.err("Unexpected (");let l=F==="String"?"''":F==="Servo"?"new rt.Servo()":"0";s?(E===null&&this.err("Array size missing"),this.declare(i,{arr:F,len:E}),r.push(`${t?"var":"let"} v_${i}=${o||`rt.arr(${E},${l},[])`};`)):(this.declare(i,F),r.push(`${t?"var":"let"} v_${i}=${o!=null?o:l};`))}while(this.eat(","));return this.expect(";"),r.join("")}chk(){return"if(++rt.ops>1000){rt.ops=0;await rt.busy();}"}statement(){let F=this.tok;if(F.t==="op"){if(F.v==="{")return`{${this.block()}}`;if(F.v===";")return this.p++,""}if(F.t==="id"){switch(F.v){case"if":{this.p++,this.expect("(");let e=this.expr();this.expect(")");let r=this.scoped(()=>this.statement()),i=`if(${e.code}){${r}}`;if(this.tok.t==="id"&&this.tok.v==="else"){this.p++;let E=this.scoped(()=>this.statement());i+=`else{${E}}`}return i}case"while":{this.p++,this.expect("(");let e=this.expr();this.expect(")");let r=this.scoped(()=>this.statement());return`while(${e.code}){${this.chk()}${r}}`}case"do":{this.p++;let e=this.scoped(()=>this.statement());this.tok.t==="id"&&this.tok.v==="while"||this.err("Expected 'while' after do-block"),this.p++,this.expect("(");let r=this.expr();return this.expect(")"),this.expect(";"),`do{${this.chk()}${e}}while(${r.code});`}case"for":{this.p++,this.expect("("),this.scopes.push(new Map);let e="";if(this.atType()){let s=this.parseType();e=this.varDecl(s,!1).replace(/;$/,""),e=e.replace(/;let /g,",").replace(/;$/,"")}else this.isOp(";")||(e=this.expr().code),this.expect(";");let r="true";this.isOp(";")||(r=this.expr().code),this.expect(";");let i="";if(!this.isOp(")"))for(i=this.expr().code;this.eat(",");)i+=","+this.expr().code;this.expect(")");let E=this.scoped(()=>this.statement());return this.scopes.pop(),`for(${e};${r};${i}){${this.chk()}${E}}`}case"return":{if(this.p++,this.eat(";"))return"return;";let e=this.expr();this.expect(";");let r=this.curFn?this.curFn.ret:"int";return`return ${D0(e.code,e.type,r)};`}case"break":return this.p++,this.expect(";"),"break;";case"continue":return this.p++,this.expect(";"),"continue;";case"switch":{this.p++,this.expect("(");let e=this.expr();this.expect(")"),this.expect("{"),this.scopes.push(new Map);let r=`switch(${e.code}){`;for(;!this.isOp("}");)if(this.tok.t==="id"&&this.tok.v==="case"){this.p++;let i=this.ternary();this.expect(":"),r+=`case ${i.code}:`}else this.tok.t==="id"&&this.tok.v==="default"?(this.p++,this.expect(":"),r+="default:"):r+=this.statement();return this.p++,this.scopes.pop(),r+"}"}case"goto":this.err("goto is not supported")}if(this.atType()){let e=this.parseType();return this.varDecl(e,!1)}}let t=this.expr();return this.expect(";"),t.code+";"}scoped(F){this.scopes.push(new Map);let t=F();return this.scopes.pop(),t}expr(){let F=this.assign();for(;this.isOp(",")&&this._commaOk;){this.p++;let t=this.assign();F={code:`(${F.code},${t.code})`,type:t.type}}return F}lvalueInfo(F){return F.lv||null}assign(){let F=this.ternary();if(this.tok.t==="op"&&["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="].includes(this.tok.v)){let t=this.toks[this.p++].v;F.lv||this.err("Left side of assignment is not a variable");let e=this.assign(),r=F.type;if(t==="=")return r==="String"?{code:`(${F.code}=${e.type==="String"||e.type==="cstr"?e.code:`rt.str(${e.code},'${e.type}')`})`,type:r}:{code:`(${F.code}=${D0(e.code,e.type,r)})`,type:r};let i=this.binop(t.slice(0,-1),F,e);return r==="String"?{code:`(${F.code}=${i.code})`,type:r}:{code:`(${F.code}=${D0(i.code,i.type,r)})`,type:r}}return F}ternary(){let F=this.binary(0);if(this.eat("?")){let t=this.assign();this.expect(":");let e=this.assign(),r=t.type==="float"||e.type==="float"?"float":t.type;return{code:`(${F.code}?${t.code}:${e.code})`,type:r}}return F}binary(F){let t={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},e=this.unary();for(;;){let r=this.tok;if(r.t!=="op"||!(r.v in t)||t[r.v]<F)break;let i=t[r.v];this.p++;let E=this.binary(i+1);e=this.binop(r.v,e,E)}return e}binop(F,t,e){let r=s=>s.type==="String"||s.type==="cstr";if(F==="&&")return{code:`((${t.code})&&(${e.code})?1:0)`,type:"bool"};if(F==="||")return{code:`((${t.code})||(${e.code})?1:0)`,type:"bool"};if(["==","!=","<",">","<=",">="].includes(F)){let s=F==="=="?"===":F==="!="?"!==":F;return{code:`((${t.code})${s}(${e.code})?1:0)`,type:"bool"}}if(F==="+"&&(r(t)||r(e))){let s=o=>r(o)?o.code:`rt.str(${o.code},'${o.type}')`;return{code:`(${s(t)}+${s(e)})`,type:"String"}}if((r(t)||r(e))&&this.err(`Operator ${F} cannot be used on strings`),t.type==="float"||e.type==="float")return["%","&","|","^","<<",">>"].includes(F)&&this.err(`Operator ${F} needs integer operands`),{code:`(${t.code}${F}${e.code})`,type:"float"};let E=N0(t.type,e.type);switch(F){case"/":return{code:`rt.idiv(${t.code},${e.code})`,type:E};case"%":return{code:`rt.imod(${t.code},${e.code})`,type:E};case"*":return{code:Z(E,`rt.mul(${t.code},${e.code})`),type:E};case"+":case"-":return{code:Z(E,`(${t.code}${F}${e.code})`),type:E};case"<<":return{code:Z(t.type==="byte"||t.type==="char"||t.type==="bool"?"int":t.type,`(${t.code}<<${e.code})`),type:t.type==="byte"||t.type==="char"||t.type==="bool"?"int":t.type};case">>":return{code:`(${t.code}>>${e.code})`,type:t.type};default:return{code:Z(E,`(${t.code}${F}${e.code})`),type:E}}}unary(){let F=this.tok;if(F.t==="op"){if(F.v==="!")return this.p++,{code:`(${this.unary().code}?0:1)`,type:"bool"};if(F.v==="-"){this.p++;let t=this.unary();return{code:`(-${t.code})`,type:t.type==="byte"||t.type==="bool"||t.type==="char"?"int":t.type}}if(F.v==="+")return this.p++,this.unary();if(F.v==="~"){this.p++;let t=this.unary(),e=N0(t.type,"int");return{code:Z(e,`(~${t.code})`),type:e}}if(F.v==="++"||F.v==="--"){this.p++;let t=this.unary();return t.lv||this.err("++/-- needs a variable"),{code:`(${t.code}=${Z(t.type,`${t.code}${F.v[0]}1`)})`,type:t.type}}if(F.v==="("&&this.castAhead()){this.p++;let t=this.parseType();this.expect(")");let e=this.unary();return{code:D0(e.code,e.type,t),type:t}}}return this.postfix()}castAhead(){let F=1;for(;this.peek(F).t==="id"&&$1.has(this.peek(F).v);)F++;let t=this.peek(F);if(!(t.t==="id"&&E1.has(t.v)))return!1;for(;this.peek(F).t==="id"&&E1.has(this.peek(F).v);)F++;return this.peek(F).t==="op"&&this.peek(F).v==="*"&&F++,this.peek(F).t==="op"&&this.peek(F).v===")"}postfix(){let F=this.primary();for(;;)if(this.isOp("[")){this.p++;let t=this.expr();this.expect("]"),F.arrOf||this.err("Only arrays can be indexed"),F={code:`${F.code}[rt.idx(${t.code},${F.len})]`,type:F.arrOf,lv:!0}}else if(this.isOp("++")||this.isOp("--")){let t=this.toks[this.p++].v;F.lv||this.err("++/-- needs a variable");let e=this.temp();F={code:`(${e}=${F.code},${F.code}=${Z(F.type,`${e}${t[0]}1`)},${e})`,type:F.type}}else if(this.isOp(".")){this.p++;let t=this.ident();F=this.method(F,t)}else break;return F}args(){this.expect("(");let F=[];if(!this.isOp(")"))do F.push(this.assign());while(this.eat(","));return this.expect(")"),F}method(F,t){if(F.serial){let e=this.args(),r=(i,E="void")=>({code:`rt.${i}`,type:E});switch(t){case"begin":case"end":case"flush":case"setTimeout":return{code:"0",type:"void"};case"print":case"println":{let i=t==="println";if(e.length===0)return r(`serialPrint('',0,${i})`);let E=e[0],s=p9(E.type)?E.type==="char"?"c":"i":E.type==="float"?"f":"s",o=e[1]?e[1].code:s==="f"?2:10;return r(`serialPrint(${E.code},'${s}',${i},${o})`)}case"write":return r(`serialPrint(${e[0].code},'c',false,10)`);case"available":return r("serialAvailable()","int");case"read":return r("serialRead()","int");case"peek":return r("serialPeek()","int");case"parseInt":return r("serialParseInt()","long");case"parseFloat":return r("serialParseFloat()","float");case"readString":return r("serialReadString()","String");case"readStringUntil":return r(`serialReadUntil(${e[0].code})`,"String");default:this.err(`Serial.${t}() is not supported`)}}if(F.type==="LiquidCrystal"){let e=this.args();return["begin","clear","home","setCursor","print","println","write","display","noDisplay","cursor","noCursor","blink","noBlink","scrollDisplayLeft","scrollDisplayRight","createChar","leftToRight","rightToLeft"].includes(t)||this.err(`lcd.${t}() is not supported`),t==="print"||t==="println"?{code:`${F.code}.print(${e.length?`rt.str(${e[0].code},'${e[0].type}')`:"''"})`,type:"void"}:{code:`${F.code}.${t}(${e.map(i=>i.code).join(",")})`,type:"void"}}if(F.type==="Adafruit_NeoPixel"){let e=this.args();["begin","show","clear","setPixelColor","setBrightness","fill","numPixels","Color","getPixelColor","updateLength","setPin","canShow","rainbow","ColorHSV","gamma32","getBrightness"].includes(t)||this.err(`strip.${t}() is not supported`);let i=["numPixels","Color","getPixelColor","ColorHSV","gamma32","getBrightness"].includes(t)?"ulong":t==="canShow"?"bool":"void";return{code:`${F.code}.${t}(${e.map(E=>E.code).join(",")})`,type:i}}if(F.type==="DHT"){let e=this.args();return["begin","readTemperature","readHumidity","computeHeatIndex","convertCtoF","convertFtoC"].includes(t)||this.err(`dht.${t}() is not supported`),{code:`${F.code}.${t}(${e.map(i=>i.code).join(",")})`,type:t==="begin"?"void":"float"}}if(F.type==="Wire"){let e=this.args();return["begin","setClock","beginTransmission","write","endTransmission","requestFrom","available","read"].includes(t)||this.err(`Wire.${t}() is not supported`),["begin","setClock"].includes(t)||this.err(`Wire.${t}() is not supported in sketch mode (raw I2C). Use the Adafruit_SSD1306 library calls, or run a compiled hex in AVR mode.`),{code:"0",type:"void"}}if(F.type==="Stepper"){let e=this.args();return["setSpeed","step"].includes(t)||this.err(`stepper.${t}() is not supported`),{code:t==="step"?`(await ${F.code}.step(${e.map(r=>r.code).join(",")}))`:`${F.code}.${t}(${e.map(r=>r.code).join(",")})`,type:"void"}}if(F.type==="Adafruit_SSD1306"){let e=this.args();if(["begin","clearDisplay","display","setTextSize","setTextColor","setCursor","print","println","write","drawPixel","drawLine","drawFastHLine","drawFastVLine","drawRect","fillRect","drawCircle","fillCircle","drawTriangle","fillTriangle","fillScreen","invertDisplay","dim","width","height","setTextWrap","cp437","getCursorX","getCursorY","setRotation","ssd1306_command"].includes(t)||this.err(`display.${t}() is not supported`),t==="print"||t==="println"){let E="''";if(e.length){let s=e[0];e.length>1&&s.type==="float"?E=`Number(${s.code}).toFixed(${e[1].code})`:e.length>1&&s.type!=="String"&&s.type!=="cstr"&&s.type!=="char"?E=`((${s.code})>>>0).toString(${e[1].code}).toUpperCase()`:E=`rt.str(${s.code},'${s.type}')`}return{code:`${F.code}.${t}(${E})`,type:"void"}}let i=["width","height","getCursorX","getCursorY"].includes(t)?"int":t==="begin"?"bool":"void";return{code:`${F.code}.${t}(${e.map(E=>E.code).join(",")})`,type:i}}if(F.type==="Servo"){let e=this.args();return["attach","detach","write","writeMicroseconds","read","attached"].includes(t)||this.err(`Servo.${t}() is not supported`),{code:`${F.code}.${t}(${e.map(i=>i.code).join(",")})`,type:t==="read"?"int":t==="attached"?"bool":"void"}}if(F.type==="String"||F.type==="cstr"){let e=this.args(),r=F.code,i=e.map(E=>E.code).join(",");switch(t){case"length":return{code:`${r}.length`,type:"int"};case"charAt":return{code:`rt.charAt(${r},${i})`,type:"char"};case"substring":return{code:`${r}.substring(${i})`,type:"String"};case"indexOf":return{code:`${r}.indexOf(${e[0].type==="char"?`String.fromCharCode(${e[0].code})`:e[0].code})`,type:"int"};case"toInt":return{code:`(parseInt(${r})||0)`,type:"long"};case"toFloat":return{code:`(parseFloat(${r})||0)`,type:"float"};case"equals":return{code:`(${r}===${i}?1:0)`,type:"bool"};case"startsWith":return{code:`(${r}.startsWith(${i})?1:0)`,type:"bool"};case"endsWith":return{code:`(${r}.endsWith(${i})?1:0)`,type:"bool"};case"trim":if(F.lv)return{code:`(${r}=${r}.trim())`,type:"void"};break;case"toUpperCase":if(F.lv)return{code:`(${r}=${r}.toUpperCase())`,type:"void"};break;case"toLowerCase":if(F.lv)return{code:`(${r}=${r}.toLowerCase())`,type:"void"};break;case"concat":if(F.lv)return{code:`(${r}+=rt.str(${i},'${e[0].type}'))`,type:"void"};break;case"isEmpty":return{code:`(${r}.length===0?1:0)`,type:"bool"}}this.err(`String.${t}() is not supported`)}this.err(`Unknown method .${t}()`)}primary(){let F=this.tok;if(F.t==="num"){if(this.p++,F.float)return{code:String(F.v),type:"float"};let t=F.ulong?"ulong":F.long||F.v>32767?F.unsigned||F.v>2147483647?"ulong":"long":F.unsigned?"uint":"int";return{code:String(F.v),type:t}}if(F.t==="chr")return this.p++,{code:String(F.v),type:"char"};if(F.t==="str")return this.p++,{code:JSON.stringify(F.v),type:"cstr"};if(F.t==="op"&&F.v==="("){this.p++;let t=this._commaOk;this._commaOk=!0;let e=this.expr();return this._commaOk=t,this.expect(")"),{code:`(${e.code})`,type:e.type,lv:!1}}if(F.t==="id"){let t=F.v;if(t==="Serial")return this.p++,{code:"rt",type:"Serial",serial:!0};if(t==="Wire"&&this.peek().v===".")return this.p++,{code:"rt.wire",type:"Wire"};if(t==="sizeof"){this.p++,this.expect("(");let r;if(this.atType()){let i=this.parseType();r=s1[i]||2}else{let i=this.ident(),E=this.lookup(i);this.eat("[")?(this.expr(),this.expect("]"),r=s1[E&&E.arr]||2):E&&E.arr?r=`(${E.len})*${s1[E.arr]||2}`:r=s1[E]||2}return this.expect(")"),{code:`(${r})`,type:"uint"}}if(this.atType()&&this.peek().t==="op"&&this.peek().v==="("){let r=this.parseType(),i=this.args();return{code:D0(i[0].code,i[0].type,r),type:r}}let e=this.lookup(t);if(e!==void 0)return this.p++,e&&e.arr?{code:"v_"+t,type:"ptr",arrOf:e.arr,len:e.len,lv:!1}:{code:"v_"+t,type:e,lv:!0};if(this.peek().t==="op"&&this.peek().v==="("){this.p++;let r=this.args();if(this.funcs.has(t)){let o=this.funcs.get(t),C=r.map((l,a)=>{let B=o.params&&o.params[a];return B==="String"&&l.type!=="String"&&l.type!=="cstr"?`rt.str(${l.code},'${l.type}')`:B?D0(l.code,l.type,B):l.code});return{code:`(await u_${t}(${C.join(",")}))`,type:o.ret}}let i=mF[t];i||this.err(`Unknown function '${t}'. It may not be supported by the simulator's sketch mode.`,F);let E=i[0],s=r.map(o=>o.type);return E==="same"?E=s[0]==="float"?"float":N0(s[0],"int"):(E==="same2"||E==="same3")&&(E=s.includes("float")?"float":N0(s[0],s[1])),{code:i[1](r.map(o=>o.code).join(",")),type:E}}if(t in _0)return this.p++,{code:String(_0[t]),type:yF.has(t)?"float":t==="true"||t==="false"?"bool":"int"};this.err(`'${t}' was not declared in this scope`,F)}this.err(`Unexpected '${F.v||"end of file"}'`)}};_0.true=1;_0.false=0;function f9(n){return new U1(n).compile()}var o1=class{constructor(F,t){this.io=F,this.onSerial=t||(()=>{}),this.now=0,this.sleepers=[],this.inbuf=[],this.ops=0,this.seed=12345,this.running=!1;let e=this;this.LiquidCrystal=class{constructor(r,i,E,s,o,C){this.p=[r,i,E,s,o,C],this.cols=16,this.rows=2,this.col=0,this.row=0,this.ctl=4,this.mode=2,this.ready=!1}_w(r,i){e.io.pinMode(r,1),e.io.digitalWrite(r,i)}_nib(r,i){let[E,s,o,C,l,a]=this.p;this._w(E,r),this._w(o,i&1),this._w(C,i>>1&1),this._w(l,i>>2&1),this._w(a,i>>3&1),this._w(s,1),this._w(s,0)}_send(r,i){this._nib(r,i>>4),this._nib(r,i&15)}begin(r,i){this.cols=r,this.rows=i,this._nib(0,3),this._nib(0,3),this._nib(0,3),this._nib(0,2),this._send(0,32|(i>1?8:0)),this.ctl=4,this._send(0,8|this.ctl),this.mode=2,this._send(0,4|this.mode),this.clear(),this.ready=!0}clear(){this._send(0,1),this.col=0,this.row=0}home(){this._send(0,2),this.col=0,this.row=0}setCursor(r,i){this.col=r,this.row=i,this._send(0,128|(i?64:0)+r)}print(r){for(let i of String(r))this._send(1,i.charCodeAt(0)&255)}write(r){this._send(1,r&255)}display(){this.ctl|=4,this._send(0,8|this.ctl)}noDisplay(){this.ctl&=-5,this._send(0,8|this.ctl)}cursor(){this.ctl|=2,this._send(0,8|this.ctl)}noCursor(){this.ctl&=-3,this._send(0,8|this.ctl)}blink(){this.ctl|=1,this._send(0,8|this.ctl)}noBlink(){this.ctl&=-2,this._send(0,8|this.ctl)}scrollDisplayLeft(){this._send(0,24)}scrollDisplayRight(){this._send(0,28)}leftToRight(){this.mode|=2,this._send(0,4|this.mode)}rightToLeft(){this.mode&=-3,this._send(0,4|this.mode)}createChar(r,i){this._send(0,64|(r&7)<<3);for(let E=0;E<8;E++)this._send(1,i[E]||0);this._send(0,128)}},this.Adafruit_NeoPixel=class{constructor(r,i){this.n=r|0,this.pin=i,this.px=new Array(this.n).fill(0),this.br=255}begin(){e.io.pinMode(this.pin,1)}Color(r,i,E){return((r&255)<<16|(i&255)<<8|E&255)>>>0}ColorHSV(r,i=255,E=255){r=(r&65535)/65536*6;let s=Math.floor(r),o=r-s,C=i/255,l=E/255,a=l*(1-C),B=l*(1-C*o),A=l*(1-C*(1-o)),[f,T,v]=[[l,A,a],[B,l,a],[a,l,A],[a,B,l],[A,a,l],[l,a,B]][s%6];return this.Color(Math.round(f*255),Math.round(T*255),Math.round(v*255))}gamma32(r){let i=E=>Math.round(255*Math.pow(E/255,2.6));return this.Color(i(r>>16&255),i(r>>8&255),i(r&255))}setPixelColor(r,i,E,s){r<0||r>=this.n||(this.px[r]=E===void 0?i>>>0&16777215:this.Color(i,E,s))}getPixelColor(r){return r>=0&&r<this.n?this.px[r]:0}fill(r=0,i=0,E=0){let s=E?Math.min(this.n,i+E):this.n;for(let o=Math.max(0,i);o<s;o++)this.px[o]=r>>>0}rainbow(r=0,i=1,E=255,s=255){for(let o=0;o<this.n;o++)this.px[o]=this.ColorHSV(r+Math.round(65536*i*o/this.n),E,s)}clear(){this.px.fill(0)}setBrightness(r){this.br=r&255}getBrightness(){return this.br}updateLength(r){this.n=r|0,this.px=new Array(this.n).fill(0)}setPin(r){this.pin=r,e.io.pinMode(r,1)}canShow(){return 1}numPixels(){return this.n}show(){let r=i=>this.br===255?i:i*(this.br+1)>>8;e.io.neoShow(this.pin,this.px.map(i=>[r(i>>16&255),r(i>>8&255),r(i&255)]))}},this.DHT=class{constructor(r){this.pin=r}begin(){e.io.pinMode(this.pin,2)}_r(){return e.io.dhtRead(this.pin)}readTemperature(r){let i=this._r();return i?r?i.temp*1.8+32:i.temp:NaN}readHumidity(){let r=this._r();return r?r.hum:NaN}convertCtoF(r){return r*1.8+32}convertFtoC(r){return(r-32)*.55555}computeHeatIndex(r,i,E){E||(r=this.convertCtoF(r));let s=.5*(r+61+(r-68)*1.2+i*.094);return s>79&&(s=-42.379+2.04901523*r+10.14333127*i-.22475541*r*i-.00683783*r*r-.05481717*i*i+.00122874*r*r*i+85282e-8*r*i*i-199e-8*r*r*i*i),E?s:this.convertFtoC(s)}},this.wire={},this.Stepper=class{constructor(r,i,E,s,o){this.steps=r||200,this.p=[i,E,s,o],this.n=0,this.rpm=10;for(let C of this.p)e.io.pinMode(C,1)}setSpeed(r){this.rpm=Math.max(.01,+r||.01)}_out(r){let i=[[1,0,1,0],[0,1,1,0],[0,1,0,1],[1,0,0,1]][r&3];this.p.forEach((E,s)=>e.io.digitalWrite(E,i[s]))}async step(r){let i=r<0?-1:1,E=6e4/this.steps/this.rpm;for(let s=Math.abs(r|0);s>0;s--)this.n=(this.n+i+4e6)%4,this._out(this.n),await e.delay(E)}},this.Adafruit_SSD1306=class{constructor(r,i){this.w=r|0||128,this.h=i|0||64,this.buf=new Uint8Array(this.w*this.h),this.cx=0,this.cy=0,this.ts=1,this.fg=1,this.bg=0,this.wrap=!0,this.inv=!1,this.rot=0}begin(){return e.io.oledInit(this),1}ssd1306_command(){}width(){return this.rot&1?this.h:this.w}height(){return this.rot&1?this.w:this.h}setRotation(r){this.rot=r&3}clearDisplay(){this.buf.fill(0)}fillScreen(r){this.buf.fill(r?1:0)}display(){e.io.oledShow(this)}invertDisplay(r){this.inv=!!r,e.io.oledInvert(this,!!r)}dim(){}setTextSize(r){this.ts=Math.max(1,r|0)}setTextColor(r,i){this.fg=r,this.bg=i===void 0?r:i,this.opaque=i!==void 0&&i!==r}setTextWrap(r){this.wrap=!!r}cp437(){}setCursor(r,i){this.cx=r|0,this.cy=i|0}getCursorX(){return this.cx}getCursorY(){return this.cy}drawPixel(r,i,E){if(r|=0,i|=0,this.rot===1){let o=r;r=this.w-1-i,i=o}else if(this.rot===2)r=this.w-1-r,i=this.h-1-i;else if(this.rot===3){let o=r;r=i,i=this.h-1-o}if(r<0||i<0||r>=this.w||i>=this.h)return;let s=i*this.w+r;this.buf[s]=E===2?this.buf[s]^1:E?1:0}drawFastHLine(r,i,E,s){for(let o=0;o<E;o++)this.drawPixel(r+o,i,s)}drawFastVLine(r,i,E,s){for(let o=0;o<E;o++)this.drawPixel(r,i+o,s)}drawLine(r,i,E,s,o){let C=Math.abs(E-r),l=-Math.abs(s-i),a=r<E?1:-1,B=i<s?1:-1,A=C+l;for(let f=0;f<4096&&(this.drawPixel(r,i,o),!(r===E&&i===s));f++){let T=2*A;T>=l&&(A+=l,r+=a),T<=C&&(A+=C,i+=B)}}drawRect(r,i,E,s,o){this.drawFastHLine(r,i,E,o),this.drawFastHLine(r,i+s-1,E,o),this.drawFastVLine(r,i,s,o),this.drawFastVLine(r+E-1,i,s,o)}fillRect(r,i,E,s,o){for(let C=0;C<s;C++)this.drawFastHLine(r,i+C,E,o)}drawCircle(r,i,E,s){let o=E,C=0,l=1-E;for(;o>=C;){for(let[a,B]of[[o,C],[C,o],[-C,o],[-o,C],[-o,-C],[-C,-o],[C,-o],[o,-C]])this.drawPixel(r+a,i+B,s);C++,l<0?l+=2*C+1:(o--,l+=2*(C-o)+1)}}fillCircle(r,i,E,s){for(let o=-E;o<=E;o++){let C=Math.floor(Math.sqrt(E*E-o*o)+.5);this.drawFastHLine(r-C,i+o,2*C+1,s)}}drawTriangle(r,i,E,s,o,C,l){this.drawLine(r,i,E,s,l),this.drawLine(E,s,o,C,l),this.drawLine(o,C,r,i,l)}fillTriangle(r,i,E,s,o,C,l){let a=Math.min(i,s,C),B=Math.max(i,s,C);for(let A=a;A<=B;A++){let f=[];for(let[T,v,d,u]of[[r,i,E,s],[E,s,o,C],[o,C,r,i]])(v<=A&&u>A||u<=A&&v>A)&&f.push(T+(A-v)*(d-T)/(u-v));if(f.length>=2){let T=Math.floor(Math.min(...f)+.5),v=Math.floor(Math.max(...f)+.5);this.drawFastHLine(T,A,v-T+1,l)}}}_ch(r){let i=this.width();if(r===10){this.cx=0,this.cy+=8*this.ts;return}if(r===13)return;this.wrap&&this.cx+6*this.ts>i&&(this.cx=0,this.cy+=8*this.ts);let E=h9.slice((r&255)*5,(r&255)*5+5),s=this.ts;for(let o=0;o<6;o++){let C=o<5?E[o]:0;for(let l=0;l<8;l++){let a=C>>l&1,B=a?this.fg:this.opaque?this.bg:-1;B<0||(s===1?this.drawPixel(this.cx+o,this.cy+l,B):this.fillRect(this.cx+o*s,this.cy+l*s,s,s,B))}}this.cx+=6*s}write(r){this._ch(r&255)}print(r){for(let i of String(r))this._ch(i.charCodeAt(0))}println(r=""){this.print(r),this._ch(10)}},this.Servo=class{constructor(){this.pin=-1,this.angle=90}attach(r){this.pin=r,e.io.servoPulse(r,this.us())}detach(){e.io.servoPulse(this.pin,0),this.pin=-1}write(r){this.angle=Math.min(180,Math.max(0,r)),this.pin>=0&&e.io.servoPulse(this.pin,this.us())}writeMicroseconds(r){this.angle=Math.min(180,Math.max(0,(r-544)*180/1856)),this.pin>=0&&e.io.servoPulse(this.pin,r)}read(){return Math.round(this.angle)}attached(){return this.pin>=0?1:0}us(){return Math.round(544+1856*this.angle/180)}}}millis(){return Math.floor(this.now)>>>0}async pulseIn(F,t,e=1e6){return await this.io.pulseIn(F,t?1:0,e)||0}micros(){return Math.floor(this.now*1e3)>>>0}delay(F){return F=Math.max(0,+F||0),new Promise(t=>{this.sleepers.push({at:this.now+F,res:t})})}busy(){return this.delay(2)}schedule(F,t){this.sleepers.push({at:this.now+F,res:t,cb:!0})}async advance(F){await E0();let t=this.now+F;for(;;){let e=-1;for(let i=0;i<this.sleepers.length;i++)this.sleepers[i].at<=t&&(e<0||this.sleepers[i].at<this.sleepers[e].at)&&(e=i);if(e<0)break;let r=this.sleepers.splice(e,1)[0];this.now=Math.max(this.now,r.at),this.onTime&&this.onTime(this.now),r.res(),r.cb||await E0()}this.now=t,this.onTime&&this.onTime(this.now)}pinMode(F,t){this.io.pinMode(F,t)}digitalWrite(F,t){this.io.digitalWrite(F,t?1:0)}digitalRead(F){return this.io.digitalRead(F)?1:0}analogRead(F){return this.io.analogRead(F>=14?F:F+14)}analogWrite(F,t){this.io.analogWrite(F,Math.min(255,Math.max(0,t)))}tone(F,t,e){if(this.io.tone(F,t),e){let r=this.toneTok=(this.toneTok||0)+1;this.schedule(e,()=>{this.toneTok===r&&this.io.noTone(F)})}}shiftOut(F,t,e,r){for(let i=0;i<8;i++)this.digitalWrite(F,e?r>>7-i&1:r>>i&1),this.digitalWrite(t,1),this.digitalWrite(t,0)}shiftIn(F,t,e){let r=0;for(let i=0;i<8;i++){this.digitalWrite(t,1);let E=this.digitalRead(F);this.digitalWrite(t,0),r|=e?E<<7-i:E<<i}return r}noTone(F){this.toneTok=(this.toneTok||0)+1,this.io.noTone(F)}idiv(F,t){return t===0?0:Math.trunc(F/t)}imod(F,t){return t===0?0:F%t}mul(F,t){let e=F*t;return Math.abs(e)<2**52?e:Math.imul(F,t)}map(F,t,e,r,i){return e===t?r:(F-t)*(i-r)/(e-t)+r}constrain(F,t,e){return F<t?t:F>e?e:F}bitRead(F,t){return F>>t&1}randomSeed(F){this.seed=F>>>0||1}rand(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}random(F,t){return t===void 0&&(t=F,F=0),t<=F?F:F+Math.floor(this.rand()*(t-F))}idx(F,t){if(F<0||F>=t)throw new Error(`Array index ${F} is out of range (size ${t})`);return F}arr(F,t,e){let r=new Array(F).fill(t);return e.forEach((i,E)=>{r[E]=i}),r}charAt(F,t){return t>=0&&t<F.length?F.charCodeAt(t):0}str(F,t){return typeof F=="string"?F:t==="char"?String.fromCharCode(F):t==="float"?Number(F).toFixed(2):String(F)}serialPrint(F,t,e,r){let i;t==="c"?i=typeof F=="string"?F:String.fromCharCode(F):t==="f"?i=Number(F).toFixed(r):t==="i"?(i=r===10?String(F):(F>>>0).toString(r).toUpperCase(),r!==10&&F<0&&(i=(F>>>0).toString(r).toUpperCase())):i=String(F),this.onSerial(i+(e?`\r
`:""))}pushSerialIn(F){for(let t of F)this.inbuf.push(t.charCodeAt(0))}serialAvailable(){return this.inbuf.length}serialRead(){return this.inbuf.length?this.inbuf.shift():-1}serialPeek(){return this.inbuf.length?this.inbuf[0]:-1}serialParseInt(){for(;this.inbuf.length&&!/[-0-9]/.test(String.fromCharCode(this.inbuf[0]));)this.inbuf.shift();let F="";for(;this.inbuf.length&&/[-0-9]/.test(String.fromCharCode(this.inbuf[0]));)F+=String.fromCharCode(this.inbuf.shift());return parseInt(F,10)||0}serialParseFloat(){for(;this.inbuf.length&&!/[-0-9.]/.test(String.fromCharCode(this.inbuf[0]));)this.inbuf.shift();let F="";for(;this.inbuf.length&&/[-0-9.]/.test(String.fromCharCode(this.inbuf[0]));)F+=String.fromCharCode(this.inbuf.shift());return parseFloat(F)||0}serialReadString(){let F="";for(;this.inbuf.length;)F+=String.fromCharCode(this.inbuf.shift());return F}serialReadUntil(F){let t="";for(;this.inbuf.length;){let e=this.inbuf.shift();if(e===F)break;t+=String.fromCharCode(e)}return t}load(F){let t=Object.getPrototypeOf(async function(){}).constructor;return this.program=new t("rt",F)(this),this.program}async start(){this.running=!0,this.error=null;try{let F=await this.program;for(await F.setup();this.running;){let t=this.now;await F.loop(),this.now===t&&await this.delay(.1)}}catch(F){if(F&&F.stopped)return;this.error=F,this.running=!1,this.onSerial(`\r
[runtime error] ${F&&F.message?F.message:F}\r
`)}}stop(){this.running=!1,this.sleepers=[]}};function E0(){return typeof setImmediate!="undefined"?new Promise(n=>setImmediate(n)):typeof MessageChannel!="undefined"?new Promise(n=>{E0.ch||(E0.ch=new MessageChannel,E0.q=[],E0.ch.port1.onmessage=()=>{let F=E0.q.shift();F&&F()}),E0.q.push(n),E0.ch.port2.postMessage(0)}):new Promise(n=>typeof setImmediate!="undefined"?setImmediate(n):setTimeout(n,0))}function O1(n,F){let t=n.dataView.getUint16(93,!0);n.data[t]=n.pc&255,n.data[t-1]=n.pc>>8&255,n.pc22Bits&&(n.data[t-2]=n.pc>>16&255),n.dataView.setUint16(93,t-(n.pc22Bits?3:2),!0),n.data[95]&=127,n.cycles+=2,n.pc=F}var bF=256,wF=128,W0=class{constructor(F,t=8192){this.progMem=F,this.sramBytes=t,this.data=new Uint8Array(this.sramBytes+bF),this.data16=new Uint16Array(this.data.buffer),this.dataView=new DataView(this.data.buffer),this.progBytes=new Uint8Array(this.progMem.buffer),this.readHooks=[],this.writeHooks=[],this.pendingInterrupts=new Array(wF),this.nextClockEvent=null,this.clockEventPool=[],this.pc22Bits=this.progBytes.length>131072,this.gpioPorts=new Set,this.gpioByPort=[],this.onWatchdogReset=()=>{},this.pc=0,this.cycles=0,this.nextInterrupt=-1,this.maxInterrupt=0,this.reset()}reset(){this.SP=this.data.length-1,this.pc=0,this.pendingInterrupts.fill(null),this.nextInterrupt=-1,this.nextClockEvent=null}readData(F){return F>=32&&this.readHooks[F]?this.readHooks[F](F):this.data[F]}writeData(F,t,e=255){let r=this.writeHooks[F];r&&r(t,this.data[F],F,e)||(this.data[F]=t)}get SP(){return this.dataView.getUint16(93,!0)}set SP(F){this.dataView.setUint16(93,F,!0)}get SREG(){return this.data[95]}get interruptsEnabled(){return!!(this.SREG&128)}setInterruptFlag(F){let{flagRegister:t,flagMask:e,enableRegister:r,enableMask:i}=F;F.inverseFlag?this.data[t]&=~e:this.data[t]|=e,this.data[r]&i&&this.queueInterrupt(F)}updateInterruptEnable(F,t){let{enableMask:e,flagRegister:r,flagMask:i,inverseFlag:E}=F;if(t&e){let s=this.data[r]&i;(E?!s:s)&&this.queueInterrupt(F)}else this.clearInterrupt(F,!1)}queueInterrupt(F){let{address:t}=F;this.pendingInterrupts[t]=F,(this.nextInterrupt===-1||this.nextInterrupt>t)&&(this.nextInterrupt=t),t>this.maxInterrupt&&(this.maxInterrupt=t)}clearInterrupt({address:F,flagRegister:t,flagMask:e},r=!0){r&&(this.data[t]&=~e);let{pendingInterrupts:i,maxInterrupt:E}=this;if(i[F]&&(i[F]=null,this.nextInterrupt===F)){this.nextInterrupt=-1;for(let s=F+1;s<=E;s++)if(i[s]){this.nextInterrupt=s;break}}}clearInterruptByFlag(F,t){let{flagRegister:e,flagMask:r}=F;t&r&&(this.data[e]&=~r,this.clearInterrupt(F))}addClockEvent(F,t){let{clockEventPool:e}=this;t=this.cycles+Math.max(1,t);let r=e.pop(),i=r!=null?r:{cycles:t,callback:F,next:null};i.cycles=t,i.callback=F;let{nextClockEvent:E}=this,s=null;for(;E&&E.cycles<t;)s=E,E=E.next;return s?(s.next=i,i.next=E):(this.nextClockEvent=i,i.next=E),F}updateClockEvent(F,t){return this.clearClockEvent(F)?(this.addClockEvent(F,t),!0):!1}clearClockEvent(F){let{nextClockEvent:t}=this;if(!t)return!1;let{clockEventPool:e}=this,r=null;for(;t;){if(t.callback===F)return r?r.next=t.next:this.nextClockEvent=t.next,e.length<10&&e.push(t),!0;r=t,t=t.next}return!1}tick(){let{nextClockEvent:F}=this;F&&F.cycles<=this.cycles&&(F.callback(),this.nextClockEvent=F.next,this.clockEventPool.length<10&&this.clockEventPool.push(F));let{nextInterrupt:t}=this;if(this.interruptsEnabled&&t>=0){let e=this.pendingInterrupts[t];O1(this,e.address),e.constant||this.clearInterrupt(e)}}};function V0(n){return(n&65039)===36864||(n&65039)===37376||(n&65038)===37902||(n&65038)===37900}function L1(n){let F=n.progMem[n.pc];if((F&64512)===7168){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=t+e+(n.data[95]&1),i=r&255;n.data[(F&496)>>4]=i;let E=n.data[95]&192;E|=i?0:2,E|=128&i?4:0,E|=(i^e)&(t^i)&128?8:0,E|=E>>2&1^E>>3&1?16:0,E|=r&256?1:0,E|=1&(t&e|e&~i|~i&t)?32:0,n.data[95]=E}else if((F&64512)===3072){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=t+e&255;n.data[(F&496)>>4]=r;let i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=(r^e)&(r^t)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=t+e&256?1:0,i|=1&(t&e|e&~r|~r&t)?32:0,n.data[95]=i}else if((F&65280)===38400){let t=2*((F&48)>>4)+24,e=n.dataView.getUint16(t,!0),r=e+(F&15|(F&192)>>2)&65535;n.dataView.setUint16(t,r,!0);let i=n.data[95]&224;i|=r?0:2,i|=32768&r?4:0,i|=~e&r&32768?8:0,i|=i>>2&1^i>>3&1?16:0,i|=~r&e&32768?1:0,n.data[95]=i,n.cycles++}else if((F&64512)===8192){let t=n.data[(F&496)>>4]&n.data[F&15|(F&512)>>5];n.data[(F&496)>>4]=t;let e=n.data[95]&225;e|=t?0:2,e|=128&t?4:0,e|=e>>2&1^e>>3&1?16:0,n.data[95]=e}else if((F&61440)===28672){let t=n.data[((F&240)>>4)+16]&(F&15|(F&3840)>>4);n.data[((F&240)>>4)+16]=t;let e=n.data[95]&225;e|=t?0:2,e|=128&t?4:0,e|=e>>2&1^e>>3&1?16:0,n.data[95]=e}else if((F&65039)===37893){let t=n.data[(F&496)>>4],e=t>>>1|128&t;n.data[(F&496)>>4]=e;let r=n.data[95]&224;r|=e?0:2,r|=128&e?4:0,r|=t&1,r|=r>>2&1^r&1?8:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if((F&65423)===38024)n.data[95]&=~(1<<((F&112)>>4));else if((F&65032)===63488){let t=F&7,e=(F&496)>>4;n.data[e]=~(1<<t)&n.data[e]|(n.data[95]>>6&1)<<t}else if((F&64512)===62464)n.data[95]&1<<(F&7)||(n.pc=n.pc+(((F&504)>>3)-(F&512?64:0)),n.cycles++);else if((F&64512)===61440)n.data[95]&1<<(F&7)&&(n.pc=n.pc+(((F&504)>>3)-(F&512?64:0)),n.cycles++);else if((F&65423)===37896)n.data[95]|=1<<((F&112)>>4);else if((F&65032)===64e3){let t=n.data[(F&496)>>4],e=F&7;n.data[95]=n.data[95]&191|(t>>e&1?64:0)}else if((F&65038)===37902){let t=n.progMem[n.pc+1]|(F&1)<<16|(F&496)<<13,e=n.pc+2,r=n.dataView.getUint16(93,!0),{pc22Bits:i}=n;n.data[r]=255&e,n.data[r-1]=e>>8&255,i&&(n.data[r-2]=e>>16&255),n.dataView.setUint16(93,r-(i?3:2),!0),n.pc=t-1,n.cycles+=i?4:3}else if((F&65280)===38912){let t=F&248,e=F&7,r=n.readData((t>>3)+32),i=1<<e;n.writeData((t>>3)+32,r&~i,i)}else if((F&65039)===37888){let t=(F&496)>>4,e=255-n.data[t];n.data[t]=e;let r=n.data[95]&225|1;r|=e?0:2,r|=128&e?4:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if((F&64512)===5120){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=t-e,i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=(t^e)&(t^r)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=e>t?1:0,i|=1&(~t&e|e&r|r&~t)?32:0,n.data[95]=i}else if((F&64512)===1024){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=n.data[95],i=t-e-(r&1);r=r&192|(!i&&r>>1&1?2:0)|(e+(r&1)>t?1:0),r|=128&i?4:0,r|=(t^e)&(t^i)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=1&(~t&e|e&i|i&~t)?32:0,n.data[95]=r}else if((F&61440)===12288){let t=n.data[((F&240)>>4)+16],e=F&15|(F&3840)>>4,r=t-e,i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=(t^e)&(t^r)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=e>t?1:0,i|=1&(~t&e|e&r|r&~t)?32:0,n.data[95]=i}else if((F&64512)===4096){if(n.data[(F&496)>>4]===n.data[F&15|(F&512)>>5]){let t=n.progMem[n.pc+1],e=V0(t)?2:1;n.pc+=e,n.cycles+=e}}else if((F&65039)===37898){let t=n.data[(F&496)>>4],e=t-1;n.data[(F&496)>>4]=e;let r=n.data[95]&225;r|=e?0:2,r|=128&e?4:0,r|=t===128?8:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if(F===38169){let t=n.pc+1,e=n.dataView.getUint16(93,!0),r=n.data[92];n.data[e]=t&255,n.data[e-1]=t>>8&255,n.data[e-2]=t>>16&255,n.dataView.setUint16(93,e-3,!0),n.pc=(r<<16|n.dataView.getUint16(30,!0))-1,n.cycles+=3}else if(F===37913){let t=n.data[92];n.pc=(t<<16|n.dataView.getUint16(30,!0))-1,n.cycles++}else if(F===38360){let t=n.data[91];n.data[0]=n.progBytes[t<<16|n.dataView.getUint16(30,!0)],n.cycles+=2}else if((F&65039)===36870){let t=n.data[91];n.data[(F&496)>>4]=n.progBytes[t<<16|n.dataView.getUint16(30,!0)],n.cycles+=2}else if((F&65039)===36871){let t=n.data[91],e=n.dataView.getUint16(30,!0);n.data[(F&496)>>4]=n.progBytes[t<<16|e],n.dataView.setUint16(30,e+1,!0),e===65535&&(n.data[91]=(t+1)%(n.progBytes.length>>16)),n.cycles+=2}else if((F&64512)===9216){let t=n.data[(F&496)>>4]^n.data[F&15|(F&512)>>5];n.data[(F&496)>>4]=t;let e=n.data[95]&225;e|=t?0:2,e|=128&t?4:0,e|=e>>2&1^e>>3&1?16:0,n.data[95]=e}else if((F&65416)===776){let t=n.data[((F&112)>>4)+16],e=n.data[(F&7)+16],r=t*e<<1;n.dataView.setUint16(0,r,!0),n.data[95]=n.data[95]&252|(65535&r?0:2)|(t*e&32768?1:0),n.cycles++}else if((F&65416)===896){let t=n.dataView.getInt8(((F&112)>>4)+16),e=n.dataView.getInt8((F&7)+16),r=t*e<<1;n.dataView.setInt16(0,r,!0),n.data[95]=n.data[95]&252|(65535&r?0:2)|(t*e&32768?1:0),n.cycles++}else if((F&65416)===904){let t=n.dataView.getInt8(((F&112)>>4)+16),e=n.data[(F&7)+16],r=t*e<<1;n.dataView.setInt16(0,r,!0),n.data[95]=n.data[95]&252|(65535&r?2:0)|(t*e&32768?1:0),n.cycles++}else if(F===38153){let t=n.pc+1,e=n.dataView.getUint16(93,!0),{pc22Bits:r}=n;n.data[e]=t&255,n.data[e-1]=t>>8&255,r&&(n.data[e-2]=t>>16&255),n.dataView.setUint16(93,e-(r?3:2),!0),n.pc=n.dataView.getUint16(30,!0)-1,n.cycles+=r?3:2}else if(F===37897)n.pc=n.dataView.getUint16(30,!0)-1,n.cycles++;else if((F&63488)===45056){let t=n.readData((F&15|(F&1536)>>5)+32);n.data[(F&496)>>4]=t}else if((F&65039)===37891){let t=n.data[(F&496)>>4],e=t+1&255;n.data[(F&496)>>4]=e;let r=n.data[95]&225;r|=e?0:2,r|=128&e?4:0,r|=t===127?8:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if((F&65038)===37900)n.pc=(n.progMem[n.pc+1]|(F&1)<<16|(F&496)<<13)-1,n.cycles+=2;else if((F&65039)===37382){let t=(F&496)>>4,e=n.data[t],r=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),r&255-e),n.data[t]=r}else if((F&65039)===37381){let t=(F&496)>>4,e=n.data[t],r=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),r|e),n.data[t]=r}else if((F&65039)===37383){let t=n.data[(F&496)>>4],e=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),t^e),n.data[(F&496)>>4]=e}else if((F&61440)===57344)n.data[((F&240)>>4)+16]=F&15|(F&3840)>>4;else if((F&65039)===36864){n.cycles++;let t=n.readData(n.progMem[n.pc+1]);n.data[(F&496)>>4]=t,n.pc++}else if((F&65039)===36876)n.cycles++,n.data[(F&496)>>4]=n.readData(n.dataView.getUint16(26,!0));else if((F&65039)===36877){let t=n.dataView.getUint16(26,!0);n.cycles++,n.data[(F&496)>>4]=n.readData(t),n.dataView.setUint16(26,t+1,!0)}else if((F&65039)===36878){let t=n.dataView.getUint16(26,!0)-1;n.dataView.setUint16(26,t,!0),n.cycles++,n.data[(F&496)>>4]=n.readData(t)}else if((F&65039)===32776)n.cycles++,n.data[(F&496)>>4]=n.readData(n.dataView.getUint16(28,!0));else if((F&65039)===36873){let t=n.dataView.getUint16(28,!0);n.cycles++,n.data[(F&496)>>4]=n.readData(t),n.dataView.setUint16(28,t+1,!0)}else if((F&65039)===36874){let t=n.dataView.getUint16(28,!0)-1;n.dataView.setUint16(28,t,!0),n.cycles++,n.data[(F&496)>>4]=n.readData(t)}else if((F&53768)===32776&&F&7|(F&3072)>>7|(F&8192)>>8)n.cycles++,n.data[(F&496)>>4]=n.readData(n.dataView.getUint16(28,!0)+(F&7|(F&3072)>>7|(F&8192)>>8));else if((F&65039)===32768)n.cycles++,n.data[(F&496)>>4]=n.readData(n.dataView.getUint16(30,!0));else if((F&65039)===36865){let t=n.dataView.getUint16(30,!0);n.cycles++,n.data[(F&496)>>4]=n.readData(t),n.dataView.setUint16(30,t+1,!0)}else if((F&65039)===36866){let t=n.dataView.getUint16(30,!0)-1;n.dataView.setUint16(30,t,!0),n.cycles++,n.data[(F&496)>>4]=n.readData(t)}else if((F&53768)===32768&&F&7|(F&3072)>>7|(F&8192)>>8)n.cycles++,n.data[(F&496)>>4]=n.readData(n.dataView.getUint16(30,!0)+(F&7|(F&3072)>>7|(F&8192)>>8));else if(F===38344)n.data[0]=n.progBytes[n.dataView.getUint16(30,!0)],n.cycles+=2;else if((F&65039)===36868)n.data[(F&496)>>4]=n.progBytes[n.dataView.getUint16(30,!0)],n.cycles+=2;else if((F&65039)===36869){let t=n.dataView.getUint16(30,!0);n.data[(F&496)>>4]=n.progBytes[t],n.dataView.setUint16(30,t+1,!0),n.cycles+=2}else if((F&65039)===37894){let t=n.data[(F&496)>>4],e=t>>>1;n.data[(F&496)>>4]=e;let r=n.data[95]&224;r|=e?0:2,r|=t&1,r|=r>>2&1^r&1?8:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if((F&64512)===11264)n.data[(F&496)>>4]=n.data[F&15|(F&512)>>5];else if((F&65280)===256){let t=2*(F&15),e=2*((F&240)>>4);n.data[e]=n.data[t],n.data[e+1]=n.data[t+1]}else if((F&64512)===39936){let t=n.data[(F&496)>>4]*n.data[F&15|(F&512)>>5];n.dataView.setUint16(0,t,!0),n.data[95]=n.data[95]&252|(65535&t?0:2)|(32768&t?1:0),n.cycles++}else if((F&65280)===512){let t=n.dataView.getInt8(((F&240)>>4)+16)*n.dataView.getInt8((F&15)+16);n.dataView.setInt16(0,t,!0),n.data[95]=n.data[95]&252|(65535&t?0:2)|(32768&t?1:0),n.cycles++}else if((F&65416)===768){let t=n.dataView.getInt8(((F&112)>>4)+16)*n.data[(F&7)+16];n.dataView.setInt16(0,t,!0),n.data[95]=n.data[95]&252|(65535&t?0:2)|(32768&t?1:0),n.cycles++}else if((F&65039)===37889){let t=(F&496)>>4,e=n.data[t],r=0-e;n.data[t]=r;let i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=r===128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=r?1:0,i|=1&(r|e)?32:0,n.data[95]=i}else if(F!==0){if((F&64512)===10240){let t=n.data[(F&496)>>4]|n.data[F&15|(F&512)>>5];n.data[(F&496)>>4]=t;let e=n.data[95]&225;e|=t?0:2,e|=128&t?4:0,e|=e>>2&1^e>>3&1?16:0,n.data[95]=e}else if((F&61440)===24576){let t=n.data[((F&240)>>4)+16]|(F&15|(F&3840)>>4);n.data[((F&240)>>4)+16]=t;let e=n.data[95]&225;e|=t?0:2,e|=128&t?4:0,e|=e>>2&1^e>>3&1?16:0,n.data[95]=e}else if((F&63488)===47104)n.writeData((F&15|(F&1536)>>5)+32,n.data[(F&496)>>4]);else if((F&65039)===36879){let t=n.dataView.getUint16(93,!0)+1;n.dataView.setUint16(93,t,!0),n.data[(F&496)>>4]=n.data[t],n.cycles++}else if((F&65039)===37391){let t=n.dataView.getUint16(93,!0);n.data[t]=n.data[(F&496)>>4],n.dataView.setUint16(93,t-1,!0),n.cycles++}else if((F&61440)===53248){let t=(F&2047)-(F&2048?2048:0),e=n.pc+1,r=n.dataView.getUint16(93,!0),{pc22Bits:i}=n;n.data[r]=255&e,n.data[r-1]=e>>8&255,i&&(n.data[r-2]=e>>16&255),n.dataView.setUint16(93,r-(i?3:2),!0),n.pc+=t,n.cycles+=i?3:2}else if(F===38152){let{pc22Bits:t}=n,e=n.dataView.getUint16(93,!0)+(t?3:2);n.dataView.setUint16(93,e,!0),n.pc=(n.data[e-1]<<8)+n.data[e]-1,t&&(n.pc|=n.data[e-2]<<16),n.cycles+=t?4:3}else if(F===38168){let{pc22Bits:t}=n,e=n.dataView.getUint16(93,!0)+(t?3:2);n.dataView.setUint16(93,e,!0),n.pc=(n.data[e-1]<<8)+n.data[e]-1,t&&(n.pc|=n.data[e-2]<<16),n.cycles+=t?4:3,n.data[95]|=128}else if((F&61440)===49152)n.pc=n.pc+((F&2047)-(F&2048?2048:0)),n.cycles++;else if((F&65039)===37895){let t=n.data[(F&496)>>4],e=t>>>1|(n.data[95]&1)<<7;n.data[(F&496)>>4]=e;let r=n.data[95]&224;r|=e?0:2,r|=128&e?4:0,r|=1&t?1:0,r|=r>>2&1^r&1?8:0,r|=r>>2&1^r>>3&1?16:0,n.data[95]=r}else if((F&64512)===2048){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=n.data[95],i=t-e-(r&1);n.data[(F&496)>>4]=i,r=r&192|(!i&&r>>1&1?2:0)|(e+(r&1)>t?1:0),r|=128&i?4:0,r|=(t^e)&(t^i)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=1&(~t&e|e&i|i&~t)?32:0,n.data[95]=r}else if((F&61440)===16384){let t=n.data[((F&240)>>4)+16],e=F&15|(F&3840)>>4,r=n.data[95],i=t-e-(r&1);n.data[((F&240)>>4)+16]=i,r=r&192|(!i&&r>>1&1?2:0)|(e+(r&1)>t?1:0),r|=128&i?4:0,r|=(t^e)&(t^i)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=1&(~t&e|e&i|i&~t)?32:0,n.data[95]=r}else if((F&65280)===39424){let t=((F&248)>>3)+32,e=1<<(F&7);n.writeData(t,n.readData(t)|e,e),n.cycles++}else if((F&65280)===39168){if(!(n.readData(((F&248)>>3)+32)&1<<(F&7))){let e=n.progMem[n.pc+1],r=V0(e)?2:1;n.cycles+=r,n.pc+=r}}else if((F&65280)===39680){if(n.readData(((F&248)>>3)+32)&1<<(F&7)){let e=n.progMem[n.pc+1],r=V0(e)?2:1;n.cycles+=r,n.pc+=r}}else if((F&65280)===38656){let t=2*((F&48)>>4)+24,e=n.dataView.getUint16(t,!0),r=F&15|(F&192)>>2,i=e-r;n.dataView.setUint16(t,i,!0);let E=n.data[95]&192;E|=i?0:2,E|=32768&i?4:0,E|=e&~i&32768?8:0,E|=E>>2&1^E>>3&1?16:0,E|=r>e?1:0,E|=1&(~e&r|r&i|i&~e)?32:0,n.data[95]=E,n.cycles++}else if((F&65032)===64512){if(!(n.data[(F&496)>>4]&1<<(F&7))){let t=n.progMem[n.pc+1],e=V0(t)?2:1;n.cycles+=e,n.pc+=e}}else if((F&65032)===65024){if(n.data[(F&496)>>4]&1<<(F&7)){let t=n.progMem[n.pc+1],e=V0(t)?2:1;n.cycles+=e,n.pc+=e}}else if(F!==38280){if(F!==38376){if(F!==38392){if((F&65039)===37376){let t=n.data[(F&496)>>4],e=n.progMem[n.pc+1];n.writeData(e,t),n.pc++,n.cycles++}else if((F&65039)===37388)n.writeData(n.dataView.getUint16(26,!0),n.data[(F&496)>>4]),n.cycles++;else if((F&65039)===37389){let t=n.dataView.getUint16(26,!0);n.writeData(t,n.data[(F&496)>>4]),n.dataView.setUint16(26,t+1,!0),n.cycles++}else if((F&65039)===37390){let t=n.data[(F&496)>>4],e=n.dataView.getUint16(26,!0)-1;n.dataView.setUint16(26,e,!0),n.writeData(e,t),n.cycles++}else if((F&65039)===33288)n.writeData(n.dataView.getUint16(28,!0),n.data[(F&496)>>4]),n.cycles++;else if((F&65039)===37385){let t=n.data[(F&496)>>4],e=n.dataView.getUint16(28,!0);n.writeData(e,t),n.dataView.setUint16(28,e+1,!0),n.cycles++}else if((F&65039)===37386){let t=n.data[(F&496)>>4],e=n.dataView.getUint16(28,!0)-1;n.dataView.setUint16(28,e,!0),n.writeData(e,t),n.cycles++}else if((F&53768)===33288&&F&7|(F&3072)>>7|(F&8192)>>8)n.writeData(n.dataView.getUint16(28,!0)+(F&7|(F&3072)>>7|(F&8192)>>8),n.data[(F&496)>>4]),n.cycles++;else if((F&65039)===33280)n.writeData(n.dataView.getUint16(30,!0),n.data[(F&496)>>4]),n.cycles++;else if((F&65039)===37377){let t=n.dataView.getUint16(30,!0);n.writeData(t,n.data[(F&496)>>4]),n.dataView.setUint16(30,t+1,!0),n.cycles++}else if((F&65039)===37378){let t=n.data[(F&496)>>4],e=n.dataView.getUint16(30,!0)-1;n.dataView.setUint16(30,e,!0),n.writeData(e,t),n.cycles++}else if((F&53768)===33280&&F&7|(F&3072)>>7|(F&8192)>>8)n.writeData(n.dataView.getUint16(30,!0)+(F&7|(F&3072)>>7|(F&8192)>>8),n.data[(F&496)>>4]),n.cycles++;else if((F&64512)===6144){let t=n.data[(F&496)>>4],e=n.data[F&15|(F&512)>>5],r=t-e;n.data[(F&496)>>4]=r;let i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=(t^e)&(t^r)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=e>t?1:0,i|=1&(~t&e|e&r|r&~t)?32:0,n.data[95]=i}else if((F&61440)===20480){let t=n.data[((F&240)>>4)+16],e=F&15|(F&3840)>>4,r=t-e;n.data[((F&240)>>4)+16]=r;let i=n.data[95]&192;i|=r?0:2,i|=128&r?4:0,i|=(t^e)&(t^r)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=e>t?1:0,i|=1&(~t&e|e&r|r&~t)?32:0,n.data[95]=i}else if((F&65039)===37890){let t=(F&496)>>4,e=n.data[t];n.data[t]=(15&e)<<4|(240&e)>>>4}else if(F===38312)n.onWatchdogReset();else if((F&65039)===37380){let t=(F&496)>>4,e=n.data[t],r=n.data[n.dataView.getUint16(30,!0)];n.data[n.dataView.getUint16(30,!0)]=e,n.data[t]=r}}}}}n.pc=(n.pc+1)%n.progMem.length,n.cycles++}var K;(function(n){n[n.AVCC=0]="AVCC",n[n.AREF=1]="AREF",n[n.Internal1V1=2]="Internal1V1",n[n.Internal2V56=3]="Internal2V56",n[n.Reserved=4]="Reserved"})(K||(K={}));var $;(function(n){n[n.SingleEnded=0]="SingleEnded",n[n.Differential=1]="Differential",n[n.Constant=2]="Constant",n[n.Temperature=3]="Temperature"})($||($={}));var x9={0:{type:$.SingleEnded,channel:0},1:{type:$.SingleEnded,channel:1},2:{type:$.SingleEnded,channel:2},3:{type:$.SingleEnded,channel:3},4:{type:$.SingleEnded,channel:4},5:{type:$.SingleEnded,channel:5},6:{type:$.SingleEnded,channel:6},7:{type:$.SingleEnded,channel:7},8:{type:$.Temperature},14:{type:$.Constant,voltage:1.1},15:{type:$.Constant,voltage:0}},SF={type:$.Constant,voltage:0},_1={ADMUX:124,ADCSRA:122,ADCSRB:123,ADCL:120,ADCH:121,DIDR0:126,adcInterrupt:42,numChannels:8,muxInputMask:15,muxChannels:x9,adcReferences:[K.AREF,K.AVCC,K.Reserved,K.Internal1V1]},kF=7,TF=8,vF=16,u9=64,N1=128,RF=31,IF=32,PF=8,MF=8,$F=3,UF=6,H0=class{constructor(F,t){this.cpu=F,this.config=t,this.channelValues=new Array(this.config.numChannels),this.avcc=5,this.aref=5,this.onADCRead=e=>{var r;let i=0;switch(e.type){case $.Constant:i=e.voltage;break;case $.SingleEnded:i=(r=this.channelValues[e.channel])!==null&&r!==void 0?r:0;break;case $.Differential:i=e.gain*((this.channelValues[e.positiveChannel]||0)-(this.channelValues[e.negativeChannel]||0));break;case $.Temperature:i=.378125;break}let E=i/this.referenceVoltage*1024,s=Math.min(Math.max(Math.floor(E),0),1023);this.cpu.addClockEvent(()=>this.completeADCRead(s),this.sampleCycles)},this.converting=!1,this.conversionCycles=25,this.ADC={address:this.config.adcInterrupt,flagRegister:this.config.ADCSRA,flagMask:vF,enableRegister:this.config.ADCSRA,enableMask:TF},F.writeHooks[t.ADCSRA]=(e,r)=>{var i;if(e&N1&&!(r&N1)&&(this.conversionCycles=25),F.data[t.ADCSRA]=e,F.updateInterruptEnable(this.ADC,e),!this.converting&&e&u9){if(!(e&N1))return this.cpu.addClockEvent(()=>this.completeADCRead(0),this.sampleCycles),!0;let E=this.cpu.data[this.config.ADMUX]&RF;F.data[t.ADCSRB]&PF&&(E|=32),E&=t.muxInputMask;let s=(i=t.muxChannels[E])!==null&&i!==void 0?i:SF;return this.converting=!0,this.onADCRead(s),!0}}}completeADCRead(F){let{ADCL:t,ADCH:e,ADMUX:r,ADCSRA:i}=this.config;this.converting=!1,this.conversionCycles=13,this.cpu.data[r]&IF?(this.cpu.data[t]=F<<6&255,this.cpu.data[e]=F>>2):(this.cpu.data[t]=F&255,this.cpu.data[e]=F>>8&3),this.cpu.data[i]&=~u9,this.cpu.setInterruptFlag(this.ADC)}get prescaler(){let{ADCSRA:F}=this.config;switch(this.cpu.data[F]&kF){case 0:case 1:return 2;case 2:return 4;case 3:return 8;case 4:return 16;case 5:return 32;case 6:return 64;case 7:default:return 128}}get referenceVoltageType(){var F;let{ADMUX:t,adcReferences:e}=this.config,r=this.cpu.data[t]>>UF&$F;return e.length>4&&this.cpu.data[t]&MF&&(r|=4),(F=e[r])!==null&&F!==void 0?F:K.Reserved}get referenceVoltage(){switch(this.referenceVoltageType){case K.AVCC:return this.avcc;case K.AREF:return this.aref;case K.Internal1V1:return 1.1;case K.Internal2V56:return 2.56;default:return this.avcc}}get sampleCycles(){return this.conversionCycles*this.prescaler}};var OF=2,LF=4,NF=8,_F=16,WF=32,tt=OF|LF|NF|_F|WF;var g9={EICR:105,EIMSK:61,EIFR:60,index:0,iscOffset:0,interrupt:2},y9={EICR:105,EIMSK:61,EIFR:60,index:1,iscOffset:2,interrupt:4},m9={PCIE:0,PCICR:104,PCIFR:59,PCMSK:107,pinChangeInterrupt:6,mask:255,offset:0},b9={PCIE:1,PCICR:104,PCIFR:59,PCMSK:108,pinChangeInterrupt:8,mask:255,offset:0},w9={PCIE:2,PCICR:104,PCIFR:59,PCMSK:109,pinChangeInterrupt:10,mask:255,offset:0};var f0={PIN:35,DDR:36,PORT:37,pinChange:m9,externalInterrupts:[]},W1={PIN:38,DDR:39,PORT:40,pinChange:b9,externalInterrupts:[]},o0={PIN:41,DDR:42,PORT:43,pinChange:w9,externalInterrupts:[null,null,g9,y9]};var Y;(function(n){n[n.Low=0]="Low",n[n.High=1]="High",n[n.Input=2]="Input",n[n.InputPullUp=3]="InputPullUp"})(Y||(Y={}));var w;(function(n){n[n.None=0]="None",n[n.Enable=1]="Enable",n[n.Set=2]="Set",n[n.Clear=3]="Clear",n[n.Toggle=4]="Toggle"})(w||(w={}));var p0;(function(n){n[n.LowLevel=0]="LowLevel",n[n.Change=1]="Change",n[n.FallingEdge=2]="FallingEdge",n[n.RisingEdge=3]="RisingEdge"})(p0||(p0={}));var G0=class{constructor(F,t){var e,r,i,E;this.cpu=F,this.portConfig=t,this.externalClockListeners=[],this.listeners=[],this.pinValue=0,this.overrideMask=255,this.overrideValue=0,this.lastValue=0,this.lastDdr=0,this.lastPin=0,this.openCollector=0,F.gpioPorts.add(this),F.gpioByPort[t.PORT]=this,F.writeHooks[t.DDR]=B=>{let A=F.data[t.PORT];return F.data[t.DDR]=B,this.writeGpio(A,B),this.updatePinRegister(B),!0},F.writeHooks[t.PORT]=B=>{let A=F.data[t.DDR];return F.data[t.PORT]=B,this.writeGpio(B,A),this.updatePinRegister(A),!0},F.writeHooks[t.PIN]=(B,A,f,T)=>{let v=F.data[t.PORT],d=F.data[t.DDR],u=v^B&T;return F.data[t.PORT]=u,this.writeGpio(u,d),this.updatePinRegister(d),!0};let{externalInterrupts:s}=t;this.externalInts=s.map(B=>B?{address:B.interrupt,flagRegister:B.EIFR,flagMask:1<<B.index,enableRegister:B.EIMSK,enableMask:1<<B.index}:null);let o=new Set(s.map(B=>B==null?void 0:B.EICR));for(let B of o)this.attachInterruptHook(B||0);let C=(r=(e=s.find(B=>B&&B.EIMSK))===null||e===void 0?void 0:e.EIMSK)!==null&&r!==void 0?r:0;this.attachInterruptHook(C,"mask");let l=(E=(i=s.find(B=>B&&B.EIFR))===null||i===void 0?void 0:i.EIFR)!==null&&E!==void 0?E:0;this.attachInterruptHook(l,"flag");let{pinChange:a}=t;if(this.PCINT=a?{address:a.pinChangeInterrupt,flagRegister:a.PCIFR,flagMask:1<<a.PCIE,enableRegister:a.PCICR,enableMask:1<<a.PCIE}:null,a){let{PCIFR:B,PCMSK:A}=a;F.writeHooks[B]=f=>{for(let T of this.cpu.gpioPorts){let{PCINT:v}=T;v&&F.clearInterruptByFlag(v,f)}return!0},F.writeHooks[A]=f=>{F.data[A]=f;for(let T of this.cpu.gpioPorts){let{PCINT:v}=T;v&&F.updateInterruptEnable(v,f)}return!0}}}addListener(F){this.listeners.push(F)}removeListener(F){this.listeners=this.listeners.filter(t=>t!==F)}pinState(F){let t=this.cpu.data[this.portConfig.DDR],e=this.cpu.data[this.portConfig.PORT],r=1<<F,i=e&r?Y.InputPullUp:Y.Input,E=this.openCollector&r?i:Y.High;return t&r?this.lastValue&r?E:Y.Low:i}setPin(F,t){let e=1<<F;this.pinValue&=~e,t&&(this.pinValue|=e),this.updatePinRegister(this.cpu.data[this.portConfig.DDR])}timerOverridePin(F,t){let{cpu:e,portConfig:r}=this,i=1<<F;if(t===w.None)this.overrideMask|=i,this.overrideValue&=~i;else switch(this.overrideMask&=~i,t){case w.Enable:this.overrideValue&=~i,this.overrideValue|=e.data[r.PORT]&i;break;case w.Set:this.overrideValue|=i;break;case w.Clear:this.overrideValue&=~i;break;case w.Toggle:this.overrideValue^=i;break}let E=e.data[r.DDR];this.writeGpio(e.data[r.PORT],E),this.updatePinRegister(E)}updatePinRegister(F){var t,e;let r=this.pinValue&~F|this.lastValue&F;if(this.cpu.data[this.portConfig.PIN]=r,this.lastPin!==r){for(let i=0;i<8;i++)if((r&1<<i)!==(this.lastPin&1<<i)){let E=!!(r&1<<i);this.toggleInterrupt(i,E),(e=(t=this.externalClockListeners)[i])===null||e===void 0||e.call(t,E)}this.lastPin=r}}toggleInterrupt(F,t){let{cpu:e,portConfig:r,externalInts:i,PCINT:E}=this,{externalInterrupts:s,pinChange:o}=r,C=s[F],l=i[F];if(l&&C){let{EIMSK:a,index:B,EICR:A,iscOffset:f}=C;if(e.data[a]&1<<B){let T=e.data[A]>>f&3,v=!1;switch(l.constant=!1,T){case p0.LowLevel:v=!t,l.constant=!0;break;case p0.Change:v=!0;break;case p0.FallingEdge:v=!t;break;case p0.RisingEdge:v=t;break}v?e.setInterruptFlag(l):l.constant&&e.clearInterrupt(l,!0)}}if(o&&E&&o.mask&1<<F){let{PCMSK:a}=o;e.data[a]&1<<F+o.offset&&e.setInterruptFlag(E)}}attachInterruptHook(F,t="other"){if(!F)return;let{cpu:e}=this;e.writeHooks[F]=r=>{t!=="flag"&&(e.data[F]=r);for(let i of e.gpioPorts){for(let E of i.externalInts)E&&t==="mask"&&e.updateInterruptEnable(E,r),E&&!E.constant&&t==="flag"&&e.clearInterruptByFlag(E,r);i.checkExternalInterrupts()}return!0}}checkExternalInterrupts(){let{cpu:F}=this,{externalInterrupts:t}=this.portConfig;for(let e=0;e<8;e++){let r=t[e];if(!r)continue;let i=!!(this.lastPin&1<<e),{EIFR:E,EIMSK:s,index:o,EICR:C,iscOffset:l,interrupt:a}=r;if(!(F.data[s]&1<<o)||i)continue;(F.data[C]>>l&3)===p0.LowLevel&&F.queueInterrupt({address:a,flagRegister:E,flagMask:1<<o,enableRegister:s,enableMask:1<<o,constant:!0})}}writeGpio(F,t){let e=(F&this.overrideMask|this.overrideValue)&t|F&~t,r=this.lastValue;if(e!==r||t!==this.lastDdr){this.lastValue=e,this.lastDdr=t;for(let i of this.listeners)i(e,r)}}};var T9={0:0,1:1,2:8,3:64,4:256,5:1024,6:0,7:0},q0;(function(n){n[n.FallingEdge=6]="FallingEdge",n[n.RisingEdge=7]="RisingEdge"})(q0||(q0={}));var H1={TOV:1,OCFA:2,OCFB:4,OCFC:0,TOIE:1,OCIEA:2,OCIEB:4,OCIEC:0},G1=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:28,compBInterrupt:30,compCInterrupt:0,ovfInterrupt:32,TIFR:53,OCRA:71,OCRB:72,OCRC:0,ICR:0,TCNT:70,TCCRA:68,TCCRB:69,TCCRC:0,TIMSK:110,dividers:T9,compPortA:o0.PORT,compPinA:6,compPortB:o0.PORT,compPinB:5,compPortC:0,compPinC:0,externalClockPort:o0.PORT,externalClockPin:4},H1),q1=Object.assign({bits:16,captureInterrupt:20,compAInterrupt:22,compBInterrupt:24,compCInterrupt:0,ovfInterrupt:26,TIFR:54,OCRA:136,OCRB:138,OCRC:0,ICR:134,TCNT:132,TCCRA:128,TCCRB:129,TCCRC:130,TIMSK:111,dividers:T9,compPortA:f0.PORT,compPinA:1,compPortB:f0.PORT,compPinB:2,compPortC:0,compPinC:0,externalClockPort:o0.PORT,externalClockPin:5},H1),z1=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:14,compBInterrupt:16,compCInterrupt:0,ovfInterrupt:18,TIFR:55,OCRA:179,OCRB:180,OCRC:0,ICR:0,TCNT:178,TCCRA:176,TCCRB:177,TCCRC:0,TIMSK:112,dividers:{0:0,1:1,2:8,3:32,4:64,5:128,6:256,7:1024},compPortA:f0.PORT,compPinA:3,compPortB:o0.PORT,compPinB:3,compPortC:0,compPinC:0,externalClockPort:0,externalClockPin:0},H1),v0;(function(n){n[n.Normal=0]="Normal",n[n.PWMPhaseCorrect=1]="PWMPhaseCorrect",n[n.CTC=2]="CTC",n[n.FastPWM=3]="FastPWM",n[n.PWMPhaseFrequencyCorrect=4]="PWMPhaseFrequencyCorrect",n[n.Reserved=5]="Reserved"})(v0||(v0={}));var S;(function(n){n[n.Max=0]="Max",n[n.Top=1]="Top",n[n.Bottom=2]="Bottom"})(S||(S={}));var g;(function(n){n[n.Immediate=0]="Immediate",n[n.Top=1]="Top",n[n.Bottom=2]="Bottom"})(g||(g={}));var C0=1,T0=2,u0=1,{Normal:K1,PWMPhaseCorrect:F0,CTC:C1,FastPWM:t0,Reserved:V1,PWMPhaseFrequencyCorrect:z0}=v0,VF=[[K1,255,g.Immediate,S.Max,0],[F0,255,g.Top,S.Bottom,0],[C1,C0,g.Immediate,S.Max,0],[t0,255,g.Bottom,S.Max,0],[V1,255,g.Immediate,S.Max,0],[F0,C0,g.Top,S.Bottom,u0],[V1,255,g.Immediate,S.Max,0],[t0,C0,g.Bottom,S.Top,u0]],HF=[[K1,65535,g.Immediate,S.Max,0],[F0,255,g.Top,S.Bottom,0],[F0,511,g.Top,S.Bottom,0],[F0,1023,g.Top,S.Bottom,0],[C1,C0,g.Immediate,S.Max,0],[t0,255,g.Bottom,S.Top,0],[t0,511,g.Bottom,S.Top,0],[t0,1023,g.Bottom,S.Top,0],[z0,T0,g.Bottom,S.Bottom,0],[z0,C0,g.Bottom,S.Bottom,u0],[F0,T0,g.Top,S.Bottom,0],[F0,C0,g.Top,S.Bottom,u0],[C1,T0,g.Immediate,S.Max,0],[V1,65535,g.Immediate,S.Max,0],[t0,T0,g.Bottom,S.Top,u0],[t0,C0,g.Bottom,S.Top,u0]];function GF(n){switch(n){case 1:return w.Toggle;case 2:return w.Clear;case 3:return w.Set;default:return w.Enable}}var S9=128,k9=64,qF=32,x0=class{constructor(F,t){if(this.cpu=F,this.config=t,this.MAX=this.config.bits===16?65535:255,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.hasOCRC=this.config.OCRC>0,this.ocrC=0,this.nextOcrC=0,this.ocrUpdateMode=g.Immediate,this.tovUpdateMode=S.Max,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.updateDivider=!1,this.countingUp=!0,this.divider=0,this.externalClockRisingEdge=!1,this.highByteTemp=0,this.OVF={address:this.config.ovfInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.TOV,enableRegister:this.config.TIMSK,enableMask:this.config.TOIE},this.OCFA={address:this.config.compAInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFA,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEA},this.OCFB={address:this.config.compBInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFB,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEB},this.OCFC={address:this.config.compCInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFC,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEC},this.count=(e=!0,r=!1)=>{let{divider:i,lastCycle:E,cpu:s}=this,{cycles:o}=s,C=o-E;if(i&&C>=i||r){let l=r?1:Math.floor(C/i);this.lastCycle+=l*i;let a=this.tcnt,{timerMode:B,TOP:A}=this,f=B===F0||B===z0,T=f?this.phasePwmCount(a,l):(a+l)%(A+1),v=a+l>A;if(this.tcntUpdated||(this.tcnt=T,f||this.timerUpdated(T,a)),!f){if(B===t0&&v){let{compA:d,compB:u}=this;d&&this.updateCompPin(d,"A",!0),u&&this.updateCompPin(u,"B",!0)}this.ocrUpdateMode==g.Bottom&&v&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),v&&(this.tovUpdateMode==S.Top||A===this.MAX)&&s.setInterruptFlag(this.OVF)}}if(this.tcntUpdated&&(this.tcnt=this.tcntNext,this.tcntUpdated=!1,(this.tcnt===0&&this.ocrUpdateMode===g.Bottom||this.tcnt===this.TOP&&this.ocrUpdateMode===g.Top)&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)),this.updateDivider){let{CS:l}=this,{externalClockPin:a}=this.config,B=this.config.dividers[l];this.lastCycle=B?this.cpu.cycles:0,this.updateDivider=!1,this.divider=B,this.config.externalClockPort&&!this.externalClockPort&&(this.externalClockPort=this.cpu.gpioByPort[this.config.externalClockPort]),this.externalClockPort&&(this.externalClockPort.externalClockListeners[a]=null),B?s.addClockEvent(this.count,this.lastCycle+B-s.cycles):this.externalClockPort&&(l===q0.FallingEdge||l===q0.RisingEdge)&&(this.externalClockPort.externalClockListeners[a]=this.externalClockCallback,this.externalClockRisingEdge=l===q0.RisingEdge);return}e&&i&&s.addClockEvent(this.count,this.lastCycle+i-s.cycles)},this.externalClockCallback=e=>{e===this.externalClockRisingEdge&&this.count(!1,!0)},this.updateWGMConfig(),this.cpu.readHooks[t.TCNT]=e=>(this.count(!1),this.config.bits===16&&(this.cpu.data[e+1]=this.tcnt>>8),this.cpu.data[e]=this.tcnt&255),this.cpu.writeHooks[t.TCNT]=e=>{this.tcntNext=this.highByteTemp<<8|e,this.countingUp=!0,this.tcntUpdated=!0,this.cpu.updateClockEvent(this.count,0),this.divider&&this.timerUpdated(this.tcntNext,this.tcntNext)},this.cpu.writeHooks[t.OCRA]=e=>{this.nextOcrA=this.highByteTemp<<8|e,this.ocrUpdateMode===g.Immediate&&(this.ocrA=this.nextOcrA)},this.cpu.writeHooks[t.OCRB]=e=>{this.nextOcrB=this.highByteTemp<<8|e,this.ocrUpdateMode===g.Immediate&&(this.ocrB=this.nextOcrB)},this.hasOCRC&&(this.cpu.writeHooks[t.OCRC]=e=>{this.nextOcrC=this.highByteTemp<<8|e,this.ocrUpdateMode===g.Immediate&&(this.ocrC=this.nextOcrC)}),this.config.bits===16){this.cpu.writeHooks[t.ICR]=i=>{this.icr=this.highByteTemp<<8|i};let e=i=>{this.highByteTemp=i},r=(i,E,s)=>(this.highByteTemp=i&this.ocrMask>>8,F.data[s]=this.highByteTemp,!0);this.cpu.writeHooks[t.TCNT+1]=e,this.cpu.writeHooks[t.OCRA+1]=r,this.cpu.writeHooks[t.OCRB+1]=r,this.hasOCRC&&(this.cpu.writeHooks[t.OCRC+1]=r),this.cpu.writeHooks[t.ICR+1]=e}F.writeHooks[t.TCCRA]=e=>(this.cpu.data[t.TCCRA]=e,this.updateWGMConfig(),!0),F.writeHooks[t.TCCRB]=e=>(t.TCCRC||(this.checkForceCompare(e),e&=~(S9|k9)),this.cpu.data[t.TCCRB]=e,this.updateDivider=!0,this.cpu.clearClockEvent(this.count),this.cpu.addClockEvent(this.count,0),this.updateWGMConfig(),!0),t.TCCRC&&(F.writeHooks[t.TCCRC]=e=>{this.checkForceCompare(e)}),F.writeHooks[t.TIFR]=e=>(this.cpu.data[t.TIFR]=e,this.cpu.clearInterruptByFlag(this.OVF,e),this.cpu.clearInterruptByFlag(this.OCFA,e),this.cpu.clearInterruptByFlag(this.OCFB,e),!0),F.writeHooks[t.TIMSK]=e=>{this.cpu.updateInterruptEnable(this.OVF,e),this.cpu.updateInterruptEnable(this.OCFA,e),this.cpu.updateInterruptEnable(this.OCFB,e)}}reset(){this.divider=0,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.ocrC=0,this.nextOcrC=0,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.countingUp=!1,this.updateDivider=!0}get TCCRA(){return this.cpu.data[this.config.TCCRA]}get TCCRB(){return this.cpu.data[this.config.TCCRB]}get TIMSK(){return this.cpu.data[this.config.TIMSK]}get CS(){return this.TCCRB&7}get WGM(){let F=this.config.bits===16?24:8;return(this.TCCRB&F)>>1|this.TCCRA&3}get TOP(){switch(this.topValue){case C0:return this.ocrA;case T0:return this.icr;default:return this.topValue}}get ocrMask(){switch(this.topValue){case C0:case T0:return 65535;default:return this.topValue}}get debugTCNT(){return this.tcnt}updateWGMConfig(){let{config:F,WGM:t}=this,e=F.bits===16?HF:VF,r=this.cpu.data[F.TCCRA],[i,E,s,o,C]=e[t];this.timerMode=i,this.topValue=E,this.ocrUpdateMode=s,this.tovUpdateMode=o;let l=i===t0||i===F0||i===z0,a=this.compA;this.compA=r>>6&3,this.compA===1&&l&&!(C&u0)&&(this.compA=0),!!a!=!!this.compA&&this.updateCompA(this.compA?w.Enable:w.None);let B=this.compB;if(this.compB=r>>4&3,this.compB===1&&l&&(this.compB=0),!!B!=!!this.compB&&this.updateCompB(this.compB?w.Enable:w.None),this.hasOCRC){let A=this.compC;this.compC=r>>2&3,this.compC===1&&l&&(this.compC=0),!!A!=!!this.compC&&this.updateCompC(this.compC?w.Enable:w.None)}}phasePwmCount(F,t){let{ocrA:e,ocrB:r,ocrC:i,hasOCRC:E,TOP:s,MAX:o,tcntUpdated:C}=this;for(!F&&!s&&(t=0,this.ocrUpdateMode===g.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC));t>0;)this.countingUp?(F++,F===s&&!C&&(this.countingUp=!1,this.ocrUpdateMode===g.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))):(F--,!F&&!C&&(this.countingUp=!0,this.cpu.setInterruptFlag(this.OVF),this.ocrUpdateMode===g.Bottom&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))),C||(F===e&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),F===r&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),E&&F===i&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))),t--;return F&o}timerUpdated(F,t){let{ocrA:e,ocrB:r,ocrC:i,hasOCRC:E}=this,s=t>F;((t<e||s)&&F>=e||t<e&&s)&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),((t<r||s)&&F>=r||t<r&&s)&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),E&&((t<i||s)&&F>=i||t<i&&s)&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))}checkForceCompare(F){this.timerMode==v0.FastPWM||this.timerMode==v0.PWMPhaseCorrect||this.timerMode==v0.PWMPhaseFrequencyCorrect||(F&S9&&this.updateCompPin(this.compA,"A"),F&k9&&this.updateCompPin(this.compB,"B"),this.config.compPortC&&F&qF&&this.updateCompPin(this.compC,"C"))}updateCompPin(F,t,e=!1){let r=w.None,i=F===3,E=this.countingUp===i;switch(this.timerMode){case K1:case C1:r=GF(F);break;case t0:F===1?r=e?w.None:w.Toggle:r=i!==e?w.Set:w.Clear;break;case F0:case z0:F===1?r=w.Toggle:r=E?w.Set:w.Clear;break}r!==w.None&&(t==="A"?this.updateCompA(r):t==="B"?this.updateCompB(r):this.updateCompC(r))}updateCompA(F){let{compPortA:t,compPinA:e}=this.config,r=this.cpu.gpioByPort[t];r==null||r.timerOverridePin(e,F)}updateCompB(F){let{compPortB:t,compPinB:e}=this.config,r=this.cpu.gpioByPort[t];r==null||r.timerOverridePin(e,F)}updateCompC(F){let{compPortC:t,compPinC:e}=this.config,r=this.cpu.gpioByPort[t];r==null||r.timerOverridePin(e,F)}};var v9={twiInterrupt:48,TWBR:184,TWSR:185,TWAR:186,TWDR:187,TWCR:188,TWAMR:189},j1=class{constructor(F){this.twi=F}start(){this.twi.completeStart()}stop(){this.twi.completeStop()}connectToSlave(){this.twi.completeConnect(!1)}writeByte(){this.twi.completeWrite(!1)}readByte(){this.twi.completeRead(255)}},a1=class{constructor(F,t,e){this.cpu=F,this.config=t,this.freqHz=e,this.eventHandler=new j1(this),this.busy=!1,this.TWI={address:this.config.twiInterrupt,flagRegister:this.config.TWCR,flagMask:128,enableRegister:this.config.TWCR,enableMask:1},this.updateStatus(248),this.cpu.writeHooks[t.TWCR]=r=>{this.cpu.data[t.TWCR]=r;let i=r&128;this.cpu.clearInterruptByFlag(this.TWI,r),this.cpu.updateInterruptEnable(this.TWI,r);let{status:E}=this;if(i&&r&4&&!this.busy){let s=this.cpu.data[this.config.TWDR];return this.cpu.addClockEvent(()=>{if(r&32)this.busy=!0,this.eventHandler.start(E!==248);else if(r&16)this.busy=!0,this.eventHandler.stop();else if(E===8||E===16)this.busy=!0,this.eventHandler.connectToSlave(s>>1,!(s&1));else if(E===24||E===40)this.busy=!0,this.eventHandler.writeByte(s);else if(E===64||E===80){this.busy=!0;let o=!!(r&64);this.eventHandler.readByte(o)}},0),!0}}}get prescaler(){switch(this.cpu.data[this.config.TWSR]&3){case 0:return 1;case 1:return 4;case 2:return 16;case 3:return 64}throw new Error("Invalid prescaler value!")}get sclFrequency(){return this.freqHz/(16+2*this.cpu.data[this.config.TWBR]*this.prescaler)}completeStart(){this.busy=!1,this.updateStatus(this.status===248?8:16)}completeStop(){this.busy=!1,this.cpu.data[this.config.TWCR]&=-17,this.updateStatus(248)}completeConnect(F){this.busy=!1,this.cpu.data[this.config.TWDR]&1?this.updateStatus(F?64:72):this.updateStatus(F?24:32)}completeWrite(F){this.busy=!1,this.updateStatus(F?40:48)}completeRead(F){this.busy=!1;let t=!!(this.cpu.data[this.config.TWCR]&64);this.cpu.data[this.config.TWDR]=F,this.updateStatus(t?80:88)}get status(){return this.cpu.data[this.config.TWSR]&248}updateStatus(F){let{TWSR:t}=this.config;this.cpu.data[t]=this.cpu.data[t]&-249|F,this.cpu.setInterruptFlag(this.TWI)}};var Y1={rxCompleteInterrupt:36,dataRegisterEmptyInterrupt:38,txCompleteInterrupt:40,UCSRA:192,UCSRB:193,UCSRC:194,UBRRL:196,UBRRH:197,UDR:198},zF=128,KF=64,R9=32;var X1=2,jF=1,I9=X1,XF=128,YF=64,QF=32,l1=16,B1=8,U9=4;var P9=U9|l1|B1;var JF=32,ZF=16,F8=8,M9=4,$9=2;var t8={5:31,6:63,7:127,8:255,9:255},K0=class{constructor(F,t,e){this.cpu=F,this.config=t,this.freqHz=e,this.onByteTransmit=null,this.onLineTransmit=null,this.onRxComplete=null,this.onConfigurationChange=null,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer="",this.RXC={address:this.config.rxCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:zF,enableRegister:this.config.UCSRB,enableMask:XF,constant:!0},this.UDRE={address:this.config.dataRegisterEmptyInterrupt,flagRegister:this.config.UCSRA,flagMask:R9,enableRegister:this.config.UCSRB,enableMask:QF},this.TXC={address:this.config.txCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:KF,enableRegister:this.config.UCSRB,enableMask:YF},this.reset(),this.cpu.writeHooks[t.UCSRA]=(r,i)=>{var E;return F.data[t.UCSRA]=r&(jF|X1),F.clearInterruptByFlag(this.TXC,r),(r&I9)!==(i&I9)&&((E=this.onConfigurationChange)===null||E===void 0||E.call(this)),!0},this.cpu.writeHooks[t.UCSRB]=(r,i)=>{var E;return F.updateInterruptEnable(this.RXC,r),F.updateInterruptEnable(this.UDRE,r),F.updateInterruptEnable(this.TXC,r),r&l1&&i&l1&&F.clearInterrupt(this.RXC),r&B1&&!(i&B1)&&F.setInterruptFlag(this.UDRE),F.data[t.UCSRB]=r,(r&P9)!==(i&P9)&&((E=this.onConfigurationChange)===null||E===void 0||E.call(this)),!0},this.cpu.writeHooks[t.UCSRC]=r=>{var i;return F.data[t.UCSRC]=r,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0},this.cpu.readHooks[t.UDR]=()=>{var r;let i=(r=t8[this.bitsPerChar])!==null&&r!==void 0?r:255,E=this.rxByte&i;return this.rxByte=0,this.cpu.clearInterrupt(this.RXC),E},this.cpu.writeHooks[t.UDR]=r=>{if(this.onByteTransmit&&this.onByteTransmit(r),this.onLineTransmit){let i=String.fromCharCode(r);i===`
`?(this.onLineTransmit(this.lineBuffer),this.lineBuffer=""):this.lineBuffer+=i}this.cpu.addClockEvent(()=>{F.setInterruptFlag(this.UDRE),F.setInterruptFlag(this.TXC)},this.cyclesPerChar),this.cpu.clearInterrupt(this.TXC),this.cpu.clearInterrupt(this.UDRE)},this.cpu.writeHooks[t.UBRRH]=r=>{var i;return this.cpu.data[t.UBRRH]=r,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0},this.cpu.writeHooks[t.UBRRL]=r=>{var i;return this.cpu.data[t.UBRRL]=r,(i=this.onConfigurationChange)===null||i===void 0||i.call(this),!0}}reset(){this.cpu.data[this.config.UCSRA]=R9,this.cpu.data[this.config.UCSRB]=0,this.cpu.data[this.config.UCSRC]=M9|$9,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer=""}get rxBusy(){return this.rxBusyValue}writeByte(F,t=!1){var e;let{cpu:r}=this;if(this.rxBusyValue||!this.rxEnable)return!1;if(t)this.rxByte=F,r.setInterruptFlag(this.RXC),(e=this.onRxComplete)===null||e===void 0||e.call(this);else return this.rxBusyValue=!0,r.addClockEvent(()=>{this.rxBusyValue=!1,this.writeByte(F,!0)},this.cyclesPerChar),!0}get cyclesPerChar(){let F=1+this.bitsPerChar+this.stopBits+(this.parityEnabled?1:0);return(this.UBRR+1)*this.multiplier*F}get UBRR(){let{UBRRH:F,UBRRL:t}=this.config;return this.cpu.data[F]<<8|this.cpu.data[t]}get multiplier(){return this.cpu.data[this.config.UCSRA]&X1?8:16}get rxEnable(){return!!(this.cpu.data[this.config.UCSRB]&l1)}get txEnable(){return!!(this.cpu.data[this.config.UCSRB]&B1)}get baudRate(){return Math.floor(this.freqHz/(this.multiplier*(1+this.UBRR)))}get bitsPerChar(){switch((this.cpu.data[this.config.UCSRC]&(M9|$9))>>1|this.cpu.data[this.config.UCSRB]&U9){case 0:return 5;case 1:return 6;case 2:return 7;case 3:return 8;default:case 7:return 9}}get stopBits(){return this.cpu.data[this.config.UCSRC]&F8?2:1}get parityEnabled(){return!!(this.cpu.data[this.config.UCSRC]&JF)}get parityOdd(){return!!(this.cpu.data[this.config.UCSRC]&ZF)}};var R0=16e6;function D1(n){let F=new Uint8Array(32768).fill(255),t=0,e=0,r=!1,i=n.split(/\r?\n/);for(let E=0;E<i.length;E++){let s=i[E].trim();if(!s)continue;if(s[0]!==":")throw new Error(`HEX line ${E+1}: expected ':'`);let o=[];for(let B=1;B+1<s.length;B+=2)o.push(parseInt(s.substr(B,2),16));if(o.some(B=>Number.isNaN(B)))throw new Error(`HEX line ${E+1}: invalid characters`);let C=o[0];if(o.length!==C+5)throw new Error(`HEX line ${E+1}: wrong length`);if(o.reduce((B,A)=>B+A,0)&255)throw new Error(`HEX line ${E+1}: checksum mismatch`);let l=o[1]<<8|o[2],a=o[3];if(a===0)for(let B=0;B<C;B++){let A=t+l+B;if(A>=F.length)throw new Error("HEX file is larger than the ATmega328P flash (32 KB)");F[A]=o[4+B],e=Math.max(e,A+1)}else if(a===1){r=!0;break}else a===2?t=(o[4]<<8|o[5])<<4:a===4&&(t=(o[4]<<8|o[5])<<16)}if(!r)throw new Error("HEX file has no end-of-file record");if(!e)throw new Error("HEX file is empty");return F}var n8=[{cfg:o0,base:0,n:8},{cfg:f0,base:8,n:6},{cfg:W1,base:14,n:6}],c1=class{constructor(F,t,e,{onSerial:r,i2c:i}={}){this.board=t,this.circuit=e,this.onSerial=r||(()=>{});let E=D1(F),s=new Uint16Array(E.buffer.slice(0)),o=this.cpu=new W0(s);this.timers=[new x0(o,G1),new x0(o,q1),new x0(o,z1)],this.adc=new H0(o,_1),this.usart=new K0(o,Y1,R0),this.usart.onByteTransmit=l=>this.onSerial(String.fromCharCode(l)),this.twi=new a1(o,v9,R0);let C=this.twi;this.twi.eventHandler={addr:-1,start(){C.completeStart()},stop(){C.completeStop()},connectToSlave:(l,a)=>{let B=!!(i&&a&&i.has(l));this.twi.eventHandler.addr=B?l:-1,B&&i.start(l),C.completeConnect(B)},writeByte:l=>{let a=this.twi.eventHandler.addr;a>=0&&i.byte(a,l),C.completeWrite(a>=0)},readByte:()=>{C.completeRead(255)}},this.i2c=i,this.rx=[],this.stat=Array.from({length:22},()=>({level:!1,last:0,high:0,rise:0,edges:0,fwin:0})),this.ports=n8.map(l=>({...l,port:new G0(o,l.cfg)}));for(let l of this.ports)l.port.addListener(()=>this.pinsChanged(l));this.winStart=0,this.events=[],this.evMin=1/0,t.reset()}refreshInputs(){let{board:F,circuit:t}=this;for(let e of this.ports)for(let r=0;r<e.n;r++){let i=e.base+r;if(F.mode[i]!==1){let E="uno."+(i<14?"D"+i:"A"+(i-14));e.port.setPin(r,t.voltage(F,E)>2.5)}}}pinsChanged(F){let t=this.cpu.cycles,e=!1;for(let r=0;r<F.n;r++){let i=F.base+r,E=F.port.pinState(r),s=this.stat[i],o=E===Y.Input?0:E===Y.InputPullUp?2:1,C=this.board.mode[i],l=C===1&&!s.level;this.board.setMode(i,o),l&&o!==1&&this.board.onRelease&&this.board.onRelease(i,t);let a=E===Y.High;if(o===1&&a!==s.level){s.level&&(s.high+=t-s.last),s.last=t,s.level=a,this.board.writeLevel(i,a,t),e=!0;let B=this.board.neoDec&&this.board.neoDec[i];if(B)for(let A of B)A.edge(a,t);if(a)s.rise=t,s.edges++;else if(s.rise){let A=(t-s.rise)/(R0/1e6);A>300&&A<2800&&(this.board.pulseUs[i]=A)}}else o!==1&&s.level&&(s.high+=t-s.last,s.last=t,s.level=!1);C!==o&&(e=!0)}if(e&&this.board.liveInputs&&!this._refreshing){this._refreshing=!0;try{this.refreshInputs()}finally{this._refreshing=!1}}}schedule(F,t){let e=this.cpu.cycles+F;this.events.push({at:e,fn:t}),this.evMin=Math.min(this.evMin,e)}runEvents(){let F=this.cpu.cycles,t=this.events.filter(e=>e.at<=F).sort((e,r)=>e.at-r.at);this.events=this.events.filter(e=>e.at>F),this.evMin=this.events.reduce((e,r)=>Math.min(e,r.at),1/0);for(let e of t)e.fn()}forcePin(F,t){if(this.board.mode[F]!==1)for(let e of this.ports)F>=e.base&&F<e.base+e.n&&e.port.setPin(F-e.base,!!t)}sendSerial(F){for(let t of F)this.rx.push(t.charCodeAt(0))}step(F){let{cpu:t,board:e,circuit:r}=this;this.refreshInputs();for(let C=0;C<8;C++)this.adc.channelValues[C]=r.voltage(e,"uno.A"+C);for(;this.rx.length&&!this.usart.rxBusy&&this.usart.writeByte(this.rx[0])!==!1;)this.rx.shift();let i=t.cycles,E=i+Math.round(F*(R0/1e3)),s=this.winStart||i;for(let C of this.stat)C.high=0,C.last=i;for(let C of this.ports)this.pinsChanged(C);for(let C of this.stat)C.high=0,C.last=i;for(;t.cycles<E;)L1(t),t.tick(),t.cycles>=this.evMin&&this.runEvents();if(e.neoDec)for(let C in e.neoDec)for(let l of e.neoDec[C])l.flush(t.cycles);let o=t.cycles-i||1;for(let C=0;C<22;C++){let l=this.stat[C];if(l.level&&(l.high+=t.cycles-l.last,l.last=t.cycles),e.mode[C]===1){let a=Math.round(l.high/o*100)/100;e.setDuty(C,a)}if(l.fwin+=o,l.fwin>R0*.08){let a=Math.round(l.edges/(l.fwin/R0));e.freq[C]=l.edges>=3?a:0,l.edges=0,l.fwin=0}}this.winStart=t.cycles,e.dirty=!0}};var A1=class{constructor(F=16,t=2){this.cols=F,this.rows=t,this.reset()}reset(){this.ddram=new Array(128).fill(32),this.cgram=new Array(64).fill(0),this.addr=0,this.inCg=!1,this.inc=1,this.shift=0,this.displayOn=!0,this.cursorOn=!1,this.blinkOn=!1,this.fourBit=!1,this.hi=null,this.lines=2,this.dirty=!0}nibble(F,t){if(t&=15,!this.fourBit){!F&&t===2&&(this.fourBit=!0,this.hi=null);return}if(this.hi===null){this.hi=t;return}let e=this.hi<<4|t;this.hi=null,this.byte(F,e)}byte(F,t){if(this.dirty=!0,F){this.inCg?(this.cgram[this.addr&63]=t,this.addr=this.addr+this.inc&63):(this.ddram[this.addr&127]=t,this.addr=this.addr+this.inc&127);return}if(t===1)this.ddram.fill(32),this.addr=0,this.inCg=!1,this.inc=1,this.shift=0;else if(t===2)this.addr=0,this.inCg=!1,this.shift=0;else if((t&252)===4)this.inc=t&2?1:-1;else if((t&248)===8)this.displayOn=!!(t&4),this.cursorOn=!!(t&2),this.blinkOn=!!(t&1);else if((t&240)===16){let e=t&4;t&8?this.shift+=e?1:-1:this.addr=this.addr+(e?1:-1)&127}else(t&224)===32?this.lines=t&8?2:1:(t&192)===64?(this.inCg=!0,this.addr=t&63):t&128&&(this.inCg=!1,this.addr=t&127)}text(){let F=[];for(let t=0;t<this.rows;t++){let e="",r=this.lines===1||t===0?0:64;for(let i=0;i<this.cols;i++){let E=r+((i-this.shift)%40+40)%40&127,s=this.ddram[E];e+=this.displayOn?s>=32&&s<127?String.fromCharCode(s):s<8?"\u25A0":"?":" "}F.push(e)}return F}},O9=["RS","E","D4","D5","D6","D7"];var r8=16,L9=30*r8,e8=9,h1=class{constructor(F){this.onFrame=F,this.reset()}reset(){this.bytes=[],this.cur=0,this.nb=0,this.rise=0,this.lastFall=0,this.pending=!1}edge(F,t){F?(this.pending&&t-this.lastFall>L9&&this.commit(),this.rise=t):(this.lastFall=t,this.pending=!0,this.cur=this.cur<<1|(t-this.rise>e8?1:0),++this.nb===8&&(this.bytes.push(this.cur&255),this.cur=0,this.nb=0))}flush(F){this.pending&&F-this.lastFall>L9&&this.commit()}commit(){let F=[];for(let t=0;t+2<this.bytes.length;t+=3)F.push([this.bytes[t+1],this.bytes[t],this.bytes[t+2]]);this.bytes=[],this.cur=0,this.nb=0,this.pending=!1,F.length&&this.onFrame(F)}};function N9(n){return n=+n,!(n>0)||n>400?null:Math.round(Math.max(n,2)*58.3)}function _9(n,F,t=22){let e;if(t===11)e=[Math.round(Math.min(100,Math.max(0,F))),0,Math.round(Math.min(50,Math.max(0,n))),0];else{let E=Math.round(Math.min(100,Math.max(0,F))*10),s=Math.round(Math.abs(n)*10)|(n<0?32768:0);e=[E>>8,E&255,s>>8,s&255]}e.push(e[0]+e[1]+e[2]+e[3]&255);let r=[[60,1],[140,0]],i=220;for(let E of e)for(let s=7;s>=0;s--)r.push([i,1],[i+50,0]),i+=50+(E>>s&1?70:26);return r.push([i,1],[i+50,0]),r}var d1=class{constructor(F=128,t=64){this.w=F,this.h=t,this.reset()}reset(){this.gddram=new Uint8Array(this.w*(this.h/8)),this.on=!1,this.invert=!1,this.allOn=!1,this.contrast=127,this.remap=!1,this.comDec=!1,this.mode=2,this.col=0,this.page=0,this.colStart=0,this.colEnd=this.w-1,this.pageStart=0,this.pageEnd=this.h/8-1,this.ctl=null,this.isData=!1,this.co=!1,this.args=[],this.need=0,this.op=0,this.version=0,this.frames=0,this.bytes=0}start(){this.ctl=null}stop(){this.ctl=null}i2cByte(F){if(F&=255,this.bytes++,this.ctl===null){this.ctl=F,this.isData=!!(F&64),this.co=!!(F&128);return}this.isData?this.data(F):this.cmd(F),this.co&&(this.ctl=null)}data(F){this.gddram[this.page*this.w+this.col]=F,this.version++,this.mode===1?++this.page>this.pageEnd&&(this.page=this.pageStart,++this.col>this.colEnd&&(this.col=this.colStart)):this.mode===0?++this.col>this.colEnd&&(this.col=this.colStart,++this.page>this.pageEnd&&(this.page=this.pageStart,this.frames++)):this.col=(this.col+1)%this.w}cmd(F){if(this.need>0){this.args.push(F),--this.need===0&&this.apply(this.op,this.args);return}let t={129:1,168:1,211:1,141:1,213:1,217:1,218:1,219:1,32:1,33:2,34:2,163:2,38:6,39:6,41:5,42:5}[F];if(t){this.op=F,this.need=t,this.args=[];return}F===174?(this.on=!1,this.version++):F===175?(this.on=!0,this.version++):F===166?(this.invert=!1,this.version++):F===167?(this.invert=!0,this.version++):F===164?(this.allOn=!1,this.version++):F===165?(this.allOn=!0,this.version++):F===160?(this.remap=!1,this.version++):F===161?(this.remap=!0,this.version++):F===192?(this.comDec=!1,this.version++):F===200?(this.comDec=!0,this.version++):F<16?this.col=this.col&240|F&15:F<32?this.col=this.col&15|(F&15)<<4:F>=176&&F<=183&&(this.page=F&7)}apply(F,t){F===129?this.contrast=t[0]:F===32?this.mode=t[0]&3:F===33?(this.colStart=t[0]&127,this.colEnd=t[1]&127,this.col=this.colStart):F===34&&(this.pageStart=t[0]&7,this.pageEnd=t[1]&7,this.page=this.pageStart),this.version++}loadLinear(F){this.gddram.fill(0);for(let t=0;t<this.h;t++)for(let e=0;e<this.w;e++)F[t*this.w+e]&&(this.gddram[(t>>3)*this.w+e]|=1<<(t&7));this.on=!0,this.remap=!0,this.comDec=!0,this.version++,this.frames++}pixels(){let F=new Uint8Array(this.w*this.h);if(!this.on)return F;for(let t=0;t<this.h;t++)for(let e=0;e<this.w;e++){let r=this.remap?e:this.w-1-e,i=this.comDec?t:this.h-1-t,E=this.allOn?1:this.gddram[(i>>3)*this.w+r]>>(i&7)&1;this.invert&&(E^=1),F[t*this.w+e]=E}return F}ascii(F=0,t=0,e=this.w,r=this.h){let i=this.pixels(),E=[];for(let s=t;s<t+r;s++){let o="";for(let C=F;C<F+e;C++)o+=i[s*this.w+C]?"#":".";E.push(o)}return E.join(`
`)}},p1=class{constructor(){this.sr=0,this.q=0}clock(F){this.sr=(this.sr<<1|(F?1:0))&255}latch(){this.q=this.sr}get q7s(){return this.sr>>7&1}},i8={1:0,3:1,2:2,6:3,4:4,12:5,8:6,9:7},E8=4096,f1=class{constructor(){this.phase=null,this.pos=0}update(F){let t=i8[F&15];if(t!==void 0){if(this.phase!==null){let e=(t-this.phase+8)%8;e>4&&(e-=8),e!==4&&(this.pos+=e)}this.phase=t}}get degrees(){return this.pos*360/E8}};var u1=class{constructor(){this.board=new r1,this.circuit=new i1,this.parts=[],this.wires=[],this.running=!1,this.engine=null,this.time=0,this.onSerial=()=>{},this.error=null,this.speed=1,this.lcds=new Map,this.neos=new Map,this.sonars=[],this.dhts=[],this.oleds=new Map,this.srs=[],this.steppers=new Map,this.relays=[],this.motors=[]}setCircuit(F,t){this.parts=F,this.wires=t,this.circuit.load(F,t),this.board.dirty=!0}touch(){this.board.dirty=!0}solve(){return this.circuit.solve(this.board)}voltage(F){return this.circuit.voltage(this.board,F)}start({engine:F,code:t,hex:e}){this.stop(),this.board.reset(),this.time=0,this.error=null;let r=this.board;this.attachDevices();let i=E=>this.voltage("uno."+(E<14?"D"+E:"A"+(E-14)));if(F==="avr")this.avr=new c1(e,r,this.circuit,{onSerial:E=>this.onSerial(E),i2c:this.i2cBus()});else{let E={pinMode:(o,C)=>r.setMode(o,C),digitalWrite:(o,C)=>{r.mode[o]===1?(r.setDuty(o,C),r.writeLevel(o,C)):r.mode[o]===0&&C?r.setMode(o,2):r.mode[o]===2&&!C&&r.setMode(o,0)},digitalRead:o=>i(o)>2.5,analogRead:o=>Math.max(0,Math.min(1023,Math.round(i(o)/5*1023))),analogWrite:(o,C)=>{r.setMode(o,1),r.setDuty(o,Math.round(C/255*1e3)/1e3)},tone:(o,C)=>{r.setMode(o,1),r.freq[o]=C,r.setDuty(o,.5)},noTone:o=>{r.freq[o]=0,r.setDuty(o,0)},neoShow:(o,C)=>{for(let l of this.neos.values())l.pins.includes(o)&&(l.pixels=C)},dhtRead:o=>{let C=this.dhts.find(B=>B.data.includes(o));if(!C||!this.powered(C.part,3))return null;let l=+C.part.props.temp,a=+C.part.props.hum;return C.kind===11?{temp:Math.round(Math.min(50,Math.max(0,l))),hum:Math.round(Math.min(100,Math.max(0,a)))}:{temp:l,hum:a}},oledInit:o=>{let C=this.oleds.get(this.oledPartFor(o));return C?(o.part=C.part,this.oledWired(C.part)):!1},oledShow:o=>{let C=o.part&&this.oleds.get(o.part.id);C&&this.oledWired(C.part)&&C.dev.loadLinear(o.buf)},oledInvert:(o,C)=>{let l=o.part&&this.oleds.get(o.part.id);l&&(l.dev.invert=C,l.dev.version++)},pulseIn:(o,C,l)=>this.pulseIn(o,C,l),servoPulse:(o,C)=>{r.setMode(o,1),r.pulseUs[o]=C,r.setDuty(o,C?.07:0)}},s=f9(t);this.rt=new o1(E,o=>this.onSerial(o)),this.rt.load(s),this.rt.start().then(()=>{this.rt&&this.rt.error&&(this.error=this.rt.error,this.running=!1)})}this.engine=F,this.running=!0}powered(F,t=3){return this.voltage(F.id+".VCC")-this.voltage(F.id+".GND")>=t}nowUs(){return this.avr?this.avr.cpu.cycles/16:this.rt?this.rt.now*1e3:0}at(F,t){this.avr?this.avr.schedule(Math.round(F*16),t):this.rt&&this.rt.schedule(F/1e3,t)}attachDevices(){this.lcds=new Map,this.neos=new Map,this.sonars=[],this.dhts=[],this.oleds=new Map,this.srs=[],this.steppers=new Map,this.relays=[],this.motors=[];let F=[],t={};for(let i of this.parts)if(i.state&&(i.state.echo=0,i.state.line=0),i.type==="lcd1602"){let E=new A1(16,2);this.lcds.set(i.id,E);let s={};for(let o of O9)s[o]=this.circuit.unoPinsOn(i.id+"."+o);F.push({lcd:E,pins:s})}else if(i.type==="neo"){let E={part:i,pins:this.circuit.unoPinsOn(i.id+".DIN"),pixels:[]};this.neos.set(i.id,E);for(let s of E.pins)t[s]=(t[s]||[]).concat(new h1(o=>{E.pixels=o}))}else if(i.type==="hcsr04")this.sonars.push({part:i,trig:this.circuit.unoPinsOn(i.id+".TRIG"),echo:this.circuit.unoPinsOn(i.id+".ECHO"),rise:0,busy:!1,wave:null});else if(i.type==="dht22"||i.type==="dht11")this.dhts.push({part:i,kind:i.type==="dht11"?11:22,data:this.circuit.unoPinsOn(i.id+".DATA"),fall:1/0});else if(i.type==="oled")this.oleds.set(i.id,{part:i,dev:new d1(128,64)});else if(i.type==="sr595"){i.state=i.state||{},i.state.q=0,i.state.q7s=0;let E=s=>this.circuit.unoPinsOn(i.id+"."+s);this.srs.push({part:i,chip:new p1,ds:E("DS"),shcp:E("SHCP"),stcp:E("STCP"),mr:E("MR"),dsNet:this.circuit.netOf(i.id+".DS")})}else i.type==="stepper"?this.steppers.set(i.id,{part:i,dec:new f1,pins:[1,2,3,4].map(E=>this.circuit.unoPinsOn(i.id+".IN"+E))}):i.type==="relay"?(i.state=i.state||{},i.state.on=!1,this.relays.push(i)):i.type==="dcmotor"&&(i.state=i.state||{},i.state.speed=0,this.motors.push(i));this.board.neoDec=Object.keys(t).length?t:null,this.board.liveInputs=this.parts.some(i=>i.type==="keypad"),this.board.onRelease=this.dhts.length?(i,E)=>{for(let s of this.dhts)s.data.includes(i)&&this.dhtEdge(s,1,E/16,!0)}:null;let e=i=>i.some(E=>this.board.level[E])?1:0,r=F.length||this.sonars.length||this.dhts.length||this.srs.length||this.steppers.size;this.board.onEdge=r?(i,E,s)=>{let o=s!==void 0?s/16:this.nowUs();for(let C of this.sonars)C.trig.includes(i)&&this.sonarEdge(C,E,o);for(let C of this.dhts)C.data.includes(i)&&this.dhtEdge(C,E,o);this.srs.length&&this.srEdge(i,E);for(let C of this.steppers.values())C.pend||!C.pins.some(l=>l.includes(i))||(C.pend=!0,this.at(100,()=>{C.pend=!1,C.dec.update(C.pins.reduce((l,a,B)=>l|e(a)<<B,0))}));if(!E)for(let{lcd:C,pins:l}of F)l.E.includes(i)&&(!l.RS.length||l.D4.length+l.D5.length+l.D6.length+l.D7.length===0||C.nibble(e(l.RS),e(l.D4)|e(l.D5)<<1|e(l.D6)<<2|e(l.D7)<<3))}:null}isLow(F,t,e){return this.circuit.netOf(t.id+"."+e)===this.circuit.netOf("GND")?!0:F.some(r=>this.board.mode[r]===1&&!this.board.level[r])}srEdge(F,t){if(!t)return;let e=E=>E.some(s=>this.board.level[s])?1:0,r=this.srs.filter(E=>E.shcp.includes(F)),i=r.map(E=>{if(E.ds.length)return e(E.ds);let s=this.srs.find(o=>o!==E&&this.circuit.netOf(o.part.id+".Q7S")===E.dsNet);return s?s.chip.q7s:0});r.forEach((E,s)=>{this.isLow(E.mr,E.part,"MR")?E.chip.sr=0:E.chip.clock(i[s]),E.part.state.q7s=E.chip.q7s});for(let E of this.srs)E.stcp.includes(F)&&(E.chip.latch(),E.part.state.q=E.chip.q);this.srs.some(E=>E.shcp.includes(F)||E.stcp.includes(F))&&(this.board.dirty=!0)}i2cBus(){return{has:F=>[...this.oleds.values()].some(t=>+t.part.props.addr===F&&this.oledWired(t.part)),start:F=>{for(let t of this.oleds.values())+t.part.props.addr===F&&t.dev.start()},byte:(F,t)=>{for(let e of this.oleds.values())+e.part.props.addr===F&&this.oledWired(e.part)&&e.dev.i2cByte(t)}}}oledWired(F){return this.circuit.unoPinsOn(F.id+".SDA").includes(18)&&this.circuit.unoPinsOn(F.id+".SCL").includes(19)&&this.powered(F,2.7)}oledPartFor(){return[...this.oleds.keys()][0]}setLine(F,t,e,r){if(F.state[t]=e,this.board.dirty=!0,this.avr)for(let i of r)this.avr.forcePin(i,t==="echo"?!!e:!e)}sonarEdge(F,t,e){if(t){F.rise=e;return}if(F.busy||e-F.rise<5||!this.powered(F.part,4))return;let r=N9(F.part.props.cm);if(r===null)return;F.busy=!0;let i=e+250;F.wave={start:i,end:i+r},this.at(250,()=>this.setLine(F.part,"echo",1,F.echo)),this.at(250+r,()=>{this.setLine(F.part,"echo",0,F.echo),F.busy=!1})}dhtEdge(F,t,e,r=!1){if(!r&&!t){F.fall=e;return}if(F.busy||e-F.fall<700||!this.powered(F.part,3))return;F.busy=!0,F.fall=1/0;let i=r?20:60,E=_9(+F.part.props.temp,+F.part.props.hum,F.kind);for(let[s,o]of E)this.at(i+s-60,()=>this.setLine(F.part,"line",o,F.data));this.at(i+E[E.length-1][0]+60,()=>{F.busy=!1})}async pulseIn(F,t,e){let r=this.rt,i=r.now*1e3,E=this.sonars.find(B=>B.echo.includes(F)&&B.wave),s=async()=>(await r.delay(e/1e3),0);if(!E||t!==1)return s();let{start:o,end:C}=E.wave;if(C<=i)return s();let l=Math.max(0,o-i),a=C-Math.max(o,i);return l+a>e?s():(await r.delay((l+a)/1e3),Math.round(a))}stop(){this.rt&&this.rt.stop(),this.rt=null,this.avr=null,this.running=!1}sendSerial(F){this.rt&&this.rt.pushSerialIn(F),this.avr&&this.avr.sendSerial(F)}async tick(F){if(this.running){F*=this.speed,this.board.dirty=!0,this.avr?this.avr.step(F):this.rt&&(await this.rt.advance(F),this.rt&&!this.rt.running&&(this.running=!1));for(let t of this.relays){let r=this.voltage(t.id+".IN")-this.voltage(t.id+".GND")>2.4;!!t.state.on!==r&&(t.state.on=r,this.board.dirty=!0)}for(let t of this.motors){let e=this.voltage(t.id+".1")-this.voltage(t.id+".2");t.state.speed=Math.max(-1,Math.min(1,e/5))}this.time+=F}}ledLevel(F,t="L"){(!this.circuit.result||this.board.dirty)&&this.solve();let e=this.circuit.result.current[F+":"+t]||0;return Math.min(1,Math.sqrt(e/.012))}freqOn(F){let t=this.circuit.unoPinsOn(F);return Math.max(0,...t.map(e=>this.board.mode[e]===1?this.board.freq[e]:0))}servoAngle(F){let t=this.circuit.unoPinsOn(F);for(let e of t){let r=this.board.pulseUs[e];if(r&&this.board.mode[e]===1)return Math.max(0,Math.min(180,(r-544)*180/1856))}return null}};var s8={red:"#ff3b3b",green:"#27e06b",blue:"#3b82ff",yellow:"#ffd23b",white:"#f4f4f4",orange:"#ff9b3b"},J1=n=>s8[n]||n,W9=`<defs>
  <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8ecf0"/><stop offset=".45" stop-color="#b9c0c8"/><stop offset=".55" stop-color="#8f979f"/><stop offset="1" stop-color="#c9ced3"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d27a"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#e8c35a"/></linearGradient>
  <linearGradient id="gBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".25" stop-color="#2c3138"/><stop offset="1" stop-color="#171a1e"/></linearGradient>
  <linearGradient id="gPcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7a4f"/><stop offset="1" stop-color="#175233"/></linearGradient>
  <linearGradient id="gPcbBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6fc0"/><stop offset="1" stop-color="#17457e"/></linearGradient>
  <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14a3b8"/><stop offset="1" stop-color="#0b6b80"/></linearGradient>
  <linearGradient id="gTan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd2a2"/><stop offset=".5" stop-color="#d9b98a"/><stop offset="1" stop-color="#b8945f"/></linearGradient>
  <linearGradient id="gServo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6ea8"/><stop offset="1" stop-color="#203b5c"/></linearGradient>
  <radialGradient id="gDome" cx=".38" cy=".32" r=".9"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".6" stop-color="#eef0e8" stop-opacity=".9"/><stop offset="1" stop-color="#c8cabc" stop-opacity=".95"/></radialGradient>
  <radialGradient id="gGlass" cx=".35" cy=".25" r="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".4" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  <radialGradient id="gShadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>`,Q1=["#000","#8b4513","#e22","#f90","#ee0","#2a2","#22d","#92d","#888","#fff"];function o8(n){let F=Math.max(1,Math.round(+n||1)),t=0;for(;F>=100;)F=Math.round(F/10),t++;F<10&&(F*=10,t--);let e=String(F),r=t<0?"#c9b037":Q1[Math.min(t,9)];return[Q1[+e[0]],Q1[+e[1]],r]}function C8(n){return n=+n,n>=1e6?+(n/1e6).toFixed(2)+"M":n>=1e3?+(n/1e3).toFixed(2)+"k":n+""}var x=(n,F,t,e=2)=>`<line x1="${n}" y1="${F}" x2="${n}" y2="${t}" stroke="#c9ced3" stroke-width="${e}"/>`,A0=(n,F,t,e)=>`<rect x="${n}" y="${F}" width="${t}" height="${e}" fill="transparent" data-drag="1"/>`,W=(n,F,t=2.5)=>`<circle cx="${n}" cy="${F}" r="${t}" fill="#0d1117" stroke="#5a616a" stroke-width="1"/>`;function a0(n){let F=n.type,t=n.props||{};switch(F){case"led":{let e=J1(t.color);return`${x(-6,14,34)}${x(6,12,34)}<g data-drag="1">
        <circle class="lg" r="24" fill="${e}" opacity="0" style="filter:blur(5px)"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="${e}" opacity=".5"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="url(#gGlass)" opacity=".5"/>
        <path d="M-6 8 L-4 -4 L4 -4 L6 8 Z" fill="#fff" opacity=".45"/>
        <rect x="-2" y="-5" width="4" height="3" fill="#fff" opacity=".6"/>
        <circle class="lb" r="11" fill="#fff" opacity="0"/>
        <rect x="-13.5" y="10" width="27" height="4.5" rx="1.5" fill="${e}" opacity=".8"/>
        <rect x="-13.5" y="10" width="27" height="1.6" rx=".8" fill="#fff" opacity=".35"/></g>${A0(-14,-14,28,30)}
        <text class="partname" y="-18">${n.id}</text>`}case"rgb":return`${x(-18,12,34)}${x(-6,12,34)}${x(6,12,34)}${x(18,12,34)}<g data-drag="1">
        <circle class="lgR" r="26" fill="#ff2020" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgG" r="26" fill="#20ff40" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgB" r="26" fill="#2050ff" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="#dfe6ee" opacity=".38"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="url(#gGlass)" opacity=".5"/>
        <rect x="-8" y="-6" width="4" height="3" fill="#f33" opacity=".8"/><rect x="-1.5" y="-6" width="4" height="3" fill="#3f4" opacity=".8"/><rect x="5" y="-6" width="4" height="3" fill="#35f" opacity=".8"/>
        <circle class="lbR" r="9" fill="#f33" opacity="0" style="mix-blend-mode:screen"/><circle class="lbG" r="9" fill="#3f4" opacity="0" style="mix-blend-mode:screen"/><circle class="lbB" r="9" fill="#35f" opacity="0" style="mix-blend-mode:screen"/>
        <rect x="-16" y="10" width="32" height="4.5" rx="1.5" fill="#cfd6dd" opacity=".8"/></g>${A0(-18,-16,36,32)}
        <text class="partname" y="-20">${n.id}</text>`;case"resistor":{let e=o8(t.ohms);return`<line x1="-36" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-22" y="-7.5" width="44" height="15" rx="7" fill="url(#gTan)"/>
        <ellipse cx="-20" cy="0" rx="3.5" ry="6.5" fill="#c8a76e"/><ellipse cx="20" cy="0" rx="3.5" ry="6.5" fill="#c8a76e"/>
        <rect x="-14" y="-7.5" width="4" height="15" fill="${e[0]}"/><rect x="-6" y="-7.5" width="4" height="15" fill="${e[1]}"/><rect x="2" y="-7.5" width="4" height="15" fill="${e[2]}"/><rect x="12" y="-7.5" width="3" height="15" fill="#c9b037"/>
        <rect x="-22" y="-7.5" width="44" height="4" rx="2" fill="#fff" opacity=".22"/></g>
        ${A0(-24,-9,48,18)}<text class="partname" y="-14">${C8(t.ohms)}&#937;</text>`}case"diode":return`<line x1="-36" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-16" y="-5" width="32" height="10" rx="5" fill="#c94f2a"/>
        <rect x="-16" y="-5" width="32" height="3" rx="1.5" fill="#fff" opacity=".25"/>
        <rect x="8" y="-5" width="5" height="10" fill="#1c1c1c"/>
        <rect x="-16" y="-5" width="32" height="10" rx="5" fill="none" stroke="#7e2f16" stroke-width="1"/></g>
        ${A0(-18,-7,36,14)}<text class="partname" y="-12">${n.id}</text>`;case"ntc":return`<line x1="-36" y1="0" x2="-8" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="8" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><circle r="9" fill="#20242a" stroke="#3c434c" stroke-width="1.5"/>
        <circle cx="-3" cy="-3" r="3.5" fill="#3a4149" opacity=".9"/></g>
        ${A0(-11,-11,22,22)}<text class="partname" y="-16">${n.id} ${t.temp}&deg;C</text>`;case"button":return`<line x1="-36" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-17" y="-17" width="34" height="34" rx="5" fill="url(#gBlack)"/>
        <rect x="-14" y="-14" width="28" height="28" rx="4" fill="none" stroke="#565e68" stroke-width="1"/>
        <circle cx="-11" cy="-11" r="2" fill="#565e68"/><circle cx="11" cy="-11" r="2" fill="#565e68"/><circle cx="-11" cy="11" r="2" fill="#565e68"/><circle cx="11" cy="11" r="2" fill="#565e68"/></g>
        <circle class="bcap" r="10" fill="#d33" stroke="#711" stroke-width="2" data-act="press" style="cursor:pointer"/>
        <circle r="5.5" fill="#e66" opacity=".5" pointer-events="none"/>
        <text class="partname" y="-22">${n.id}</text>`;case"switch":return`${x(-12,10,24)}${x(0,10,24)}${x(12,10,24)}
        <g data-drag="1"><rect x="-18" y="-10" width="36" height="22" rx="3" fill="url(#gMetal)" stroke="#6b7078"/>
        ${W(-14,1,2)}${W(14,1,2)}
        <rect x="-11" y="-5" width="22" height="10" rx="2" fill="#14161a"/></g>
        <rect class="lever" x="${t.on?2:-12}" y="-8" width="10" height="16" rx="2" fill="#d5dae2" stroke="#878e98" data-act="toggle" style="cursor:pointer"/>
        <line x1="${t.on?7:-7}" y1="-6" x2="${t.on?7:-7}" y2="6" stroke="#9aa1ab" pointer-events="none"/>
        <text class="partname" y="-15">${n.id}</text>`;case"pot":return`${x(-12,18,36)}${x(0,18,36)}${x(12,18,36)}
        <g data-drag="1"><circle r="24" fill="url(#gMetal)" stroke="#7c848d" stroke-width="1.5"/>
        <circle r="19.5" fill="#2b3947" stroke="#4a5866"/></g>
        <circle r="15" fill="#e2e7ec" stroke="#98a1ab" stroke-width="2" data-act="turn" style="cursor:grab"/>
        <path d="M-15 0 A15 15 0 0 1 15 0" fill="none" stroke="#b3bac2" stroke-width="1" pointer-events="none"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-12" stroke="#2f5d94" stroke-width="3.5" stroke-linecap="round" data-act="turn" transform="rotate(${-135+270*(+t.pos||0)})"/>
        <text class="partname" y="-29">${n.id}</text>`;case"buzzer":return`${x(-6,10,32)}${x(6,10,32)}
        <g data-drag="1"><circle r="19" fill="url(#gBlack)" stroke="#4a4f57" stroke-width="2"/>
        <circle r="13.5" fill="none" stroke="#33383f" stroke-width="2.5"/>
        <circle r="4" fill="#0a0c0e" stroke="#33383f"/>
        <text x="-9" y="-7" fill="#9aa3ad" font-size="8" text-anchor="middle">+</text></g>
        <g class="bw" opacity="0" fill="none" stroke="#9fe" stroke-width="2"><path d="M22 -8 a14 14 0 0 1 0 16"/><path d="M28 -13 a22 22 0 0 1 0 26"/></g>
        <text class="partname" y="-25">${n.id}</text>`;case"servo":return`<g stroke-width="2.5" fill="none"><path d="M-12 4 L-12 26" stroke="#7b4a2c"/><path d="M0 4 L0 26" stroke="#c0392b"/><path d="M12 4 L12 26" stroke="#e67e22"/></g>
        <g data-drag="1"><rect x="-38" y="-16" width="76" height="32" rx="4" fill="url(#gServo)"/>
        <rect x="-46" y="-5" width="9" height="10" rx="2" fill="#2c4a6e"/>${W(-41.5,0,1.8)}
        <rect x="37" y="-5" width="9" height="10" rx="2" fill="#2c4a6e"/>${W(41.5,0,1.8)}
        <rect x="-30" y="-12" width="46" height="9" rx="2" fill="#dfe4ea" opacity=".92"/>
        <text x="-7" y="-5.5" font-size="6" fill="#20303f" text-anchor="middle" font-weight="700">SG90 9g</text>
        <circle cx="-20" cy="0" r="10" fill="#152637" stroke="#0d1a28"/></g>
        <g class="horn" transform="translate(-20 0) rotate(-90)"><rect x="-3" y="-3" width="30" height="6" rx="3" fill="#f2f4f6" stroke="#b9bfc6"/><circle cx="22" cy="0" r="1.6" fill="#aab"/><circle r="4.5" fill="#dfe3e8" stroke="#9aa1a9"/></g>
        <text class="partname" y="-22">${n.id}</text>`;case"seg7":return`<g data-drag="1"><rect x="-58" y="-46" width="116" height="92" rx="6" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-52" y="-40" width="104" height="80" rx="4" fill="#241f22"/>
        ${Object.entries({a:[-14,-32,28,6],g:[-14,-3,28,6],d:[-14,26,28,6],f:[-20,-28,6,28],b:[14,-28,6,28],e:[-20,2,6,28],c:[14,2,6,28]}).map(([r,[i,E,s,o]])=>`<rect class="sg-${r}" x="${i}" y="${E}" width="${s}" height="${o}" rx="2.5" fill="#3a1717"/>`).join("")}
        <circle class="sg-dp" cx="28" cy="29" r="3.5" fill="#3a1717"/></g>
        ${[-48,-36,-24,-12,0,12,24,36,48].map(r=>`<line x1="${r}" y1="46" x2="${r}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <text class="partname" y="-52">${n.id}</text>`;case"seg4":{let e={a:[-14,-32,28,6],g:[-14,-3,28,6],d:[-14,26,28,6],f:[-20,-28,6,28],b:[14,-28,6,28],e:[-20,2,6,28],c:[14,2,6,28]},r=[-75,-25,25,75],i="";return r.forEach((E,s)=>{i+=`<g transform="translate(${E} 0)">${Object.entries(e).map(([o,[C,l,a,B]])=>`<rect class="sg-${o}${s+1}" x="${C}" y="${l}" width="${a}" height="${B}" rx="2.5" fill="#3a1717"/>`).join("")}<circle class="sg-dp${s+1}" cx="28" cy="29" r="3.5" fill="#3a1717"/></g>`}),`<g data-drag="1"><rect x="-104" y="-46" width="208" height="92" rx="6" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-98" y="-40" width="196" height="80" rx="4" fill="#241f22"/>${i}
        <rect x="-6" y="-8" width="4" height="4" fill="#3a1717" transform="translate(-46 0)"/></g>
        ${b.seg4.pins.map(E=>`<line x1="${E.x}" y1="46" x2="${E.x}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <text class="partname" y="-52">${n.id}</text>`}case"ledbar":{let e="";for(let r=0;r<10;r++)e+=`<rect class="lbw${r+1}" x="${-50+r*11}" y="-13" width="8" height="26" rx="1.5" fill="#33151a"/>`;return`${b.ledbar.pins.map(r=>`<line x1="${r.x}" y1="20" x2="${r.x}" y2="30" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-58" y="-20" width="132" height="40" rx="4" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-54" y="-16" width="124" height="32" rx="2" fill="#201417"/>${e}</g>
        <text class="partname" y="-26">${n.id}</text>`}case"ldr":return`${x(-6,12,34)}${x(6,12,34)}
        <g data-drag="1"><circle r="17" fill="#c9a24a" stroke="#7a5d1c" stroke-width="2"/>
        <circle r="14" fill="#8a4b2a"/>
        <path d="M-9 -8 Q-4 -11 0 -8 T9 -8 M-11 -2 Q-5 -5 0 -2 T11 -2 M-9 4 Q-4 1 0 4 T9 4 M-6 10 Q-2 8 2 10 T8 9" stroke="#e8d9a8" stroke-width="2" fill="none"/>
        <circle r="17" fill="url(#gGlass)" opacity=".35"/></g>
        <text class="partname" y="-22">${n.id}</text>${A0(-18,-18,36,36)}`;case"lcd1602":return`<g data-drag="1"><rect x="-100" y="-34" width="200" height="72" rx="5" fill="url(#gPcb)" stroke="#144430"/>
        ${W(-94,-28)}${W(94,-28)}${W(-94,32)}${W(94,32)}
        <rect x="-92" y="-26" width="184" height="46" rx="3" fill="#10151c" stroke="#3a4149" stroke-width="2"/>
        <rect x="-88" y="-22" width="176" height="38" rx="2" fill="#8fd44e"/>
        <rect x="-88" y="-22" width="176" height="10" rx="2" fill="#b8e986" opacity=".5"/></g>
        <g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="14" fill="#1c3313" style="white-space:pre">
          <text class="lcdr0" x="-84" y="-6" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text>
          <text class="lcdr1" x="-84" y="14" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text></g>
        <text x="-96" y="32" fill="#9fb0c0" font-size="7">LCD1602 (power pins are decorative)</text>
        ${[-48,-36,-24,-12,0,12,24,36,48].map(e=>`<line x1="${e}" y1="38" x2="${e}" y2="44" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <text class="partname" y="-40">${n.id}</text>`;case"bb":{let e=b.bb.pins.map(s=>`<rect x="${s.x-2.5}" y="${s.y-2.5}" width="5" height="5" rx="1" fill="#4a4f55"/>`).join(""),r=Array.from({length:6},(s,o)=>{let C=o===0?1:o*5,l=(C-15.5)*12;return`<text x="${l}" y="-56" fill="#8a8f95" font-size="6" text-anchor="middle">${C}</text><text x="${l}" y="84" fill="#8a8f95" font-size="6" text-anchor="middle">${C}</text>`}).join(""),i=Object.entries(U0).map(([s,o])=>`<text x="-186" y="${o+2}" fill="#8a8f95" font-size="6" text-anchor="middle">${s}</text><text x="186" y="${o+2}" fill="#8a8f95" font-size="6" text-anchor="middle">${s}</text>`).join("");return`<rect x="-194" y="-98" width="388" height="218" rx="8" fill="#e9e5d8" stroke="#bdb8a8" stroke-width="2" data-drag="1"/>
        <rect x="-186" y="9" width="372" height="12" fill="#cfcabb" data-drag="1"/><text x="0" y="18" fill="#9a957f" font-size="7" text-anchor="middle" pointer-events="none">drag the board here</text>${Object.entries(O0).map(([s,o])=>`<line x1="-156" y1="${o+(o<0?-7:7)}" x2="156" y2="${o+(o<0?-7:7)}" stroke="${s[1]==="+"?"#e74c3c":"#3b82f6"}" stroke-width="1.5"/><text x="-166" y="${o+2}" fill="${s[1]==="+"?"#e74c3c":"#3b82f6"}" font-size="8" text-anchor="middle">${s[1]}</text>`).join("")}${r}${i}${e}
        <text class="partname" y="-104">${n.id}</text>`}case"neo":{let e=Math.max(1,Math.min(16,+t.n||8)),r="";for(let i=0;i<e;i++)r+=`<g><rect x="${i*20-8}" y="-8" width="16" height="16" rx="2" fill="#e8e8e8" stroke="#b9b9b9"/><circle cx="${i*20-4}" cy="-4" r="1" fill="#c9b037"/><circle cx="${i*20+4}" cy="-4" r="1" fill="#c9b037"/><circle class="ng${i}" cx="${i*20}" cy="0" r="14" fill="#fff" opacity="0" style="filter:blur(5px)"/><circle class="np${i}" cx="${i*20}" cy="0" r="5.5" fill="#222" stroke="#999" stroke-width=".8"/></g>`;return`${x(-12,14,30)}${x(0,14,30)}${x(12,14,30)}
        <rect x="-16" y="-14" width="${e*20+4}" height="28" rx="3" fill="#20242a" data-drag="1"/>${r}
        <text class="partname" y="-20">${n.id}</text>`}case"hcsr04":{let e=r=>`<circle cx="${r}" cy="-3" r="13" fill="url(#gMetal)" stroke="#7b8087" stroke-width="2"/><circle cx="${r}" cy="-3" r="9" fill="#5a616a"/><circle cx="${r}" cy="-3" r="9" fill="none" stroke="#454b52" stroke-width="1" stroke-dasharray="2 2"/><circle cx="${r}" cy="-3" r="5" fill="none" stroke="#454b52" stroke-width="1" stroke-dasharray="2 2"/>`;return`${x(-18,20,34)}${x(-6,20,34)}${x(6,20,34)}${x(18,20,34)}
        <g data-drag="1"><rect x="-36" y="-22" width="72" height="42" rx="3" fill="url(#gPcbBlue)" stroke="#123a63"/>
        ${e(-17)}${e(17)}
        <rect x="-5" y="-20" width="10" height="6" rx="1" fill="url(#gMetal)"/>
        <text x="0" y="15" fill="#cfe6ff" font-size="7" text-anchor="middle">HC-SR04</text></g>
        <text class="partname" y="-28">${n.id} ${t.cm} cm</text>`}case"dht22":return`${x(-18,14,34)}${x(-6,14,34)}${x(6,14,34)}${x(18,14,34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#e8ecef" stroke="#aab"/>
        ${[-28,-22,-16,-10,-4,2].map(e=>`<line x1="-16" y1="${e}" x2="16" y2="${e}" stroke="#b9c0c6" stroke-width="2"/>`).join("")}
        <rect x="-24" y="-36" width="48" height="10" rx="4" fill="#fff" opacity=".5"/>
        <text x="0" y="10" fill="#334" font-size="7" text-anchor="middle">DHT22</text></g>
        <text class="partname" y="-42">${n.id} ${t.temp}&deg;C ${t.hum}%</text>`;case"tmp36":return`${x(-12,12,34)}${x(0,12,34)}${x(12,12,34)}
        <g data-drag="1"><path d="M-14 12 L-14 -8 A14 14 0 0 1 14 -8 L14 12 Z" fill="url(#gBlack)" stroke="#3c434c"/>
        <rect x="-14" y="4" width="28" height="8" fill="#14171b"/>
        <text x="0" y="0" fill="#cfd6dd" font-size="6.5" text-anchor="middle">TMP36</text></g>
        <text class="partname" y="-18">${n.id} ${t.temp}&deg;C</text>`;case"pir":return`${x(-12,26,42)}${x(0,26,42)}${x(12,26,42)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="44" rx="3" fill="url(#gPcb)" stroke="#144430"/>
        <circle cx="0" cy="-6" r="16" fill="url(#gDome)" stroke="#b8baac" stroke-width="1.5"/>
        <path d="M-11 -13 A16 16 0 0 1 11 -13 M-15 -4 A16 16 0 0 1 15 -4 M-11 5 A16 16 0 0 0 11 5" stroke="#c9cbbd" fill="none"/>
        <path d="M-5 -19 A16 16 0 0 1 5 -19 M-16 -6 A16 16 0 0 1 -16 6 M16 -6 A16 16 0 0 0 16 6" stroke="#c9cbbd" fill="none"/>
        <rect x="-22" y="12" width="8" height="10" rx="1" fill="#2a6fc0"/><rect x="14" y="12" width="8" height="10" rx="1" fill="#2a6fc0"/>
        <circle class="pled" cx="0" cy="19" r="2.5" fill="#ff3b3b" opacity="${t.motion?1:.15}"/></g>
        <text class="partname" y="-24">${n.id}</text>`;case"joystick":{let e=((t.x==null?.5:+t.x)-.5)*12,r=((t.y==null?.5:+t.y)-.5)*12;return`${b.joystick.pins.map(i=>`<line x1="${i.x}" y1="34" x2="${i.x}" y2="46" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-34" y="-30" width="68" height="64" rx="4" fill="url(#gPcb)" stroke="#144430"/>
        <rect x="-26" y="-22" width="20" height="18" rx="2" fill="url(#gBlack)"/><rect x="6" y="-22" width="20" height="18" rx="2" fill="url(#gBlack)"/>
        <circle r="17" fill="#10151c" stroke="#2c3644" stroke-width="2"/>
        <circle r="13" fill="none" stroke="#1d2630" stroke-width="3"/></g>
        <g class="stick" transform="translate(${e} ${r})"><rect x="-2.5" y="-16" width="5" height="16" rx="2" fill="url(#gMetal)"/>
        <circle cy="-18" r="7.5" fill="#c33" stroke="#7e1f1f" stroke-width="1.5" data-act="press" style="cursor:pointer"/>
        <circle cy="-20" r="3" fill="#e66" opacity=".5" pointer-events="none"/></g>
        <text class="partname" y="-36">${n.id}</text>`}case"relay":{let e=!!(n.state&&n.state.on);return`${b.relay.pins.map(r=>`<line x1="${r.x}" y1="20" x2="${r.x}" y2="32" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-46" y="-26" width="92" height="46" rx="4" fill="url(#gPcb)" stroke="#144430"/>
        <rect x="-40" y="-22" width="42" height="38" rx="3" fill="#2a6fc0" stroke="#17457e"/>
        <text x="-19" y="-8" fill="#dbe9fb" font-size="7" text-anchor="middle">SRD-05VDC</text>
        <circle cx="8" cy="-16" r="4" fill="#14161a"/><circle class="rled" cx="8" cy="-16" r="2.5" fill="#ff3b3b" opacity="${e?1:.15}"/>
        <g transform="translate(24 -2)"><line x1="-10" y1="6" x2="-10" y2="-10" stroke="#c9ced3" stroke-width="2"/><circle cx="-10" cy="6" r="2" fill="#e8c35a"/>
        <line class="arm" x1="-10" y1="6" x2="${e?4:-4}" y2="${e?4:-10}" stroke="#e8c35a" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="4" cy="4" r="2" fill="#e8c35a"/><circle cx="-4" cy="-12" r="2" fill="#e8c35a"/></g></g>
        <text class="partname" y="-32">${n.id} ${e?"on":"off"}</text>`}case"dcmotor":return`${x(-18,8,26,3)}${x(18,8,26,3)}
        <g data-drag="1"><rect x="-34" y="-4" width="12" height="16" rx="3" fill="#2c3138"/>
        <rect x="-24" y="-13" width="44" height="26" rx="12" fill="url(#gMetal)" stroke="#7c848d"/>
        <ellipse cx="20" cy="0" rx="5" ry="13" fill="#9aa1a9" stroke="#7c848d"/>
        <rect x="24" y="-2.5" width="10" height="5" fill="url(#gMetal)"/>
        <line x1="-18" y1="-4" x2="-18" y2="-13" stroke="#c9ced3" stroke-width="2"/><line x1="18" y1="-4" x2="18" y2="-13" stroke="#c9ced3" stroke-width="2"/></g>
        <g class="mrot" transform="rotate(0)"><line x1="29" y1="0" x2="33" y2="0" stroke="#444" stroke-width="2"/></g>
        <text class="partname" y="-18">${n.id}</text>`;case"nano":{let e=b.nano.pins,r=i=>i.startsWith("D")?i.slice(1):i==="AREF"?"AR":i.startsWith("GND")?"G":i==="3V3"?"3V":i==="RESET"?"RS":i;return`<g data-drag="1"><rect width="250" height="76" rx="6" fill="url(#gPcbBlue)" stroke="#123a63"/>
        <rect x="-14" y="22" width="34" height="32" rx="3" fill="url(#gMetal)" stroke="#878e98"/>
        <rect x="-8" y="28" width="22" height="20" rx="2" fill="#6f767f"/>
        <rect x="22" y="3" width="212" height="14" rx="2" fill="#111"/><rect x="22" y="59" width="196" height="14" rx="2" fill="#111"/>
        <rect x="96" y="32" width="40" height="18" rx="2" fill="url(#gBlack)"/><text x="116" y="43" fill="#aaa" font-size="6" text-anchor="middle">ATmega328</text>
        <rect x="140" y="36" width="12" height="6" rx="1" fill="url(#gMetal)"/>
        <text x="180" y="45" fill="#e6f0ff" font-size="10" font-weight="700" text-anchor="middle">NANO</text>
        <circle class="lg" cx="62" cy="36" r="8" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="62" cy="36" r="3" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="62" cy="36" r="3" fill="#fff" opacity="0"/>
        <text x="62" y="50" fill="#e6f0ff" font-size="6" text-anchor="middle">L</text></g>
        ${e.map(i=>`<text class="pinlbl" x="${i.x}" y="${i.side==="top"?28:54}" font-size="6">${r(i.n)}</text>`).join("")}`}case"dht11":return`${x(-18,14,34)}${x(-6,14,34)}${x(6,14,34)}${x(18,14,34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#3b82d6" stroke="#1d4f94"/>
        ${[-28,-22,-16,-10,-4,2].map(e=>`<line x1="-16" y1="${e}" x2="16" y2="${e}" stroke="#2a64ab" stroke-width="2"/>`).join("")}
        <rect x="-24" y="-36" width="48" height="10" rx="4" fill="#fff" opacity=".15"/>
        <text x="0" y="10" fill="#e8f1ff" font-size="7" text-anchor="middle">DHT11</text></g>
        <text class="partname" y="-42">${n.id} ${t.temp}&deg;C ${t.hum}%</text>`;case"sr595":return`${Array.from({length:8},(r,i)=>-42+i*12).map(r=>`<line x1="${r}" y1="0" x2="${r}" y2="6" stroke="#c9ced3" stroke-width="2"/><line x1="${r}" y1="18" x2="${r}" y2="24" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-50" y="5" width="100" height="14" rx="2" fill="url(#gBlack)"/><path d="M-50 9 a4 4 0 0 1 0 6" fill="#565e68"/>
        <circle cx="-44" cy="9" r="1.2" fill="#8a8f95"/>
        <text x="0" y="15.5" fill="#bbb" font-size="7" text-anchor="middle" pointer-events="none">74HC595</text></g>
        <text class="srq partname" y="-8" font-family="monospace">Q 00000000</text>
        <text fill="#8a8f95" font-size="5" y="-2" x="-42" pointer-events="none">VCC Q0 DS OE STCP SHCP MR Q7S</text>`;case"keypad":{let e=["1","2","3","A","4","5","6","B","7","8","9","C","*","0","#","D"],r="";for(let i=0;i<4;i++)for(let E=0;E<4;E++){let s=-44+E*24,o=-44+i*24;r+=`<g data-key="${i+1}${E+1}" data-act="key"><rect data-act="key" data-key="${i+1}${E+1}" x="${s}" y="${o}" width="20" height="20" rx="3" fill="#e2e6ea" stroke="#8a8f95"/><rect data-act="key" data-key="${i+1}${E+1}" x="${s}" y="${o}" width="20" height="7" rx="3" fill="#fff" opacity=".5"/><text data-act="key" data-key="${i+1}${E+1}" x="${s+10}" y="${o+14}" font-size="11" text-anchor="middle" fill="#222" style="pointer-events:none">${e[i*4+E]}</text></g>`}return`<g data-drag="1"><rect x="-52" y="-52" width="104" height="114" rx="6" fill="#2d333b" stroke="#454c55"/>
        <rect x="-48" y="-48" width="96" height="102" rx="4" fill="#39404a"/>${r}</g>
        ${b.keypad.pins.map(i=>`<line x1="${i.x}" y1="62" x2="${i.x}" y2="74" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <text class="partname" y="-58">${n.id}</text>`}case"stepper":return`${b.stepper.pins.map(e=>`<line x1="${e.x}" y1="34" x2="${e.x}" y2="50" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-44" y="14" width="88" height="24" rx="3" fill="url(#gPcb)" stroke="#144430"/><rect x="-22" y="20" width="44" height="12" fill="url(#gBlack)"/>
        <text x="0" y="29" fill="#9ab" font-size="6" text-anchor="middle" pointer-events="none">ULN2003</text>
        <rect x="30" y="18" width="10" height="8" rx="1" fill="#e8e8e8"/>
        <path d="M0 8 L0 -8" stroke="#c9ced3" stroke-width="3"/>
        <circle cx="0" cy="-22" r="30" fill="#3d6ea8" stroke="#203b5c" stroke-width="2"/><circle cx="0" cy="-22" r="24" fill="#2c4a6e"/>
        <rect x="-8" y="-32" width="16" height="10" rx="2" fill="#203b5c"/></g>
        <g transform="translate(0 -22)"><g class="rotor"><circle r="7" fill="#e5e7ea" stroke="#555"/><line x1="0" y1="0" x2="0" y2="-20" stroke="#d33" stroke-width="4" stroke-linecap="round"/></g></g>
        <text class="stdeg" x="0" y="-54" fill="#9fb0c0" font-size="8" text-anchor="middle"></text>
        <text class="partname" y="-62">${n.id}</text>`;case"oled":return`${b.oled.pins.map(e=>`<line x1="${e.x}" y1="42" x2="${e.x}" y2="58" stroke="#c9ced3" stroke-width="2"/>`).join("")}
        <g data-drag="1"><rect x="-76" y="-52" width="152" height="94" rx="5" fill="url(#gPcbBlue)" stroke="#123a63"/>
        ${W(-70,-46)}${W(70,-46)}
        <rect x="-66" y="-46" width="132" height="68" fill="#000" stroke="#2c3c50"/></g>
        <image class="oimg" x="-64" y="-44" width="128" height="64" preserveAspectRatio="none" style="image-rendering:pixelated" pointer-events="none"/>
        <text x="0" y="36" fill="#cfe0f0" font-size="7" text-anchor="middle" pointer-events="none">SSD1306 128x64 I2C 0x${(+t.addr||60).toString(16).toUpperCase()}</text>
        <text class="partname" y="-58">${n.id}</text>`;case"gnd":return`<line x1="0" y1="0" x2="0" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-10" y1="8" x2="10" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-6" y1="12" x2="6" y2="12" stroke="#ccc" stroke-width="2"/><line x1="-2" y1="16" x2="2" y2="16" stroke="#ccc" stroke-width="2"/>${A0(-12,0,24,18)}`;case"vcc":return`<line x1="0" y1="0" x2="0" y2="-8" stroke="#e74c3c" stroke-width="2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="#e74c3c" stroke-width="2"/><text y="-14" fill="#e74c3c" font-size="9" text-anchor="middle">5V</text>${A0(-12,-18,24,18)}`;case"uno":{let e=b.uno.pins,r=i=>i.startsWith("D")?i.slice(1):i==="AREF"?"AR":i.startsWith("GND")?"G":i==="3V3"?"3V":i==="RESET"?"RS":i;return`<g data-drag="1"><rect width="270" height="180" rx="10" fill="url(#gTeal)" stroke="#084b58"/>
        ${W(14,14,3)}${W(256,14,3)}${W(14,166,3)}${W(256,166,3)}
        <rect x="-18" y="48" width="42" height="40" rx="3" fill="url(#gMetal)" stroke="#878e98"/>
        <rect x="-12" y="54" width="30" height="28" rx="2" fill="#6f767f"/>
        <rect x="-10" y="112" width="34" height="34" rx="3" fill="url(#gBlack)"/>
        <rect x="-4" y="118" width="22" height="22" rx="2" fill="#0c0e11"/>
        <rect x="22" y="3" width="228" height="14" rx="2" fill="#111"/><rect x="62" y="163" width="170" height="14" rx="2" fill="#111"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="url(#gBlack)"/>
        ${Array.from({length:14},(i,E)=>`<rect x="${98+E*7.6}" y="58" width="3" height="4" fill="#c9ced3"/><rect x="${98+E*7.6}" y="96" width="3" height="4" fill="#c9ced3"/>`).join("")}
        <text x="150" y="83" fill="#aaa" font-size="9" text-anchor="middle">ATmega328P</text>
        <rect x="222" y="66" width="26" height="12" rx="2" fill="url(#gMetal)"/>
        <rect x="222" y="104" width="34" height="14" rx="2" fill="#dfe3e8"/><circle cx="229" cy="111" r="4" fill="#aab"/><circle cx="245" cy="111" r="4" fill="#aab"/>
        <text x="140" y="140" fill="#e6f7fb" font-size="15" font-weight="700" text-anchor="middle">ARDUINO UNO</text>
        <circle class="lg" cx="222" cy="40" r="10" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="222" cy="40" r="4" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="222" cy="40" r="4" fill="#fff" opacity="0"/>
        <text x="222" y="56" fill="#e6f7fb" font-size="8" text-anchor="middle">L</text>
        <circle cx="60" cy="130" r="3" fill="#27e06b" opacity=".7"/><text x="60" y="142" fill="#e6f7fb" font-size="7" text-anchor="middle">ON</text></g>
        ${e.map(i=>`<text class="pinlbl" x="${i.x}" y="${i.side==="top"?29:156}">${r(i.n)}</text>`).join("")}`}}return""}var j0=[{id:"blink",title:"Blink",desc:"The classic. Blinks the on-board LED and an external LED.",code:`// Blink: the classic. The external LED is on pin 8 (through a 220 ohm resistor),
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
:00000001FF`},{id:"lcd",title:"LCD1602 hello",desc:"LiquidCrystal on an HD44780 LCD (4-bit mode).",code:`// LCD1602 in 4-bit mode: LiquidCrystal(rs, enable, d4, d5, d6, d7).
#include <LiquidCrystal.h>

LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
int seconds = 0;

void setup() {
  lcd.begin(16, 2);
  lcd.print("Tinkerbench");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print("Uptime: ");
  lcd.print(seconds);
  lcd.print(" s   ");
  delay(1000);
  seconds++;
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"lcd1",type:"lcd1602",x:560,y:60,rot:0,props:{}}],wires:[{a:"uno.D12",b:"lcd1.RS",color:"#f39c12"},{a:"uno.D11",b:"lcd1.E",color:"#f1c40f"},{a:"uno.D5",b:"lcd1.D4",color:"#27ae60"},{a:"uno.D4",b:"lcd1.D5",color:"#2e86de"},{a:"uno.D3",b:"lcd1.D6",color:"#8e44ad"},{a:"uno.D2",b:"lcd1.D7",color:"#ecf0f1"},{a:"lcd1.VSS",b:"uno.GND.1",color:"#222"},{a:"lcd1.VDD",b:"uno.5V",color:"#e74c3c"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C9499020C9485000C9485000C94850006\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C94850000000008000201003B\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B0001020010204081020D00311241FBECFEF2E\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0E0E3F8E0B2\r
:1000D00002C005900D92A832B107D9F721E0A8E23D\r
:1000E000B1E001C01D92AB34B207E1F710E0CDE5FD\r
:1000F000D0E004C02197FE010E941004CC35D10746\r
:10010000C9F70E94E3020C9416040C94000090E0DE\r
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
:1001E0003E2BDACF3FB7F89480912F0190913001E8\r
:1001F000A0913101B091320126B5A89B05C02F3FD7\r
:1002000019F00196A11DB11D3FBFBA2FA92F982F3C\r
:100210008827BC01CD01620F711D811D911D42E037\r
:10022000660F771F881F991F4A95D1F70895AF92DF\r
:10023000BF92CF92DF92EF92FF920F931F93CF93D3\r
:10024000DF936C017B018B01040F151FEB015E0135\r
:10025000AE18BF08C017D10759F06991D601ED91CA\r
:10026000FC910190F081E02DC6010995892B79F769\r
:10027000C501DF91CF911F910F91FF90EF90DF901B\r
:10028000CF90BF90AF900895089590E080E00895DA\r
:10029000FC0101900020E9F73197AF01481B590B91\r
:1002A000BC0183E391E00C941701CF93DF93EC0141\r
:1002B00060E08E810E94A60061E08E810E94A6000F\r
:1002C00060E08E810E94A6008BE891E00197F1F733\r
:1002D000DF91CF910895CF92DF92EF92FF920F932B\r
:1002E0001F93CF93DF936C017C0187E0E80EF11C34\r
:1002F000D0E0C0E0062F10E0B8010C2E02C07595CA\r
:1003000067950A94E2F76170F70181917F010E947D\r
:10031000A6002196C430D10579F7C601DF91CF91AF\r
:100320001F910F91FF90EF90DF90CF900C945501AB\r
:10033000CF92DF92EF92FF920F931F93CF93DF93B1\r
:10034000EC01F62E642F8C810E94A6008D818F3FD8\r
:1003500019F060E00E94A6000F2D10E08F8584FF49\r
:1003600025C06E0187E0C80ED11CF12CE12CB8012C\r
:100370000E2C02C0759567950A94E2F76170F6013C\r
:1003800081916F010E94A600FFEFEF1AFF0A88E03B\r
:10039000E816F10461F7CE01DF91CF911F910F9123\r
:1003A000FF90EF90DF90CF900C945501B80184E05E\r
:1003B000759567958A95E1F7CE010E946B016F2DC7\r
:1003C000CE01DF91CF911F910F91FF90EF90DF90C1\r
:1003D000CF900C946B0140E0682F83E391E00C9484\r
:1003E0009801CF93DF93823029F490914201986075\r
:1003F00090934201809346011092470180E48093DC\r
:10040000480180E18093490180E580934A01809111\r
:1004100037010E948700809138018F3F11F00E94C0\r
:100420008700809139010E948700C3E3D1E09E01DB\r
:10043000235331408091420184FD0AC084E090E062\r
:100440002196281739073CF48E810E948700EFCF50\r
:1004500088E090E0F5CF8BE39DE00197F1F760E055\r
:10046000809137010E94A60060E0809139010E94CE\r
:10047000A600809138018F3F19F060E00E94A6002D\r
:100480008091420184FD39C063E083E391E00E94E2\r
:100490006B01CBE4D6E4CE010197F1F763E083E38F\r
:1004A00091E00E946B012197F1F763E083E391E013\r
:1004B0000E946B0183E592E00197F1F762E083E32C\r
:1004C00091E00E946B018091420180620E94EB01E9\r
:1004D00084E0809343018CE00E94EB0181E00E9464\r
:1004E000EB018BE39FE10197F1F782E080934401F8\r
:1004F00086E0DF91CF910C94EB0180620E94EB01CA\r
:100500008BE496E40197F1F78091420180620E94AA\r
:10051000EB0183E592E00197F1F78091420180625F\r
:100520000E94EB01D0CF41E00E94980181E090E071\r
:1005300008951F920F920FB60F9211242F933F939D\r
:100540008F939F93AF93BF9380912B0190912C0138\r
:10055000A0912D01B0912E0130912A0123E0230FAB\r
:100560002D3758F50196A11DB11D20932A018093C6\r
:100570002B0190932C01A0932D01B0932E0180911B\r
:100580002F0190913001A0913101B091320101967B\r
:10059000A11DB11D80932F0190933001A0933101D3\r
:1005A000B0933201BF91AF919F918F913F912F9165\r
:1005B0000F900FBE0F901F90189526E8230F0296FC\r
:1005C000A11DB11DD2CFCF93DF93CDB7DEB7A197D9\r
:1005D0000FB6F894DEBF0FBECDBF789484B58260AD\r
:1005E00084BD84B5816084BD85B5826085BD85B5D7\r
:1005F000816085BD80916E00816080936E00109255\r
:1006000081008091810082608093810080918100CF\r
:100610008160809381008091800081608093800060\r
:100620008091B10084608093B1008091B0008160BE\r
:100630008093B00080917A00846080937A008091EA\r
:100640007A00826080937A0080917A008160809342\r
:100650007A0080917A00806880937A001092C100BD\r
:1006600082E00E94F1018CE091E00E9448019AE052\r
:10067000892E912CA12CB12C00E010E0E0914601D4\r
:10068000E23008F075C0E150F0E0ED5CFE4F848987\r
:1006900080680E94EB0188E191E00E944801C090CF\r
:1006A0002801D09029010D2C000CEE08FF08F7FE60\r
:1006B00061C041E06DE283E391E00E94980122274E\r
:1006C0003327A9012C193D094E095F0919A2CE0152\r
:1006D00081967C01CA01B901A50194010E94EE0333\r
:1006E000605DF70162937F012115310541055105D8\r
:1006F00089F7E114F10419F0C7010E94480181E271\r
:1007000091E00E9448010E94F2002B013C0188EE1A\r
:10071000C82E83E0D82EE12CF12C0E94F20064193F\r
:10072000750986099709683E734081059105A8F30C\r
:10073000F1E0CF1AD108E108F10828EE420E23E0DB\r
:10074000521E611C711CC114D104E104F10429F78B\r
:10075000809128019091290101969093290180931D\r
:1007600028010115110509F489CF0E94000086CFE8\r
:10077000E1E08ACFA701960119A2CE0181967C0102\r
:10078000CA01B901A50194010E94EE03605DF70161\r
:1007900062937F01211531054105510589F7A9CFE4\r
:1007A000E3E3F1E01382128284E091E0918380839D\r
:1007B0008CE084838FEF85838BE0868385E087835D\r
:1007C00084E0808783E0818782E0828713861486B5\r
:1007D00015861686178681E00C94F101A1E21A2E87\r
:1007E000AA1BBB1BFD010DC0AA1FBB1FEE1FFF1FD5\r
:1007F000A217B307E407F50720F0A21BB30BE40B25\r
:10080000F50B661F771F881F991F1A9469F760956B\r
:100810007095809590959B01AC01BD01CF01089525\r
:10082000EE0FFF1F0590F491E02D0994F894FFCF8F\r
:1008300000000000930217014501440154696E6BEA\r
:10084000657262656E636800557074696D653A2003\r
:080850000020732020200000AD\r
:00000001FF`},{id:"ldr",title:"Photoresistor night light",desc:"LDR divider on A1 switches an LED.",code:`// Night light. A photoresistor and a 10k resistor form a divider on A1.
// Select the LDR in the circuit and move the light slider: below a threshold the LED turns on.
void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(A1);
  digitalWrite(9, light < 500 ? HIGH : LOW);
  Serial.print("A1 = ");
  Serial.println(light);
  delay(250);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"ldr1",type:"ldr",x:580,y:520,rot:0,props:{lux:300}},{id:"r2",type:"resistor",x:440,y:510,rot:0,props:{ohms:1e4}},{id:"r1",type:"resistor",x:440,y:170,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"yellow"}}],wires:[{a:"ldr1.1",b:"uno.5V",color:"#e74c3c"},{a:"ldr1.2",b:"uno.A1",color:"#f39c12"},{a:"r2.1",b:"uno.A1",color:"#f39c12"},{a:"r2.2",b:"uno.GND.3",color:"#222"},{a:"uno.D9",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C94C6010C9485000C9436020C9410029A\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C9485000000000024002700FB\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B0000000000000000000E80311241FBECFEF85\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0EEE7F8E0A0\r
:1000D00002C005900D92AC31B107D9F721E0ACE137\r
:1000E000B1E001C01D92A23CB207E1F710E0CDE5FE\r
:1000F000D0E004C02197FE010E943704CC35D1071F\r
:10010000C9F70E9468020C943D040C9400003FB7AC\r
:10011000F8948091210190912201A0912301B09146\r
:10012000240126B5A89B05C02F3F19F00196A11DFB\r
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
:100220009F4F821B91098F739927089585E291E072\r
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
:100370000895FC0101900020E9F73197AF01481B77\r
:10038000590BBC0185E291E00C94AC001F920F92D6\r
:100390000FB60F9211242F933F938F939F93AF9398\r
:1003A000BF9380911D0190911E01A0911F01B091FA\r
:1003B000200130911C0123E0230F2D3758F50196C1\r
:1003C000A11DB11D20931C0180931D0190931E015E\r
:1003D000A0931F01B09320018091210190912201EF\r
:1003E000A0912301B09124010196A11DB11D80931C\r
:1003F000210190932201A0932301B0932401BF9186\r
:10040000AF919F918F913F912F910F900FBE0F90C1\r
:100410001F90189526E8230F0296A11DB11DD2CF7B\r
:100420001F920F920FB60F9211242F933F934F9369\r
:100430005F936F937F938F939F93AF93BF93EF934C\r
:10044000FF9385E291E00E942A01FF91EF91BF9115\r
:10045000AF919F918F917F916F915F914F913F915C\r
:100460002F910F900FBE0F901F9018951F920F9213\r
:100470000FB60F9211242F938F939F93EF93FF93B7\r
:10048000E0913501F09136018081E0913B01F091DE\r
:100490003C0182FD1BC0908180913E018F5F8F7374\r
:1004A00020913F01821741F0E0913E01F0E0EB5DC9\r
:1004B000FE4F958F80933E01FF91EF919F918F9119\r
:1004C0002F910F900FBE0F901F9018958081F4CF41\r
:1004D000CF93DF93CDB7DEB7A1970FB6F894DEBF09\r
:1004E0000FBECDBF789484B5826084BD84B5816031\r
:1004F00084BD85B5826085BD85B5816085BD8091EF\r
:100500006E00816080936E00109281008091810066\r
:10051000826080938100809181008160809381005E\r
:10052000809180008160809380008091B100846020\r
:100530008093B1008091B00081608093B000809181\r
:100540007A00846080937A0080917A008260809340\r
:100550007A0080917A00816080937A0080917A009D\r
:10056000806880937A001092C100E9E9F0E024915C\r
:1005700045E8242E40E0342EF1018491882399F03F\r
:1005800090E0880F991FFC01E859FF4FA591B491A5\r
:10059000FC01EE58FF4F859194918FB7F8949C9190\r
:1005A000292B2C938FBFE0913501F091360182E029\r
:1005B0008083E0913101F09132011082E0913301AA\r
:1005C000F09134018FEC808310923D01E09139016C\r
:1005D000F0913A0186E08083E0913701F091380193\r
:1005E000808180618083E0913701F09138018081C2\r
:1005F00088608083E0913701F091380180818068C4\r
:100600008083E0913701F091380180818F7D808374\r
:100610002AE0422E512C612C712C00E010E0F1E414\r
:10062000F0937C0080917A00806480937A008091BE\r
:100630007A0086FDFCCFC0907800D0907900EDEA7A\r
:10064000F0E09491E9E9F0E08491F1012491222312\r
:1006500011F1992359F0933009F48BC008F07EC052\r
:10066000913009F48CC0923009F48DC0E22FF0E093\r
:10067000EE0FFF1FEE58FF4FA591B4919FB7F8946E\r
:100680002C91F4EFCF16F1E0DF060CF489C08095D1\r
:1006900082238C939FBF82E191E00E94B9010D2CCF\r
:1006A000000CEE08FF08F7FE7DC06DE285E291E0E8\r
:1006B0000E944C0122273327A9012C193D094E091C\r
:1006C0005F0919A2CE0181966C01CA01B901A3018B\r
:1006D00092010E941504605DF60162936F0121157D\r
:1006E00031054105510589F7C114D10419F0C6013E\r
:1006F0000E94B90188E191E00E94B9010E9487003F\r
:100700004B015C018AEFC82ED12CE12CF12C0E9408\r
:100710008700681979098A099B09683E7340810539\r
:100720009105A8F3F1E0CF1AD108E108F10828EE0D\r
:10073000820E23E0921EA11CB11CC114D104E1045D\r
:10074000F10429F70115110509F469CF0E9416017A\r
:10075000882309F464CF0E94000061CF9730B1F084\r
:100760009830D1F0943009F081CF909180009F7D36\r
:1007700003C0909180009F779093800077CF94B5CD\r
:100780009F7794BD73CF94B59F7DFBCF9091B000C0\r
:100790009F779093B0006ACF9091B0009F7DF9CF82\r
:1007A000822B77CFA701960119A2CE0181966C0109\r
:1007B000CA01B901A30192010E941504605DF6010E\r
:1007C00062936F01211531054105510589F78CCFE1\r
:1007D000E5E2F1E01382128288EE93E0A0E0B0E05F\r
:1007E00084839583A683B78384E091E0918380839B\r
:1007F00085EC90E09587848784EC90E097878687E6\r
:1008000080EC90E0918B808B81EC90E0938B828BDD\r
:1008100082EC90E0958B848B86EC90E0978B868BB6\r
:10082000118E128E138E148E0895A1E21A2EAA1B19\r
:10083000BB1BFD010DC0AA1FBB1FEE1FFF1FA21790\r
:10084000B307E407F50720F0A21BB30BE40BF50B8D\r
:10085000661F771F881F991F1A9469F76095709516\r
:10086000809590959B01AC01BD01CF010895EE0FDD\r
:0E087000FF1F0590F491E02D0994F894FFCF3E\r
:10087E00000000004C01AC00D90099010A01E8000B\r
:0C088E00FC004131203D20000D0A00005C\r
:00000001FF`},{id:"breadboard",title:"Breadboard blink",desc:"LED and resistor plugged into a breadboard. Columns connect, rails run along the edges.",code:`// Blink on a breadboard: the LED and resistor sit in the holes, columns connect a-e and f-j.
// Blink: the classic. The external LED is on pin 8 (through a 220 ohm resistor),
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
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"bb1",type:"bb",x:435,y:90,rot:0,props:{}},{id:"led1",type:"led",x:375,y:56,rot:0,props:{color:"red"}},{id:"r1",type:"resistor",x:417,y:66,rot:0,props:{ohms:220}}],wires:[{a:"uno.D8",b:"bb1.a17",color:"#2e86de"},{a:"bb1.a10",b:"bb1.T-3",color:"#222"},{a:"bb1.T-1",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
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
:00000001FF`},{id:"neopixel",title:"NeoPixel rainbow",desc:"Adafruit NeoPixel library driving an 8 pixel WS2812 strip.",code:`// Rainbow on an 8 pixel NeoPixel (WS2812) strip using the Adafruit NeoPixel library.
#include <Adafruit_NeoPixel.h>

#define PIN 6
#define N 8

Adafruit_NeoPixel strip(N, PIN, NEO_GRB + NEO_KHZ800);
long hue = 0;

void setup() {
  strip.begin();
  strip.setBrightness(80);
  strip.show();
}

void loop() {
  for (int i = 0; i < N; i++) {
    strip.setPixelColor(i, strip.ColorHSV(hue + i * 65536L / N));
  }
  strip.show();
  hue = (hue + 1024) % 65536;
  delay(40);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"neo1",type:"neo",x:400,y:100,rot:0,props:{n:8}}],wires:[{a:"uno.D6",b:"neo1.DIN",color:"#27ae60"},{a:"neo1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"neo1.GND",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945E000C9486000C9486000C94860080\r
:100010000C9486000C9486000C9486000C94860048\r
:100020000C9486000C9486000C9486000C94860038\r
:100030000C9486000C9486000C9486000C94860028\r
:100040000C94F2010C9486000C9486000C948600AB\r
:100050000C9486000C9486000C9486000C94860008\r
:100060000C9486000C9486000000000024002700F9\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B0000000000000000000EA03490411241FBEF4\r
:1000C000CFEFD8E0DEBFCDBF21E0A6E0B1E001C0B8\r
:1000D0001D92AD32B207E1F711E0A0E0B1E0EAEE27\r
:1000E000FBE002C005900D92A630B107D9F710E0F1\r
:1000F000CDE5D0E004C02197FE010E94BD04CC35BF\r
:10010000D107C9F70E943C020C94E8050C9400004A\r
:1001100090E0FC01EC55FF4F2491FC01E057FF4FAC\r
:100120003491FC01E458FF4FE491EE23B9F022230F\r
:1001300039F02330F1F098F4213009F1223019F12F\r
:10014000F0E0EE0FFF1FEE58FF4FA591B4918FB76F\r
:10015000F894EC9130953E233C938FBF089527305F\r
:10016000A9F02830C9F0243059F7809180008F7DA4\r
:1001700003C0809180008F7780938000E1CF84B5A9\r
:100180008F7784BDDDCF84B58F7DFBCF8091B000AC\r
:100190008F778093B000D4CF8091B0008F7DF9CF5E\r
:1001A000CF93DF9390E0FC01E057FF4F24918458F8\r
:1001B0009F4FFC0184918823D1F090E0880F991F14\r
:1001C000FC01E859FF4FA591B491FC01EE58FF4F97\r
:1001D000C591D49161110EC09FB7F8948C91E22F14\r
:1001E000E0958E238C932881E223E8839FBFDF91E3\r
:1001F000CF9108958FB7F894EC91E22BEC938FBFD9\r
:10020000F6CF3FB7F89480910F0190911001A09123\r
:100210001101B091120126B5A89B05C02F3F19F01E\r
:100220000196A11DB11D3FBFBA2FA92F982F882776\r
:10023000BC01CD01620F711D811D911D42E0660F51\r
:10024000771F881F991F4A95D1F708950F931F9321\r
:10025000CF93DF93CDB7DEB729970FB6F894DEBF03\r
:100260000FBECDBF0E940101009122011091230118\r
:1002700020912401309125016017710782079307AF\r
:1002800040F46093220170932301809324019093A2\r
:100290002501009122011091230120912401309128\r
:1002A0002501601B710B820B930B6C327140810531\r
:1002B0009105C0F2F89480911701909118019A83EA\r
:1002C0008983E0911C01F0911D01DF01119680816D\r
:1002D000898790911301E0912601F0912701809187\r
:1002E0002801992309F445C09081982B9887908123\r
:1002F000809589238F838F818C8388E08B835885B9\r
:100300006F8149853B812C8189819A81508347FD8A\r
:10031000252F3A952083262F39F0441F00C0000076\r
:100320006083000000C0F2CF38E04D916083000090\r
:10033000019761F7F0932701E093260149873B83FA\r
:100340002C839A83898378940E940101609322010F\r
:1003500070932301809324019093250129960FB671\r
:10036000F894DEBF0FBECDBFDF91CF911F910F91EB\r
:1003700008959081982B98879081809589238F8309\r
:100380008F818E8388E08D8358856F8149853D817B\r
:100390002E8189819A81508347FD252F00C000C09E\r
:1003A000208300C000C000C000C000C06083000007\r
:1003B000262F3A9541F0441F000000C000C000C045\r
:1003C00000C000C0E8CF38E04D9100C0608300C09D\r
:1003D000019709F7F0932701E093260149873D83B0\r
:1003E0002E83AFCF1F920F920FB60F9211242F932F\r
:1003F0003F938F939F93AF93BF9380910B01909105\r
:100400000C01A0910D01B0910E0130910A0123E081\r
:10041000230F2D3758F50196A11DB11D20930A0118\r
:1004200080930B0190930C01A0930D01B0930E01EA\r
:1004300080910F0190911001A0911101B0911201D2\r
:100440000196A11DB11D80930F0190931001A093FF\r
:100450001101B0931201BF91AF919F918F913F9184\r
:100460002F910F900FBE0F901F90189526E8230F25\r
:100470000296A11DB11DD2CFCF93DF9300D000D043\r
:100480001F92CDB7DEB7789484B5826084BD84B501\r
:10049000816084BD85B5826085BD85B5816085BD7F\r
:1004A00080916E00816080936E0010928100809137\r
:1004B00081008260809381008091810081608093BF\r
:1004C0008100809180008160809380008091B100E4\r
:1004D00084608093B1008091B00081608093B0000F\r
:1004E00080917A00846080937A0080917A008260A3\r
:1004F00080937A0080917A00816080937A00809165\r
:100500007A00806880937A001092C100809119016E\r
:1005100090911A0197FD2DC061E00E94D00080915A\r
:1005200019010E94880081E08093140160911B01F1\r
:1005300020911C0130911D01613521F16150E1F0E4\r
:1005400070E08FEF90E50E945904F9014091170186\r
:1005500050911801CF01821B930B8417950778F4F3\r
:100560004081469FC001479F900D11249083319692\r
:10057000EDCF10921401DACF70E060E0E6CF81E5B4\r
:1005800080931B0180911C0190911D01892B11F01A\r
:100590000E9426010AEF1CEFC0900601D0900701CF\r
:1005A000E0900801F0900901F60150E040E09F0161\r
:1005B000AAEFB5E00E948C044B015C0120E8920E8A\r
:1005C000A11CB11C4501BB2497FCB094AB2CC40109\r
:1005D0003EEF831631E0930608F0C7C0282D8F3F09\r
:1005E000910508F4E5C03EEF381960E02FEF8091E7\r
:1005F0001501909116014817590708F068C0232E7D\r
:10060000312CC101B0E0A0E0DC0199278827698383\r
:100610001A8269817A814B01B12CA12C862B9929F0\r
:10062000AA29BB292B831C822B813C814901B12C37\r
:10063000A12CBA2CA92C982C882488299929AA297C\r
:10064000BB294D01AA24BB24492E5A2E6B2E772498\r
:10065000342D282F60911B016D836623A9F02D8115\r
:10066000622F70E0689D9001699D300D789D300D7E\r
:100670001124832E3D81349D20011124352D6D815F\r
:10068000689FC0011124292FA091210160911C01B4\r
:1006900070911D0180911E01A81390C0CA01880F9E\r
:1006A000991F840F951F860F971FA0911E01A80FF9\r
:1006B000B92FB11D8C92A0911F01A80FB92FB11DA8\r
:1006C0003C9330912001830F911DDC012C934F5FEF\r
:1006D0005F4FF05E4830510509F069CF80911C01F1\r
:1006E00090911D01892B11F00E942601C701B601CE\r
:1006F0007C5F8F4F9F4F20E030E041E050E00E9450\r
:100700006D04609306017093070180930801909334\r
:1007100009010E9401014B015C0188E2C82ED12C25\r
:10072000E12CF12C0E940101681979098A099B09C1\r
:10073000683E734081059105A8F3B1E0CB1AD1085A\r
:10074000E108F10828EE820E23E0921EA11CB11CE4\r
:10075000C114D104E104F10429F760E070E0672BD3\r
:1007600009F41ACF0E94000017CF6CEF861663E0E1\r
:10077000960668F462E0680D2FEF7DEF871672E051\r
:10078000970618F0212F28196FEF30E030CFAAEF2D\r
:100790008A16A5E09A0679F0602F6819BBEF8B16D0\r
:1007A000B4E09B0648F434E0380D6FEF20E01FCF33\r
:1007B00060E03FEF1CCF60E020E0FBCFCA01880F74\r
:1007C000991F880F991F860F971FA80FB92FB11D6A\r
:1007D0001C926BCF1092140110921B0110922201F7\r
:1007E00010922301109224011092250181E0809340\r
:1007F000210180931E0110921F0192E0909320012D\r
:100800008093130188E190E0909318018093170181\r
:100810000E94C30490931D0180931C01009781F1F5\r
:1008200028E1FC0111922A95E9F788E090E0909385\r
:1008300016018093150186E090E090931A01809351\r
:10084000190180911401882339F061E086E00E944B\r
:10085000D00086E00E948800E2E8F0E0E491F0E059\r
:10086000EE0FFF1FEE58FF4F859194919093270153\r
:1008700080932601E6E9F0E0E491E09328010895F1\r
:100880001092180110921701109216011092150182\r
:10089000D2CF80911C0190911D010E945F05809133\r
:1008A000190190911A0197FD03C060E00C94D000EB\r
:1008B0000895AA1BBB1B51E107C0AA1FBB1FA617A7\r
:1008C000B70710F0A61BB70B881F991F5A95A9F7F9\r
:1008D00080959095BC01CD010895052E97FB1EF4DF\r
:1008E00000940E94840457FD07D00E949B0407FCDB\r
:1008F00003D04EF40C948404509540953095219586\r
:100900003F4F4F4F5F4F089590958095709561953B\r
:100910007F4F8F4F9F4F0895A29FB001B39FC0019B\r
:10092000A39F700D811D1124911DB29F700D811D1B\r
:100930001124911D0895A1E21A2EAA1BBB1BFD01D3\r
:100940000DC0AA1FBB1FEE1FFF1FA217B307E407AE\r
:10095000F50720F0A21BB30BE40BF50B661F771F06\r
:10096000881F991F1A9469F76095709580959095E6\r
:100970009B01AC01BD01CF010895EE0FFF1F059053\r
:10098000F491E02D09940F931F93CF93DF9382305E\r
:10099000910510F482E090E0E0912B01F0912C01A0\r
:1009A00030E020E0B0E0A0E0309799F42115310567\r
:1009B00009F44AC0281B390B24303105D8F58A8147\r
:1009C0009B816115710589F1FB0193838283FE018F\r
:1009D00011C0408151810281138148175907E0F00D\r
:1009E0004817590799F4109761F012960C931297D3\r
:1009F00013961C933296CF01DF91CF911F910F91E7\r
:100A0000089500932B0110932C01F4CF211531058B\r
:100A100051F04217530738F0A901DB019A01BD01DB\r
:100A2000DF01F801C1CFEF01F9CF90932C01809342\r
:100A30002B01CDCFFE01E20FF31F81939193225042\r
:100A4000310939832883D7CF2091290130912A0198\r
:100A5000232B41F4209102013091030130932A01AC\r
:100A600020932901209100013091010121153105C8\r
:100A700041F42DB73EB74091040150910501241B6C\r
:100A8000350BE0912901F0912A01E217F307A0F458\r
:100A90002E1B3F0B2817390778F0AC014E5F5F4FD4\r
:100AA0002417350748F04E0F5F1F50932A014093DB\r
:100AB0002901819391939FCFF0E0E0E09CCFCF9309\r
:100AC000DF930097E9F0FC01329713821282A09124\r
:100AD0002B01B0912C01ED0130E020E01097A1F442\r
:100AE00020813181820F931F2091290130912A01A9\r
:100AF0002817390709F061C0F0932A01E093290112\r
:100B0000DF91CF910895EA01CE17DF07E8F54A811A\r
:100B10005B819E0141155105B1F7E901FB83EA8331\r
:100B200049915991C40FD51FEC17FD0761F48081DD\r
:100B300091810296840F951FE901998388838281B0\r
:100B400093819B838A83F0E0E0E012968D919C91E3\r
:100B500013970097B9F52D913C911197CD0102960D\r
:100B6000820F931F2091290130912A0128173907FC\r
:100B700039F6309751F510922C0110922B01B09359\r
:100B80002A01A0932901BCCFD383C2834081518124\r
:100B9000840F951FC817D90761F44E5F5F4F888196\r
:100BA0009981480F591F518340838A819B81938388\r
:100BB00082832115310509F0B0CFF0932C01E09329\r
:100BC0002B019ECFFD01DC01C0CF13821282D7CF53\r
:100BD00010E0CDE5D0E004C0FE010E94BD042196E6\r
:0A0BE000CE35D107C9F7F894FFCF16\r
:060BEA0000002D01800057\r
:00000001FF`},{id:"sonar",title:"HC-SR04 distance",desc:"pulseIn on the echo pin. Change the distance with the slider.",code:`// HC-SR04 distance meter. Prints the distance and lights the LED when something is closer than 20 cm.
// Click the sensor in the circuit and move the Distance slider to "move" the object.
const int TRIG = 9;
const int ECHO = 10;
const int LED = 8;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long us = pulseIn(ECHO, HIGH, 30000);
  int cm = us / 58;
  if (us == 0) {
    Serial.println("no echo");
  } else {
    Serial.print("Distance: ");
    Serial.print(cm);
    Serial.println(" cm");
  }
  digitalWrite(LED, us > 0 && cm < 20);
  delay(300);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"us1",type:"hcsr04",x:580,y:120,rot:0,props:{cm:120}},{id:"r1",type:"resistor",x:440,y:170,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"red"}}],wires:[{a:"us1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"us1.TRIG",b:"uno.D9",color:"#f1c40f"},{a:"us1.ECHO",b:"uno.D10",color:"#27ae60"},{a:"us1.GND",b:"uno.GND.1",color:"#222"},{a:"uno.D8",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C9462000C948A000C948A000C948A0070\r
:100010000C948A000C948A000C948A000C948A0038\r
:100020000C948A000C948A000C948A000C948A0028\r
:100030000C948A000C948A000C948A000C948A0018\r
:100040000C9448020C948A000C94B8020C9492020E\r
:100050000C948A000C948A000C948A000C948A00F8\r
:100060000C948A000C948A000000000023002600F3\r
:10007000290000000000240027002A0000000000E2\r
:10008000250028002B0004040404040404040202D4\r
:100090000202020203030303030301020408102007\r
:1000A0004080010204081020010204081020000012\r
:1000B0000008000201000003040700000000000027\r
:1000C00000009A0411241FBECFEFD8E0DEBFCDBFE1\r
:1000D00011E0A0E0B1E0E0E2FAE002C005900D928C\r
:1000E000AC32B107D9F721E0ACE2B1E001C01D921A\r
:1000F000A23DB207E1F710E0C2E6D0E004C02197CC\r
:10010000FE010E940805C136D107C9F70E942F03DE\r
:100110000C940E050C94000090E0FC01E255FF4F9A\r
:100120002491FC01E656FF4F3491FC01EA57FF4F42\r
:10013000E491EE23C9F0222339F0233001F1A8F431\r
:10014000213019F1223029F1F0E0EE0FFF1FE458C1\r
:10015000FF4FA591B4918FB7F894EC91611126C02F\r
:1001600030953E233C938FBF08952730A9F0283067\r
:10017000C9F0243049F7809180008F7D03C08091C1\r
:1001800080008F7780938000DFCF84B58F7784BD28\r
:10019000DBCF84B58F7DFBCF8091B0008F778093CC\r
:1001A000B000D2CF8091B0008F7DF9CF3E2BDACF57\r
:1001B000CF93DF9390E0FC01E656FF4F24918A57DE\r
:1001C0009F4FFC0184918823D1F090E0880F991F04\r
:1001D000FC01EE58FF4FA591B491FC01E458FF4F8C\r
:1001E000C591D49161110EC09FB7F8948C91E22F04\r
:1001F000E0958E238C932881E223E8839FBFDF91D3\r
:10020000CF9108958FB7F894EC91E22BEC938FBFC8\r
:10021000F6CF3FB7F8948091310190913201A091CF\r
:100220003301B091340126B5A89B05C02F3F19F0CA\r
:100230000196A11DB11D3FBFBA2FA92F982F882766\r
:10024000BC01CD01620F711D811D911D42E0660F41\r
:10025000771F881F991F4A95D1F70895AF92BF92D3\r
:10026000CF92DF92EF92FF920F931F93CF93DF9382\r
:100270006C017B018B01040F151FEB015E01AE18B1\r
:10028000BF08C017D10759F06991D601ED91FC91D3\r
:100290000190F081E02DC6010995892B79F7C50100\r
:1002A000DF91CF911F910F91FF90EF90DF90CF9052\r
:1002B000BF90AF900895FC01538D448D252F30E001\r
:1002C000842F90E0821B930B541710F0CF96089563\r
:1002D00001970895FC01918D828D981761F0A28D90\r
:1002E000AE0FBF2FB11D5D968C91928D9F5F9F7356\r
:1002F000928F90E008958FEF9FEF0895FC01918D0C\r
:10030000828D981731F0828DE80FF11D858D90E078\r
:1003100008958FEF9FEF0895FC01918D228D892F15\r
:1003200090E0805C9F4F821B91098F7399270895FD\r
:1003300085E391E00E948C0121E0892B09F420E003\r
:10034000822F089580E090E0892B29F00E94980187\r
:1003500081110C9400000895FC01A48DA80FB92F01\r
:10036000B11DA35ABF4F2C91848D90E001968F73DD\r
:100370009927848FA689B7892C93A089B1898C91FC\r
:10038000837080648C93938D848D981306C002884B\r
:10039000F389E02D80818F7D80830895EF92FF9215\r
:1003A0000F931F93CF93DF93EC0181E0888F9B8D98\r
:1003B0008C8D98131AC0E889F989808185FF15C052\r
:1003C0009FB7F894EE89FF896083E889F989808175\r
:1003D0008370806480839FBF81E090E0DF91CF9144\r
:1003E0001F910F91FF90EF900895F62E0B8D10E066\r
:1003F0000F5F1F4F0F731127E02E8C8D8E110CC0D5\r
:100400000FB607FCFACFE889F989808185FFF5CF1F\r
:10041000CE010E94AC01F1CFEB8DEC0FFD2FF11D51\r
:10042000E35AFF4FF0829FB7F8940B8FEA89FB895C\r
:1004300080818062CFCFCF93DF93EC01888D8823BA\r
:10044000B9F0AA89BB89E889F9898C9185FD03C037\r
:10045000808186FD0DC00FB607FCF7CF8C9185FF1C\r
:10046000F2CF808185FFEDCFCE010E94AC01E9CFB4\r
:10047000DF91CF910895FC0101900020E9F73197B9\r
:10048000AF01481B590BBC0185E391E00C942E0190\r
:100490001F920F920FB60F9211242F933F938F93B9\r
:1004A0009F93AF93BF9380912D0190912E01A091C6\r
:1004B0002F01B091300130912C0123E0230F2D3713\r
:1004C00058F50196A11DB11D20932C0180932D019B\r
:1004D00090932E01A0932F01B093300180913101B0\r
:1004E00090913201A0913301B09134010196A11D88\r
:1004F000B11D8093310190933201A0933301B093E9\r
:100500003401BF91AF919F918F913F912F910F90A7\r
:100510000FBE0F901F90189526E8230F0296A11D7D\r
:10052000B11DD2CF1F920F920FB60F9211242F93AD\r
:100530003F934F935F936F937F938F939F93AF936B\r
:10054000BF93EF93FF9385E391E00E94AC01FF918D\r
:10055000EF91BF91AF919F918F917F916F915F913B\r
:100560004F913F912F910F900FBE0F901F901895B4\r
:100570001F920F920FB60F9211242F938F939F9378\r
:10058000EF93FF93E0914501F09146018081E09166\r
:100590004B01F0914C0182FD1BC0908180914E0176\r
:1005A0008F5F8F7320914F01821741F0E0914E01D0\r
:1005B000F0E0EB5CFE4F958F80934E01FF91EF9141\r
:1005C0009F918F912F910F900FBE0F901F901895B4\r
:1005D0008081F4CFCF92DF92EF92FF920F931F931F\r
:1005E000E82FF92F05C0015011092109310961F1E6\r
:1005F000908196239417B9F305C001501109210980\r
:10060000310911F1908196239413F7CFC12CD12C8D\r
:10061000E12CF12C0AC08FEFC81AD80AE80AF80AB0\r
:100620000C151D052E053F0579F080818623841762\r
:1006300091F36C2D7D2D8E2D9F2D1F910F91FF908D\r
:10064000EF90DF90CF90089560E070E080E090E060\r
:100650001F910F91FF90EF90DF90CF900895CF936F\r
:10066000DF93CDB7DEB7A1970FB6F894DEBF0FBE0C\r
:10067000CDBF789484B5826084BD84B5816084BD2B\r
:1006800085B5826085BD85B5816085BD80916E0030\r
:10069000816080936E001092810080918100826061\r
:1006A000809381008091810081608093810080919E\r
:1006B00080008160809380008091B100846080938D\r
:1006C000B1008091B00081608093B00080917A0089\r
:1006D000846080937A0080917A00826080937A00AF\r
:1006E00080917A00816080937A0080917A0080689E\r
:1006F00080937A001092C100E0914501F09146018B\r
:1007000082E08083E0914101F09142011082E0910A\r
:100710004301F09144018FEC808310924D01E091F0\r
:100720004901F0914A0186E08083E0914701F09110\r
:100730004801808180618083E0914701F091480108\r
:10074000808188608083E0914701F0914801808139\r
:1007500080688083E0914701F091480180818F7D1E\r
:10076000808361E089E00E94D80060E08AE00E9416\r
:10077000D80061E088E00E94D8002AE0422E512C87\r
:10078000612C712C30E0232E30E0332E60E089E0C4\r
:100790000E948C0083E090E00197F1F761E089E02E\r
:1007A0000E948C0083E290E00197F1F760E089E01D\r
:1007B0000E948C00E4EAF0E06491E0E9F0E08491CA\r
:1007C000E82FF0E0EE0FFF1FE859FF4F859194915D\r
:1007D00000E315E720E030E0462F0E94EA026115B1\r
:1007E000710581059105B9F04B015C01FFEF8F1A8E\r
:1007F0009F0AAF0ABF0A2FE0B222C501B4012AE363\r
:1008000030E040E050E00E94E90469018901892854\r
:100810008A288B2851F482E191E00E943B028AE110\r
:1008200091E00E943B0260E03BC08DE191E00E94BC\r
:100830003B020D2C000CEE08FF08F7FE65C06DE2D0\r
:1008400085E391E00E94CE0122273327A9012C19CC\r
:100850003D094E095F0919A2CE0181967C01CA01AA\r
:10086000B901A30192010E94C704605DF701629380\r
:100870007F01211531054105510589F7E114F10486\r
:1008800019F0C7010E943B0288E291E00E943B02FE\r
:100890008AE191E00E943B0261E0043111051CF6FF\r
:1008A00088E00E948C000E9409014B015C018CE2EF\r
:1008B000C82EDD24D394E12CF12C0E940901681983\r
:1008C00079098A099B09683E734081059105A8F35F\r
:1008D000F1E0CF1AD108E108F10828EE820E23E0FA\r
:1008E000921EA11CB11CC114D104E104F10429F72A\r
:1008F0002114310409F44ACF0E949801882309F495\r
:1009000045CF0E94000042CFA701960119A2CE0157\r
:1009100081967C01CA01B901A30192010E94C7041A\r
:10092000605DF70162937F01211531054105510595\r
:1009300089F7A4CFE5E3F1E01382128288EE93E019\r
:10094000A0E0B0E084839583A683B78384E091E040\r
:100950009183808385EC90E09587848784EC90E098\r
:100960009787868780EC90E0918B808B81EC90E07C\r
:10097000938B828B82EC90E0958B848B86EC90E05D\r
:10098000978B868B118E128E138E148E0895A1E292\r
:100990001A2EAA1BBB1BFD010DC0AA1FBB1FEE1FF9\r
:1009A000FF1FA217B307E407F50720F0A21BB30B44\r
:1009B000E40BF50B661F771F881F991F1A9469F7C0\r
:1009C00060957095809590959B01AC01BD01CF011C\r
:1009D0000895052E97FB1EF400940E94000557FD14\r
:1009E00007D00E94C70407FC03D04EF40C94000506\r
:1009F00050954095309521953F4F4F4F5F4F08954B\r
:100A000090958095709561957F4F8F4F9F4F08957A\r
:100A1000EE0FFF1F0590F491E02D0994F894FFCF9D\r
:100A200000000000CE012E015B011B028C016A0157\r
:100A30007E016E6F206563686F000D0A0044697364\r
:0C0A400074616E63653A200020636D0055\r
:00000001FF`},{id:"dht",title:"DHT22 weather",desc:"DHT library reading temperature and humidity.",code:`// DHT22 temperature and humidity. Select the sensor in the circuit to change what it reports.
#include "DHT.h"

#define DHTPIN 2
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    Serial.println("Sensor read failed");
    return;
  }
  Serial.print("Humidity: ");
  Serial.print(h, 1);
  Serial.print(" %  Temperature: ");
  Serial.print(t, 1);
  Serial.println(" C");
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"dht1",type:"dht22",x:580,y:120,rot:0,props:{temp:24,hum:40}}],wires:[{a:"dht1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"dht1.DATA",b:"uno.D2",color:"#f39c12"},{a:"dht1.GND",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C9462000C948A000C948A000C948A0070\r
:100010000C948A000C948A000C948A000C948A0038\r
:100020000C948A000C948A000C948A000C948A0028\r
:100030000C948A000C948A000C948A000C948A0018\r
:100040000C94E3040C948A000C9453050C942D0535\r
:100050000C948A000C948A000C948A000C948A00F8\r
:100060000C948A000C948A000000000024002700F1\r
:100070002A0000000000250028002B0000000008D6\r
:10008000000201000003040700000000000000005F\r
:1000900000000000230026002900040404040404D6\r
:1000A0000404020202020202030303030303010227\r
:1000B00004081020408001020408102001020408F6\r
:1000C0001020850511241FBECFEFD8E0DEBFCDBFC5\r
:1000D00011E0A0E0B1E0EEE9F3E102C005900D927D\r
:1000E000A435B107D9F722E0A4E5B1E001C01D9223\r
:1000F000AD30B207E1F710E0C2E6D0E004C02197CE\r
:10010000FE010E94C709C136D107C9F70E94D20576\r
:100110000C94CD090C940000CF92DF92EF92FF92E5\r
:10012000CF93DF93B0910102A0E08111AB2F8091BA\r
:10013000020290E0880F991FAC0140575F4FC090BA\r
:100140000702D0900802E0900902F0900A0230E025\r
:1001500020E0FA01C591D491E881B90190E080E0F6\r
:10016000EB23EA130AC02F5F3F4F6C157D058E0508\r
:100170009F0578F36FEF7FEFCB01DF91CF91FF9079\r
:10018000EF90DF90CF900895CF93DF9390E0FC0144\r
:10019000E255FF4F249186569F4FFC01849188239E\r
:1001A000D1F090E0880F991FFC01E859FF4FA5910D\r
:1001B000B491FC01EE58FF4FC591D491623071F4B7\r
:1001C0009FB7F8943C91822F809583238C93E8818C\r
:1001D0002E2B28839FBFDF91CF9108958FB7F8947E\r
:1001E000EC912E2B2C938FBFF6CF3FB7F8948091D4\r
:1001F000550190915601A0915701B091580126B533\r
:10020000A89B05C02F3F19F00196A11DB11D3FBF4E\r
:10021000BA2FA92F982F8827BC01CD01620F711D1D\r
:10022000811D911D42E0660F771F881F991F4A9517\r
:10023000D1F708958F929F92AF92BF92CF92DF92A3\r
:10024000EF92FF924B015C010E94F5006B017C0173\r
:100250000E94F5006C197D098E099F09683E734064\r
:1002600081059105A8F321E0821A9108A108B1083F\r
:1002700088EEC80E83E0D81EE11CF11C81149104A5\r
:10028000A104B10429F7FF90EF90DF90CF90BF90C9\r
:10029000AF909F908F9008958F929F92AF92BF9250\r
:1002A000EF92FF920F931F93CF93DF93CDB7DEB7FB\r
:1002B000C054D1400FB6F894DEBF0FBECDBF2FB7EC\r
:1002C000F8948091590190915A01A0915B01B091ED\r
:1002D0005C012FBF4091030250910402609105021E\r
:1002E000709106028C019D01041B150B260B370B28\r
:1002F000B901A801403D574061057105A0F4809106\r
:100300000B02C05CDE4F0FB6F894DEBF0FBECDBF50\r
:10031000DF91CF911F910F91FF90EF90BF90AF9021\r
:100320009F908F9008958093030290930402A0936E\r
:100330000502B09306021092FE011092FD01109288\r
:10034000FC011092FB011092FA0162E08091FF0122\r
:100350000E94C40061E070E080E090E00E941A0119\r
:1003600061E08091FF010E94C4008091FF0190E054\r
:10037000FC01E458FF4F2491FC01E255FF4F3491FA\r
:10038000FC01E656FF4FE491EE23D9F0222359F009\r
:10039000233009F44BC008F03EC0213009F44CC0B2\r
:1003A000223009F44DC0F0E0EE0FFF1FEE58FF4F72\r
:1003B000A591B4918FB7F894EC9130953E233C937E\r
:1003C0008FBF809100028551823008F046C08BE2D9\r
:1003D00091E10197F1F762E08091FF010E94C40072\r
:1003E00080910C0290E08230910538F0880F991FBF\r
:1003F000880F991F05970197F1F7F89480E00E9404\r
:100400008C006F3F7F4F8F4F9F4F71F510920B0203\r
:10041000789480E076CF2730B1F02830D1F02430C6\r
:1004200009F0C1CF809180008F7D03C08091800052\r
:100430008F7780938000B7CF84B58F7784BDB3CF9B\r
:1004400084B58F7DFBCF8091B0008F778093B00013\r
:10045000AACF8091B0008F7DF9CF64E170E080E099\r
:1004600090E00E941A01B7CF81E00E948C006F3F9C\r
:100470007F4F8F4F9F4F51F2CE0101967C015E015D\r
:100480009FEBA91A9EEFB90A870180E00E948C00B9\r
:10049000F801608371838283938381E00E948C00E2\r
:1004A000F8016483758386839783085F1F4FA016C6\r
:1004B000B10659F7789430E020E0F7018080918010\r
:1004C000A280B3804481558166817781FFEF8F16CA\r
:1004D0009F06AF06BF0631F04F3F0FEF5007600792\r
:1004E000700719F410920B0294CFF90183E0F5958F\r
:1004F000E7958A95E1F7E650FE4F8081880F8416D4\r
:100500009506A606B70618F180832F5F3F4F18E0C7\r
:10051000E10EF11C2832310581F64091FE01209157\r
:10052000FA018091FB01280F3327331F8091FC01D2\r
:10053000280F311D8091FD01820F932F911D992766\r
:100540004817190679F681E080930B02DACE8160B4\r
:10055000DBCFAF92BF92CF92DF92EF92FF920F93D9\r
:100560001F93CF93DF936C017B018B01040F151F49\r
:10057000EB015E01AE18BF08C017D10759F06991B1\r
:10058000D601ED91FC910190F081E02DC601099515\r
:10059000892B79F7C501DF91CF911F910F91FF90C2\r
:1005A000EF90DF90CF90BF90AF900895FC01538DF6\r
:1005B000448D252F30E0842F90E0821B930B54173D\r
:1005C00010F0CF96089501970895FC01918D828DCA\r
:1005D000981761F0A28DAE0FBF2FB11D5D968C9163\r
:1005E000928D9F5F9F73928F90E008958FEF9FEFA2\r
:1005F0000895FC01918D828D981731F0828DE80F5E\r
:10060000F11D858D90E008958FEF9FEF0895FC0117\r
:10061000918D228D892F90E0805C9F4F821B9109E4\r
:100620008F73992708958DE591E00E94070321E0DB\r
:10063000892B09F420E0822F089580E090E0892B37\r
:1006400029F00E94130381110C9400000895FC010D\r
:10065000A48DA80FB92FB11DA35ABF4F2C91848D23\r
:1006600090E001968F739927848FA689B7892C9380\r
:10067000A089B1898C91837080648C93938D848DD3\r
:10068000981306C00288F389E02D80818F7D8083D6\r
:100690000895EF92FF920F931F93CF93DF93EC0196\r
:1006A00081E0888F9B8D8C8D98131AC0E889F98919\r
:1006B000808185FF15C09FB7F894EE89FF8960831C\r
:1006C000E889F98980818370806480839FBF81E09D\r
:1006D00090E0DF91CF911F910F91FF90EF900895DF\r
:1006E000F62E0B8D10E00F5F1F4F0F731127E02EBA\r
:1006F0008C8D8E110CC00FB607FCFACFE889F989F2\r
:10070000808185FFF5CFCE010E942703F1CFEB8DCD\r
:10071000EC0FFD2FF11DE35AFF4FF0829FB7F894C5\r
:100720000B8FEA89FB8980818062CFCFCF93DF93E3\r
:10073000EC01888D8823B9F0AA89BB89E889F989F9\r
:100740008C9185FD03C0808186FD0DC00FB607FC2E\r
:10075000F7CF8C9185FFF2CF808185FFEDCFCE0161\r
:100760000E942703E9CFDF91CF910895FC0101900A\r
:100770000020E9F73197AF01481B590BBC018DE50B\r
:1007800091E00C94A9028F929F92AF92BF920F9327\r
:100790001F93CF93DF93CDB7DEB7A1970FB6F89431\r
:1007A000DEBF0FBECDBF19A2423008F44AE08E0171\r
:1007B0000F5D1F4F842E912CB12CA12CA50194010B\r
:1007C0000E94A509E62FB901CA01EA30F4F4E05D00\r
:1007D000D801EE938D01232B242B252B79F790E064\r
:1007E00080E0109719F0CD010E94B603A1960FB6D4\r
:1007F000F894DEBF0FBECDBFDF91CF911F910F9157\r
:10080000BF90AF909F908F900895E95CE1CF4F9299\r
:100810005F926F927F928F929F92AF92BF92CF9290\r
:10082000DF92EF92FF920F931F93CF936B017C01A6\r
:10083000742EAC019B010E94A009882399F082E1EB\r
:1008400091E0CF911F910F91FF90EF90DF90CF90AB\r
:10085000BF90AF909F908F907F906F905F904F90E0\r
:100860000C94B60346015701E894B7F82FEF3FEF19\r
:100870004FE75FE7C501B4010E94A00981110DC0D7\r
:100880002FEF3FEF4FE75FE7C501B4010E94D607A6\r
:1008900018161CF486E191E0D4CF2FEF3FEF4FE71D\r
:1008A0005FE4C701B6010E942E0918161CF48AE104\r
:1008B00091E0C7CF2FEF3FEF4FE75FECC701B601E5\r
:1008C0000E94D60787FDF3CF20E030E0A901C701E1\r
:1008D000B6010E94D60710E000E087FF0AC06DE273\r
:1008E0008DE591E00E9449038C01F7FAF094F7F846\r
:1008F000F094C0E060E070E080E09FE37C1641F09F\r
:1009000020E030E040E251E40E94DB07CF5FF6CF09\r
:10091000A70196010E946A072B013C010E944D0825\r
:100920004B015C014AE00E94C3037C01E00EF11E12\r
:10093000CC23C1F1C501B4010E947C089B01AC012C\r
:10094000C301B2010E9469074B015C016EE28DE5B3\r
:1009500091E00E944903E80EF91EC15018F120E011\r
:1009600030E040E251E4C501B4010E9433092B019B\r
:100970003C010E944D084B01B12CA12C4AE0C5015D\r
:10098000B4010E94C303E80EF91EC501B4010E9420\r
:100990007C089B01AC01C301B2010E9469074B01B5\r
:1009A0005C01DBCFC701CF911F910F91FF90EF90BA\r
:1009B000DF90CF90BF90AF909F908F907F906F907F\r
:1009C0005F904F9008951F920F920FB60F921124CF\r
:1009D0002F933F938F939F93AF93BF938091590130\r
:1009E00090915A01A0915B01B0915C01309154014A\r
:1009F00023E0230F2D3758F50196A11DB11D20933B\r
:100A000054018093590190935A01A0935B01B093D4\r
:100A10005C018091550190915601A0915701B091D0\r
:100A200058010196A11DB11D809355019093560167\r
:100A3000A0935701B0935801BF91AF919F918F91AF\r
:100A40003F912F910F900FBE0F901F90189526E8A1\r
:100A5000230F0296A11DB11DD2CF1F920F920FB688\r
:100A60000F9211242F933F934F935F936F937F9334\r
:100A70008F939F93AF93BF93EF93FF938DE591E097\r
:100A80000E942703FF91EF91BF91AF919F918F91AA\r
:100A90007F916F915F914F913F912F910F900FBE7A\r
:100AA0000F901F9018951F920F920FB60F9211245E\r
:100AB0002F938F939F93EF93FF93E0916D01F091AC\r
:100AC0006E018081E0917301F091740182FD1BC081\r
:100AD0009081809176018F5F8F73209177018217CB\r
:100AE00041F0E0917601F0E0E35AFE4F958F80935C\r
:100AF0007601FF91EF919F918F912F910F900FBEF3\r
:100B00000F901F9018958081F4CFEDE5F1E01382EE\r
:100B1000128288EE93E0A0E0B0E084839583A68300\r
:100B2000B78384E091E09183808385EC90E09587A2\r
:100B3000848784EC90E09787868780EC90E0918BA7\r
:100B4000808B81EC90E0938B828B82EC90E0958B94\r
:100B5000848B86EC90E0978B868B118E128E138E91\r
:100B6000148EAAEFB1E082E015968C93159786E17A\r
:100B700016968C931697E0EBF0E0E4911796EC93C1\r
:100B80001797ECE9F0E0E4911896EC93189740E899\r
:100B90005EE360E070E01D964D935D936D937C93F2\r
:100BA00050970895789484B5826084BD84B581603F\r
:100BB00084BD85B5826085BD85B5816085BD809128\r
:100BC0006E00816080936E001092810080918100A0\r
:100BD0008260809381008091810081608093810098\r
:100BE000809180008160809380008091B10084605A\r
:100BF0008093B1008091B00081608093B0008091BB\r
:100C00007A00846080937A0080917A008260809379\r
:100C10007A0080917A00816080937A0080917A00D6\r
:100C2000806880937A001092C100E0916D01F0918C\r
:100C30006E0182E08083E0916901F0916A01108287\r
:100C4000E0916B01F0916C018FEC80831092750143\r
:100C5000E0917101F091720186E08083E0916F0173\r
:100C6000F0917001808180618083E0916F01F0914B\r
:100C70007001808188608083E0916F01F091700144\r
:100C8000808180688083E0916F01F09170018081A4\r
:100C90008F7D808362E08091FF010E94C4002FB7A6\r
:100CA000F8948091590190915A01A0915B01B09103\r
:100CB0005C012FBF805D9740A109B10980930302B9\r
:100CC00090930402A0930502B093060287E38093F9\r
:100CD0000C02C0E0D0E060ED77E080E090E00E94A0\r
:100CE0001A010E944C01882349F0809100028B3048\r
:100CF00028F08D3050F085518230C8F1812C912C34\r
:100D000020ECA22E2FE7B22E1EC06091FB0170E0F6\r
:100D100090E080E00E947E082DEC3CEC4CEC5DE322\r
:100D20000E9433096B017C016091FA0170E090E050\r
:100D300080E00E947E089B01AC01C701B6010E94C1\r
:100D40006A074B015C010E944C01882309F474C0BE\r
:100D5000809100028C3009F482C0D8F48B3091F17C\r
:100D6000C12CD12C80ECE82E8FE7F82E55C0609175\r
:100D7000FA017091FB0176276727762790E080E0E3\r
:100D80000E947C082DEC3CEC4CEC5DE30E943309A6\r
:100D9000D8CF8551823020F71091FC01612F70E08F\r
:100DA000762F662766277F778091FD01682B90E07C\r
:100DB00080E00E947C082DEC3CEC4CEC5DE30E9452\r
:100DC000330969C06091FC0170E090E080E00E940E\r
:100DD0007C086B017C011091FD0117FF0AC0AC017A\r
:100DE0009B0160E070E080E89FEB0E9469076B0167\r
:100DF0007C011F70612F70E090E080E00E947E080F\r
:100E00002DEC3CEC4CEC5DE30E943309A70196010C\r
:100E10000E946A076B017C01A5019401C501B40120\r
:100E20000E94A009811108C0A7019601C701B6015F\r
:100E30000E94A0098823C1F18EE191E00E94B603CF\r
:100E400081E391E00E94B603209709F444CF0E9409\r
:100E50001303882309F43FCF0E9400003CCF109178\r
:100E6000FC01612F70E090E080E00E947C086B0143\r
:100E70007C016091FD016F7070E090E080E00E9465\r
:100E80007E082DEC3CEC4CEC5DE30E943309A7019D\r
:100E900096010E946A076B017C0117FFBDCFF7FA2C\r
:100EA000F094F7F8F094B8CF84E391E00E94B60391\r
:100EB00041E0C501B4010E9407048FE391E00E9464\r
:100EC000B60341E0C701B6010E94070481E591E045\r
:100ED000B5CF5058BB27AA270E9481070C94F4086D\r
:100EE0000E94E60838F00E94ED0820F039F49F3F98\r
:100EF00019F426F40C94E3080EF4E095E7FB0C9447\r
:100F0000DD08E92F0E94050958F3BA176207730735\r
:100F10008407950720F079F4A6F50C9427090EF4C0\r
:100F2000E0950B2EBA2FA02D0B01B90190010C01F9\r
:100F3000CA01A0011124FF27591B99F0593F50F411\r
:100F4000503E68F11A16F040A22F232F342F442769\r
:100F5000585FF3CF469537952795A795F040539561\r
:100F6000C9F77EF41F16BA0B620B730B840BBAF031\r
:100F70009150A1F0FF0FBB1F661F771F881FC2F79C\r
:100F80000EC0BA0F621F731F841F48F487957795B0\r
:100F90006795B795F7959E3F08F0B0CF9395880F6A\r
:100FA00008F09927EE0F9795879508950E94B90844\r
:100FB00008F481E008950E94EF070C94F4080E9461\r
:100FC000ED0858F00E94E60840F029F45F3F29F050\r
:100FD0000C94DD0851110C9428090C94E3080E942C\r
:100FE000050968F39923B1F3552391F3951B550B2C\r
:100FF000BB27AA2762177307840738F09F5F5F4FEC\r
:10100000220F331F441FAA1FA9F335D00E2E3AF02A\r
:10101000E0E832D091505040E695001CCAF72BD042\r
:10102000FE2F29D0660F771F881FBB1F2617370793\r
:101030004807AB07B0E809F0BB0B802DBF01FF27C5\r
:1010400093585F4F3AF09E3F510578F00C94DD08BD\r
:101050000C9428095F3FE4F3983ED4F38695779586\r
:101060006795B795F7959F5FC9F7880F911D96957E\r
:10107000879597F90895E1E0660F771F881FBB1FDA\r
:10108000621773078407BA0720F0621B730B840B87\r
:10109000BA0BEE1F88F7E09508950E940D0988F0BD\r
:1010A0009F5798F0B92F9927B751B0F0E1F0660F2C\r
:1010B000771F881F991F1AF0BA95C9F714C0B1306D\r
:1010C00091F00E942709B1E008950C942709672F39\r
:1010D000782F8827B85F39F0B93FCCF3869577959C\r
:1010E0006795B395D9F73EF4909580957095619585\r
:1010F0007F4F8F4F9F4F0895E89409C097FB3EF4B0\r
:1011000090958095709561957F4F8F4F9F4F992354\r
:10111000A9F0F92F96E9BB279395F69587957795D2\r
:101120006795B795F111F8CFFAF4BB0F11F460FF92\r
:101130001BC06F5F7F4F8F4F9F4F16C0882311F0EA\r
:1011400096E911C0772321F09EE8872F762F05C0FE\r
:10115000662371F096E8862F70E060E02AF09A9599\r
:10116000660F771F881FDAF7880F9695879597F98E\r
:101170000895990F0008550FAA0BE0E8FEEF161628\r
:101180001706E807F907C0F012161306E407F5077B\r
:1011900098F0621B730B840B950B39F40A2661F0EF\r
:1011A000232B242B252B21F408950A2609F4A14092\r
:1011B000A6958FEF811D811D089597F99F6780E89F\r
:1011C00070E060E008959FEF80EC089500240A9499\r
:1011D0001616170618060906089500240A94121612\r
:1011E0001306140605060895092E0394000C11F445\r
:1011F000882352F0BB0F40F4BF2B11F460FF04C0F2\r
:101200006F5F7F4F8F4F9F4F089557FD9058440F4A\r
:10121000551F59F05F3F71F04795880F97FB991F55\r
:1012200061F09F3F79F08795089512161306140612\r
:10123000551FF2CF4695F1DF08C01616170618069F\r
:10124000991FF1CF86957105610508940895E8947A\r
:10125000BB2766277727CB0197F908950E94B90825\r
:1012600008F48FEF08950E9446090C94F4080E9438\r
:10127000E60838F00E94ED0820F0952311F00C9458\r
:10128000DD080C94E30811240C9428090E94050938\r
:1012900070F3959FC1F3950F50E0551F629FF001C9\r
:1012A000729FBB27F00DB11D639FAA27F00DB11DE2\r
:1012B000AA1F649F6627B00DA11D661F829F22276B\r
:1012C000B00DA11D621F739FB00DA11D621F839FF2\r
:1012D000A00D611D221F749F3327A00D611D231FC8\r
:1012E000849F600D211D822F762F6A2F11249F5716\r
:1012F00050409AF0F1F088234AF0EE0FFF1FBB1F19\r
:10130000661F771F881F91505040A9F79E3F5105D7\r
:1013100080F00C94DD080C9428095F3FE4F3983EBC\r
:10132000D4F3869577956795B795F795E7959F5F81\r
:10133000C1F7FE2B880F911D9695879597F9089513\r
:101340000E94B908880B990B0895A1E21A2EAA1BD6\r
:10135000BB1BFD010DC0AA1FBB1FEE1FFF1FA21765\r
:10136000B307E407F50720F0A21BB30BE40BF50B62\r
:10137000661F771F881F991F1A9469F760957095EB\r
:10138000809590959B01AC01BD01CF010895EE0FB2\r
:0E139000FF1F0590F491E02D0994F894FFCF13\r
:10139E00000000004903A902D60296030703E502E6\r
:1013AE00F9026E616E00696E66006F7666005365B7\r
:1013BE006E736F722072656164206661696C65641C\r
:1013CE00000D0A0048756D69646974793A20002031\r
:1013DE0025202054656D70657261747572653A20B2\r
:0413EE000020430098\r
:00000001FF`},{id:"oled",title:"OLED SSD1306 (I2C)",desc:"Adafruit_SSD1306 over I2C: text, shapes and a moving ball on a 128x64 OLED.",code:`// SSD1306 128x64 OLED on I2C (SDA = A4, SCL = A5). Adafruit_SSD1306 library, address 0x3C.
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

int x = 20;
int dx = 3;

void setup() {
  Serial.begin(9600);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("OLED not found: check SDA to A4, SCL to A5, VCC and GND");
    while (true) delay(1000);
  }
  Serial.println("OLED ready");
  display.clearDisplay();
  display.setTextSize(2);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.println("Tinkerbench");
  display.setTextSize(1);
  display.println("SSD1306 over I2C");
  display.display();
  delay(1500);
}

void loop() {
  display.clearDisplay();
  display.drawRect(0, 0, 128, 64, SSD1306_WHITE);
  display.fillCircle(x, 40, 8, SSD1306_WHITE);
  display.setTextSize(1);
  display.setCursor(6, 6);
  display.print("x = ");
  display.print(x);
  display.display();
  x += dx;
  if (x > 118 || x < 10) dx = -dx;
  delay(40);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"oled1",type:"oled",x:640,y:360,rot:0,props:{addr:60}}],wires:[{a:"oled1.GND",b:"uno.GND.2",color:"#222"},{a:"oled1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"oled1.SCL",b:"uno.A5",color:"#f1c40f"},{a:"oled1.SDA",b:"uno.A4",color:"#2e86de"}]},hex:`:100000000C9441050C9469050C9469050C946905E0\r
:100010000C9469050C9469050C9469050C946905A8\r
:100020000C9469050C9469050C9469050C94690598\r
:100030000C9469050C9469050C9469050C94690588\r
:100040000C946C150C9469050C94DC150C94B61585\r
:100050000C9469050C9469050C9469050C94690568\r
:100060000C940E160C94690500000000003E5B4FD6\r
:100070005B3E3E6B4F6B3E1C3E7C3E1C183C7E3C08\r
:10008000181C577D571C1C5E7F5E1C00183C180016\r
:10009000FFE7C3E7FF0018241800FFE7DBE7FF30A6\r
:1000A000483A060E2629792926407F050507407F14\r
:1000B00005253F5A3CE73C5A7F3E1C1C08081C1C87\r
:1000C0003E7F14227F22145F5F005F5F06097F017D\r
:1000D0007F006689956A606060606094A2FFA29468\r
:1000E00008047E040810207E201008082A1C080836\r
:1000F0001C2A08081E101010100C1E0C1E0C303884\r
:100100003E3830060E3E0E06000000000000005F84\r
:1001100000000007000700147F147F14242A7F2AA0\r
:100120001223130864623649562050000807030062\r
:10013000001C2241000041221C002A1C7F1C2A08AE\r
:10014000083E080800807030000808080808000011\r
:1001500060600020100804023E5149453E00427F85\r
:10016000400072494949462141494D331814127FD4\r
:100170001027454545393C4A494931412111090774\r
:100180003649494936464949291E000014000000F5\r
:1001900040340000000814224114141414140041C7\r
:1001A00022140802015909063E415D594E7C121184\r
:1001B000127C7F494949363E414141227F414141BC\r
:1001C0003E7F494949417F090909013E4141517337\r
:1001D0007F0808087F00417F41002040413F017FA8\r
:1001E000081422417F404040407F021C027F7F0470\r
:1001F00008107F3E4141413E7F090909063E4151B9\r
:10020000215E7F09192946264949493203017F01A8\r
:10021000033F4040403F1F2040201F3F4038403FA9\r
:10022000631408146303047804036159494D4300BF\r
:100230007F4141410204081020004141417F0402F6\r
:10024000010204404040404000030708002054548D\r
:1002500078407F284444383844444428384444286B\r
:100260007F385454541800087E090218A4A49C78BE\r
:100270007F0804047800447D40002040403D007F1A\r
:100280001028440000417F40007C047804787C08FA\r
:100290000404783844444438FC18242418182424CE\r
:1002A00018FC7C08040408485454542404043F44B3\r
:1002B000243C4040207C1C2040201C3C4030403CE2\r
:1002C00044281028444C9090907C4464544C440042\r
:1002D00008364100000077000000413608000201A6\r
:1002E0000204023C2623263C1EA1A161123A404092\r
:1002F000207A38545455592155557941225454780F\r
:1003000042215554784020545579400C1E527212A7\r
:100310003955555559395454545939555454580030\r
:1003200000457C410002457D420001457C407D1234\r
:1003300011127DF0282528F07C5455450020545496\r
:100340007C547C0A097F4932494949323A44444441\r
:100350003A324A4848303A4141217A3A424020787C\r
:10036000009DA0A07D3D4242423D3D4040403D3C7D\r
:1003700024FF2424487E4943662B2FFC2F2BFF09A2\r
:1003800029F620C0887E0903205454794100004496\r
:100390007D413048484A32384040227A007A0A0A81\r
:1003A000727D0D19317D2629292F282629292926F4\r
:1003B00030484D4020380808080808080808382F39\r
:1003C00010C8ACBA2F102834FA00007B00000814C3\r
:1003D0002A142222142A14085500550055AA55AA99\r
:1003E00055AAFF55FF55FF000000FF00101010FF39\r
:1003F00000141414FF001010FF00FF1010F010F094\r
:10040000141414FC001414F700FF0000FF00FF1484\r
:1004100014F404FC141417101F10101F101F1414D0\r
:10042000141F00101010F0000000001F101010101A\r
:100430001F10101010F010000000FF10101010100E\r
:1004400010101010FF10000000FF140000FF00FF4C\r
:1004500000001F10170000FC04F4141417101714E8\r
:1004600014F404F40000FF00F7141414141414140A\r
:10047000F700F7141414171410101F101F1414147D\r
:10048000F4141010F010F000001F101F0000001FE7\r
:1004900014000000FC140000F010F01010FF10FF1A\r
:1004A000141414FF141010101F00000000F010FFAF\r
:1004B000FFFFFFFFF0F0F0F0F0FFFFFF0000000093\r
:1004C00000FFFF0F0F0F0F0F3844443844FC4A4A17\r
:1004D0004A347E02020606027E027E0263554941CC\r
:1004E000633844443C04407E201E2006027E020203\r
:1004F00099A5E7A5991C2A492A1C4C7201724C3017\r
:100500004A4D4D303048784830BC625A463D3E49ED\r
:100510004949007E0101017E2A2A2A2A2A44445F91\r
:10052000444440514A444040444A51400000FF0185\r
:1005300003E080FF000008086B6B08361236243693\r
:10054000060F090F060000181800000010100030F8\r
:1005500040FF0101001F01011E00191D1712003C80\r
:100560003C3C3C00000000002200FF21000103078A\r
:100570000F1F3F7F0080C0E0F0F8FCFEDB40A4A628\r
:100580002EAF2000A1C8D300408DAED580A80000BA\r
:10059000600000000000000000000000000000E01B\r
:1005A0000000000000000000000000000001E0006A\r
:1005B00000000000000000000000000001F000004A\r
:1005C000000000000000000000000003F000000038\r
:1005D0000000000000000000000007F00000000024\r
:1005E00000000000000000000007F800000000000C\r
:1005F00000000000000000000FF800000003C00031\r
:100600007E000001E0007F0FF800000003C000FE44\r
:10061000000001E000FFEFF800000003C000FE0052\r
:100620000001E000FFFFF800000003C000F0000040\r
:10063000000F007FFE7FC0000003C000F00000003C\r
:100640000F003FFE7FF83FF1FBCFFCFEF3BC3DEF18\r
:10065000E01FFE7FFF7FFBFFDFFEFEFFBC3DEFE004\r
:100660001FC6FFFF7FFBFFDFFEFEFFBC3DEFE00F7D\r
:10067000E3C7FE787BC3DE1EF0FFBC3DEF0007FF43\r
:1006800087FC787BC3DE1EF0F83C3DEF0001FFFFE6\r
:10069000F0007BC3C01EF0F03C3DEF0001F37FE0B3\r
:1006A0003FFBC3CFFEF0F03C3DEF0003E33F807F14\r
:1006B000FBC3DFFEF0F03C3DEF0007E73C00787B3A\r
:1006C000C3DE1EF0F03C3DEF0007FFBE00787BC3A9\r
:1006D000DE1EF0F03C3DEF0007FFFE00787BC3DE3E\r
:1006E0001EF0F03C3DEF000FFFFE007FFBFFDFFE42\r
:1006F000F0F03FFDEFE00FFFFF007FFBFFDFFEF0BC\r
:10070000F03FFDEFE00FF9FF003E79F9CF9EF0F0EA\r
:100710001F3DE7E01FF1FF000000000000000000A7\r
:100720000000001F80FF007FFFFFFFFFFFFFFFFFB4\r
:10073000FFE01C007F007FFFFFFFFEB46D888D1877\r
:10074000E000001F007FFFFFFFFE95AD7DB577E065\r
:1007500000000F007FFFFFFFFEA5AD9D8D19E0009B\r
:100760000006007FFFFFFFFEB5ADEDB57EE00000A7\r
:100770000000000180000000000000000000038075\r
:1007800000000000000000000007C00000000000A2\r
:100790000000000007C00000000000000000000F83\r
:1007A000C00000000000000000001FE0000000008A\r
:1007B00000000000001FE00000000000000000003A\r
:1007C0003FE00000000000000000003FF0000000DB\r
:1007D0000000000000007FF0000000000000001F8B\r
:1007E000F87FF0000000000000003FFE7FF00000F6\r
:1007F00000000000003FFF7FF0000000000000004C\r
:100800001FFFFBE0000000000000000FFFF9FFC029\r
:100810000000000000000FFFF9FFF80000000000DA\r
:100820000007FFF1FFFF00000000000003FC73FF62\r
:10083000FF80000000000001FE3FFFFF800000007D\r
:10084000000000FF1E0FFF000000000000007FFE00\r
:100850001FFC000000000000003FFFFFF800000048\r
:10086000000000000FDFFFE0000000000000001F9C\r
:1008700019FFC0000000000000003F3CFF00000026\r
:1008800000000000007E7CF8000000000000000076\r
:100890007FFE7C0000000000000000FFFFFC000065\r
:1008A000000000000000FFFFFE000000000000004C\r
:1008B00000FFFFFE0000000000000001FFEFFE004F\r
:1008C00000000000000001FFCFFE0000000000005B\r
:1008D0000003FF07FE0000000000000003FC07FE0D\r
:1008E0000000000000000003F003FE000000000014\r
:1008F0000000018000FE0000000000000000000079\r
:100900007E000000000000000000003E000000002B\r
:100910000000000000000C00000000000007800044\r
:10092000FC000003C0000000078001FC000003C0C1\r
:10093000000000078001FC000003C00000000780E9\r
:1009400001E00000001E000000078001E000000040\r
:100950001E007FE3F79FF9FDE7787BDFC0FFF7FF1D\r
:10096000BFFDFDFF787BDFC0FFF7FFBFFDFDFF7818\r
:100970007BDFC0F0F787BC3DE1FF787BDE00F0F75E\r
:1009800087BC3DE1F0787BDE0000F787803DE1E049\r
:10099000787BDE007FF7879FFDE1E0787BDE00FF5C\r
:1009A000F787BFFDE1E0787BDE00F0F787BC3DE133\r
:1009B000E0787BDE00F0F787BC3DE1E0787BDE008D\r
:1009C000F0F787BC3DE1E0787BDE00FFF7FFBFFD7D\r
:1009D000E1E07FFBDFC0FFF7FFBFFDE1E07FFBDF72\r
:1009E000C07CF3F39F3DE1E03E7BCFC00000000000\r
:1009F00000000000000000FFFFFFFFFFFFFFFFFF00\r
:100A0000FFC0FFFFFFFFFD68DB111A31C0FFFFFFD2\r
:100A1000FFFD2B5AFB6AEFC0FFFFFFFFFD4B5B3B67\r
:100A20001A33C0FFFFFFFFFD6B5BDB6AFDC00000F8\r
:100A3000000800020100000304070000000000009D\r
:100A4000000000000000250028002B00000000002E\r
:100A5000240027002A0004040404040404040202FD\r
:100A6000020202020303030303030102040810202D\r
:100A700040800102040810200102040810202D17F4\r
:100A8000001C11241FBECFEFD8E0DEBFCDBF11E0A8\r
:100A9000A0E0B1E0EAEEFAE302C005900D92A63CB8\r
:100AA000B107D9F723E0A6ECB1E001C01D92AD3744\r
:100AB000B207E1F715E0C0E4D5E004C02197FE01DC\r
:100AC0000E94311CCF33D107C9F70E94BC170C9488\r
:100AD000681D0C94000090E0FC01E659F54F24914C\r
:100AE0008A5A954FFC018491882399F090E0880FF1\r
:100AF000991FFC01E45BF54FA591B491FC01EE5BFD\r
:100B0000F54F859194918FB7F894EC91E22BEC938B\r
:100B10008FBF0895089590E0FC01E25DF54F2491A8\r
:100B2000FC01E659F54F3491FC01EA5AF54FE49186\r
:100B3000EE23C9F0222339F0233001F1A8F421304B\r
:100B400019F1223029F1F0E0EE0FFF1FEE5BF54FB7\r
:100B5000A591B4918FB7F894EC91611126C03095AE\r
:100B60003E233C938FBF08952730A9F02830C9F069\r
:100B7000243049F7809180008F7D03C080918000F0\r
:100B80008F7780938000DFCF84B58F7784BDDBCFF4\r
:100B900084B58F7DFBCF8091B0008F778093B000BC\r
:100BA000D2CF8091B0008F7DF9CF3E2BDACF3FB707\r
:100BB000F8948091860290918702A0918802B0916A\r
:100BC000890226B5A89B05C02F3F19F00196A11DEB\r
:100BD000B11D3FBFBA2FA92F982F8827BC01CD0187\r
:100BE000620F711D811D911D42E0660F771F881FE6\r
:100BF000991F4A95D1F708958F929F92AF92BF9215\r
:100C0000CF92DF92EF92FF924B015C010E94D705D9\r
:100C10006B017C010E94D7056C197D098E099F0923\r
:100C2000683E734081059105A8F321E0821A91087E\r
:100C3000A108B10888EEC80E83E0D81EE11CF11CA3\r
:100C400081149104A104B10429F7FF90EF90DF9083\r
:100C5000CF90BF90AF909F908F9008950895089582\r
:100C6000AF92BF92CF92DF92EF92FF920F931F93BA\r
:100C7000CF93DF936C017B018B01040F151FEB01F8\r
:100C80005E01AE18BF08C017D10759F06991D601AF\r
:100C9000ED91FC910190F081E02DC6010995892B21\r
:100CA00079F7C501DF91CF911F910F91FF90EF90E0\r
:100CB000DF90CF90BF90AF900895FC01538D448D8D\r
:100CC000252F30E0842F90E0821B930B541710F0F7\r
:100CD000CF96089501970895FC01918D828D981704\r
:100CE00061F0A28DAE0FBF2FB11D5D968C91928DDC\r
:100CF0009F5F9F73928F90E008958FEF9FEF08950D\r
:100D0000FC01918D828D981731F0828DE80FF11DD5\r
:100D1000858D90E008958FEF9FEF0895FC01918DF0\r
:100D2000228D892F90E0805C9F4F821B91098F73E9\r
:100D3000992708958AE892E00E948E0621E0892B87\r
:100D400009F420E0822F089580E090E0892B29F0BB\r
:100D50000E949A0681110C9400000895FC01A48D54\r
:100D6000A80FB92FB11DA35ABF4F2C91848D90E0CD\r
:100D700001968F739927848FA689B7892C93A089B0\r
:100D8000B1898C91837080648C93938D848D98133A\r
:100D900006C00288F389E02D80818F7D80830895CD\r
:100DA000EF92FF920F931F93CF93DF93EC0181E0BB\r
:100DB000888F9B8D8C8D98131AC0E889F989808162\r
:100DC00085FF15C09FB7F894EE89FF896083E88995\r
:100DD000F98980818370806480839FBF81E090E087\r
:100DE000DF91CF911F910F91FF90EF900895F62E14\r
:100DF0000B8D10E00F5F1F4F0F731127E02E8C8DAE\r
:100E00008E110CC00FB607FCFACFE889F9898081F2\r
:100E100085FFF5CFCE010E94AE06F1CFEB8DEC0F32\r
:100E2000FD2FF11DE35AFF4FF0829FB7F8940B8F0F\r
:100E3000EA89FB8980818062CFCFCF93DF93EC0179\r
:100E4000888D8823B9F0AA89BB89E889F9898C91B2\r
:100E500085FD03C0808186FD0DC00FB607FCF7CF6E\r
:100E60008C9185FFF2CF808185FFEDCFCE010E946E\r
:100E7000AE06E9CFDF91CF910895EF92FF920F93E5\r
:100E80001F93CF93DF93EC01EC80FD806E157F05FF\r
:100E90000CF070C057FF04C0240F351F50E040E035\r
:100EA0008E819F81FA01E20FF31F8E179F071CF4BA\r
:100EB0009C01241B350B121613060CF05BC0922FFD\r
:100EC000842F8695869586958E9DD0018F9DB00D39\r
:100ED00011246A0F7B1FADA1BEA1A60FB71F4770DB\r
:100EE00049F188E0841B482F682F70E0FB01EC5823\r
:100EF000FA4FE491281708F063C0621B71092FEFC5\r
:100F000030E002C0359527956A95E2F7E22301307B\r
:100F1000110539F0B0F10230110561F58C91E82727\r
:100F200002C08C91E82BEC93941720F12C813D8129\r
:100F3000A20FB31FE92FE41BE83078F0023011054F\r
:100F400021F58E2F9C9190959C932C813D81A20F31\r
:100F5000B31F88508830B0F7E770EE2359F0F0E007\r
:100F6000E459FA4FE49101301105F9F010F1023023\r
:100F7000110519F1DF91CF911F910F91FF90EF9023\r
:100F80000895E0958C91E823CECF81E001151105FD\r
:100F900009F480E081959E2F8C932C813D81A20FD6\r
:100FA000B31F98509830C0F7D7CF8C91E82BEC93B3\r
:100FB000E1CFE0958C91E823FACF8C91E827F7CF29\r
:100FC0000130110509F4ADCFE0F20230110509F44A\r
:100FD000A5CFAE0DBF1DAECF0F931F93CF93DF9361\r
:100FE00077FF04C0260F371F70E060E0DC01149625\r
:100FF000CD91DC91FB01E20FF31FCE17DF071CF44C\r
:101000009E01261B370B121613064CF5FA0157FDED\r
:101010003796A3E0F595E795AA95E1F7EC9FD00107\r
:10102000ED9FB00DFC9FB00D11246A0F7B1FDC01FA\r
:101030009596ED91FC91E60FF71F4770552781E0DB\r
:1010400090E001C0880F4A95EAF7482F013011055A\r
:1010500059F0A8F02E0F3F1F02301105E1F0DF918B\r
:10106000CF911F910F9108952E0F3F1FE217F307A5\r
:10107000B1F38191DF011197842B8C93F7CF809589\r
:101080002E0F3F1FE217F30751F39191DF011197E4\r
:1010900098239C93F7CFE217F30709F38191DF01BF\r
:1010A000119784278C93F7CF0F931F93FA01DC01DC\r
:1010B00056964C9156974230E9F04330A1F14130B9\r
:1010C00061F514964D915C91DA01AE1BBF0BFD01E9\r
:1010D000E21BF30B77FD0BC0DC0116964D915C9182\r
:1010E0006417750724F4AB01BF010E94EC071F9140\r
:1010F0000F91089514964D915C91DA01A61BB70BE0\r
:10110000BD0161507109DC0116964D915C91DA01C7\r
:10111000AE1BBF0BFD01E21BF30B77FDE8CFAF0168\r
:101120000E943D07E4CF16964D915C91DA01A61B13\r
:10113000B70BBD0161507109CDCF0F931F93FA0119\r
:10114000DC0156964C9156974230A9F0433091F10C\r
:10115000413019F514964D915C91DA01AE1BBF0B2D\r
:10116000FD013197F7FD04C0AB01BF010E943D07AF\r
:101170001F910F91089514964D915C91DA01A61B71\r
:10118000B70BBD01DC0116964D915C91DA01AE1BE7\r
:10119000BF0BFD013197621B730BF7FDE9CFDC013B\r
:1011A00016964D915C91E417F50714F7AF010E9474\r
:1011B000EC07DECF16964D915C91DA01A61BB70BBA\r
:1011C000BD01621B730BCECFFC0177FD64C080852F\r
:1011D0009185681779070CF05EC057FD5CC0828569\r
:1011E0009385481759070CF056C086898230B1F0B4\r
:1011F000833029F1813041F484819581841B950BE2\r
:10120000AB01BC01615071092130310509F108F4CD\r
:1012100043C02230310509F463C00895848195816B\r
:10122000DC01A61BB70BBD01615071098681978156\r
:10123000DC01A41BB50BAD0141505109E5CF8681FE\r
:101240009781861B970BBA01AC0141505109DCCF45\r
:10125000CA0157FD0796A3E095958795AA95E1F7F2\r
:10126000A481B5818A9F90018B9F300D9A9F300D8C\r
:101270001124620F731F05A0F6A1E02DE60FF71FE2\r
:101280004770552721E030E001C0220F4A95EAF768\r
:101290008081822B80830895CA0157FD079633E031\r
:1012A000959587953A95E1F7A481B5818A9F90013C\r
:1012B0008B9F300D9A9F300D1124620F731F05A074\r
:1012C000F6A1E02DE60FF71F4770552781E090E06B\r
:1012D00001C0880F4A95EAF7809590818923DACF7B\r
:1012E000CA0157FD079623E0959587952A95E1F762\r
:1012F000A481B5818A9F90018B9F300D9A9F300DFC\r
:101300001124620F731F05A0F6A1E02DE60FF71F51\r
:101310004770552721E030E001C0220F4A95EAF7D7\r
:1013200080818227B7CF08958EBD00000DB407FEDF\r
:10133000FDCF8EB508958CBD9DBD08950895FC0127\r
:101340006370668B8481958126813781613039F0A5\r
:10135000633029F09187808733872287089531870A\r
:1013600020879387828708952F923F924F925F92B2\r
:101370006F927F928F929F92AF92BF92CF92DF92A5\r
:10138000EF92FF920F931F93CF93DF93CDB7DEB70A\r
:1013900066970FB6F894DEBF0FBECDBF9E8B8D8BC8\r
:1013A0007A8369834A0139011A8709872701DC0199\r
:1013B00059968C91811101C07724ED89FE89228D87\r
:1013C000338D2115310509F06EC1FFEF6F167104E1\r
:1013D00011F008F071C2AD89BE8918968D919C916B\r
:1013E0001997E981FA81E817F9070CF065C21A9696\r
:1013F0008D919C911B97881699060CF05DC22C2C40\r
:10140000312C26E0C29EE00DF11D1124FC87EB87F4\r
:101410001E161F060CF050C24A2D50E058874F830D\r
:1014200093E0440F551F9A95E1F75E874D87CA01F7\r
:10143000880D991D181619060CF03EC258968C910D\r
:10144000811107C050EB6516710418F08FEF681A10\r
:10145000780AAD89BE89ED91FC9111970284F385DC\r
:10146000E02DCD01099525E0269DC001279D900D19\r
:101470001124E981FA81FE83ED831C821B829C0189\r
:1014800028593F4F3C8B2B8BEB89FC894B815C812E\r
:10149000E40FF51FE491712C612CB12CD12C8981C2\r
:1014A0009A81840F951F988B8F87AE2FB0E0BA8BEF\r
:1014B000A98BE0FF9FC0D394E1FF03C0B7E06B129C\r
:1014C00019C0AD89BE89ED91FC91B1E0DB126BC012\r
:1014D000CB126CC0AB126AC00484F585E02D29855F\r
:1014E0003A85A401460D571D6F8578898D899E899F\r
:1014F0000995D12CE989FA89F595E795BFEF6B1A23\r
:101500007B0AF8E06F16710481F62B813C812F5F16\r
:101510003F4F3C832B834D815E81420D531D5E8383\r
:101520004D832530310509F0AFCF89859A85841523\r
:101530009505B9F0AD89BE89ED91FC91B1E0CB1272\r
:10154000A2C0AB12A0C069817A816B5F7F4F008817\r
:10155000F189E02D820128E030E0A4018D899E8987\r
:101560000995AD89BE89ED91FC9111970688F7899F\r
:10157000E02DCD0166960FB6F894DEBF0FBECDBF4D\r
:10158000DF91CF911F910F91FF90EF90DF90CF905F\r
:10159000BF90AF909F908F907F906F905F904F9093\r
:1015A0003F902F9009941D140CF0A3CF2A2D3D2DB0\r
:1015B0003203800111248D2DDD0C990B0197A301BD\r
:1015C000481B590BCA01AF81B8858A9FA0018B9F28\r
:1015D000500D9A9F500D1124480D591D0684F78512\r
:1015E000E02DE984FA8491016D817E818D899E8947\r
:1015F00009957FCF29853A852415350509F47ACFD9\r
:10160000B394E1FD03C037E0631274CFAD89BE89A6\r
:10161000ED91FC91B1E0BB1212C0CB1212C0AB1223\r
:1016200010C00484F585E02D9201A401460D571DDC\r
:101630006F8578898D899E890995B12C5BCF1B14A4\r
:10164000E4F795013203800111248B2DBB0C990B1B\r
:101650000197A301481B590BCA01AF81B8858A9F26\r
:10166000A0018B9F500D9A9F500D1124480D591DBC\r
:101670000684F785E02D720191016D817E818D894F\r
:101680009E890995DACF6B857C856219730906847A\r
:10169000F785E02D72010D851E859101A4018D89CC\r
:1016A0009E8909955ECFF901349645915491F901CF\r
:1016B000329685919491641A750A47E0469DF0012F\r
:1016C000479DF00D11248E0F9F1FF9012591349134\r
:1016D000388B2F87FC012591349138872F83FC01AB\r
:1016E0003296D4903196B4903296249031963490BC\r
:1016F00031E03C1518F03A1508F0BCC0022D022C60\r
:10170000000C110BE32C032C000CFF084C2D50E0B7\r
:101710005C834B835C2D422D45039001112489810C\r
:101720009A81280F391FAD89BE8918968D919C9199\r
:101730001997281739070CF0BFC0EA2DF0E0FE8397\r
:10174000ED834A2D532D5403C0011124880D991D9A\r
:101750001A964D915C911B97841795070CF0ACC0BD\r
:10176000CD9C200D311D1124121613060CF0A4C0BF\r
:10177000AB9C800D911D1124181619060CF09CC00D\r
:10178000ED91FC9111970284F385E02DCD0109952F\r
:10179000AD81BE81EA9EC001EB9E900DFA9E900D38\r
:1017A0001124FC01E80DF91DFC87EB872B813C819E\r
:1017B000029FC001039F900D129F900D112449813B\r
:1017C0005A81480F591F5E874D87712C612C412C1F\r
:1017D000512CC401830D911D37FC9A959C8B8B8BEA\r
:1017E000A981BA81A20DB11D27FCBA95BA83A9833C\r
:1017F0006B1408F0B6CE2D843E84912C812CEB899D\r
:10180000FC89E60DF71DFA8BE98B842D880D8D146C\r
:1018100008F045C0877061F48F8198850196EF8547\r
:10182000F8892F813885E20FF31F549098878F83B2\r
:1018300057FE17C0AD89BE89ED91FC91B1E0CB1286\r
:101840001EC0AB121CC00484F585E02D29853A85A5\r
:1018500049895A8969817A81680D791D8D899E89A6\r
:101860000995550CEFEF8E1A9E0A2B813C81220EB2\r
:10187000331ECBCFF12CE12C10E000E047CF0684E3\r
:10188000F785E02DE984FA840D811E812B813C814E\r
:101890004B855C85B1018D899E890995E2CF4D0C00\r
:1018A0003FEF631A730A4B855C858D819E81480FDB\r
:1018B000591F5C874B879CCF66960FB6F894DEBFA6\r
:1018C0000FBECDBFDF91CF911F910F91FF90EF9091\r
:1018D000DF90CF90BF90AF909F908F907F906F9050\r
:1018E0005F904F903F902F9008958F929F92AF926C\r
:1018F000CF92EF92FF920F931F93CF93DF93EC0160\r
:10190000262F30E0898D882339F067FD21C01C8E99\r
:101910002115310509F44EC08A8D9B8D009709F081\r
:10192000ACC02F3F310511F008F044C02A3031051A\r
:1019300009F06DC01D861C868D8948E0849F90014A\r
:1019400011248E859F85820F931F9F878E8732C0BB\r
:10195000862F807C8038F9F42C8D222359F18D8DCF\r
:101960009E8DAF8DB8A136E0880F991FAA1FBB1FAF\r
:101970003A95D1F76F73862B8D8F9E8FAF8FB8A35B\r
:1019800021502C8F211116C0009721E0A207B1052C\r
:1019900088F49C01BDCF862F807E803CC1F46F719E\r
:1019A000862F90E0B0E0A0E08D8F9E8FAF8FB8A320\r
:1019B00081E08C8F81E090E0DF91CF911F910F91BA\r
:1019C000FF90EF90CF90AF909F908F900895862FCB\r
:1019D000807F803E59F46F70862F90E0B0E0A0E0E9\r
:1019E0008D8F9E8FAF8FB8A382E0E3CF862F887F45\r
:1019F000803F59F46770862F90E0B0E0A0E08D8FB3\r
:101A00009E8FAF8FB8A383E0D4CF1C8ED3CF2D3061\r
:101A1000310581F2CC88AD888F898823C1F08C850F\r
:101A20009D8566E0C69E800D911D112448855985CF\r
:101A30004817590764F44E855F851D861C86E8E0CB\r
:101A4000AE9EC0011124840F951F9F878E87EA8860\r
:101A5000FB88088919894E855F856C857D85CE0157\r
:101A60000E94B4092C898C859D85F6E02F9F800DFE\r
:101A7000911D11249D878C879DCF2A30310569F4F3\r
:101A80001D861C86FC013896E4912D898E859F85E4\r
:101A9000E29F800D911D112458CF2D30310509F49E\r
:101AA00089CFFC013496459154912417350708F4E9\r
:101AB00081CFFC013696659174916217730708F423\r
:101AC00079CFFC01329665917491F901E41BF50B15\r
:101AD000AF01E7E0E49F4001E59F900C1124860EE2\r
:101AE000971EF401329644913196E4914423A9F172\r
:101AF000EE2399F1CC88F4013596E491AD885F89A5\r
:101B0000552301F10E2E000CFF0BE40FF11DCE9EAC\r
:101B1000A001CF9E500D11246C857D85460F571F67\r
:101B200068857985641775076CF44E855F851D8619\r
:101B30001C86FC013896E491AE9E400D511D112487\r
:101B40005F874E87EA88FB88088919894E855F85FB\r
:101B50006C857D85CE010E94B409F4013496E49130\r
:101B60002C898C859D85E29F800D911D112482CF4B\r
:101B70006F927F928F929F92AF92BF92CF92DF929D\r
:101B8000EF92FF920F931F93CF93DF93EC016B01C2\r
:101B90005A0139014801E881F9810284F385E02D79\r
:101BA0000995E881F9810288F389E02D8701930185\r
:101BB000A501B601CE010995A501480D591D415059\r
:101BC0005109E881F9810288F389E02D9301B6017A\r
:101BD000CE010995E881F9810088F189E02D940111\r
:101BE000A501B601CE010995C60CD71CB6016150FE\r
:101BF0007109E881F9810088F189E02D9401A5013E\r
:101C0000CE010995E881F9810688F789E02DCE019A\r
:101C1000DF91CF911F910F91FF90EF90DF90CF90C8\r
:101C2000BF90AF909F908F907F906F9009946F922C\r
:101C30007F928F929F92AF92BF92CF92DF92EF925C\r
:101C4000FF920F931F93CF93DF935C01EB016A0127\r
:101C5000490138018701DC01ED91FC91621773079E\r
:101C600019F5641675062CF0962D872D3A01C92EAC\r
:101C7000D82E9601261937092F5F3F4F00A0F1A1FA\r
:101C8000E02DA301BE01C5010995DF91CF911F9100\r
:101C90000F91FF90EF90DF90CF90BF90AF909F900B\r
:101CA0008F907F906F9008954615570591F42617F1\r
:101CB000370724F0892D4B01C22FD82F9E012819F8\r
:101CC00039092F5F3F4F02A0F3A1E02DA601B40117\r
:101CD000DACF0284F385E02D0995D501ED91FC91D1\r
:101CE0000488F589E02D83019401A601BE01C50198\r
:101CF0000995D501ED91FC910688F789E02DC50184\r
:101D0000DF91CF911F910F91FF90EF90DF90CF90D7\r
:101D1000BF90AF909F908F907F906F900994EF92BB\r
:101D2000FF920F931F93DC011A960D911C911B9744\r
:101D300018962D913C911997ED91FC9104A0F5A175\r
:101D4000E02D7B0150E040E070E060E009951F91DC\r
:101D50000F91FF90EF9008954F925F926F927F9254\r
:101D60008F929F92AF92BF92CF92DF92EF92FF92AB\r
:101D70000F931F93CF93DF936C012B015A0139010D\r
:101D80004801DC01ED91FC910284F385E02D099579\r
:101D9000E201640C751CD601ED91FC91C615D705C6\r
:101DA0005CF40088F189E02D87019401A501BE0152\r
:101DB000C60109952196EFCF0688F789E02DC60167\r
:101DC000DF91CF911F910F91FF90EF90DF90CF9017\r
:101DD000BF90AF909F908F907F906F905F904F904B\r
:101DE00009948F929F92AF92BF92CF92DF92EF921F\r
:101DF000FF920F931F93CF93DF93EC015B014A0196\r
:101E00006901E881F9810284F385E02D0995950146\r
:101E10002C0D3D1D21503109E881F9810488F58997\r
:101E2000E02D78018401A401B501CE010995E88176\r
:101E3000F9810688F789E02DCE01DF91CF911F91BE\r
:101E40000F91FF90EF90DF90CF90BF90AF909F9059\r
:101E50008F9009948F929F92AF92BF92CF92DF9210\r
:101E6000EF92FF920F931F93CF93DF93EC015B01EF\r
:101E70004A0169017801E881F9810284F385E02D46\r
:101E80000995C80CD91C860101501109E881F98116\r
:101E90000488F589E02D9501A401B501CE010995CD\r
:101EA000E881F9810688F789E02DCE01DF91CF9195\r
:101EB0001F910F91FF90EF90DF90CF90BF90AF9068\r
:101EC0009F908F900994EF92FF920F931F93DC01E4\r
:101ED000ED91FC9104A0F5A1E02D09951F910F91C2\r
:101EE000FF90EF9008950F931F93DC01ED91FC910B\r
:101EF00002A0F3A1E02D09951F910F9108950F9372\r
:101F00001F93DC01ED91FC9100A0F1A1E02D09955A\r
:101F10001F910F910895DC01ED91FC910084F185F2\r
:101F2000E02D09943F924F925F926F927F928F9231\r
:101F30009F92AF92BF92CF92DF92EF92FF920F9358\r
:101F40001F93CF93DF935C017B014A016901390143\r
:101F500087E0680E711C93E0759467949A95E1F799\r
:101F60002B01400E511E10E000E0312CD0E0C0E00B\r
:101F7000CE0187709927330C892B59F4FE0183E039\r
:101F8000F595E7958A95E1F7E00FF11FE80DF91D4A\r
:101F9000349037FE0AC021E030E0A701B5016C0F94\r
:101FA0007D1F83E393E00E948B0F2196CC16DD0604\r
:101FB000F9F68FEFE81AF80A060D171DE414F50478\r
:101FC000A9F6DF91CF911F910F91FF90EF90DF90D5\r
:101FD000CF90BF90AF909F908F907F906F905F90C9\r
:101FE0004F903F9008952F923F924F925F926F9241\r
:101FF0007F928F929F92AF92BF92CF92DF92EF9299\r
:10200000FF920F931F93CF93DF9300D000D000D0A7\r
:10201000CDB7DEB73C016A013E832D83FC82EB82A3\r
:102020005801A41AB50AB7FE03C0B194A194B1082F\r
:102030008D809E80861A970A97FE03C091948194A2\r
:1020400091088A149B045CF0902F812F0D811E81D2\r
:102050009D838E839C2D8D2D6B01692F782F0C1500\r
:102060001D055CF09D818E817E836D83692F782FA5\r
:10207000902F812F8601C92ED82E1601201A310AE1\r
:102080002B012D813E81421A530A57FE03C0519401\r
:1020900041945108710137FE03C03FEFE31AF30A80\r
:1020A000F594E7948D819E81861797075CF5A1E0F2\r
:1020B000B0E0BA83A983C016D1064CF1D301ED91EB\r
:1020C000FC910484F585E02D2B813C81A8016D8174\r
:1020D0007E818A149B041CF04D815E81B801C3018E\r
:1020E0000995E418F508F7FE0AC02D813E81898123\r
:1020F0009A81280F391F3E832D83E20CF31C0F5F5A\r
:102100001F4FD9CF2FEF3FEF3A832983D4CF2696A5\r
:102110000FB6F894DEBF0FBECDBFDF91CF911F91F8\r
:102120000F91FF90EF90DF90CF90BF90AF909F9076\r
:102130008F907F906F905F904F903F902F90089579\r
:10214000089520912C02260F3327331F21323105A9\r
:10215000ECF420915002FC0190E080E0243069F022\r
:1021600082E00895A0912C022191AC01445F5D4F63\r
:10217000A40FB52FB11D2C930196861798F380916B\r
:102180002C02680F60932C0280E0089581E008958E\r
:102190001092500281E0809352021092510261E04D\r
:1021A00082E10E948B0561E083E10E948B05E9EBEF\r
:1021B000F0E080818E7F808380818D7F808388E4C2\r
:1021C0008093B80085E48093BC000895CF93DF939B\r
:1021D00091E090930B028823B9F0C091B800D091A0\r
:1021E000BA008091BC008A7B8093BC0060E082E1F1\r
:1021F0000E948B0560E083E10E948B050E94C8105D\r
:10220000D093BA00C093B800DF91CF910895E091C8\r
:10221000800280917F02E81730F4F0E0EA51FE4F2F\r
:10222000808190E008958FEF9FEF08959091800254\r
:1022300080917F022FEF3FEF981748F4E92FF0E0ED\r
:10224000EA51FE4F208130E09F5F90938002C901E8\r
:10225000089580917F0290918002891B990B0895C7\r
:10226000CF92DF92EF92FF920F931F93CF93DF9362\r
:102270007C01CB018A0120917702222389F0EB01B6\r
:102280006B01C40ED51ECC15DD0569F06991D7012F\r
:10229000ED91FC910190F081E02DC7010995F3CFFC\r
:1022A000642F0E94A110C801DF91CF911F910F915F\r
:1022B000FF90EF90DF90CF900895CF93DF931F9220\r
:1022C000CDB7DEB76983209177022223F9F0209100\r
:1022D0007D02203258F021E030E0FC01338322837C\r
:1022E00090E080E00F90DF91CF91089580917E0281\r
:1022F000E82FF0E0EA53FE4F998190838F5F80933F\r
:102300007E0280937D0281E090E0ECCF61E0CE011F\r
:1023100001960E94A110F7CFCF92DF92EF92FF9229\r
:102320000F931F93CF93DF93D0917D0281E0D13241\r
:1023300008F09CC0C09176020E94D7056B017C0119\r
:102340008091500281116CC082E08093500281E044\r
:10235000809352028FEF80934F0210927402D093B9\r
:102360007302A6ECB1E0E3E5F2E080E0D8138DC0A3\r
:102370001092750280917502CC0FC82BC093750224\r
:1023800080915102813009F084C0109251020E9464\r
:10239000D7056B017C01809175028093BB00809111\r
:1023A000070290910802A0910902B0910A02892BBC\r
:1023B0008A2B8B2BA1F00E94D70500910702109168\r
:1023C00008022091090230910A026C197D098E09D8\r
:1023D0009F09061717072807390708F442C080919C\r
:1023E000BC0083FDD8CF85EC8093BC000E94D7054C\r
:1023F0006B017C0180915002823009F44CC08091C5\r
:102400004F028F3F09F469C080914F02803209F476\r
:1024100066C080914F02803309F463C084E026C017\r
:102420008091070290910802A0910902B0910A02DE\r
:10243000892B8A2B8B2B09F483CF0E94D70500911F\r
:102440000702109108022091090230910A026C19CA\r
:102450007D098E099F09061717072807390708F015\r
:102460006FCF809106020E94E61085E010927E02F6\r
:1024700010927D0210927702DF91CF911F910F9100\r
:10248000FF90EF90DF90CF9008959D9191938F5F93\r
:102490006DCF85EEA9CF8091070290910802A0919F\r
:1024A0000902B0910A02892B8A2B8B2B09F4A2CF47\r
:1024B0000E94D7050091070210910802209109029D\r
:1024C00030910A026C197D098E099F0906171707BA\r
:1024D0002807390708F08ECFC4CF80E0C7CF82E04D\r
:1024E000C5CF83E0C3CFCF92DF92EF92FF920F93DD\r
:1024F0001F93CF93DF93EC016B01142F8BA19CA151\r
:10250000009709F454C02FA131E030937702209353\r
:10251000760210927E0210927D02DC01ED91FC9118\r
:102520000190F081E02D60E009957601CC24C39400\r
:10253000D12C01E011508BA19CA11F3F71F1B0E2A1\r
:10254000CB16D104C0F00E948C118BA19CA12FA1AD\r
:10255000009377022093760210927E0210927D0201\r
:10256000DC01ED91FC910190F081E02D60E0099596\r
:10257000CC24C394D12C8BA19CA1F7016491DC01E4\r
:10258000ED91FC910190F081E02D0995BFEFCB1A00\r
:10259000DB0AEFEFEE1AFE0ACDCFDF91CF911F914C\r
:1025A0000F91FF90EF90DF90CF900C948C11EBA9DE\r
:1025B000FCA9908189AD8095892380837B0111508E\r
:1025C00070F1F701849129A13AA1232B31F00E94E7\r
:1025D0009409FFEFEF1AFF0AF2CF28E030E040E85D\r
:1025E000EFA5F8A99FA9582F5423A9F05081952B46\r
:1025F0009083E9A9FAA9908158AD952B9083E9A918\r
:10260000FAA9508198AD90959523908346952150D5\r
:10261000310931F7DECF508190959523E9CFDF91D5\r
:10262000CF911F910F91FF90EF90DF90CF90089581\r
:102630001F93CF93DF93EC018BA19CA1009721F115\r
:10264000162F2FA131E0309377022093760210925B\r
:102650007E0210927D02DC01ED91FC910190F081EF\r
:10266000E02D60E009958BA19CA1DC01ED91FC912E\r
:102670000190F081E02D612F09958BA19CA1DF9144\r
:10268000CF911F910C948C11ABA9BCA99C9189ADE1\r
:10269000809589238C9389A19AA1892B31F0862F6B\r
:1026A000DF91CF911F910C94940928E030E080E8ED\r
:1026B000AFA5B8A99FA9462F4823C1F04C91942BF0\r
:1026C0009C93A9A9BAA99C9148AD942B9C93A9A9C4\r
:1026D000BAA94C9198AD909594239C9386952150DE\r
:1026E000310931F7DF91CF911F9108954C91909569\r
:1026F0009423E6CF1F93CF93DF93EC01162F8BA18A\r
:102700009CA1892BB9F12BAD3CAD4DAD5EAD60E028\r
:1027100074E284EF90E00E940F1C205131094109BE\r
:10272000510956954795379527952093B80066EA45\r
:10273000111167EACE010E9418138BA19CA1892B6D\r
:1027400061F1EF96288139814A815B8160E074E212\r
:1027500084EF90E00E940F1C20513109410951097A\r
:1027600056954795379527952093B800DF91CF91DF\r
:102770001F91089589A19AA1892B39F0FE01EC5B84\r
:10278000FF4F808191810E949B09EDA9FEA9908154\r
:102790008AAD809589238083CACFEDA9FEA9808167\r
:1027A0009AAD892B8083E2CFBF92CF92DF92EF92D6\r
:1027B000FF920F931F93CF93DF93EC018BA19CA10A\r
:1027C000892B09F48FC02BAD3CAD4DAD5EAD60E003\r
:1027D00074E284EF90E00E940F1C205131094109FE\r
:1027E000510956954795379527952093B80044E0B1\r
:1027F00068E675E0CE010E9473128C819D81803461\r
:10280000910509F082C060E2CE010E9418136C812C\r
:10281000615ECE010E9418132E813F81C901079687\r
:1028200097FD079633E0959587953A95E1F72C81CA\r
:102830003D81829F7001839FF00C929FF00C1124C8\r
:102840000DA11EA18BA19CA1E00EF11E009709F421\r
:1028500089C02FA131E03093770220937602109245\r
:102860007E0210927D02DC01ED91FC910190F081DD\r
:10287000E02D60E40995CC24C394D12CBB24B394FF\r
:102880008BA19CA1E016F10609F446C0B0E2CB167C\r
:10289000D104C0F00E948C118BA19CA12FA1B092F9\r
:1028A00077022093760210927E0210927D02DC0164\r
:1028B000ED91FC910190F081E02D60E40995CC242C\r
:1028C000C394D12C8BA19CA1F80161918F01DC01F3\r
:1028D000ED91FC910190F081E02D0995BFEFCB1AAD\r
:1028E000DB0ACECF89A19AA1892B39F0FE01EC5BDE\r
:1028F000FF4F808191810E949B09EDA9FEA99081E3\r
:102900008AAD80958923808372CF60E0CE010E94DA\r
:1029100018136C8161507DCF0E948C118BA19CA1FA\r
:10292000892B09F454C0EF96288139814A815B8153\r
:1029300060E074E284EF90E00E940F1C20513109A6\r
:102940004109510956954795379527952093B80029\r
:10295000DF91CF911F910F91FF90EF90DF90CF907B\r
:10296000BF900895EBA9FCA9808199AD892B808344\r
:10297000E016F10699F2F80181918F0129A13AA19F\r
:10298000232B19F00E949409F3CF28E030E040E8AF\r
:10299000EFA5F8A99FA9582F5423A9F05081952B92\r
:1029A0009083E9A9FAA9908158AD952B9083E9A964\r
:1029B000FAA9508198AD9095952390834695215022\r
:1029C000310931F7D5CF508190959523E9CFEDA905\r
:1029D000FEA980819AAD892B8083BACF90E080E0F8\r
:1029E00008950E945C1DFB0101900020E9F73197DA\r
:1029F000AF01461B570BDC01ED91FC910280F38186\r
:102A0000E02D09940F931F93CF93DF93EC010E9465\r
:102A1000F3148C016EE571E0CE010E94F314800F77\r
:102A2000911FDF91CF911F910F910895FC01868135\r
:102A300097819C01295F3F4F37FF02C0295F3F4FBD\r
:102A400083E0359527958A95E1F784819581289FC4\r
:102A5000A001299F500D389F500D112470E060E0B7\r
:102A600085A196A10C94611D85ED8093BC00809199\r
:102A7000070290910802A0910902B0910A020796FC\r
:102A8000A11DB11D23E0B695A795979587952A9529\r
:102A9000D1F72091BC0024FD03C01092500208958C\r
:102AA00040910702509108026091090270910A0258\r
:102AB000452B462B472B69F30097A105B10541F043\r
:102AC0002AE22A95F1F700C00197A109B109E1CFE7\r
:102AD000809106020C94E6101F920F920FB60F928F\r
:102AE00011242F933F938F939F93AF93BF93809124\r
:102AF000820290918302A0918402B091850230916C\r
:102B0000810223E0230F2D3758F50196A11DB11D39\r
:102B1000209381028093820290938302A093840287\r
:102B2000B09385028091860290918702A0918802DD\r
:102B3000B09189020196A11DB11D809386029093E8\r
:102B40008702A0938802B0938902BF91AF919F91B1\r
:102B50008F913F912F910F900FBE0F901F9018955E\r
:102B600026E8230F0296A11DB11DD2CF1F920F920E\r
:102B70000FB60F9211242F933F934F935F936F9350\r
:102B80007F938F939F93AF93BF93EF93FF938AE8C5\r
:102B900092E00E94AE06FF91EF91BF91AF919F919D\r
:102BA0008F917F916F915F914F913F912F910F90F6\r
:102BB0000FBE0F901F9018951F920F920FB60F9295\r
:102BC00011242F938F939F93EF93FF93E0919A0299\r
:102BD000F0919B028081E091A002F091A10282FD20\r
:102BE0001BC090818091A3028F5F8F732091A402FC\r
:102BF000821741F0E091A302F0E0E657FD4F958F78\r
:102C00008093A302FF91EF919F918F912F910F904D\r
:102C10000FBE0F901F9018958081F4CF1F920F92D6\r
:102C20000FB60F9211242F933F934F935F936F939F\r
:102C30007F938F939F93AF93BF93EF93FF93809175\r
:102C4000B900887F803609F44AC0F0F5883209F46B\r
:102C5000A7C018F5803109F49BC0B8F4882309F4A3\r
:102C6000F9C0883009F494C0FF91EF91BF91AF9102\r
:102C70009F918F917F916F915F914F913F912F9194\r
:102C80000F900FBE0F901F901895883109F488C0DF\r
:102C9000803251F780934F0214C0803409F49DC0F4\r
:102CA00040F48033B9F38833F9F680934F0285EC12\r
:102CB000B0C0803509F485C0883509F496C08834E1\r
:102CC00099F60E943415D0CF883909F48CC038F5B4\r
:102CD000883729F050F4883611F0803729F683E0E0\r
:102CE0008093500210924E0257C0883809F47BC07E\r
:102CF000803919F0803809F0B7CF80914E028032C8\r
:102D000008F071C0E0914E0281E08E0F80934E0278\r
:102D10008091BB00F0E0E25DFD4F80833DC0803BD1\r
:102D200039F0E0F4803A09F479C0883A09F09CCF90\r
:102D300084E08093500210922D0210922C02E091B8\r
:102D40007B02F0917C02099580912C0281110FC0C9\r
:102D500081E080932C0210920C0209C0803C09F49F\r
:102D6000A6CF883C09F4A3CF883B09F07DCFE09142\r
:102D70002D0281E08E0F80932D02F0E0E45FFD4F85\r
:102D800080818093BB0090912D0280912C0229C0FC\r
:102D9000809175028093BB0085EC8093BC0064CF6A\r
:102DA0009091740280917302981758F5E091740223\r
:102DB00081E08E0F80937402F0E0ED5AFD4F808128\r
:102DC000E9CFE091740281E08E0F809374028091CC\r
:102DD000BB00F0E0ED5AFD4F80839091740280912A\r
:102DE00073029817C8F285E8D8CFE091740281E0A9\r
:102DF0008E0F809374028091BB00F0E0ED5AFD4F7E\r
:102E000080838091520281115CCF81E080935102D6\r
:102E100084EA8093BC001092500226CF85EC809308\r
:102E2000BC001092500280914E02803230F4E0914A\r
:102E30004E02F0E0E25DFD4F108260914E0270E0C4\r
:102E4000E0917902F0917A028EE292E00995109277\r
:102E50004E020ACF10924F0234CFEAE8F2E013821A\r
:102E6000128248EE53E060E070E04483558366834D\r
:102E700077838EE091E09183808385EC90E0958765\r
:102E8000848784EC90E09787868780EC90E0918B34\r
:102E9000808B81EC90E0938B828B82EC90E0958B21\r
:102EA000848B86EC90E0978B868B118E128E138E1E\r
:102EB000148EA7E2B3E013961C921E9212971496FA\r
:102EC0004D935D936D937C93179780E291E01196FB\r
:102ED0009C938E93E3E3F3E01382128220E830E0C8\r
:102EE0003583248380E490E097838683148E158E47\r
:102EF000168E178E10A23187208793878287168AB5\r
:102F0000158614861786168681E0858B848B2FEFB5\r
:102F10003FEF338B228B318B208B878B108E118E62\r
:102F2000138E128E82E391E09183808312A211A20C\r
:102F3000B4A3A3A316A215A28FEF82A783A784A789\r
:102F400085A786A780E89AE1A6E0B0E083AF94AFBA\r
:102F5000A5AFB6AF80EA96E8A1E0B0E08093720337\r
:102F600090937303A0937403B093750380E58093EB\r
:102F70007703109278030895CF93DF93CDB7DEB730\r
:102F8000A5970FB6F894DEBF0FBECDBF789484B579\r
:102F9000826084BD84B5816084BD85B5826085BD55\r
:102FA00085B5816085BD80916E00816080936E00E3\r
:102FB00010928100809181008260809381008091D5\r
:102FC0008100816080938100809180008160809386\r
:102FD00080008091B10084608093B1008091B00046\r
:102FE00081608093B00080917A00846080937A0041\r
:102FF00080917A00826080937A0080917A0081606B\r
:1030000080937A0080917A00806880937A00109291\r
:10301000C100E0919A02F0919B0282E08083E091EE\r
:103020009602F09197021082E0919802F091990235\r
:103030008FEC80831092A202E0919E02F0919F0299\r
:1030400086E08083E0919C02F0919D028081806106\r
:103050008083E0919C02F0919D0280818860808352\r
:10306000E0919C02F0919D02808180688083E091D4\r
:103070009C02F0919D0280818F7D80838091580316\r
:1030800090915903892B71F52091390330913A03BE\r
:10309000C901079697FD0796B3E095958795BA9570\r
:1030A000E1F72091370330913803AC01429FC00112\r
:1030B000439F900D529F900D11240E94371C9093B6\r
:1030C000590380935803892B69F461E671E08AE81B\r
:1030D00092E00E94021568EE73E080E090E00E94AA\r
:1030E000FC05F9CF83E393E00E9416152091390384\r
:1030F00030913A038091370390913803B90121321E\r
:1031000031050CF4B9C06054710977FF02C06F5FDC\r
:103110007F4F759567958255910997FD019600E45B\r
:1031200010E022E530E04EE657E0959587950E9445\r
:10313000920F82E080935B03809156039091570336\r
:10314000892B09F4ACC08CE380935A03109280025F\r
:1031500010927F0210927E0210927D020E94C8108F\r
:103160008EE296E090937C0280937B028FE296E061\r
:1031700090937A02809379028091610387FD1DC04C\r
:103180000E946B0561E0809161030E948B0561E004\r
:1031900070E080E090E00E94FC0560E080916103B7\r
:1031A0000E948B056AE070E080E090E00E94FC05E0\r
:1031B00061E0809161030E948B058091560390919C\r
:1031C0005703892B09F422C120916E0330916F03BC\r
:1031D000409170035091710360E074E284EF90E0DD\r
:1031E0000E940F1C205131094109510956954795FC\r
:1031F000379527952093B80044E06AE875E083E3AB\r
:1032000093E00E94731260913903615083E393E06D\r
:103210000E94181344E066E875E083E393E00E949F\r
:10322000731280915B0364E1813009F460E183E310\r
:1032300093E00E94181344E062E875E083E393E0B2\r
:103240000E9473128FE880937603809137039091E8\r
:1032500038038038910509F011C2809139039091AB\r
:103260003A038034910509F019C280915B038130E3\r
:1032700009F4E3C08FECE2C06052710977FF02C02D\r
:103280006F5F7F4F759567958357910997FD0196FD\r
:1032900000E210E023E730E04EE855E046CF8091B1\r
:1032A0005F030E946B05809160030E946B05809113\r
:1032B0005F03082E000C990BFC01EA5AF54FE491CC\r
:1032C000F0E0EE0FFF1FEE5BF54F25913491309348\r
:1032D000670320936603FC01E659F54FE491E09300\r
:1032E0006C0380916003082E000C990BFC01EA5AD4\r
:1032F000F54FE491F0E0EE0FFF1FEE5BF54FA59167\r
:10330000B491B0936903A0936803FC01E659F54FAB\r
:10331000E491E0936D038C91E82BEC93809154033E\r
:1033200090915503892B89F11FB7F8948091780209\r
:10333000811124C0E0E6FAE08491E4E7FAE0949198\r
:10334000E82FF0E0EE0FFF1FE45BF54FA591B4917D\r
:10335000EC91E92321F461E08AE00E948B058AE088\r
:103360000E946B058CB580618CBD8CB580648CBD72\r
:103370008DE00E946B058BE00E946B0580917802C6\r
:103380008F5F809378021FBFF7CE80915D030E940C\r
:103390006B0580915E030E946B0580915D03082E92\r
:1033A000000C990BFC01EA5AF54FE491F0E0EE0FA6\r
:1033B000FF1FEE5BF54F259134913093630320930B\r
:1033C0006203FC01E659F54FE491E0936A038091B2\r
:1033D0005E03082E000C990BFC01EA5AF54FE491AC\r
:1033E000F0E0EE0FFF1FEE5BF54FA591B491B093A7\r
:1033F0006503A0936403FC01E659F54FE491E09363\r
:103400006B038C91E095E823EC93B6CE8091540346\r
:1034100090915503892B31F0809177039091780337\r
:103420000E949B09E0916803F0916903908180916B\r
:103430006D03809589238083DFCE8FE980937603A7\r
:1034400012E16AED83E393E00E941813612F83E396\r
:1034500093E00E94181361E883E393E00E9418133D\r
:103460006091760383E393E00E94181369ED83E390\r
:1034700093E00E94181380915B0361EF813009F49F\r
:1034800062E283E393E00E94181346E06CE775E084\r
:1034900083E393E00E947312809156039091570347\r
:1034A000892B09F40FC1209172033091730340916D\r
:1034B00074035091750360E074E284EF90E00E9421\r
:1034C0000F1C2051310941095109569547953795EF\r
:1034D00027952093B80069E971E08AE892E00E949C\r
:1034E000021583E393E00E94161582E08093470360\r
:1034F0008093480381E090E09093460380934503D6\r
:1035000090934403809343031092400310923F032F\r
:10351000109242031092410364EA71E083E393E066\r
:103520000E94021581E0809347038093480360EB7B\r
:1035300071E083E393E00E94021583E393E00E942D\r
:10354000D4136CED75E080E090E00E94FC0583E30D\r
:1035500093E00E941615EE24E394F12C00E410E0B1\r
:1035600020E830E050E040E070E060E083E393E08A\r
:103570000E94B80D409002015090030101E010E05C\r
:1035800021E130E040E250E0B20183E393E00E94A9\r
:103590007F0F81E090E09BA38AA3D12CC12C68E02F\r
:1035A000A62EB12C78E0E72EF12CE0EFFFEFFDA383\r
:1035B000ECA3E9EF2E2E33243A945FEFC51AD50A17\r
:1035C0008AA19BA102969BA38AA3280E391EEC1404\r
:1035D000FD040CF499C03701660C771C9FEF691A43\r
:1035E000790A01E010E0930148E2842E912C8E18B4\r
:1035F0009F08A401B2016C0D7D1D83E393E00E943E\r
:103600007F0F9301A401B2016C197D0983E393E05C\r
:103610000E947F0FEA14FB04F9F0B2016A0D7B1DD2\r
:1036200001E010E06AA07BA0E2E06E1A710893014D\r
:1036300089E2882E912C8C189D08A40183E393E0E5\r
:103640000E947F0FB2016A197B099301A40183E3F1\r
:1036500093E00E947F0F5701CE14DF040CF058C096\r
:1036600037FCABCFF1E0EF1AF1084CA15DA14E5F42\r
:103670005F4F5DA34CA3240E351E9FCF803691056E\r
:1036800089F48091390390913A03409739F48091FD\r
:103690005B03813029F08FEA8093760312E0D1CE6C\r
:1036A00080E1FACF80349105C9F780913903909178\r
:1036B0003A03809799F780915B03813009F0DACD66\r
:1036C00080E1BCCEE0916803F09169038081909124\r
:1036D0006D03892B8083FFCEA701960119A2CE012D\r
:1036E00081967C01CA01B9012AE030E040E050E057\r
:1036F0000E940F1C605DF70162937F012115310567\r
:103700004105510579F744C0EA14FB0409F085CF5F\r
:10371000F1E0F0934703F093480346E050E0509304\r
:10372000400340933F03509342034093410361ECB5\r
:1037300071E083E393E00E94F314C0900201D09003\r
:1037400003010D2C000CEE08FF08F7FEC5CF6DE25B\r
:1037500083E393E00E94750C22273327A9012C19DB\r
:103760003D094E095F0919A2CE0181967C01CA016B\r
:10377000B9012AE030E040E050E00E940F1C605D9B\r
:10378000F70162937F01211531054105510579F754\r
:10379000E114F10429F0B70183E393E00E94F314EC\r
:1037A00083E393E00E94D413209100013091010142\r
:1037B0008091020190910301820F931F9093030166\r
:1037C000809302010A978D36910538F03195219545\r
:1037D0003109309301012093000168E270E080E03C\r
:1037E00090E00E94FC0540E050E0452B09F4AFCE8C\r
:1037F0000E949A06882309F4AACE0E940000A7CE50\r
:1038000082E391E0909334038093330380915803D3\r
:1038100090915903009711F00C94D31C0895A1E2E4\r
:103820001A2EAA1BBB1BFD010DC0AA1FBB1FEE1F3A\r
:10383000FF1FA217B307E407F50720F0A21BB30B85\r
:10384000E40BF50B661F771F881F991F1A9469F701\r
:1038500060957095809590959B01AC01BD01CF015D\r
:103860000895EE0FFF1F0590F491E02D09940F933A\r
:103870001F93CF93DF938230910510F482E090E0A4\r
:10388000E0917B03F0917C0330E020E0B0E0A0E029\r
:10389000309799F42115310509F44AC0281B390BDA\r
:1038A00024303105D8F58A819B816115710589F134\r
:1038B000FB0193838283FE0111C04081518102810B\r
:1038C000138148175907E0F04817590799F41097E2\r
:1038D00061F012960C93129713961C933296CF01B7\r
:1038E000DF91CF911F910F91089500937B03109367\r
:1038F0007C03F4CF2115310551F04217530738F0FE\r
:10390000A901DB019A01BD01DF01F801C1CFEF017F\r
:10391000F9CF90937C0380937B03CDCFFE01E20F20\r
:10392000F31F819391932250310939832883D7CF94\r
:103930002091790330917A03232B41F420910601E1\r
:103940003091070130937A03209379032091040189\r
:10395000309105012115310541F42DB73EB7409155\r
:10396000080150910901241B350BE0917903F09176\r
:103970007A03E217F307A0F42E1B3F0B2817390731\r
:1039800078F0AC014E5F5F4F2417350748F04E0FBB\r
:103990005F1F50937A0340937903819391939FCF54\r
:1039A000F0E0E0E09CCFCF93DF930097E9F0FC01DB\r
:1039B000329713821282A0917B03B0917C03ED01B8\r
:1039C00030E020E01097A1F420813181820F931F15\r
:1039D0002091790330917A032817390709F061C0E3\r
:1039E000F0937A03E0937903DF91CF910895EA0190\r
:1039F000CE17DF07E8F54A815B819E01411551052D\r
:103A0000B1F7E901FB83EA8349915991C40FD51FAE\r
:103A1000EC17FD0761F4808191810296840F951F58\r
:103A2000E90199838883828193819B838A83F0E073\r
:103A3000E0E012968D919C9113970097B9F52D9126\r
:103A40003C911197CD010296820F931F209179032B\r
:103A500030917A032817390739F6309751F51092CB\r
:103A60007C0310927B03B0937A03A0937903BCCFBD\r
:103A7000D383C28340815181840F951FC817D90712\r
:103A800061F44E5F5F4F88819981480F591F5183C0\r
:103A900040838A819B81938382832115310509F0BC\r
:103AA000B0CFF0937C03E0937B039ECFFD01DC015C\r
:103AB000C0CF13821282D7CF81E090E0F8940C94AB\r
:103AC000681DDC0101C06D9341505040E0F708953E\r
:103AD00015E0C0E4D5E004C0FE010E94311C21962F\r
:0A3AE000C134D107C9F7F894FFCFF5\r
:103AEA000300140000007D03800000000000D006DF\r
:103AFA0030065D061D078E066C0680060000000073\r
:103B0A005D113011EE148A052911161107110000F2\r
:103B1A000000750C3006EE14A010E4088A058B0F1D\r
:103B2A00630F7F0F730FF30F8A051615D4139F09BE\r
:103B3A007A1354089D08AC0E8F0E170EB80D0D0A95\r
:103B4A00004F4C4544206E6F7420666F756E643A60\r
:103B5A0020636865636B2053444120746F204134AD\r
:103B6A002C2053434C20746F2041352C205643435C\r
:103B7A0020616E6420474E44004F4C4544207265D4\r
:103B8A006164790054696E6B657262656E63680080\r
:103B9A0053534431333036206F76657220493243AD\r
:063BAA000078203D200020\r
:00000001FF`},{id:"shiftreg",title:"74HC595 LED sweep",desc:"shiftOut into a shift register drives 8 LEDs.",code:`// 74HC595 shift register driving 8 LEDs with shiftOut. A light sweeps back and forth.
const int dataPin = 8;    // DS
const int clockPin = 9;   // SHCP
const int latchPin = 10;  // STCP

byte pattern = 1;
int dir = 1;

void setup() {
  pinMode(dataPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
  pinMode(latchPin, OUTPUT);
  Serial.begin(9600);
}

void show(byte v) {
  digitalWrite(latchPin, LOW);
  shiftOut(dataPin, clockPin, MSBFIRST, v);
  digitalWrite(latchPin, HIGH);
}

void loop() {
  show(pattern);
  Serial.println(pattern, BIN);
  if (dir > 0) {
    if (pattern == 128) dir = -1; else pattern = pattern << 1;
  } else {
    if (pattern == 1) dir = 1; else pattern = pattern >> 1;
  }
  delay(150);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"sr1",type:"sr595",x:380,y:140,rot:0,props:{}},{id:"r1",type:"resistor",x:110,y:30,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:110,y:-60,rot:0,props:{color:"red"}},{id:"r2",type:"resistor",x:190,y:30,rot:0,props:{ohms:220}},{id:"led2",type:"led",x:190,y:-60,rot:0,props:{color:"red"}},{id:"r3",type:"resistor",x:270,y:30,rot:0,props:{ohms:220}},{id:"led3",type:"led",x:270,y:-60,rot:0,props:{color:"red"}},{id:"r4",type:"resistor",x:350,y:30,rot:0,props:{ohms:220}},{id:"led4",type:"led",x:350,y:-60,rot:0,props:{color:"red"}},{id:"r5",type:"resistor",x:430,y:30,rot:0,props:{ohms:220}},{id:"led5",type:"led",x:430,y:-60,rot:0,props:{color:"green"}},{id:"r6",type:"resistor",x:510,y:30,rot:0,props:{ohms:220}},{id:"led6",type:"led",x:510,y:-60,rot:0,props:{color:"green"}},{id:"r7",type:"resistor",x:590,y:30,rot:0,props:{ohms:220}},{id:"led7",type:"led",x:590,y:-60,rot:0,props:{color:"green"}},{id:"r8",type:"resistor",x:670,y:30,rot:0,props:{ohms:220}},{id:"led8",type:"led",x:670,y:-60,rot:0,props:{color:"green"}}],wires:[{a:"sr1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"sr1.GND",b:"uno.GND.1",color:"#222"},{a:"sr1.DS",b:"uno.D8",color:"#2e86de"},{a:"sr1.SHCP",b:"uno.D9",color:"#f1c40f"},{a:"sr1.STCP",b:"uno.D10",color:"#27ae60"},{a:"sr1.OE",b:"uno.GND.1",color:"#222"},{a:"sr1.Q0",b:"r1.1",color:"#8e44ad"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q1",b:"r2.1",color:"#8e44ad"},{a:"r2.2",b:"led2.A",color:"#2e86de"},{a:"led2.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q2",b:"r3.1",color:"#8e44ad"},{a:"r3.2",b:"led3.A",color:"#2e86de"},{a:"led3.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q3",b:"r4.1",color:"#8e44ad"},{a:"r4.2",b:"led4.A",color:"#2e86de"},{a:"led4.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q4",b:"r5.1",color:"#8e44ad"},{a:"r5.2",b:"led5.A",color:"#2e86de"},{a:"led5.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q5",b:"r6.1",color:"#8e44ad"},{a:"r6.2",b:"led6.A",color:"#2e86de"},{a:"led6.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q6",b:"r7.1",color:"#8e44ad"},{a:"r7.2",b:"led7.A",color:"#2e86de"},{a:"led7.C",b:"uno.GND.1",color:"#222"},{a:"sr1.Q7",b:"r8.1",color:"#8e44ad"},{a:"r8.2",b:"led8.A",color:"#2e86de"},{a:"led8.C",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C9424020C9485000C9494020C946E027F\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C94850000000008000201003B\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B0001020010204081020F50311241FBECFEF09\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0E4E5F8E0AC\r
:1000D00002C005900D92A831B107D9F721E0A8E13F\r
:1000E000B1E001C01D92AE3BB207E1F710E0CDE5F3\r
:1000F000D0E004C02197FE010E942204CC35D10734\r
:10010000C9F70E94C6020C9428040C94000090E0E9\r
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
:1001E0003E2BDACF3FB7F8948091BA019091BB01D2\r
:1001F000A091BC01B091BD0126B5A89B05C02F3FC1\r
:1002000019F00196A11DB11D3FBFBA2FA92F982F3C\r
:100210008827BC01CD01620F711D811D911D42E037\r
:10022000660F771F881F991F4A95D1F70895AF92DF\r
:10023000BF92CF92DF92EF92FF920F931F93CF93D3\r
:10024000DF936C017B018B01040F151FEB015E0135\r
:10025000AE18BF08C017D10759F06991D601ED91CA\r
:10026000FC910190F081E02DC6010995892B79F769\r
:10027000C501DF91CF911F910F91FF90EF90DF901B\r
:10028000CF90BF90AF900895FC01538D448D252FE2\r
:1002900030E0842F90E0821B930B541710F0CF9620\r
:1002A000089501970895FC01918D828D981761F052\r
:1002B000A28DAE0FBF2FB11D5D968C91928D9F5F69\r
:1002C0009F73928F90E008958FEF9FEF0895FC0148\r
:1002D000918D828D981731F0828DE80FF11D858DFB\r
:1002E00090E008958FEF9FEF0895FC01918D228D8E\r
:1002F000892F90E0805C9F4F821B91098F73992713\r
:10030000089588E191E00E94750121E0892B09F4AC\r
:1003100020E0822F089580E090E0892B29F00E9450\r
:10032000810181110C9400000895FC01A48DA80F97\r
:10033000B92FB11DA35ABF4F2C91848D90E0019627\r
:100340008F739927848FA689B7892C93A089B18947\r
:100350008C91837080648C93938D848D981306C0E8\r
:100360000288F389E02D80818F7D80830895EF924C\r
:10037000FF920F931F93CF93DF93EC0181E0888F5F\r
:100380009B8D8C8D98131AC0E889F989808185FF2F\r
:1003900015C09FB7F894EE89FF896083E889F989D1\r
:1003A00080818370806480839FBF81E090E0DF91D3\r
:1003B000CF911F910F91FF90EF900895F62E0B8D26\r
:1003C00010E00F5F1F4F0F731127E02E8C8D8E11E1\r
:1003D0000CC00FB607FCFACFE889F989808185FF48\r
:1003E000F5CFCE010E949501F1CFEB8DEC0FFD2FE3\r
:1003F000F11DE35AFF4FF0829FB7F8940B8FEA8903\r
:10040000FB8980818062CFCFCF93DF93EC01888D11\r
:100410008823B9F0AA89BB89E889F9898C9185FD7F\r
:1004200003C0808186FD0DC00FB607FCF7CF8C910D\r
:1004300085FFF2CF808185FFEDCFCE010E9495012F\r
:10044000E9CFDF91CF9108951F920F920FB60F92CF\r
:1004500011242F933F938F939F93AF93BF938091DA\r
:10046000B6019091B701A091B801B091B901309156\r
:10047000B50123E0230F2D3758F50196A11DB11DBD\r
:100480002093B5018093B6019093B701A093B80172\r
:10049000B093B9018091BA019091BB01A091BC01C8\r
:1004A000B091BD010196A11DB11D8093BA01909339\r
:1004B000BB01A093BC01B093BD01BF91AF919F91CF\r
:1004C0008F913F912F910F900FBE0F901F90189515\r
:1004D00026E8230F0296A11DB11DD2CF1F920F92C5\r
:1004E0000FB60F9211242F933F934F935F936F9307\r
:1004F0007F938F939F93AF93BF93EF93FF9388E185\r
:1005000091E00E949501FF91EF91BF91AF919F9172\r
:100510008F917F916F915F914F913F912F910F90AC\r
:100520000FBE0F901F9018951F920F920FB60F924B\r
:1005300011242F938F939F93EF93FF93E0912801C2\r
:10054000F09129018081E0912E01F0912F0182FD2F\r
:100550001BC09081809131018F5F8F732091320198\r
:10056000821741F0E0913101F0E0E85EFE4F958F97\r
:1005700080933101FF91EF919F918F912F910F9077\r
:100580000FBE0F901F9018958081F4CFCF93DF930B\r
:10059000CDB7DEB7A1970FB6F894DEBF0FBECDBFC3\r
:1005A000789484B5826084BD84B5816084BD85B54E\r
:1005B000826085BD85B5816085BD80916E0081605A\r
:1005C00080936E0010928100809181008260809300\r
:1005D0008100809181008160809381008091800002\r
:1005E0008160809380008091B10084608093B1002D\r
:1005F0008091B00081608093B00080917A00846027\r
:1006000080937A0080917A00826080937A00809152\r
:100610007A00816080937A0080917A00806880936C\r
:100620007A001092C10088E00E94870089E00E9451\r
:1006300087008AE00E948700E0912801F09129015B\r
:1006400082E08083E0912401F09125011082E09105\r
:100650002601F09127018FEC808310923001E09108\r
:100660002C01F0912D0186E08083E0912A01F09128\r
:100670002B01808180618083E0912A01F0912B0120\r
:10068000808188608083E0912A01F0912B01808134\r
:1006900080688083E0912A01F0912B0180818F7D19\r
:1006A000808300E010E0EE24E394F12CCC24CA9483\r
:1006B000DC2CB090020160E08AE00E94A6009B2C36\r
:1006C00048E0A42E692D661F6627661F88E00E94F9\r
:1006D000A600990C61E089E00E94A60060E089E034\r
:1006E0000E94A600AA94A110EDCF61E08AE00E94CA\r
:1006F000A6008B2D90E0B0E0A0E019A2FE01B1961B\r
:10070000AC01BD014170552766277727B695A7959F\r
:1007100097958795405D42930097A105B10581F7B4\r
:10072000309769F0DF010D900020E9F71197AD01D6\r
:100730004E1B5F0BBF0188E191E00E94170142E070\r
:1007400050E065E171E088E191E00E94170120919D\r
:100750000001309101018091020112161306D4F5B7\r
:100760008038A1F5D0920101C09200010E94F200F0\r
:100770002B013C0186E9882E912CA12CB12C0E94E2\r
:10078000F2006419750986099709683E734081056E\r
:100790009105A8F321E0821A9108A108B10888EE1A\r
:1007A000480E83E0581E611C711C81149104A10441\r
:1007B000B10429F70115110509F47BCF0E948101CD\r
:1007C000882309F476CF0E94000073CF880F8093AE\r
:1007D0000201CCCF813029F4F0920101E0920001B6\r
:1007E000C5CF90E095958795F2CFE8E1F1E01382CF\r
:1007F000128288EE93E0A0E0B0E084839583A68324\r
:10080000B78387E091E09183808385EC90E09587C2\r
:10081000848784EC90E09787868780EC90E0918BCA\r
:10082000808B81EC90E0938B828B82EC90E0958BB7\r
:10083000848B86EC90E0978B868B118E128E138EB4\r
:10084000148E0895EE0FFF1F0590F491E02D09948A\r
:04085000F894FFCF4A\r
:1008540001000100000000B7011701440104027502\r
:0808640001530167010D0A00B8\r
:00000001FF`},{id:"keypad",title:"Keypad 4x4",desc:"Scan a matrix keypad with INPUT_PULLUP. Click and hold keys.",code:`// 4x4 matrix keypad, scanned by hand: rows are INPUT_PULLUP, one column at a time is pulled LOW.
// Click and hold a key on the keypad in the circuit.
const byte rows[4] = {9, 8, 7, 6};
const byte cols[4] = {5, 4, 3, 2};
const char keys[16] = {'1', '2', '3', 'A', '4', '5', '6', 'B', '7', '8', '9', 'C', '*', '0', '#', 'D'};
char last = 0;

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 4; i++) {
    pinMode(rows[i], INPUT_PULLUP);
    pinMode(cols[i], INPUT);
  }
  Serial.println("Press a key");
}

char scan() {
  for (int c = 0; c < 4; c++) {
    pinMode(cols[c], OUTPUT);
    digitalWrite(cols[c], LOW);
    for (int r = 0; r < 4; r++) {
      if (digitalRead(rows[r]) == LOW) {
        pinMode(cols[c], INPUT);
        return keys[r * 4 + c];
      }
    }
    pinMode(cols[c], INPUT);
  }
  return 0;
}

void loop() {
  char k = scan();
  if (k != 0 && k != last) {
    Serial.print("Key: ");
    Serial.println(k);
  }
  last = k;
  delay(20);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"kp1",type:"keypad",x:520,y:100,rot:0,props:{}}],wires:[{a:"kp1.R1",b:"uno.D9",color:"#e67e22"},{a:"kp1.R2",b:"uno.D8",color:"#f1c40f"},{a:"kp1.R3",b:"uno.D7",color:"#27ae60"},{a:"kp1.R4",b:"uno.D6",color:"#2e86de"},{a:"kp1.C1",b:"uno.D5",color:"#8e44ad"},{a:"kp1.C2",b:"uno.D4",color:"#ecf0f1"},{a:"kp1.C3",b:"uno.D3",color:"#95a5a6"},{a:"kp1.C4",b:"uno.D2",color:"#e74c3c"}]},hex:`:100000000C9462000C948A000C948A000C948A0070\r
:100010000C948A000C948A000C948A000C948A0038\r
:100020000C948A000C948A000C948A000C948A0028\r
:100030000C948A000C948A000C948A000C948A0018\r
:100040000C9430020C948A000C94A0020C947A0256\r
:100050000C948A000C948A000C948A000C948A00F8\r
:100060000C948A000C948A000000000023002600F3\r
:10007000290000000008000201000003040700003E\r
:1000800000000000000000000000250028002B00F8\r
:1000900000000000240027002A00040404040404D3\r
:1000A0000404020202020202030303030303010227\r
:1000B00004081020408001020408102001020408F6\r
:1000C0001020200411241FBECFEFD8E0DEBFCDBF2B\r
:1000D00011E0A0E0B1E0EAEAF8E002C005900D927C\r
:1000E000A034B107D9F721E0A0E4B1E001C01D922E\r
:1000F000A73EB207E1F710E0C2E6D0E004C02197C6\r
:10010000FE010E944D04C136D107C9F70E94D202F8\r
:100110000C9453040C940000833081F028F4813057\r
:1001200099F08230A9F008958730A9F08830C9F09D\r
:100130008430B1F4809180008F7D03C08091800075\r
:100140008F7780938000089584B58F7784BD08955C\r
:1001500084B58F7DFBCF8091B0008F778093B00006\r
:1001600008958091B0008F7DF9CFCF93DF9390E019\r
:10017000FC01E255FF4F249186569F4FFC0184916C\r
:100180008823C9F090E0880F991FFC01E057FF4FCA\r
:10019000A591B491FC01EA57FF4FC591D49161112B\r
:1001A0000DC09FB7F8948C91209582238C93888101\r
:1001B000282328839FBFDF91CF910895623051F4A7\r
:1001C0009FB7F8943C91822F809583238C93E8818C\r
:1001D0002E2BEFCF8FB7F894EC912E2B2C938FBF53\r
:1001E000EACF3FB7F8948091460190914701A091E2\r
:1001F0004801B091490126B5A89B05C02F3F19F0D1\r
:100200000196A11DB11D3FBFBA2FA92F982F882796\r
:10021000BC01CD01620F711D811D911D42E0660F71\r
:10022000771F881F991F4A95D1F70895AF92BF9203\r
:10023000CF92DF92EF92FF920F931F93CF93DF93B2\r
:100240006C017B018B01040F151FEB015E01AE18E1\r
:10025000BF08C017D10759F06991D601ED91FC9103\r
:100260000190F081E02DC6010995892B79F7C50130\r
:10027000DF91CF911F910F91FF90EF90DF90CF9082\r
:10028000BF90AF900895FC01538D448D252F30E031\r
:10029000842F90E0821B930B541710F0CF96089593\r
:1002A00001970895FC01918D828D981761F0A28DC0\r
:1002B000AE0FBF2FB11D5D968C91928D9F5F9F7386\r
:1002C000928F90E008958FEF9FEF0895FC01918D3C\r
:1002D000828D981731F0828DE80FF11D858D90E0A9\r
:1002E00008958FEF9FEF0895FC01918D228D892F46\r
:1002F00090E0805C9F4F821B91098F73992708952E\r
:100300008AE491E00E94740121E0892B09F420E045\r
:10031000822F089580E090E0892B29F00E948001CF\r
:1003200081110C9400000895FC01A48DA80FB92F31\r
:10033000B11DA35ABF4F2C91848D90E001968F730D\r
:100340009927848FA689B7892C93A089B1898C912C\r
:10035000837080648C93938D848D981306C002887B\r
:10036000F389E02D80818F7D80830895EF92FF9245\r
:100370000F931F93CF93DF93EC0181E0888F9B8DC8\r
:100380008C8D98131AC0E889F989808185FF15C082\r
:100390009FB7F894EE89FF896083E889F9898081A5\r
:1003A0008370806480839FBF81E090E0DF91CF9174\r
:1003B0001F910F91FF90EF900895F62E0B8D10E096\r
:1003C0000F5F1F4F0F731127E02E8C8D8E110CC005\r
:1003D0000FB607FCFACFE889F989808185FFF5CF50\r
:1003E000CE010E949401F1CFEB8DEC0FFD2FF11D9A\r
:1003F000E35AFF4FF0829FB7F8940B8FEA89FB898D\r
:1004000080818062CFCFCF93DF93EC01888D8823EA\r
:10041000B9F0AA89BB89E889F9898C9185FD03C067\r
:10042000808186FD0DC00FB607FCF7CF8C9185FF4C\r
:10043000F2CF808185FFEDCFCE010E949401E9CFFC\r
:10044000DF91CF910895FC0101900020E9F73197E9\r
:10045000AF01481B590BBC018AE491E00C941601D2\r
:100460001F920F920FB60F9211242F933F938F93E9\r
:100470009F93AF93BF938091420190914301A091CC\r
:100480004401B09145013091410123E0230F2D3704\r
:1004900058F50196A11DB11D2093410180934201A1\r
:1004A00090934301A0934401B0934501809146018C\r
:1004B00090914701A0914801B09149010196A11D79\r
:1004C000B11D8093460190934701A0934801B093DA\r
:1004D0004901BF91AF919F918F913F912F910F90C3\r
:1004E0000FBE0F901F90189526E8230F0296A11DAE\r
:1004F000B11DD2CF1F920F920FB60F9211242F93DE\r
:100500003F934F935F936F937F938F939F93AF939B\r
:10051000BF93EF93FF938AE491E00E949401FF91CF\r
:10052000EF91BF91AF919F918F917F916F915F916B\r
:100530004F913F912F910F900FBE0F901F901895E4\r
:100540001F920F920FB60F9211242F938F939F93A8\r
:10055000EF93FF93E0915A01F0915B018081E0916C\r
:100560006001F091610182FD1BC090818091630167\r
:100570008F5F8F7320916401821741F0E0916301D6\r
:10058000F0E0E65BFE4F958F80936301FF91EF9162\r
:100590009F918F912F910F900FBE0F901F901895E4\r
:1005A0008081F4CF789484B5826084BD84B5816005\r
:1005B00084BD85B5826085BD85B5816085BD80912E\r
:1005C0006E00816080936E001092810080918100A6\r
:1005D000826080938100809181008160809381009E\r
:1005E000809180008160809380008091B100846060\r
:1005F0008093B1008091B00081608093B0008091C1\r
:100600007A00846080937A0080917A00826080937F\r
:100610007A0080917A00816080937A0080917A00DC\r
:10062000806880937A001092C100E0915A01F091A5\r
:100630005B0182E08083E0915601F09157011082C6\r
:10064000E0915801F09159018FEC80831092620182\r
:10065000E0915E01F0915F0186E08083E0915C01B2\r
:10066000F0915D01808180618083E0915C01F09177\r
:100670005D01808188608083E0915C01F0915D0183\r
:10068000808180688083E0915C01F0915D018081D0\r
:100690008F7D808306E211E0C2E2D1E062E08991C1\r
:1006A0000E94B50060E0F80181918F010E94B500C1\r
:1006B000F1E0C632DF0791F78AE291E00E9423025F\r
:1006C00086E391E00E94230260E0A62E60E0B62E51\r
:1006D00056E2E52E51E0F52E10E000E0F7018190A2\r
:1006E0007F0161E0882D0E94B500282D30E0F901DE\r
:1006F000EE58FF4F8491F901E255FF4FC491F90183\r
:10070000E656FF4FD491DD2391F081110E948C00B9\r
:10071000ED2FF0E0EE0FFF1FEA57FF4FA591B491C8\r
:100720008FB7F894EC91C095CE23CC938FBF32E273\r
:10073000C32E31E0D32ED0E0C0E0F60121916F014D\r
:1007400030E0F901EE58FF4F8491F901E255FF4F77\r
:100750009490F901E656FF4F74907720E9F08111EB\r
:100760000E948C00E72DF0E0EE0FFF1FE859FF4FCD\r
:10077000A591B491EC919E2279F02196C430D105D7\r
:10078000E1F660E0882D0E94B5000F5F1F4F043036\r
:10079000110509F0A3CF0FC060E0882D0E94B500BD\r
:1007A000CC0FDD1FCC0FDD1FCE5EDE4FC00FD11F83\r
:1007B000C881C11133C0C0E0C09340010E94F10064\r
:1007C0002B013C0184E1C82ED12CE12CF12C0E949C\r
:1007D000F1006419750986099709683E734081051F\r
:1007E0009105A8F3F1E0CF1AD108E108F10828EE4D\r
:1007F000420E23E0521E611C711CC114D104E1049D\r
:10080000F10429F7A114B10409F462CF0E94800118\r
:10081000882309F45DCF0E9400005ACF80914001E7\r
:100820008C1751F289E391E00E9423026C2F8AE435\r
:1008300091E00E94B60186E391E00E942302BCCFC2\r
:10084000EAE4F1E01382128288EE93E0A0E0B0E0E7\r
:1008500084839583A683B78384E091E0918380832A\r
:1008600085EC90E09587848784EC90E09787868775\r
:1008700080EC90E0918B808B81EC90E0938B828B6D\r
:1008800082EC90E0958B848B86EC90E0978B868B46\r
:10089000118E128E138E148E0895EE0FFF1F059089\r
:0A08A000F491E02D0994F894FFCFC5\r
:1008AA0000000000B601160143010302740152015F\r
:1008BA0066013132334134353642373839432A30CA\r
:1008CA00234409080706050403025072657373205E\r
:1008DA0061206B6579000D0A004B65793A200000AA\r
:00000001FF`},{id:"stepper",title:"Stepper motor",desc:"28BYJ-48 with the Stepper library: half a turn forward, one turn back.",code:`// 28BYJ-48 stepper on a ULN2003 board. IN1..IN4 go to pins 8..11, the library wants the order 8, 10, 9, 11.
#include <Stepper.h>

const int stepsPerRev = 2048;
Stepper stepper(stepsPerRev, 8, 10, 9, 11);

void setup() {
  stepper.setSpeed(12);
  Serial.begin(9600);
}

void loop() {
  Serial.println("clockwise, half a turn");
  stepper.step(stepsPerRev / 2);
  delay(500);
  Serial.println("counter clockwise, one turn");
  stepper.step(-stepsPerRev);
  delay(500);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"st1",type:"stepper",x:540,y:120,rot:0,props:{}}],wires:[{a:"st1.IN1",b:"uno.D8",color:"#e67e22"},{a:"st1.IN2",b:"uno.D9",color:"#f1c40f"},{a:"st1.IN3",b:"uno.D10",color:"#27ae60"},{a:"st1.IN4",b:"uno.D11",color:"#2e86de"},{a:"st1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"st1.GND",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C9417040C9485000C9487040C946104A0\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C94850000000008000201003B\r
:100070000003040700000000000000000000000072\r
:10008000250028002B0000000000240027002A0083\r
:10009000040404040404040402020202020203032E\r
:1000A0000303030301020408102040800102040836\r
:1000B0001020010204081020B90411241FBECFEF44\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0E8E9FCE0A0\r
:1000D00002C005900D92A834B107D9F722E0A8E438\r
:1000E000B1E001C01D92A830B207E1F710E0CDE504\r
:1000F000D0E004C02197FE010E940E06CC35D10746\r
:10010000C9F70E941A050C944A060C94000090E06E\r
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
:1001E0003E2BDACFCF93DF93EC018091F601909113\r
:1001F000F701029749F4C130D10509F43BC06CF511\r
:1002000060E0209709F437C08091F6019091F701E2\r
:10021000049749F4C130D10509F45CC00CF037C033\r
:10022000209709F442C08091F6019091F70105975B\r
:1002300009F0E5C0CA30D10508F0E1C0FE01ED5D6E\r
:10024000FE4F0C940E0682018E019F01B501D00174\r
:10025000D201D901E501F601FD01C230D105A9F0B5\r
:1002600060E0C330D10581F68091FA010E94A600BA\r
:1002700060E006C061E08091FA010E94A60061E0A2\r
:100280008091FC010E94A600BFCF61E0EDCFC2309B\r
:10029000D10539F1C330D10509F0C5CF61E08091B6\r
:1002A000FA010E94A60060E022C061E08091FA019C\r
:1002B0000E94A60060E08091FC010E94A60061E01F\r
:1002C0008091FE010E94A60060E0809100020E94E1\r
:1002D000A600A9CF60E08091FA010E94A60061E02B\r
:1002E000EACF60E08091FA010E94A60061E080916F\r
:1002F000FC010E94A60060E08091FE010E94A60021\r
:1003000061E0E3CF60E08091FA010E94A60061E025\r
:100310008091FC010E94A60061E00BC060E080912A\r
:10032000FA010E94A60061E08091FC010E94A600F3\r
:1003300060E08091FE010E94A60060E010C060E0D5\r
:100340008091FA010E94A60061E08091FC010E9468\r
:10035000A60060E08091FE010E94A60061E080910D\r
:1003600000020E94A60061E015C060E08091FA01E1\r
:100370000E94A60061E08091FC010E94A60060E05E\r
:100380008091FE010E94A60061E0809100020E941F\r
:10039000A60060E080910202DF91CF910C94A6004C\r
:1003A00061E0E4CF61E08091FA010E94A60060E084\r
:1003B000E2CF61E08091FA010E94A60060E08091A6\r
:1003C000FC010E94A60061E0DBCF61E08091FA01B0\r
:1003D0000E94A60060E08091FC010E94A60061E0FE\r
:1003E0008091FE010E94A60060E0CFCF61E0809185\r
:1003F000FA010E94A60060E08BCF60E0F8CFDF91A9\r
:10040000CF9108953FB7F89480914D0190914E019E\r
:10041000A0914F01B091500126B5A89B05C02F3F78\r
:1004200019F00196A11DB11D3FBFBA2FA92F982F1A\r
:100430008827BC01CD01620F711D811D911D42E015\r
:10044000660F771F881F991F4A95D1F708958F92DD\r
:100450009F92AF92BF92CF92DF92EF92FF920E9453\r
:1004600002024B015C0184EFC82EDD24D394E12C01\r
:10047000F12C0E940202681979098A099B09683ED9\r
:10048000734081059105A8F321E0C21AD108E10863\r
:10049000F10888EE880E83E0981EA11CB11CC114DF\r
:1004A000D104E104F10429F7FF90EF90DF90CF90A1\r
:1004B000BF90AF909F908F9008954F925F926F92F0\r
:1004C0007F928F929F92AF92BF92EF92FF920F9383\r
:1004D0001F93CF93DF93EC0197FF04C0CC27DD2758\r
:1004E000C81BD90B181619060CF061C081E090E00A\r
:1004F0009093EF018093EE0104E010E08AE0E82E93\r
:10050000F12C209709F46FC00E940202809004022F\r
:1005100090900502A0900602B09007022B013C01CA\r
:10052000481859086A087B088090F0019090F10102\r
:10053000A090F201B090F301481459046A047B04BE\r
:1005400000F3609304027093050280930602909377\r
:1005500007028091F8019091F9012091EE0130910C\r
:10056000EF012130310559F501969093F9018093FF\r
:10057000F8012091F4013091F5018217930721F4DD\r
:100580001092F9011092F80121978091F801909151\r
:10059000F9012091F6013091F701B70125303105BD\r
:1005A00009F0B8010E94DB050E94F200AACF892B56\r
:1005B00009F4A2CF1092EF011092EE019DCF892B8A\r
:1005C00041F48091F4019091F5019093F9018093A9\r
:1005D000F8018091F8019091F90101979093F90148\r
:1005E0008093F801D1CFDF91CF911F910F91FF90B0\r
:1005F000EF90BF90AF909F908F907F906F905F90A3\r
:100600004F900895AF92BF92CF92DF92EF92FF92F8\r
:100610000F931F93CF93DF936C017B018B01040F2A\r
:10062000151FEB015E01AE18BF08C017D10759F0C6\r
:100630006991D601ED91FC910190F081E02DC60108\r
:100640000995892B79F7C501DF91CF911F910F9102\r
:10065000FF90EF90DF90CF90BF90AF900895FC0196\r
:10066000538D448D252F30E0842F90E0821B930B17\r
:10067000541710F0CF96089501970895FC01918DBD\r
:10068000828D981761F0A28DAE0FBF2FB11D5D96C0\r
:100690008C91928D9F5F9F73928F90E008958FEF62\r
:1006A0009FEF0895FC01918D828D981731F0828D16\r
:1006B000E80FF11D858D90E008958FEF9FEF08956D\r
:1006C000FC01918D228D892F90E0805C9F4F821BD1\r
:1006D00091098F739927089581E591E00E94600345\r
:1006E00021E0892B09F420E0822F089580E090E03A\r
:1006F000892B29F00E946C0381110C94000008954D\r
:10070000FC01A48DA80FB92FB11DA35ABF4F2C9186\r
:10071000848D90E001968F739927848FA689B7897D\r
:100720002C93A089B1898C91837080648C93938D74\r
:10073000848D981306C00288F389E02D80818F7D17\r
:1007400080830895EF92FF920F931F93CF93DF93CF\r
:10075000EC0181E0888F9B8D8C8D98131AC0E889FD\r
:10076000F989808185FF15C09FB7F894EE89FF89CC\r
:100770006083E889F98980818370806480839FBF6A\r
:1007800081E090E0DF91CF911F910F91FF90EF906A\r
:100790000895F62E0B8D10E00F5F1F4F0F7311277A\r
:1007A000E02E8C8D8E110CC00FB607FCFACFE889B5\r
:1007B000F989808185FFF5CFCE010E948003F1CFBA\r
:1007C000EB8DEC0FFD2FF11DE35AFF4FF0829FB729\r
:1007D000F8940B8FEA89FB8980818062CFCFCF9319\r
:1007E000DF93EC01888D8823B9F0AA89BB89E88959\r
:1007F000F9898C9185FD03C0808186FD0DC00FB6FF\r
:1008000007FCF7CF8C9185FFF2CF808185FFEDCF7C\r
:10081000CE010E948003E9CFDF91CF91089542E09D\r
:1008200050E062E171E081E591E00C9402031F92D7\r
:100830000F920FB60F9211242F933F938F939F9394\r
:10084000AF93BF938091490190914A01A0914B01D0\r
:10085000B0914C013091480123E0230F2D3758F51A\r
:100860000196A11DB11D20934801809349019093E9\r
:100870004A01A0934B01B0934C0180914D0190919E\r
:100880004E01A0914F01B09150010196A11DB11DE3\r
:1008900080934D0190934E01A0934F01B09350016E\r
:1008A000BF91AF919F918F913F912F910F900FBE6C\r
:1008B0000F901F90189526E8230F0296A11DB11DD9\r
:1008C000D2CF1F920F920FB60F9211242F933F9306\r
:1008D0004F935F936F937F938F939F93AF93BF9348\r
:1008E000EF93FF9381E591E00E948003FF91EF91E8\r
:1008F000BF91AF919F918F917F916F915F914F9138\r
:100900003F912F910F900FBE0F901F9018951F923F\r
:100910000F920FB60F9211242F938F939F93EF9303\r
:10092000FF93E0916101F09162018081E0916701A4\r
:10093000F091680182FD1BC0908180916A018F5FF8\r
:100940008F7320916B01821741F0E0916A01F0E012\r
:10095000EF5AFE4F958F80936A01FF91EF919F911F\r
:100960008F912F910F900FBE0F901F90189580813F\r
:10097000F4CFCF93DF93E1E5F1E01382128288EEAA\r
:1009800093E0A0E0B0E084839583A683B78384E0FE\r
:1009900091E09183808385EC90E09587848784EC57\r
:1009A00090E09787868780EC90E0918B808B81EC3C\r
:1009B00090E0938B828B82EC90E0958B848B86EC1D\r
:1009C00090E0978B868B118E128E138E148ECEEE46\r
:1009D000D1E01B861A86198218821E8A1F8A188EF9\r
:1009E000198E80E098E09F838E8388E090E09D8759\r
:1009F0008C878AE090E09F878E8789E090E0998BD2\r
:100A0000888B8BE090E09B8B8A8B88E00E9487002C\r
:100A10008E850E94870088890E9487008A890E94AB\r
:100A200087001D8A1C8A84E090E099878887DF917F\r
:100A3000CF910895789484B5826084BD84B5816037\r
:100A400084BD85B5826085BD85B5816085BD809199\r
:100A50006E00816080936E00109281008091810011\r
:100A60008260809381008091810081608093810009\r
:100A7000809180008160809380008091B1008460CB\r
:100A80008093B1008091B00081608093B00080912C\r
:100A90007A00846080937A0080917A0082608093EB\r
:100AA0007A0080917A00816080937A0080917A0048\r
:100AB000806880937A001092C1002091F4013091F7\r
:100AC000F501032E000C440B550B60E077E883E939\r
:100AD00093E00E94EF05CA01B9012CE030E040E04C\r
:100AE00050E00E94EF052093F0013093F101409314\r
:100AF000F2015093F301E0916101F091620182E013\r
:100B00008083E0915D01F0915E011082E0915F01D0\r
:100B1000F09160018FEC808310926901E091650192\r
:100B2000F091660186E08083E0916301F0916401B9\r
:100B3000808180618083E0916301F0916401808114\r
:100B400088608083E0916301F09164018081806816\r
:100B50008083E0916301F091640180818F7D8083C7\r
:100B6000C0E0D0E046E150E065E171E081E591E070\r
:100B70000E9402030E940F0480E094E00E945D0244\r
:100B80000E9427024BE150E06CE271E081E591E0C8\r
:100B90000E9402030E940F0480E098EF0E945D0211\r
:100BA0000E9427022097F1F20E946C038823D1F261\r
:100BB0000E940000D7CF97FB072E16F4009407D0B1\r
:100BC00077FD09D00E94140607FC05D03EF49095ED\r
:100BD00081959F4F0895709561957F4F0895052EDB\r
:100BE00097FB1EF400940E94060657FD07D00E9452\r
:100BF000280607FC03D04EF40C9406065095409549\r
:100C0000309521953F4F4F4F5F4F089590958095B8\r
:100C1000709561957F4F8F4F9F4F0895EE0FFF1F87\r
:100C20000590F491E02D0994AA1BBB1B51E107C06C\r
:100C3000AA1FBB1FA617B70710F0A61BB70B881F6C\r
:100C4000991F5A95A9F780959095BC01CD010895FB\r
:100C5000A1E21A2EAA1BBB1BFD010DC0AA1FBB1FC0\r
:100C6000EE1FFF1FA217B307E407F50720F0A21B32\r
:100C7000B30BE40BF50B661F771F881F991F1A949F\r
:100C800069F760957095809590959B01AC01BD01C9\r
:080C9000CF010895F894FFCF95\r
:100C980000000000A20302032F03EF0360033E03DA\r
:100CA80052030D0A00636C6F636B776973652C20C0\r
:100CB80068616C662061207475726E00636F756E72\r
:100CC80074657220636C6F636B776973652C206F32\r
:080CD8006E65207475726E0058\r
:00000001FF`},{id:"dht11",title:"DHT11 weather",desc:"DHT library with the cheaper DHT11 sensor (whole numbers).",code:`// DHT11: whole degrees and whole percent, 0 to 50 C. Select the sensor in the circuit to change what it reports.
#include "DHT.h"

#define DHTPIN 2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    Serial.println("Sensor read failed");
    return;
  }
  Serial.print("Humidity: ");
  Serial.print(h, 0);
  Serial.print(" %  Temperature: ");
  Serial.print(t, 0);
  Serial.println(" C");
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"dht1",type:"dht11",x:580,y:120,rot:0,props:{temp:24,hum:40}}],wires:[{a:"dht1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"dht1.DATA",b:"uno.D2",color:"#f39c12"},{a:"dht1.GND",b:"uno.GND.1",color:"#222"}]},hex:`:100000000C9462000C948A000C948A000C948A0070\r
:100010000C948A000C948A000C948A000C948A0038\r
:100020000C948A000C948A000C948A000C948A0028\r
:100030000C948A000C948A000C948A000C948A0018\r
:100040000C94E3040C948A000C9453050C942D0535\r
:100050000C948A000C948A000C948A000C948A00F8\r
:100060000C948A000C948A000000000024002700F1\r
:100070002A0000000000250028002B0000000008D6\r
:10008000000201000003040700000000000000005F\r
:1000900000000000230026002900040404040404D6\r
:1000A0000404020202020202030303030303010227\r
:1000B00004081020408001020408102001020408F6\r
:1000C0001020850511241FBECFEFD8E0DEBFCDBFC5\r
:1000D00011E0A0E0B1E0EEE9F3E102C005900D927D\r
:1000E000A435B107D9F722E0A4E5B1E001C01D9223\r
:1000F000AD30B207E1F710E0C2E6D0E004C02197CE\r
:10010000FE010E94C709C136D107C9F70E94D20576\r
:100110000C94CD090C940000CF92DF92EF92FF92E5\r
:10012000CF93DF93B0910102A0E08111AB2F8091BA\r
:10013000020290E0880F991FAC0140575F4FC090BA\r
:100140000702D0900802E0900902F0900A0230E025\r
:1001500020E0FA01C591D491E881B90190E080E0F6\r
:10016000EB23EA130AC02F5F3F4F6C157D058E0508\r
:100170009F0578F36FEF7FEFCB01DF91CF91FF9079\r
:10018000EF90DF90CF900895CF93DF9390E0FC0144\r
:10019000E255FF4F249186569F4FFC01849188239E\r
:1001A000D1F090E0880F991FFC01E859FF4FA5910D\r
:1001B000B491FC01EE58FF4FC591D491623071F4B7\r
:1001C0009FB7F8943C91822F809583238C93E8818C\r
:1001D0002E2B28839FBFDF91CF9108958FB7F8947E\r
:1001E000EC912E2B2C938FBFF6CF3FB7F8948091D4\r
:1001F000550190915601A0915701B091580126B533\r
:10020000A89B05C02F3F19F00196A11DB11D3FBF4E\r
:10021000BA2FA92F982F8827BC01CD01620F711D1D\r
:10022000811D911D42E0660F771F881F991F4A9517\r
:10023000D1F708958F929F92AF92BF92CF92DF92A3\r
:10024000EF92FF924B015C010E94F5006B017C0173\r
:100250000E94F5006C197D098E099F09683E734064\r
:1002600081059105A8F321E0821A9108A108B1083F\r
:1002700088EEC80E83E0D81EE11CF11C81149104A5\r
:10028000A104B10429F7FF90EF90DF90CF90BF90C9\r
:10029000AF909F908F9008958F929F92AF92BF9250\r
:1002A000EF92FF920F931F93CF93DF93CDB7DEB7FB\r
:1002B000C054D1400FB6F894DEBF0FBECDBF2FB7EC\r
:1002C000F8948091590190915A01A0915B01B091ED\r
:1002D0005C012FBF4091030250910402609105021E\r
:1002E000709106028C019D01041B150B260B370B28\r
:1002F000B901A801403D574061057105A0F4809106\r
:100300000B02C05CDE4F0FB6F894DEBF0FBECDBF50\r
:10031000DF91CF911F910F91FF90EF90BF90AF9021\r
:100320009F908F9008958093030290930402A0936E\r
:100330000502B09306021092FE011092FD01109288\r
:10034000FC011092FB011092FA0162E08091FF0122\r
:100350000E94C40061E070E080E090E00E941A0119\r
:1003600061E08091FF010E94C4008091FF0190E054\r
:10037000FC01E458FF4F2491FC01E255FF4F3491FA\r
:10038000FC01E656FF4FE491EE23D9F0222359F009\r
:10039000233009F44BC008F03EC0213009F44CC0B2\r
:1003A000223009F44DC0F0E0EE0FFF1FEE58FF4F72\r
:1003B000A591B4918FB7F894EC9130953E233C937E\r
:1003C0008FBF809100028551823008F046C08BE2D9\r
:1003D00091E10197F1F762E08091FF010E94C40072\r
:1003E00080910C0290E08230910538F0880F991FBF\r
:1003F000880F991F05970197F1F7F89480E00E9404\r
:100400008C006F3F7F4F8F4F9F4F71F510920B0203\r
:10041000789480E076CF2730B1F02830D1F02430C6\r
:1004200009F0C1CF809180008F7D03C08091800052\r
:100430008F7780938000B7CF84B58F7784BDB3CF9B\r
:1004400084B58F7DFBCF8091B0008F778093B00013\r
:10045000AACF8091B0008F7DF9CF64E170E080E099\r
:1004600090E00E941A01B7CF81E00E948C006F3F9C\r
:100470007F4F8F4F9F4F51F2CE0101967C015E015D\r
:100480009FEBA91A9EEFB90A870180E00E948C00B9\r
:10049000F801608371838283938381E00E948C00E2\r
:1004A000F8016483758386839783085F1F4FA016C6\r
:1004B000B10659F7789430E020E0F7018080918010\r
:1004C000A280B3804481558166817781FFEF8F16CA\r
:1004D0009F06AF06BF0631F04F3F0FEF5007600792\r
:1004E000700719F410920B0294CFF90183E0F5958F\r
:1004F000E7958A95E1F7E650FE4F8081880F8416D4\r
:100500009506A606B70618F180832F5F3F4F18E0C7\r
:10051000E10EF11C2832310581F64091FE01209157\r
:10052000FA018091FB01280F3327331F8091FC01D2\r
:10053000280F311D8091FD01820F932F911D992766\r
:100540004817190679F681E080930B02DACE8160B4\r
:10055000DBCFAF92BF92CF92DF92EF92FF920F93D9\r
:100560001F93CF93DF936C017B018B01040F151F49\r
:10057000EB015E01AE18BF08C017D10759F06991B1\r
:10058000D601ED91FC910190F081E02DC601099515\r
:10059000892B79F7C501DF91CF911F910F91FF90C2\r
:1005A000EF90DF90CF90BF90AF900895FC01538DF6\r
:1005B000448D252F30E0842F90E0821B930B54173D\r
:1005C00010F0CF96089501970895FC01918D828DCA\r
:1005D000981761F0A28DAE0FBF2FB11D5D968C9163\r
:1005E000928D9F5F9F73928F90E008958FEF9FEFA2\r
:1005F0000895FC01918D828D981731F0828DE80F5E\r
:10060000F11D858D90E008958FEF9FEF0895FC0117\r
:10061000918D228D892F90E0805C9F4F821B9109E4\r
:100620008F73992708958DE591E00E94070321E0DB\r
:10063000892B09F420E0822F089580E090E0892B37\r
:1006400029F00E94130381110C9400000895FC010D\r
:10065000A48DA80FB92FB11DA35ABF4F2C91848D23\r
:1006600090E001968F739927848FA689B7892C9380\r
:10067000A089B1898C91837080648C93938D848DD3\r
:10068000981306C00288F389E02D80818F7D8083D6\r
:100690000895EF92FF920F931F93CF93DF93EC0196\r
:1006A00081E0888F9B8D8C8D98131AC0E889F98919\r
:1006B000808185FF15C09FB7F894EE89FF8960831C\r
:1006C000E889F98980818370806480839FBF81E09D\r
:1006D00090E0DF91CF911F910F91FF90EF900895DF\r
:1006E000F62E0B8D10E00F5F1F4F0F731127E02EBA\r
:1006F0008C8D8E110CC00FB607FCFACFE889F989F2\r
:10070000808185FFF5CFCE010E942703F1CFEB8DCD\r
:10071000EC0FFD2FF11DE35AFF4FF0829FB7F894C5\r
:100720000B8FEA89FB8980818062CFCFCF93DF93E3\r
:10073000EC01888D8823B9F0AA89BB89E889F989F9\r
:100740008C9185FD03C0808186FD0DC00FB607FC2E\r
:10075000F7CF8C9185FFF2CF808185FFEDCFCE0161\r
:100760000E942703E9CFDF91CF910895FC0101900A\r
:100770000020E9F73197AF01481B590BBC018DE50B\r
:1007800091E00C94A9028F929F92AF92BF920F9327\r
:100790001F93CF93DF93CDB7DEB7A1970FB6F89431\r
:1007A000DEBF0FBECDBF19A2423008F44AE08E0171\r
:1007B0000F5D1F4F842E912CB12CA12CA50194010B\r
:1007C0000E94A509E62FB901CA01EA30F4F4E05D00\r
:1007D000D801EE938D01232B242B252B79F790E064\r
:1007E00080E0109719F0CD010E94B603A1960FB6D4\r
:1007F000F894DEBF0FBECDBFDF91CF911F910F9157\r
:10080000BF90AF909F908F900895E95CE1CF4F9299\r
:100810005F926F927F928F929F92AF92BF92CF9290\r
:10082000DF92EF92FF920F931F93CF936B017C01A6\r
:10083000742EAC019B010E94A009882399F082E1EB\r
:1008400091E0CF911F910F91FF90EF90DF90CF90AB\r
:10085000BF90AF909F908F907F906F905F904F90E0\r
:100860000C94B60346015701E894B7F82FEF3FEF19\r
:100870004FE75FE7C501B4010E94A00981110DC0D7\r
:100880002FEF3FEF4FE75FE7C501B4010E94D607A6\r
:1008900018161CF486E191E0D4CF2FEF3FEF4FE71D\r
:1008A0005FE4C701B6010E942E0918161CF48AE104\r
:1008B00091E0C7CF2FEF3FEF4FE75FECC701B601E5\r
:1008C0000E94D60787FDF3CF20E030E0A901C701E1\r
:1008D000B6010E94D60710E000E087FF0AC06DE273\r
:1008E0008DE591E00E9449038C01F7FAF094F7F846\r
:1008F000F094C0E060E070E080E09FE37C1641F09F\r
:1009000020E030E040E251E40E94DB07CF5FF6CF09\r
:10091000A70196010E946A072B013C010E944D0825\r
:100920004B015C014AE00E94C3037C01E00EF11E12\r
:10093000CC23C1F1C501B4010E947C089B01AC012C\r
:10094000C301B2010E9469074B015C016EE28DE5B3\r
:1009500091E00E944903E80EF91EC15018F120E011\r
:1009600030E040E251E4C501B4010E9433092B019B\r
:100970003C010E944D084B01B12CA12C4AE0C5015D\r
:10098000B4010E94C303E80EF91EC501B4010E9420\r
:100990007C089B01AC01C301B2010E9469074B01B5\r
:1009A0005C01DBCFC701CF911F910F91FF90EF90BA\r
:1009B000DF90CF90BF90AF909F908F907F906F907F\r
:1009C0005F904F9008951F920F920FB60F921124CF\r
:1009D0002F933F938F939F93AF93BF938091590130\r
:1009E00090915A01A0915B01B0915C01309154014A\r
:1009F00023E0230F2D3758F50196A11DB11D20933B\r
:100A000054018093590190935A01A0935B01B093D4\r
:100A10005C018091550190915601A0915701B091D0\r
:100A200058010196A11DB11D809355019093560167\r
:100A3000A0935701B0935801BF91AF919F918F91AF\r
:100A40003F912F910F900FBE0F901F90189526E8A1\r
:100A5000230F0296A11DB11DD2CF1F920F920FB688\r
:100A60000F9211242F933F934F935F936F937F9334\r
:100A70008F939F93AF93BF93EF93FF938DE591E097\r
:100A80000E942703FF91EF91BF91AF919F918F91AA\r
:100A90007F916F915F914F913F912F910F900FBE7A\r
:100AA0000F901F9018951F920F920FB60F9211245E\r
:100AB0002F938F939F93EF93FF93E0916D01F091AC\r
:100AC0006E018081E0917301F091740182FD1BC081\r
:100AD0009081809176018F5F8F73209177018217CB\r
:100AE00041F0E0917601F0E0E35AFE4F958F80935C\r
:100AF0007601FF91EF919F918F912F910F900FBEF3\r
:100B00000F901F9018958081F4CFEDE5F1E01382EE\r
:100B1000128288EE93E0A0E0B0E084839583A68300\r
:100B2000B78384E091E09183808385EC90E09587A2\r
:100B3000848784EC90E09787868780EC90E0918BA7\r
:100B4000808B81EC90E0938B828B82EC90E0958B94\r
:100B5000848B86EC90E0978B868B118E128E138E91\r
:100B6000148EAAEFB1E082E015968C9315978BE076\r
:100B700016968C931697E0EBF0E0E4911796EC93C1\r
:100B80001797ECE9F0E0E4911896EC93189740E899\r
:100B90005EE360E070E01D964D935D936D937C93F2\r
:100BA00050970895789484B5826084BD84B581603F\r
:100BB00084BD85B5826085BD85B5816085BD809128\r
:100BC0006E00816080936E001092810080918100A0\r
:100BD0008260809381008091810081608093810098\r
:100BE000809180008160809380008091B10084605A\r
:100BF0008093B1008091B00081608093B0008091BB\r
:100C00007A00846080937A0080917A008260809379\r
:100C10007A0080917A00816080937A0080917A00D6\r
:100C2000806880937A001092C100E0916D01F0918C\r
:100C30006E0182E08083E0916901F0916A01108287\r
:100C4000E0916B01F0916C018FEC80831092750143\r
:100C5000E0917101F091720186E08083E0916F0173\r
:100C6000F0917001808180618083E0916F01F0914B\r
:100C70007001808188608083E0916F01F091700144\r
:100C8000808180688083E0916F01F09170018081A4\r
:100C90008F7D808362E08091FF010E94C4002FB7A6\r
:100CA000F8948091590190915A01A0915B01B09103\r
:100CB0005C012FBF805D9740A109B10980930302B9\r
:100CC00090930402A0930502B093060287E38093F9\r
:100CD0000C02C0E0D0E060ED77E080E090E00E94A0\r
:100CE0001A010E944C01882349F0809100028B3048\r
:100CF00028F08D3050F085518230C8F1812C912C34\r
:100D000020ECA22E2FE7B22E1EC06091FB0170E0F6\r
:100D100090E080E00E947E082DEC3CEC4CEC5DE322\r
:100D20000E9433096B017C016091FA0170E090E050\r
:100D300080E00E947E089B01AC01C701B6010E94C1\r
:100D40006A074B015C010E944C01882309F474C0BE\r
:100D5000809100028C3009F482C0D8F48B3091F17C\r
:100D6000C12CD12C80ECE82E8FE7F82E55C0609175\r
:100D7000FA017091FB0176276727762790E080E0E3\r
:100D80000E947C082DEC3CEC4CEC5DE30E943309A6\r
:100D9000D8CF8551823020F71091FC01612F70E08F\r
:100DA000762F662766277F778091FD01682B90E07C\r
:100DB00080E00E947C082DEC3CEC4CEC5DE30E9452\r
:100DC000330969C06091FC0170E090E080E00E940E\r
:100DD0007C086B017C011091FD0117FF0AC0AC017A\r
:100DE0009B0160E070E080E89FEB0E9469076B0167\r
:100DF0007C011F70612F70E090E080E00E947E080F\r
:100E00002DEC3CEC4CEC5DE30E943309A70196010C\r
:100E10000E946A076B017C01A5019401C501B40120\r
:100E20000E94A009811108C0A7019601C701B6015F\r
:100E30000E94A0098823C1F18EE191E00E94B603CF\r
:100E400081E391E00E94B603209709F444CF0E9409\r
:100E50001303882309F43FCF0E9400003CCF109178\r
:100E6000FC01612F70E090E080E00E947C086B0143\r
:100E70007C016091FD016F7070E090E080E00E9465\r
:100E80007E082DEC3CEC4CEC5DE30E943309A7019D\r
:100E900096010E946A076B017C0117FFBDCFF7FA2C\r
:100EA000F094F7F8F094B8CF84E391E00E94B60391\r
:100EB00040E0C501B4010E9407048FE391E00E9465\r
:100EC000B60340E0C701B6010E94070481E591E046\r
:100ED000B5CF5058BB27AA270E9481070C94F4086D\r
:100EE0000E94E60838F00E94ED0820F039F49F3F98\r
:100EF00019F426F40C94E3080EF4E095E7FB0C9447\r
:100F0000DD08E92F0E94050958F3BA176207730735\r
:100F10008407950720F079F4A6F50C9427090EF4C0\r
:100F2000E0950B2EBA2FA02D0B01B90190010C01F9\r
:100F3000CA01A0011124FF27591B99F0593F50F411\r
:100F4000503E68F11A16F040A22F232F342F442769\r
:100F5000585FF3CF469537952795A795F040539561\r
:100F6000C9F77EF41F16BA0B620B730B840BBAF031\r
:100F70009150A1F0FF0FBB1F661F771F881FC2F79C\r
:100F80000EC0BA0F621F731F841F48F487957795B0\r
:100F90006795B795F7959E3F08F0B0CF9395880F6A\r
:100FA00008F09927EE0F9795879508950E94B90844\r
:100FB00008F481E008950E94EF070C94F4080E9461\r
:100FC000ED0858F00E94E60840F029F45F3F29F050\r
:100FD0000C94DD0851110C9428090C94E3080E942C\r
:100FE000050968F39923B1F3552391F3951B550B2C\r
:100FF000BB27AA2762177307840738F09F5F5F4FEC\r
:10100000220F331F441FAA1FA9F335D00E2E3AF02A\r
:10101000E0E832D091505040E695001CCAF72BD042\r
:10102000FE2F29D0660F771F881FBB1F2617370793\r
:101030004807AB07B0E809F0BB0B802DBF01FF27C5\r
:1010400093585F4F3AF09E3F510578F00C94DD08BD\r
:101050000C9428095F3FE4F3983ED4F38695779586\r
:101060006795B795F7959F5FC9F7880F911D96957E\r
:10107000879597F90895E1E0660F771F881FBB1FDA\r
:10108000621773078407BA0720F0621B730B840B87\r
:10109000BA0BEE1F88F7E09508950E940D0988F0BD\r
:1010A0009F5798F0B92F9927B751B0F0E1F0660F2C\r
:1010B000771F881F991F1AF0BA95C9F714C0B1306D\r
:1010C00091F00E942709B1E008950C942709672F39\r
:1010D000782F8827B85F39F0B93FCCF3869577959C\r
:1010E0006795B395D9F73EF4909580957095619585\r
:1010F0007F4F8F4F9F4F0895E89409C097FB3EF4B0\r
:1011000090958095709561957F4F8F4F9F4F992354\r
:10111000A9F0F92F96E9BB279395F69587957795D2\r
:101120006795B795F111F8CFFAF4BB0F11F460FF92\r
:101130001BC06F5F7F4F8F4F9F4F16C0882311F0EA\r
:1011400096E911C0772321F09EE8872F762F05C0FE\r
:10115000662371F096E8862F70E060E02AF09A9599\r
:10116000660F771F881FDAF7880F9695879597F98E\r
:101170000895990F0008550FAA0BE0E8FEEF161628\r
:101180001706E807F907C0F012161306E407F5077B\r
:1011900098F0621B730B840B950B39F40A2661F0EF\r
:1011A000232B242B252B21F408950A2609F4A14092\r
:1011B000A6958FEF811D811D089597F99F6780E89F\r
:1011C00070E060E008959FEF80EC089500240A9499\r
:1011D0001616170618060906089500240A94121612\r
:1011E0001306140605060895092E0394000C11F445\r
:1011F000882352F0BB0F40F4BF2B11F460FF04C0F2\r
:101200006F5F7F4F8F4F9F4F089557FD9058440F4A\r
:10121000551F59F05F3F71F04795880F97FB991F55\r
:1012200061F09F3F79F08795089512161306140612\r
:10123000551FF2CF4695F1DF08C01616170618069F\r
:10124000991FF1CF86957105610508940895E8947A\r
:10125000BB2766277727CB0197F908950E94B90825\r
:1012600008F48FEF08950E9446090C94F4080E9438\r
:10127000E60838F00E94ED0820F0952311F00C9458\r
:10128000DD080C94E30811240C9428090E94050938\r
:1012900070F3959FC1F3950F50E0551F629FF001C9\r
:1012A000729FBB27F00DB11D639FAA27F00DB11DE2\r
:1012B000AA1F649F6627B00DA11D661F829F22276B\r
:1012C000B00DA11D621F739FB00DA11D621F839FF2\r
:1012D000A00D611D221F749F3327A00D611D231FC8\r
:1012E000849F600D211D822F762F6A2F11249F5716\r
:1012F00050409AF0F1F088234AF0EE0FFF1FBB1F19\r
:10130000661F771F881F91505040A9F79E3F5105D7\r
:1013100080F00C94DD080C9428095F3FE4F3983EBC\r
:10132000D4F3869577956795B795F795E7959F5F81\r
:10133000C1F7FE2B880F911D9695879597F9089513\r
:101340000E94B908880B990B0895A1E21A2EAA1BD6\r
:10135000BB1BFD010DC0AA1FBB1FEE1FFF1FA21765\r
:10136000B307E407F50720F0A21BB30BE40BF50B62\r
:10137000661F771F881F991F1A9469F760957095EB\r
:10138000809590959B01AC01BD01CF010895EE0FB2\r
:0E139000FF1F0590F491E02D0994F894FFCF13\r
:10139E00000000004903A902D60296030703E502E6\r
:1013AE00F9026E616E00696E66006F7666005365B7\r
:1013BE006E736F722072656164206661696C65641C\r
:1013CE00000D0A0048756D69646974793A20002031\r
:1013DE0025202054656D70657261747572653A20B2\r
:0413EE000020430098\r
:00000001FF`},{id:"nano",title:"Arduino Nano (A6)",desc:"Nano board: analogRead on the analog-only pin A6.",code:`// Arduino Nano: same ATmega328P as the Uno, plus two analog-only pins A6 and A7.
// Turn the potentiometer on A6. The on-board LED (pin 13) lights above half way.
void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  int v = analogRead(A6);
  Serial.print("A6 = ");
  Serial.println(v);
  digitalWrite(LED_BUILTIN, v > 512);
  delay(250);
}
`,circuit:{parts:[{id:"uno",type:"nano",x:300,y:260,rot:0,props:{}},{id:"pot1",type:"pot",x:520,y:420,rot:0,props:{ohms:1e4,pos:.5}}],wires:[{a:"pot1.SIG",b:"uno.A6",color:"#f39c12"},{a:"pot1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"pot1.GND",b:"uno.GND.2",color:"#222"}]},hex:`:100000000C945D000C9485000C9485000C94850084\r
:100010000C9485000C9485000C9485000C9485004C\r
:100020000C9485000C9485000C9485000C9485003C\r
:100030000C9485000C9485000C9485000C9485002C\r
:100040000C94C6010C9485000C9436020C9410029A\r
:100050000C9485000C9485000C9485000C9485000C\r
:100060000C9485000C9485000000000024002700FB\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B0000000000000000000E80311241FBECFEF85\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0EEE7F8E0A0\r
:1000D00002C005900D92AC31B107D9F721E0ACE137\r
:1000E000B1E001C01D92A23CB207E1F710E0CDE5FE\r
:1000F000D0E004C02197FE010E943704CC35D1071F\r
:10010000C9F70E9468020C943D040C9400003FB7AC\r
:10011000F8948091210190912201A0912301B09146\r
:10012000240126B5A89B05C02F3F19F00196A11DFB\r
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
:100220009F4F821B91098F739927089585E291E072\r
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
:100370000895FC0101900020E9F73197AF01481B77\r
:10038000590BBC0185E291E00C94AC001F920F92D6\r
:100390000FB60F9211242F933F938F939F93AF9398\r
:1003A000BF9380911D0190911E01A0911F01B091FA\r
:1003B000200130911C0123E0230F2D3758F50196C1\r
:1003C000A11DB11D20931C0180931D0190931E015E\r
:1003D000A0931F01B09320018091210190912201EF\r
:1003E000A0912301B09124010196A11DB11D80931C\r
:1003F000210190932201A0932301B0932401BF9186\r
:10040000AF919F918F913F912F910F900FBE0F90C1\r
:100410001F90189526E8230F0296A11DB11DD2CF7B\r
:100420001F920F920FB60F9211242F933F934F9369\r
:100430005F936F937F938F939F93AF93BF93EF934C\r
:10044000FF9385E291E00E942A01FF91EF91BF9115\r
:10045000AF919F918F917F916F915F914F913F915C\r
:100460002F910F900FBE0F901F9018951F920F9213\r
:100470000FB60F9211242F938F939F93EF93FF93B7\r
:10048000E0913501F09136018081E0913B01F091DE\r
:100490003C0182FD1BC0908180913E018F5F8F7374\r
:1004A00020913F01821741F0E0913E01F0E0EB5DC9\r
:1004B000FE4F958F80933E01FF91EF919F918F9119\r
:1004C0002F910F900FBE0F901F9018958081F4CF41\r
:1004D000CF93DF93CDB7DEB7A1970FB6F894DEBF09\r
:1004E0000FBECDBF789484B5826084BD84B5816031\r
:1004F00084BD85B5826085BD85B5816085BD8091EF\r
:100500006E00816080936E00109281008091810066\r
:10051000826080938100809181008160809381005E\r
:10052000809180008160809380008091B100846020\r
:100530008093B1008091B00081608093B000809181\r
:100540007A00846080937A0080917A008260809340\r
:100550007A0080917A00816080937A0080917A009D\r
:10056000806880937A001092C100E0913501F0918B\r
:10057000360182E08083E0913101F09132011082F6\r
:10058000E0913301F09134018FEC808310923D01B2\r
:10059000E0913901F0913A0186E08083E0913701E2\r
:1005A000F0913801808180618083E0913701F09182\r
:1005B0003801808188608083E0913701F0913801B3\r
:1005C000808180688083E0913701F09138018081DB\r
:1005D0008F7D8083EDE9F0E0249149E8242E40E00E\r
:1005E000342EF1018491882399F090E0880F991FAF\r
:1005F000FC01E859FF4FA591B491FC01EE58FF4F63\r
:10060000859194918FB7F8949C91292B2C938FBF4F\r
:100610002AE0822E912CA12CB12CF6E4F0937C00E0\r
:1006200080917A00806480937A0080917A0086FDC0\r
:10063000FCCFE0907800F090790082E191E00E9498\r
:10064000B90127010F2C000C6608770877FE86C0D9\r
:100650006DE285E291E00E944C0122273327A90137\r
:10066000241935094609570919A28E010F5D1F4F3C\r
:10067000CA01B901A50194010E941504605DF80149\r
:1006800062938F01211531054105510589F7011547\r
:10069000110519F0C8010E94B90188E191E00E949A\r
:1006A000B901E1EBF0E09491EDE9F0E08491F10122\r
:1006B0002491222311F1992359F0933009F46FC04A\r
:1006C00008F062C0913009F470C0923009F471C032\r
:1006D000E22FF0E0EE0FFF1FEE58FF4FA591B4910F\r
:1006E0009FB7F8942C91F1E0EF16F2E0FF060CF0C2\r
:1006F0006DC0809582238C939FBF0E9487006B0101\r
:100700007C018AEF482E512C612C712C0E948700AD\r
:100710006C197D098E099F09683E7340810591051A\r
:10072000A8F321E0421A51086108710888EEC80E4A\r
:1007300083E0D81EE11CF11C4114510461047104D2\r
:1007400029F780E090E0892B09F467CF0E94160119\r
:10075000882309F462CF0E9400005FCFA3019201B9\r
:1007600019A28E010F5D1F4FCA01B901A5019401A5\r
:100770000E941504605DF80162938F012115310517\r
:100780004105510589F783CF9730B1F09830D1F00A\r
:10079000943009F09DCF909180009F7D03C090918F\r
:1007A00080009F779093800093CF94B59F7794BDFE\r
:1007B0008FCF94B59F7DFBCF9091B0009F779093A2\r
:1007C000B00086CF9091B0009F7DF9CF822B93CF60\r
:1007D000E5E2F1E01382128288EE93E0A0E0B0E05F\r
:1007E00084839583A683B78384E091E0918380839B\r
:1007F00085EC90E09587848784EC90E097878687E6\r
:1008000080EC90E0918B808B81EC90E0938B828BDD\r
:1008100082EC90E0958B848B86EC90E0978B868BB6\r
:10082000118E128E138E148E0895A1E21A2EAA1B19\r
:10083000BB1BFD010DC0AA1FBB1FEE1FFF1FA21790\r
:10084000B307E407F50720F0A21BB30BE40BF50B8D\r
:10085000661F771F881F991F1A9469F76095709516\r
:10086000809590959B01AC01BD01CF010895EE0FDD\r
:0E087000FF1F0590F491E02D0994F894FFCF3E\r
:10087E00000000004C01AC00D90099010A01E8000B\r
:0C088E00FC004136203D20000D0A000057\r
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
:00000001FF`},{id:"tmp36",title:"TMP36 thermometer",desc:"Analog temperature sensor on A0, printed to serial. Sketch engine only.",code:`// TMP36 thermometer: 10 mV per degree C plus a 500 mV offset.
// Change the temperature with the slider on the part.
void setup() { Serial.begin(9600); }
void loop() {
  int raw = analogRead(A0);
  int mv = raw * 488 / 100;      // about 5000/1024 mV per count
  int t10 = (mv - 500) * 10 / 100 * 10;
  Serial.print("raw: ");
  Serial.print(raw);
  Serial.print("  temp: ");
  Serial.print(t10 / 10);
  Serial.println(" C");
  delay(500);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"t1",type:"tmp36",x:560,y:520,rot:0,props:{temp:25}}],wires:[{a:"t1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"t1.GND",b:"uno.GND.3",color:"#222"},{a:"t1.OUT",b:"uno.A0",color:"#f39c12"}]},hex:null},{id:"therm",title:"Thermistor heat warning",desc:"NTC divider on A0 lights an LED when it gets hot. Sketch engine only.",code:`// NTC thermistor in a divider with a 10k resistor: hotter means
// lower resistance, so the analog reading falls as it heats up.
void setup() { Serial.begin(9600); pinMode(8, OUTPUT); }
void loop() {
  int raw = analogRead(A0);
  Serial.print("raw: ");
  Serial.println(raw);
  digitalWrite(8, raw < 400 ? HIGH : LOW);   // heat warning light
  delay(300);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"n1",type:"ntc",x:560,y:520,rot:0,props:{temp:25}},{id:"r1",type:"resistor",x:440,y:510,rot:0,props:{ohms:1e4}},{id:"r2",type:"resistor",x:440,y:170,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"red"}}],wires:[{a:"n1.1",b:"uno.5V",color:"#e74c3c"},{a:"n1.2",b:"uno.A0",color:"#f39c12"},{a:"r1.1",b:"uno.A0",color:"#f39c12"},{a:"r1.2",b:"uno.GND.3",color:"#222"},{a:"uno.D8",b:"r2.1",color:"#2e86de"},{a:"r2.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.1",color:"#222"}]},hex:null},{id:"pir",title:"PIR motion alarm",desc:"OUT goes high when the Motion box is ticked. Sketch engine only.",code:`// PIR motion sensor: OUT goes high while the Motion box is ticked.
void setup() { Serial.begin(9600); pinMode(2, INPUT); pinMode(8, OUTPUT); }
void loop() {
  int m = digitalRead(2);
  digitalWrite(8, m ? HIGH : LOW);
  if (m) Serial.println("Motion!");
  delay(200);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"p1",type:"pir",x:560,y:120,rot:0,props:{motion:!0}},{id:"r1",type:"resistor",x:440,y:170,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:80,rot:0,props:{color:"red"}}],wires:[{a:"p1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"p1.GND",b:"uno.GND.1",color:"#222"},{a:"p1.OUT",b:"uno.D2",color:"#f39c12"},{a:"uno.D8",b:"r1.1",color:"#2e86de"},{a:"r1.2",b:"led1.A",color:"#2e86de"},{a:"led1.C",b:"uno.GND.2",color:"#222"}]},hex:null},{id:"relay",title:"Relay switch",desc:"D8 energizes the coil; the LED is wired through COM and NO. Sketch engine only.",code:`// Relay module: D8 drives the coil. The LED is wired to 5V through
// the COM and NO contacts, so it only lights while the relay is on.
void setup() { pinMode(8, OUTPUT); }
void loop() {
  digitalWrite(8, HIGH);
  delay(1000);
  digitalWrite(8, LOW);
  delay(1000);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"rl1",type:"relay",x:560,y:140,rot:0,props:{}},{id:"r1",type:"resistor",x:440,y:60,rot:0,props:{ohms:220}},{id:"led1",type:"led",x:400,y:-20,rot:0,props:{color:"yellow"}}],wires:[{a:"uno.D8",b:"rl1.IN",color:"#2e86de"},{a:"rl1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"rl1.GND",b:"uno.GND.1",color:"#222"},{a:"rl1.COM",b:"uno.5V",color:"#e74c3c"},{a:"rl1.NO",b:"r1.1",color:"#f39c12"},{a:"r1.2",b:"led1.A",color:"#f39c12"},{a:"led1.C",b:"uno.GND.2",color:"#222"}]},hex:null},{id:"dcmotor",title:"DC motor speed ramp",desc:"PWM on D9 spins the motor faster and faster. Sketch engine only.",code:`// DC motor: PWM on D9 sets the speed. Watch the shaft marker spin.
void setup() { pinMode(9, OUTPUT); }
void loop() {
  for (int v = 0; v <= 255; v += 85) { analogWrite(9, v); delay(800); }
  analogWrite(9, 0);
  delay(800);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"m1",type:"dcmotor",x:520,y:120,rot:0,props:{}}],wires:[{a:"uno.D9",b:"m1.1",color:"#2e86de"},{a:"m1.2",b:"uno.GND.1",color:"#222"}]},hex:null},{id:"ledbar",title:"LED bar graph meter",desc:"A pot on A0 sets how many of the ten bars light up. Sketch engine only.",code:`// LED bar graph: the pot on A0 sets how many bars light up.
// L1 to L10 are on D2 to D11, COM to GND.
const int pins[10] = { 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 };
void setup() { for (int i = 0; i < 10; i++) pinMode(pins[i], OUTPUT); }
void loop() {
  int n = analogRead(A0) * 10 / 1024;
  for (int i = 0; i < 10; i++) digitalWrite(pins[i], i < n ? HIGH : LOW);
  delay(50);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"lb1",type:"ledbar",x:560,y:80,rot:0,props:{}},{id:"pot1",type:"pot",x:560,y:520,rot:0,props:{ohms:1e4,pos:.5}}],wires:[{a:"lb1.COM",b:"uno.GND.1",color:"#222"},{a:"pot1.SIG",b:"uno.A0",color:"#f39c12"},{a:"pot1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"pot1.GND",b:"uno.GND.3",color:"#222"},{a:"uno.D2",b:"lb1.L1",color:"#e74c3c"},{a:"uno.D3",b:"lb1.L2",color:"#e67e22"},{a:"uno.D4",b:"lb1.L3",color:"#f1c40f"},{a:"uno.D5",b:"lb1.L4",color:"#27ae60"},{a:"uno.D6",b:"lb1.L5",color:"#2e86de"},{a:"uno.D7",b:"lb1.L6",color:"#8e44ad"},{a:"uno.D8",b:"lb1.L7",color:"#ecf0f1"},{a:"uno.D9",b:"lb1.L8",color:"#95a5a6"},{a:"uno.D10",b:"lb1.L9",color:"#e74c3c"},{a:"uno.D11",b:"lb1.L10",color:"#2e86de"}]},hex:null},{id:"seg4",title:"4-digit counter",desc:"Multiplexed 4 digit 7-segment display counting up. Sketch engine only.",code:`// 4-digit multiplexed 7-segment display: segments a..dp on D2..D9,
// digit selects D1..D4 on D10..D13 (common cathode, active low).
const byte digits[10] = { 0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F };
const int segPins[8] = { 2, 3, 4, 5, 6, 7, 8, 9 };
const int digPins[4] = { 10, 11, 12, 13 };
int count = 0;
void showDigit(int pos, int val) {
  for (int i = 0; i < 8; i++) digitalWrite(segPins[i], (digits[val] >> i) & 1 ? HIGH : LOW);
  for (int j = 0; j < 4; j++) digitalWrite(digPins[j], j == pos ? LOW : HIGH);
}
void setup() {
  for (int i = 0; i < 8; i++) pinMode(segPins[i], OUTPUT);
  for (int j = 0; j < 4; j++) pinMode(digPins[j], OUTPUT);
}
void loop() {
  showDigit(0, (count / 1000) % 10); delay(2);
  showDigit(1, (count / 100) % 10); delay(2);
  showDigit(2, (count / 10) % 10); delay(2);
  showDigit(3, count % 10); delay(2);
  count++;
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"s4",type:"seg4",x:560,y:80,rot:0,props:{}}],wires:[{a:"uno.D2",b:"s4.a",color:"#e74c3c"},{a:"uno.D3",b:"s4.b",color:"#e67e22"},{a:"uno.D4",b:"s4.c",color:"#f1c40f"},{a:"uno.D5",b:"s4.d",color:"#27ae60"},{a:"uno.D6",b:"s4.e",color:"#2e86de"},{a:"uno.D7",b:"s4.f",color:"#8e44ad"},{a:"uno.D8",b:"s4.g",color:"#ecf0f1"},{a:"uno.D9",b:"s4.dp",color:"#95a5a6"},{a:"uno.D10",b:"s4.D1",color:"#222"},{a:"uno.D11",b:"s4.D2",color:"#222"},{a:"uno.D12",b:"s4.D3",color:"#222"},{a:"uno.D13",b:"s4.D4",color:"#222"}]},hex:null},{id:"joystick",title:"Joystick reader",desc:"X and Y on A0 and A1, the push button on D2. Sketch engine only.",code:`// Joystick: X on A0, Y on A1, the push button on D2.
// Click and hold the red knob to press it.
void setup() { Serial.begin(9600); pinMode(2, INPUT_PULLUP); }
void loop() {
  Serial.print("x: ");
  Serial.print(analogRead(A0));
  Serial.print("  y: ");
  Serial.print(analogRead(A1));
  if (digitalRead(2) == LOW) Serial.println("  pressed");
  else Serial.println("");
  delay(400);
}
`,circuit:{parts:[{id:"uno",type:"uno",x:300,y:260,rot:0,props:{}},{id:"j1",type:"joystick",x:560,y:520,rot:0,props:{x:.5,y:.5}}],wires:[{a:"j1.VCC",b:"uno.5V",color:"#e74c3c"},{a:"j1.GND",b:"uno.GND.3",color:"#222"},{a:"j1.VRX",b:"uno.A0",color:"#f39c12"},{a:"j1.VRY",b:"uno.A1",color:"#27ae60"},{a:"j1.SW",b:"uno.D2",color:"#2e86de"}]},hex:null}];var a8=new Set("void int long short byte bool boolean char float double String unsigned signed uint8_t uint16_t uint32_t int8_t int16_t int32_t size_t Servo LiquidCrystal word const static volatile".split(" ")),l8=new Set("if else for while do switch case default break continue return true false HIGH LOW INPUT OUTPUT INPUT_PULLUP LED_BUILTIN NULL".split(" ")),B8=new Set("pinMode digitalWrite digitalRead analogRead analogWrite delay delayMicroseconds millis micros tone noTone map constrain min max abs random randomSeed sqrt pow sin cos tan Serial setup loop attach detach write writeMicroseconds begin print println clear setCursor display createChar".split(" ")),x1=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function V9(n){let F=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(^[ \t]*#[^\n]*)|(\b(?:0[xXbB][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?[uUlLfF]*)\b)|([A-Za-z_]\w*)/gm,t="",e=0,r;for(;r=F.exec(n);){t+=x1(n.slice(e,r.index));let i=r[0],E=null;r[1]?E="c":r[2]?E="s":r[3]?E="p":r[4]?E="n":a8.has(i)?E="t":l8.has(i)?E="k":B8.has(i)&&(E="f"),t+=E?`<span class="tk-${E}">${x1(i)}</span>`:x1(i),e=r.index+i.length,i.length===0&&F.lastIndex++}return t+x1(n.slice(e))}var Z1={enc:n=>{let F="";for(let t of n)F+=String.fromCharCode(t);return btoa(F).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},dec:n=>{let F=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(F,t=>t.charCodeAt(0))}};async function H9(n,F){let t=F.writable.getWriter();return t.write(n).catch(()=>{}),t.close().catch(()=>{}),new Uint8Array(await new Response(F.readable).arrayBuffer())}var G9=6e4;function c8(n){return{n:n.name,c:n.code,e:n.exampleId||void 0,p:n.parts.map(F=>[F.id,F.type,F.x,F.y,F.rot||0,F.props||{}]),w:n.wires.map(F=>[F.a,F.b,F.color])}}function D8(n){if(!n||!Array.isArray(n.p)||!Array.isArray(n.w)||typeof n.c!="string")throw new Error("This share link is not a Tinkerbench project.");return{name:String(n.n||"Shared project"),code:n.c,exampleId:n.e||null,engine:"sketch",parts:n.p.map(([F,t,e,r,i,E])=>({id:F,type:t,x:e,y:r,rot:i,props:E})),wires:n.w.map(([F,t,e],r)=>({id:"w"+(r+1),a:F,b:t,color:e}))}}async function q9(n){let F=new TextEncoder().encode(JSON.stringify(c8(n)));return typeof CompressionStream=="undefined"?"r."+Z1.enc(F):"z."+Z1.enc(await H9(F,new CompressionStream("deflate-raw")))}async function z9(n){let[F,t]=[n.slice(0,2),n.slice(2)],e;try{if(e=Z1.dec(t),F==="z.")e=await H9(e,new DecompressionStream("deflate-raw"));else if(F!=="r.")throw new Error("bad kind");return D8(JSON.parse(new TextDecoder().decode(e)))}catch(r){throw/not a Tinkerbench/.test(r.message)?r:new Error("This share link is damaged or cut off.")}}var c=n=>document.getElementById(n),A8="http://www.w3.org/2000/svg",h=new u1,e9=()=>({id:"uno",type:"uno",x:300,y:260,rot:0,props:{}}),D={name:"Untitled",code:"",hex:null,engine:"sketch",exampleId:null,parts:[e9()],wires:[]},m=null,V=null,k={x:120,y:0,w:700,h:560},h8=["#e74c3c","#f39c12","#f1c40f","#27ae60","#2e86de","#8e44ad","#ecf0f1","#222222"],i9="#2e86de";var y1=n=>JSON.parse(JSON.stringify(n)),Y9=n=>{let F=1;for(;D.parts.some(t=>t.id===n+F);)F++;return n+F},r0=n=>D.parts.find(F=>F.id===n);function J(){D.parts.forEach(n=>{n.state=n.state||{}}),h.setCircuit(D.parts,D.wires)}var n0="";function Q9(n){n0+=n.replace(/\r/g,""),n0.length>3e4&&(n0=n0.slice(-2e4));let F=c("serialOut"),t=F.scrollTop+F.clientHeight>=F.scrollHeight-8;F.textContent=n0,t&&(F.scrollTop=F.scrollHeight),d8()}function d8(){let n=document.querySelector("[data-tab=serial]");n&&!c("serial").classList.contains("on")&&n0&&(n.textContent="Serial \u2022")}h.onSerial=Q9;function F1(n){let F=c("src").value.split(`
`).length,t="";for(let e=1;e<=F;e++)t+=e===n?`<span class="eline">${e}</span>
`:e+`
`;c("gutter").innerHTML=t,c("gutter").scrollTop=c("src").scrollTop,c("hl").innerHTML=V9(c("src").value)+`
`,c("hl").scrollTop=c("src").scrollTop,c("hl").scrollLeft=c("src").scrollLeft}c("src").addEventListener("input",()=>{D.code=c("src").value,F1(),a9(),m1()});c("src").addEventListener("scroll",()=>{c("gutter").scrollTop=c("src").scrollTop,c("hl").scrollTop=c("src").scrollTop,c("hl").scrollLeft=c("src").scrollLeft});c("src").addEventListener("keydown",n=>{if(n.key==="Tab"){n.preventDefault();let F=n.target,t=F.selectionStart;F.value=F.value.slice(0,t)+"  "+F.value.slice(F.selectionEnd),F.selectionStart=F.selectionEnd=t+2,F.dispatchEvent(new Event("input"))}if(n.key==="Enter"){let F=n.target,t=F.selectionStart,e=F.value.slice(0,t).split(`
`).pop(),r=/^\s*/.exec(e)[0]+(/\{\s*$/.test(e)?"  ":"");n.preventDefault(),F.value=F.value.slice(0,t)+`
`+r+F.value.slice(F.selectionEnd),F.selectionStart=F.selectionEnd=t+1+r.length,F.dispatchEvent(new Event("input"))}});function m1(){let n=j0.find(t=>t.id===D.exampleId),F=n&&n.code!==D.code;c("hexLabel").textContent=D.hex?F?"hex loaded (does not match edited code)":"hex loaded":"no hex",c("engine").querySelector("[value=avr]").disabled=!D.hex}var M=c("svg"),z={},H=new Map;function Z0(){M.setAttribute("viewBox",`${k.x} ${k.y} ${k.w} ${k.h}`)}function t1(){let n=1e9,F=1e9,t=-1e9,e=-1e9;for(let o of D.parts){let C=o.type==="bb",l=o.type==="nano",a=L(o),B=o.type==="uno"?270:l?250:C?400:o.type==="lcd1602"||o.type==="seg4"?230:o.type==="ledbar"?170:130,A=o.type==="uno"?180:l?80:C?230:60,f=a?0:C?-200:-B/2-10,T=a?0:C?-100:-50;n=Math.min(n,o.x+f-10),F=Math.min(F,o.y+T-10),t=Math.max(t,o.x+f+B+30),e=Math.max(e,o.y+T+A+80)}let r=M.getBoundingClientRect(),i=(r.width||700)/(r.height||500),E=t-n,s=e-F;E/s<i?E=s*i:s=E/i,k={x:(n+t)/2-E/2,y:(F+e)/2-s/2,w:E,h:s},Z0()}function F9(n,F){let t=b[n.type].pins.find(i=>i.n===F),e;L(n)?e=t.side==="top"?[0,-1]:[0,1]:n.type==="sr595"?e=[0,t.y<12?-1:1]:n.type==="vcc"?e=[0,-1]:n.type==="bb"?e=[0,t.y<12?-1:1]:Math.abs(t.y)<12?e=[Math.sign(t.x)||1,0]:e=[0,Math.sign(t.y)||1];let r=((n.rot||0)%360+360)%360;for(let i=0;i<r/90;i++)e=[-e[1],e[0]];return e}function p8(n){let[F,t]=n.a.split(".",2).length?m0(n.a):[],[e,r]=m0(n.b),i=r0(F),E=r0(e);if(!i||!E)return"";let s=i0(i,t),o=i0(E,r);if(!s||!o)return"";let C=F9(i,t),l=F9(E,r),a=Math.max(30,Math.min(80,Math.hypot(s[0]-o[0],s[1]-o[1])/2));return`M${s[0]} ${s[1]} C${s[0]+C[0]*a} ${s[1]+C[1]*a} ${o[0]+l[0]*a} ${o[1]+l[1]*a} ${o[0]} ${o[1]}`}function m0(n){let F=n.indexOf(".");return[n.slice(0,F),n.slice(F+1)]}function G(n,F={},t){let e=document.createElementNS(A8,n);for(let r in F)e.setAttribute(r,F[r]);return t&&t.appendChild(e),e}function Q(){M.innerHTML=W9,z={hits:G("g",{},M),parts:G("g",{},M),wires:G("g",{},M),pins:G("g",{},M),over:G("g",{},M)},H=new Map;for(let n of J9()){let F=G("g",{"data-part":n.id,transform:`translate(${n.x} ${n.y}) rotate(${L(n)?0:n.rot||0})`},z.parts);F.innerHTML=a0(n),H.set(n.id,F)}b0(),h0(),P0(),M0(),N()}function b0(){z.wires.innerHTML="",z.hits.innerHTML="";for(let n of D.wires){let F=p8(n);if(!F)continue;G("path",{d:F,class:"wire"+(m&&m.kind==="wire"&&m.id===n.id?" sel":""),stroke:n.color||"#2e86de"},z.wires);let t=G("g",{"data-wire":n.id},z.hits);G("path",{d:F,class:"wirehit"},t)}}var J9=()=>[...D.parts.filter(n=>n.type==="bb"),...D.parts.filter(n=>n.type!=="bb")];function h0(){z.pins.innerHTML="";for(let n of J9()){let F=n.type==="bb";for(let t of b[n.type].pins){let[e,r]=i0(n,t.n),i=n.id+"."+t.n;if(G("circle",{cx:e,cy:r,r:F?2.5:4,class:"pin"+(V===i?" hot":"")+(F?" bbpin":""),"data-pin":i},z.pins),G("circle",{cx:e,cy:r,r:F?5:9,class:"pinhit","data-pin":i},z.pins),!F&&!L(n)&&t.label&&b[n.type].pins.length>1&&n.type!=="seg7"){let[s,o]=F9(n,t.n),C=G("text",{x:e+s*9,y:r+o*9+2,class:"pinlbl","font-size":6},z.pins);C.textContent=t.label,C.style.fill="#9fb0c0"}}}}function P0(){if(z.over.innerHTML="",m&&m.kind==="part"){let n=r0(m.id);if(!n)return;let F=H.get(n.id),t=F.getBBox();G("rect",{class:"sel-frame",x:t.x-4,y:t.y-4,width:t.width+8,height:t.height+8,transform:F.getAttribute("transform")},z.over).setAttribute("rx",4)}}var q=null,X=null,Y0=!1;function N(){(!h.circuit.result||h.board.dirty)&&h.solve();for(let n of D.parts){let F=H.get(n.id);if(!F)continue;let t=e=>F.querySelector(e);switch(n.type){case"led":{let e=h.ledLevel(n.id);t(".lg").setAttribute("opacity",(e*.9).toFixed(2)),t(".lb").setAttribute("opacity",(e*.6).toFixed(2));break}case"nano":case"uno":{let e=h.ledLevel("uno","L");t(".lg").setAttribute("opacity",(e*.9).toFixed(2)),t(".lb").setAttribute("opacity",(e*.7).toFixed(2));break}case"rgb":for(let e of"RGB"){let r=h.ledLevel(n.id,e);t(".lg"+e).setAttribute("opacity",(r*.8).toFixed(2)),t(".lb"+e).setAttribute("opacity",r.toFixed(2))}break;case"seg7":for(let e of"abcdefg")t(".sg-"+e).setAttribute("fill",g1(h.ledLevel(n.id,e)));t(".sg-dp").setAttribute("fill",g1(h.ledLevel(n.id,"dp")));break;case"button":t(".bcap").setAttribute("r",n.state.pressed?8:10),t(".bcap").setAttribute("fill",n.state.pressed?"#a22":"#d33");break;case"servo":{let e=h.running?h.servoAngle(n.id+".PWM"):null;e!==null&&t(".horn").setAttribute("transform",`translate(-20 0) rotate(${e-180})`);break}case"lcd1602":{let e=h.lcds.get(n.id),r=e?e.text():["",""];["0","1"].forEach(i=>{let E=(r[+i]||"").padEnd(16," ").replace(/ /g,"\xA0"),s=t(".lcdr"+i);s.textContent!==E&&(s.textContent=E)});break}case"neo":{let e=h.neos.get(n.id),r=e&&h.powered(n,3)?e.pixels:[],i=Math.max(1,Math.min(16,+n.props.n||8));for(let E=0;E<i;E++){let s=r[E]||[0,0,0],o=Math.max(s[0],s[1],s[2]),C=o?255/o:0;t(".np"+E).setAttribute("fill",o?`rgb(${Math.round(Math.max(s[0],30+s[0]*.9))},${Math.round(Math.max(s[1],30+s[1]*.9))},${Math.round(Math.max(s[2],30+s[2]*.9))})`:"#222");let l=t(".ng"+E);l.setAttribute("fill",`rgb(${Math.round(s[0]*C)},${Math.round(s[1]*C)},${Math.round(s[2]*C)})`),l.setAttribute("opacity",(o/255*.8).toFixed(2))}break}case"keypad":for(let e of F.querySelectorAll("[data-key]"))e.setAttribute("opacity",n.state.keys&&n.state.keys[e.getAttribute("data-key")]?.55:1);break;case"stepper":{let e=h.steppers.get(n.id),r=t(".rotor");r&&r.setAttribute("transform",`rotate(${e?e.dec.degrees%360:0})`);let i=t(".stdeg");i&&(i.textContent=e?Math.round(e.dec.degrees)+" deg":"");break}case"sr595":{let e=n.state||{},r=t(".srq");r&&(r.textContent="Q "+(e.q||0).toString(2).padStart(8,"0"));break}case"oled":f8(n,t(".oimg"));break;case"buzzer":{let e=h.running?h.freqOn(n.id+".1"):0;t(".bw").setAttribute("opacity",e>20?.9:0),n.state.freq=e;break}case"relay":{let e=h.running&&n.state&&n.state.on,r=t(".arm");r&&(r.setAttribute("x2",e?4:-4),r.setAttribute("y2",e?4:-10));let i=t(".rled");i&&i.setAttribute("opacity",e?1:.15);let E=t(".partname");if(E){let s=n.id+(h.running?e?" on":" off":"");E.textContent!==s&&(E.textContent=s)}break}case"dcmotor":{let e=h.running?+(n.state.speed||0):0;n.state.angle=((n.state.angle||0)+e*14+360)%360;let r=t(".mrot");r&&r.setAttribute("transform",`rotate(${n.state.angle})`);break}case"seg4":for(let e=1;e<=4;e++){for(let r of"abcdefg")t(".sg-"+r+e).setAttribute("fill",g1(h.ledLevel(n.id,r+e)));t(".sg-dp"+e).setAttribute("fill",g1(h.ledLevel(n.id,"dp"+e)))}break;case"ledbar":for(let e=1;e<=10;e++)t(".lbw"+e).setAttribute("fill",u8(h.ledLevel(n.id,"L"+e)));break;case"joystick":{let e=t(".stick");e&&e.setAttribute("transform",`translate(${((n.props.x==null?.5:+n.props.x)-.5)*12} ${((n.props.y==null?.5:+n.props.y)-.5)*12})`);break}case"pir":{let e=t(".pled");e&&e.setAttribute("opacity",n.props.motion?1:.15);break}case"ntc":case"tmp36":break}}x8()}var b1=document.createElement("canvas");b1.width=128;b1.height=64;function f8(n,F){let t=h.oleds.get(n.id);if(!F)return;let e=t&&h.oledWired(t.part)?t.dev.version+":"+t.dev.on:"off";if(F._ver===e)return;F._ver=e;let r=b1.getContext("2d"),i=r.createImageData(128,64),E=t&&e!=="off"?t.dev.pixels():null;for(let s=0;s<8192;s++){let o=E&&E[s];i.data[s*4]=o?190:4,i.data[s*4+1]=o?225:6,i.data[s*4+2]=o?255:10,i.data[s*4+3]=255}r.putImageData(i,0,0),F.setAttribute("href",b1.toDataURL())}var g1=n=>n<.02?"#3a1717":`rgb(${Math.round(58+197*n)},${Math.round(23+40*n)},${Math.round(23+40*n)})`,u8=n=>n<.02?"#33151a":`rgb(${Math.round(51+204*n)},${Math.round(21+50*n)},${Math.round(26+40*n)})`;function x8(){let n=0;if(Y0&&h.running)for(let F of D.parts)F.type==="buzzer"&&F.state.freq>n&&(n=F.state.freq);if(q)if(n>20&&n<2e4){if(!X){X=q.createOscillator();let F=q.createGain();F.gain.value=.04,X.type="square",X.connect(F),F.connect(q.destination),X.start()}X.frequency.value=n}else X&&(X.stop(),X=null)}c("sound").addEventListener("click",()=>{if(Y0=!Y0,Y0&&!q)try{q=new(window.AudioContext||window.webkitAudioContext)}catch{q=null}q&&q.state==="suspended"&&q.resume(),c("sound").innerHTML=Y0?"&#128266; Sound on":"&#128263; Sound off"});function M0(){let n=c("props");n.innerHTML="";let F=r=>{let i=document.createElement("span");return i.innerHTML=r,n.appendChild(i),i};if(!m){n.innerHTML='<span class="muted">Select a part or wire to edit it. Tap a part button above to add one.</span>';return}if(m.kind==="wire"){let r=D.wires.find(E=>E.id===m.id);if(!r)return;F("<b>Wire</b>"),h8.forEach(E=>{let s=document.createElement("button");s.className="swatch"+(r.color===E?" on":""),s.style.background=E,s.title=E,s.onclick=()=>{r.color=E,i9=E,R(),Q()},n.appendChild(s)});let i=document.createElement("button");i.textContent="Delete",i.onclick=t9,n.appendChild(i);return}let t=r0(m.id);if(!t)return;F(`<b>${b[t.type].name}</b> <span class="muted">${t.id}</span>`);let e=(r,i)=>{let E=F(r),s=E.querySelector("input,select");return s&&s.addEventListener("input",()=>i(s)),E};if(t.type==="led"&&b.led.colors.forEach(r=>{let i=document.createElement("button");i.className="swatch"+(t.props.color===r?" on":""),i.style.background=J1(r),i.title=r,i.onclick=()=>{t.props.color=r,R(),Q()},n.appendChild(i)}),t.type==="resistor"&&e(`<label>Ohms <input type="number" min="1" step="1" value="${t.props.ohms}"></label>`,r=>{t.props.ohms=Math.max(1,+r.value||1),h.touch(),R();let i=H.get(t.id);i.innerHTML=a0(t),N()}),t.type==="pot"&&e(`<label>Position <input type="range" min="0" max="1" step="0.005" value="${t.props.pos}"></label>`,r=>{Z9(t,+r.value)}),t.type==="ldr"){let r=F(`<label>Light <input type="range" min="0" max="1" step="0.01" value="${((Math.log10(+t.props.lux||1)+1)/4).toFixed(2)}"></label> <span class="muted lux">${t.props.lux} lux</span>`);r.querySelector("input").addEventListener("input",i=>{t.props.lux=Math.round(Math.pow(10,+i.target.value*4-1)*10)/10,r.querySelector(".lux").textContent=t.props.lux+" lux",h.touch(),R()})}if(t.type==="ntc"){let r=F(`<label>Temperature <input type="range" min="-20" max="120" step="1" value="${t.props.temp}"></label> <span class="muted tv">${t.props.temp} &deg;C</span>`);r.querySelector("input").addEventListener("input",i=>{t.props.temp=+i.target.value,r.querySelector(".tv").innerHTML=t.props.temp+" &deg;C",h.touch(),R()}),r.querySelector("input").addEventListener("change",()=>{let i=H.get(t.id);i&&(i.innerHTML=a0(t),N())})}if(t.type==="tmp36"){let r=F(`<label>Temperature <input type="range" min="-40" max="125" step="0.5" value="${t.props.temp}"></label> <span class="muted tv">${t.props.temp} &deg;C</span>`);r.querySelector("input").addEventListener("input",i=>{t.props.temp=+i.target.value,r.querySelector(".tv").innerHTML=t.props.temp+" &deg;C",h.touch(),R()}),r.querySelector("input").addEventListener("change",()=>{let i=H.get(t.id);i&&(i.innerHTML=a0(t),N())})}if(t.type==="pir"&&e(`<label><input type="checkbox" ${t.props.motion?"checked":""}> Motion detected</label>`,r=>{t.props.motion=r.checked,h.touch(),R();let i=H.get(t.id);i&&(i.innerHTML=a0(t),N())}),t.type==="joystick"){let r=F(`<label>X <input type="range" min="0" max="1" step="0.01" value="${t.props.x}"></label> <label>Y <input type="range" min="0" max="1" step="0.01" value="${t.props.y}"></label> <span class="muted">Click and hold the red knob for the push button (SW).</span>`),[i,E]=r.querySelectorAll("input");i.addEventListener("input",()=>{t.props.x=+i.value,h.touch(),R(),N()}),E.addEventListener("input",()=>{t.props.y=+E.value,h.touch(),R(),N()})}if(t.type==="hcsr04"){let r=F(`<label>Distance <input type="range" min="2" max="450" step="1" value="${t.props.cm}"></label> <span class="muted cmv">${+t.props.cm>400?"out of range":t.props.cm+" cm"}</span>`);r.querySelector("input").addEventListener("input",i=>{t.props.cm=+i.target.value,r.querySelector(".cmv").textContent=t.props.cm>400?"out of range":t.props.cm+" cm",R()}),r.querySelector("input").addEventListener("change",()=>{let i=H.get(t.id);i&&(i.innerHTML=a0(t))})}if(t.type==="dht22"||t.type==="dht11"){let r=t.type==="dht11",i=F(`<label>Temp <input type="range" min="${r?0:-40}" max="${r?50:80}" step="${r?1:.5}" value="${t.props.temp}"></label> <span class="muted tv">${t.props.temp} &deg;C</span> <label>Humidity <input type="range" min="0" max="100" step="1" value="${t.props.hum}"></label> <span class="muted hv">${t.props.hum} %</span>`),[E,s]=i.querySelectorAll("input"),o=()=>{let C=H.get(t.id);C&&(C.innerHTML=a0(t))};E.addEventListener("input",()=>{t.props.temp=+E.value,i.querySelector(".tv").innerHTML=t.props.temp+" &deg;C",R()}),s.addEventListener("input",()=>{t.props.hum=+s.value,i.querySelector(".hv").textContent=t.props.hum+" %",R()}),E.addEventListener("change",o),s.addEventListener("change",o)}if(t.type==="neo"&&e(`<label>Pixels <input type="number" min="1" max="16" step="1" value="${t.props.n}"></label>`,r=>{t.props.n=Math.max(1,Math.min(16,Math.round(+r.value)||8)),R();let i=H.get(t.id);i.innerHTML=a0(t),N()}),t.type==="bb"&&F('<span class="muted">Drop parts so their legs sit in the holes, they snap and connect by column. Wire to any hole. Columns connect a-e and f-j; the four rails run the full length.</span>'),t.type==="lcd1602"&&F('<span class="muted">Wire RS, E and D4 to D7 to Uno pins and use LiquidCrystal in the sketch.</span>'),t.type==="oled"&&e(`<label>I2C address <select><option value="60"${+t.props.addr==60?" selected":""}>0x3C</option><option value="61"${+t.props.addr==61?" selected":""}>0x3D</option></select></label> <span class="muted">SDA to A4, SCL to A5, VCC to 5V, GND to GND.</span>`,r=>{t.props.addr=+r.value,R()}),t.type==="keypad"&&F('<span class="muted">Click and hold a key. Rows R1-R4 and columns C1-C4. Scan it with INPUT_PULLUP on the rows and a LOW on one column at a time.</span>'),t.type==="stepper"&&F('<span class="muted">28BYJ-48: 4096 half steps per turn. Wire IN1 to IN4 to four pins, and VCC and GND for power. Library order is pins 8, 10, 9, 11 for IN1 to IN4.</span>'),t.type==="sr595"&&F('<span class="muted">Data on DS, shift on SHCP, latch on STCP. OE low enables the outputs. MR counts as low only when tied to GND or driven low. Q7S chains to a second chip.</span>'),t.type==="switch"&&e(`<label><input type="checkbox" ${t.props.on?"checked":""}> On</label>`,r=>{t.props.on=r.checked,h.touch(),Q(),R()}),t.type==="button"&&F('<span class="muted">Click and hold the red cap in the circuit.</span>'),t.type==="diode"&&F('<span class="muted">1N4148. Current flows from A (anode) to K (cathode, the banded end) with a 0.7 V drop. Wired the other way it blocks.</span>'),t.type==="relay"&&F('<span class="muted">Drive IN high (with VCC and GND wired) to energize the coil: COM then connects to NO instead of NC.</span>'),t.type==="dcmotor"&&F('<span class="muted">Spins when a pin drives one terminal (PWM for speed). Swap the polarity to reverse. For real gear use a driver; this model draws little current.</span>'),t.type==="ledbar"&&F('<span class="muted">Ten LEDs with a common cathode (COM). Wire each anode L1 to L10 through a resistor.</span>'),t.type==="seg4"&&F('<span class="muted">Multiplexed 4 digit display: the segment pins a to dp are shared, D1 to D4 pick the digit (common cathode). Drive one digit at a time, fast.</span>'),L(t))e(`<label>Board <select><option value="uno"${t.type==="uno"?" selected":""}>Arduino Uno</option><option value="nano"${t.type==="nano"?" selected":""}>Arduino Nano</option></select></label>`,r=>w8(r.value)),F('<span class="muted">The board cannot be moved or deleted. The orange L LED is wired to pin 13. Wires to pins the other board does not have are dropped when you switch.</span>');else{let r=document.createElement("button");r.textContent="Rotate",r.onclick=()=>FF(),n.appendChild(r);let i=document.createElement("button");i.textContent="Duplicate",i.onclick=y8,n.appendChild(i);let E=document.createElement("button");E.textContent="Delete",E.onclick=t9,n.appendChild(E)}}function Z9(n,F){n.props.pos=Math.min(1,Math.max(0,F)),h.touch();let t=H.get(n.id);t&&t.querySelector(".pk").setAttribute("transform",`rotate(${-135+270*n.props.pos})`),R()}function X0(n){m=n?{kind:"part",id:n}:null,P0(),b0(),M0()}function g8(n){m={kind:"wire",id:n},P0(),b0(),M0()}function t9(){if(m){if(m.kind==="wire")D.wires=D.wires.filter(n=>n.id!==m.id);else{let n=r0(m.id);if(!n||L(n))return;D.parts=D.parts.filter(F=>F!==n),D.wires=D.wires.filter(F=>!F.a.startsWith(n.id+".")&&!F.b.startsWith(n.id+"."))}m=null,J(),Q(),R()}}function FF(){let n=m&&m.kind==="part"&&r0(m.id);!n||L(n)||(n.rot=((n.rot||0)+90)%360,J(),Q(),R())}function y8(){let n=m&&m.kind==="part"&&r0(m.id);if(!n||L(n))return;let F=y1({...n,state:void 0});F.id=Y9(n.type),F.x+=30,F.y+=30,F.state={},D.parts.push(F),m={kind:"part",id:F.id},J(),Q(),R()}function m8(n,F,t){if(n.type==="bb"||L(n))return[F,t];let e=D.parts.filter(s=>s.type==="bb");if(!e.length)return[F,t];let r=n.x,i=n.y;n.x=F,n.y=t;let E=null;for(let s of b[n.type].pins){let[o,C]=i0(n,s.n);for(let l of e)if(!(Math.abs(o-l.x)>230||Math.abs(C-l.y)>150))for(let a of b.bb.pins){let[B,A]=i0(l,a.n),f=Math.hypot(B-o,A-C);f<=10&&(!E||f<E.dd)&&(E={dd:f,dx:B-o,dy:A-C})}}return n.x=r,n.y=i,E?[F+E.dx,t+E.dy]:[F,t]}function b8(n){let F=k.x+k.w/2,t=k.y+k.h/2,e=(s,o)=>D.parts.some(C=>L(C)?s>C.x-80&&s<C.x+(C.type==="uno"?280:260)&&o>C.y-80&&o<C.y+(C.type==="uno"?190:86):C.type==="bb"?Math.abs(C.x-s)<320&&Math.abs(C.y-o)<200:Math.abs(C.x-s)<120&&Math.abs(C.y-o)<100),r=Math.round(F/10)*10,i=Math.round((t-60)/10)*10;F:for(let s=0;s<10;s++){let o=s*130,C=s===0?[[0,0]]:[[-o,-o],[0,-o],[o,-o],[-o,0],[o,0],[-o,o],[0,o],[o,o]];for(let[l,a]of C){let B=Math.round((F+l)/10)*10,A=Math.round((t-60+a)/10)*10;if(!e(B,A)){r=B,i=A;break F}}}let E={id:Y9(n),type:n,x:r,y:i,rot:0,props:y1(b[n].defaults),state:{}};D.parts.push(E),m={kind:"part",id:E.id},J(),Q(),R()}function w8(n){let F=D.parts.find(e=>L(e));if(!F||F.type===n)return;F.type=n;let t=new Set(b[n].pins.map(e=>e.n));D.wires=D.wires.filter(e=>[e.a,e.b].every(r=>!r.startsWith("uno.")||t.has(r.slice(4)))),m={kind:"part",id:F.id},J(),t1(),Q(),M0(),R()}function tF(n,F){if(n===F||D.wires.some(e=>e.a===n&&e.b===F||e.a===F&&e.b===n))return;let t=1;for(;D.wires.some(e=>e.id==="w"+t);)t++;D.wires.push({id:"w"+t,a:n,b:F,color:i9}),J(),b0(),R()}var nF=[["led","LED","Light"],["rgb","RGB LED","Light"],["seg7","7-segment","Light"],["seg4","7-segment x4","Light"],["ledbar","LED bar graph","Light"],["neo","NeoPixel strip","Light"],["lcd1602","LCD 1602","Display"],["oled","OLED SSD1306","Display"],["resistor","Resistor","Passive"],["diode","Diode","Passive"],["ldr","Photoresistor","Sensor"],["ntc","Thermistor","Sensor"],["tmp36","TMP36 temp","Sensor"],["hcsr04","HC-SR04","Sensor"],["dht22","DHT22","Sensor"],["dht11","DHT11","Sensor"],["pir","PIR motion","Sensor"],["button","Button","Input"],["switch","Switch","Input"],["pot","Potentiometer","Input"],["keypad","Keypad 4x4","Input"],["joystick","Joystick","Input"],["buzzer","Buzzer","Output"],["servo","Servo","Output"],["stepper","Stepper","Output"],["dcmotor","DC motor","Output"],["relay","Relay","Output"],["sr595","74HC595","Logic"],["bb","Breadboard","Board"],["gnd","GND","Power"],["vcc","5V","Power"]],S8=["All",...new Set(nF.map(n=>n[2]))];function k8(){let n=c("palette");n.innerHTML="";let F=document.createElement("span");F.className="paltools",F.innerHTML='<input id="palq" type="search" placeholder="Search parts..." aria-label="Search parts"><select id="palcat" aria-label="Part category"></select>',n.appendChild(F);let t=F.querySelector("#palcat");for(let i of S8){let E=document.createElement("option");E.value=i,E.textContent=i,t.appendChild(E)}let e=document.createElement("span");e.id="palbtns",n.appendChild(e);let r=()=>{let i=F.querySelector("#palq").value.trim().toLowerCase(),E=t.value;e.innerHTML="";let s=0;for(let[o,C,l]of nF){if(E!=="All"&&l!==E||i&&!(C+" "+b[o].name).toLowerCase().includes(i))continue;let a=document.createElement("button");a.textContent="+ "+C,a.onclick=()=>b8(o),e.appendChild(a),s++}if(!s){let o=document.createElement("span");o.className="muted",o.textContent="No parts match",e.appendChild(o)}};F.querySelector("#palq").addEventListener("input",r),t.addEventListener("input",r),r()}k8();function E9(n){let F=M.createSVGPoint();F.x=n.clientX,F.y=n.clientY;let t=M.getScreenCTM();return t?F.matrixTransform(t.inverse()):{x:0,y:0}}var p=null,J0=null,l0=new Map,j=null;M.addEventListener("pointerdown",n=>{if(l0.set(n.pointerId,{x:n.clientX,y:n.clientY}),l0.size===2){let[E,s]=[...l0.values()];j={d:Math.hypot(E.x-s.x,E.y-s.y),view:{...k}},p=null;return}let F=n.target,t=F.closest&&F.closest("[data-pin]"),e=E9(n);if(t){let E=t.getAttribute("data-pin");if(V&&V!==E){tF(V,E),V=null,h0();return}if(V===E){V=null,h0();return}p={kind:"wire",from:E,moved:!1,pid:n.pointerId},J0=G("path",{class:"wire",stroke:i9,"stroke-dasharray":"5 4"},z.over),M.setPointerCapture(n.pointerId);return}let r=F.closest&&F.closest("[data-wire]");if(r){V=null,g8(r.getAttribute("data-wire")),h0();return}let i=F.closest&&F.closest("[data-part]");if(i){let E=i.getAttribute("data-part"),s=r0(E);V=null;let o=F.getAttribute&&F.getAttribute("data-act");if(o==="press"){s.state.pressed=!0,h.touch(),N(),p={kind:"press",p:s,pid:n.pointerId},M.setPointerCapture(n.pointerId),X0(E);return}if(o==="key"){let C=F.getAttribute("data-key");s.state.keys=s.state.keys||{},s.state.keys[C]=!0,h.touch(),N(),p={kind:"key",p:s,k:C,pid:n.pointerId},M.setPointerCapture(n.pointerId),X0(E);return}if(o==="toggle"){s.props.on=!s.props.on,h.touch(),X0(E),Q(),R();return}if(o==="turn"){p={kind:"turn",p:s,y0:n.clientY,x0:n.clientX,v0:+s.props.pos,pid:n.pointerId},M.setPointerCapture(n.pointerId),X0(E);return}X0(E),L(s)||(p={kind:"move",p:s,dx:e.x-s.x,dy:e.y-s.y,moved:!1,pid:n.pointerId},s.type==="bb"&&(p.carry=e1(D.parts).filter(([,C])=>C.startsWith(s.id+".")).map(([C])=>r0(m0(C)[0])).filter((C,l,a)=>C&&a.indexOf(C)===l).map(C=>({q:C,x:C.x,y:C.y}))),M.setPointerCapture(n.pointerId));return}V=null,m=null,P0(),b0(),h0(),M0(),p={kind:"pan",x:n.clientX,y:n.clientY,view:{...k},pid:n.pointerId},M.setPointerCapture(n.pointerId)});M.addEventListener("pointermove",n=>{if(l0.has(n.pointerId)&&l0.set(n.pointerId,{x:n.clientX,y:n.clientY}),j&&l0.size===2){let[t,e]=[...l0.values()],r=Math.hypot(t.x-e.x,t.y-e.y),i=j.d/(r||1),E=j.view.x+j.view.w/2,s=j.view.y+j.view.h/2;k={x:E-j.view.w*i/2,y:s-j.view.h*i/2,w:j.view.w*i,h:j.view.h*i},Z0();return}if(!p)return;let F=E9(n);if(p.kind==="wire"){p.moved=!0;let t=r0(m0(p.from)[0]),e=i0(t,m0(p.from)[1]);J0.setAttribute("d",`M${e[0]} ${e[1]} L${F.x} ${F.y}`)}else if(p.kind==="move"){let[t,e]=m8(p.p,Math.round((F.x-p.dx)/10)*10,Math.round((F.y-p.dy)/10)*10);if(t!==p.p.x||e!==p.p.y){let r=t-p.p.x,i=e-p.p.y;if(p.moved=!0,p.p.x=t,p.p.y=e,H.get(p.p.id).setAttribute("transform",`translate(${t} ${e}) rotate(${p.p.rot||0})`),p.carry)for(let E of p.carry)E.q.x+=r,E.q.y+=i,H.get(E.q.id).setAttribute("transform",`translate(${E.q.x} ${E.q.y}) rotate(${E.q.rot||0})`);b0(),h0(),P0()}}else if(p.kind==="turn"){let t=(n.clientX-p.x0-(n.clientY-p.y0))/160;Z9(p.p,p.v0+t);let e=c("props").querySelector("input[type=range]");e&&(e.value=p.p.props.pos),N()}else if(p.kind==="pan"){let t=M.getBoundingClientRect();k.x=p.view.x-(n.clientX-p.x)*p.view.w/t.width,k.y=p.view.y-(n.clientY-p.y)*p.view.h/t.height,Z0()}});function rF(n){if(l0.delete(n.pointerId),l0.size<2&&(j=null),!p)return;let F=p;if(p=null,F.kind==="wire"){J0&&(J0.remove(),J0=null);let t=document.elementFromPoint(n.clientX,n.clientY),e=t&&t.closest&&t.closest("[data-pin]");e&&e.getAttribute("data-pin")!==F.from?tF(F.from,e.getAttribute("data-pin")):F.moved||(V=F.from,h0())}else F.kind==="press"?(F.p.state.pressed=!1,h.touch(),N()):F.kind==="key"?(F.p.state.keys&&delete F.p.state.keys[F.k],h.touch(),N()):F.kind==="move"&&F.moved&&(J(),R())}M.addEventListener("pointerup",rF);M.addEventListener("pointercancel",rF);M.addEventListener("wheel",n=>{n.preventDefault();let F=E9(n),t=n.deltaY>0?1.12:1/1.12;k={x:F.x-(F.x-k.x)*t,y:F.y-(F.y-k.y)*t,w:k.w*t,h:k.h*t},Z0()},{passive:!1});var eF=n=>{let F=k.x+k.w/2,t=k.y+k.h/2;k={x:F-k.w*n/2,y:t-k.h*n/2,w:k.w*n,h:k.h*n},Z0()};c("zin").onclick=()=>eF(1/1.25);c("zout").onclick=()=>eF(1.25);c("zfit").onclick=t1;document.addEventListener("keydown",n=>{let F=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);if(n.key==="Enter"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),S1();return}if(!F&&(n.ctrlKey||n.metaKey)&&!n.altKey&&(n.key==="z"||n.key==="Z"||n.key==="y")){n.preventDefault(),n.shiftKey||n.key==="y"?aF():CF();return}F||(n.key==="Delete"||n.key==="Backspace"?(t9(),n.preventDefault()):n.key==="r"||n.key==="R"?FF():n.key==="Escape"&&(V=null,m=null,h0(),P0(),b0(),M0()))});function B0(n,F=""){let t=c("status");t.textContent=n,t.className=F}function iF(n){let F=n&&n.line;c("errors").textContent=(F?`Line ${F}: `:"")+(n&&n.message?n.message:String(n)),F1(F),B0("Error","err")}function s9(){c("errors").textContent="",F1()}function S1(){s9();let n=c("engine").value;try{if(n==="avr"&&!D.hex)throw new Error("No .hex loaded. Load an example, or import a compiled .hex (see the README).");J(),n0="",c("serialOut").textContent="",h.start({engine:n,code:D.code,hex:D.hex}),D.engine=n,B0(n==="avr"?"Running (ATmega328P @ 16 MHz)":"Running (interpreted sketch)","run"),n9=performance.now(),q&&q.state==="suspended"&&q.resume()}catch(F){h.stop(),iF(F)}document.documentElement.clientWidth<=900&&!c("circuit").classList.contains("on")&&l9("circuit")}function k1(){h.stop(),B0("Stopped"),X&&(X.stop(),X=null),h.board.reset(),h.touch(),N()}function T8(){k1(),h.lcds=new Map,h.neos=new Map,n0="",c("serialOut").textContent="";for(let n of D.parts)n.state={};J(),s9(),N()}c("speed").onchange=()=>{h.speed=+c("speed").value};c("shareBtn").onclick=async()=>{let n=location.origin+location.pathname+"#p="+await q9(D),F=D.hex?"The compiled .hex is not part of the link: it opens in Sketch mode (an unmodified example keeps its hex).":"Opens in Sketch mode.";$0(`<h3>Share link</h3><p class="muted">The project is stored inside the link itself. Nothing is uploaded. ${F}</p>${n.length>G9?'<p class="muted">This link is very long and may not work everywhere. Use Export instead.</p>':""}<div class="row"><input id="shareUrl" style="flex:1" readonly><button id="shareCopy">Copy</button></div>`,t=>{let e=t.querySelector("#shareUrl");e.value=n,t.querySelector("#shareCopy").onclick=async()=>{e.select();try{await navigator.clipboard.writeText(n),t.querySelector("#shareCopy").textContent="Copied"}catch{document.execCommand&&document.execCommand("copy"),t.querySelector("#shareCopy").textContent="Copied"}}})};c("run").onclick=S1;c("stop").onclick=k1;c("reset").onclick=T8;c("engine").addEventListener("change",()=>{D.engine=c("engine").value,h.running&&S1(),a9()});var n9=performance.now(),K9=0;async function EF(n){let F=Math.min(n-n9,100);if(n9=n,h.running){try{await h.tick(F)}catch(t){h.stop(),iF(t)}!h.running&&h.error?(B0("Runtime error","err"),Q9("")):h.running||B0("Sketch stopped"),h.running&&n-K9>500&&(K9=n,B0(`${D.engine==="avr"?"AVR":"Sketch"} running, ${(h.time/1e3).toFixed(1)} s`,"run"))}(h.running||h.board.dirty)&&N(),requestAnimationFrame(EF)}var d0=[],I0=[],g0="",sF=()=>JSON.stringify({parts:D.parts.map(n=>({id:n.id,type:n.type,x:n.x,y:n.y,rot:n.rot||0,props:n.props})),wires:D.wires.map(n=>({id:n.id,a:n.a,b:n.b,color:n.color}))});function o9(){c("undo").disabled=!d0.length,c("redo").disabled=!I0.length}function v8(){d0=[],I0=[],g0=sF(),o9()}function C9(){let n=sF();n!==g0&&(d0.push(g0),d0.length>100&&d0.shift(),g0=n,I0=[],o9())}function oF(n){let F=JSON.parse(n);D.parts=F.parts.map(t=>({...t,props:{...b[t.type].defaults,...t.props},state:{}})),D.wires=F.wires.map(t=>({...t})),m=null,V=null,J(),Q(),g0=n,o9(),lF()}function CF(){clearTimeout(w1),C9(),d0.length&&(I0.push(g0),oF(d0.pop()))}function aF(){clearTimeout(w1),C9(),I0.length&&(d0.push(g0),oF(I0.pop()))}c("undo").onclick=CF;c("redo").onclick=aF;var w1=null;function a9(){clearTimeout(w1),w1=setTimeout(r9,400)}var R=a9;function T1(){return{app:"tinkerbench",version:1,name:D.name,code:D.code,hex:D.hex,engine:c("engine").value,exampleId:D.exampleId,parts:D.parts.map(n=>({id:n.id,type:n.type,x:n.x,y:n.y,rot:n.rot||0,props:n.props})),wires:D.wires.map(n=>({id:n.id,a:n.a,b:n.b,color:n.color}))}}function lF(){try{localStorage.setItem("tinkerbench:autosave",JSON.stringify(T1()))}catch{}}function r9(){C9();try{localStorage.setItem("tinkerbench:autosave",JSON.stringify(T1()))}catch{}}function R8(n){if(!n||typeof n!="object"||!Array.isArray(n.parts)||!Array.isArray(n.wires))throw new Error("Not a Tinkerbench project file.");for(let t of n.parts)if(!b[t.type])throw new Error("Unknown part type: "+t.type);let F=new Set(n.parts.map(t=>t.id));n.wires=n.wires.filter(t=>F.has(m0(t.a)[0])&&F.has(m0(t.b)[0])),n.parts.some(t=>L(t))||n.parts.unshift(e9()),n.hex&&D1(n.hex)}function y0(n){R8(n),k1(),D={name:n.name||"Untitled",code:n.code||"",hex:n.hex||null,engine:n.engine||"sketch",exampleId:n.exampleId||null,parts:n.parts.map(F=>({...F,rot:F.rot||0,props:{...b[F.type].defaults,...F.props||{}},state:{}})),wires:n.wires.map((F,t)=>({id:F.id||"w"+(t+1),a:F.a,b:F.b,color:F.color||"#2e86de"}))},m=null,V=null,c("src").value=D.code,c("engine").value=D.hex&&D.engine==="avr"?"avr":"sketch",n0="",c("serialOut").textContent="",s9(),m1(),J(),Q(),t1(),lF(),v8()}function BF(n){let F=j0.find(t=>t.id===n);F&&y0({name:F.title,code:F.code,hex:F.hex,engine:"sketch",exampleId:F.id,parts:y1(F.circuit.parts),wires:y1(F.circuit.wires)})}var Q0=c("examples");Q0.innerHTML='<option value="">Examples...</option>'+j0.map(n=>`<option value="${n.id}">${n.title}</option>`).join("");Q0.onchange=()=>{Q0.value&&BF(Q0.value),Q0.value=""};function j9(n,F,t="application/json"){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([F],{type:t})),e.download=n,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)}var X9=()=>(D.name||"project").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"project";function $0(n,F){c("dlgBody").innerHTML=n,F&&F(c("dlgBody")),c("dlg").open||c("dlg").showModal()}c("newBtn").onclick=()=>y0({name:"Untitled",code:`void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
`,parts:[e9()],wires:[]});c("saveBtn").onclick=()=>{$0('<h3>Save project</h3><p class="muted">Saved in this browser (localStorage).</p><div class="row"><input id="pname" style="flex:1"><button id="pdo">Save</button></div>',n=>{n.querySelector("#pname").value=D.name,n.querySelector("#pdo").onclick=()=>{D.name=n.querySelector("#pname").value.trim()||"Untitled";let F=JSON.parse(localStorage.getItem("tinkerbench:projects")||"{}");F[D.name]=T1();try{localStorage.setItem("tinkerbench:projects",JSON.stringify(F))}catch{alert("Could not save: browser storage is full or blocked.");return}c("dlg").close(),B0('Saved "'+D.name+'"')}})};c("openBtn").onclick=()=>{let n=JSON.parse(localStorage.getItem("tinkerbench:projects")||"{}"),F=Object.keys(n);$0("<h3>Open project</h3>"+(F.length?F.map((t,e)=>`<div class="row"><span>${t.replace(/</g,"&lt;")}</span><button data-o="${e}">Open</button><button data-d="${e}">Delete</button></div>`).join(""):'<p class="muted">No saved projects yet.</p>'),t=>{t.querySelectorAll("[data-o]").forEach(e=>{e.onclick=()=>{try{y0(n[F[e.dataset.o]]),c("dlg").close()}catch(r){alert(r.message)}}}),t.querySelectorAll("[data-d]").forEach(e=>{e.onclick=()=>{delete n[F[e.dataset.d]],localStorage.setItem("tinkerbench:projects",JSON.stringify(n)),c("openBtn").onclick()}})})};c("exportBtn").onclick=()=>{$0('<h3>Export</h3><div class="row"><span>Project (.json: code, circuit, hex)</span><button id="e1">Download</button></div><div class="row"><span>Sketch (.ino)</span><button id="e2">Download</button></div>',n=>{n.querySelector("#e1").onclick=()=>j9(X9()+".tinkerbench.json",JSON.stringify(T1(),null,2)),n.querySelector("#e2").onclick=()=>j9(X9()+".ino",D.code,"text/plain")})};c("importBtn").onclick=()=>c("importFile").click();c("importFile").onchange=async n=>{let F=n.target.files[0];if(n.target.value="",!F)return;let t=await F.text();try{/\.hex$/i.test(F.name)?(D1(t),D.hex=t.trim(),D.exampleId=null,c("engine").value="avr",D.engine="avr",m1(),r9(),B0("Loaded "+F.name+". Engine switched to AVR. Press Run.")):/\.(ino|cpp|txt)$/i.test(F.name)?(D.code=t,c("src").value=t,D.exampleId=null,F1(),m1(),r9()):y0(JSON.parse(t))}catch(e){$0("<h3>Import failed</h3><p>"+String(e.message).replace(/</g,"&lt;")+"</p>")}};c("clearSerial").onclick=()=>{n0="",c("serialOut").textContent=""};c("serialForm").onsubmit=n=>{n.preventDefault();let F=c("serialIn").value+c("eol").value;F&&(h.sendSerial(F),c("serialIn").value="")};function l9(n){document.querySelectorAll(".pane").forEach(F=>F.classList.toggle("on",F.id===n)),document.querySelectorAll("#tabs button").forEach(F=>F.classList.toggle("on",F.dataset.tab===n)),n==="serial"&&(document.querySelector("[data-tab=serial]").textContent="Serial"),n==="circuit"&&requestAnimationFrame(()=>{t1()}),n==="code"&&F1()}document.querySelectorAll("#tabs button").forEach(n=>{n.onclick=()=>l9(n.dataset.tab)});window.addEventListener("resize",()=>{document.documentElement.clientWidth>900&&document.querySelectorAll(".pane").forEach(n=>n.classList.add("on"))});(function(){let F=!1;try{let t=localStorage.getItem("tinkerbench:autosave");t&&(y0(JSON.parse(t)),F=!0)}catch{F=!1}F||BF("blink"),document.documentElement.clientWidth>900?document.querySelectorAll(".pane").forEach(t=>t.classList.add("on")):l9("code"),requestAnimationFrame(()=>{t1(),requestAnimationFrame(EF)}),/^#p=/.test(location.hash)&&z9(location.hash.slice(3)).then(t=>{let e=j0.find(r=>r.id===t.exampleId);e&&e.code===t.code&&(t.hex=e.hex),y0(t),B0('Loaded shared project "'+D.name+'"')}).catch(t=>$0("<h3>Could not open the link</h3><p>"+String(t.message).replace(/</g,"&lt;")+"</p>")),window.tinkerbench={sim:h,get state(){return D},run:S1,stop:k1,loadProject:y0}})();})();
