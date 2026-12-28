const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const ui=JSON.parse(fs.readFileSync(path.join(root,'theme/monad-colors.json'),'utf8')).Default_Colors.General_UI_Colors;
const C_TEXT=(parseInt(ui.Primary_Text.hex.replace('#',''),16)|0xff000000);
const source=JSON.parse(fs.readFileSync(path.join(root,'config/page-template.json')));
const page=structuredClone(source.page);Object.assign(page,{KEY_ID:'monad-blender-viewpad-20261103',KEY_TITLE:'Blender Viewpad',KEY_COLUMNS:8,KEY_ROWS:6,MAX:false,BTN_MARGIN:.5});
page.BUTTONS=Array.from({length:15},()=>Array.from({length:15},()=>({})));
const mappings=[];let serial=0;
const key=(name,code,location=1)=>`${name}|${code}|${location}|0|0`;
const num=n=>key('NumPad-'+n,96+n,4);
const ctrl=key('Ctrl',17,2),shift=key('Shift',16,2),alt=key('Alt',18,2);
function press(code,mod){const action={KEY_TYPE:'KEY_PRESS_ACTION_V2',kIEn:true,KEY_DURATION:70,KEY_KEYCODES:[code]};if(!mod)return[action];return[{KEY_TYPE:'KEY_HOLD_ACTION',kIEn:true,KEY_ID:'blender_modifier_'+serial,KEY_KEYCODES:[mod]},action,{KEY_TYPE:'KEY_HOLD_END_ACTION',kIEn:true,KEY_ID:'blender_modifier_'+serial,KEY_KEYCODES:[mod]}];}
function button(x,y,title,icon,actions=[],cols=1,hint=''){
 const b=structuredClone(source.button);Object.assign(b,{id:'monad_blender_'+(++serial),T:title,COLS:cols,ROWS:1,A:actions,E:[],C:[],TC:C_TEXT,TS:22,monadIcon:icon});page.BUTTONS[y][x]=b;mappings.push({title,hint,actions});return b;
}
function shortcut(x,y,title,icon,code,mod,hint){button(x,y,title,icon,press(code,mod),1,hint);}
const k=(s)=>key(s.toUpperCase(),s.toUpperCase().charCodeAt(0));
button(0,0,'BLENDER\nVIEWPAD','view_in_ar',[],2);
button(2,0,'HOME','home',[{KEY_TYPE:'GOTO_PAGE_ACTION',kIEn:true,KEY_PAGE_NAME:'\\(main).tml'}]);
button(3,0,'OPEN\nBLENDER','desktop_windows',[{KEY_TYPE:'START_APPLICATION_ACTION',KEY_PATH:'C:\\Program Files\\Blender Foundation\\Blender 5.1\\blender.exe',KEY_COMMANDLINE:'',kIEn:true,kWFE:false,kRT:1,kBT:'/bin/bash',kOB:false}]);
shortcut(4,0,'FRAME\nSELECTED','filter_center_focus',key('Decimal',110,4),null,'Numpad decimal');
shortcut(5,0,'FRAME\nALL','select_all',key('Home',36),null,'Home');
shortcut(6,0,'LOCAL\nVIEW','layers',key('Divide',111,4),null,'Numpad /');
shortcut(7,0,'CAMERA\nVIEW','camera_alt',num(0),null,'Numpad 0');
[['FRONT','crop_square',1],['BACK','crop_square',1,ctrl],['RIGHT','view_in_ar',3],['LEFT','view_in_ar',3,ctrl],['TOP','grid_on',7],['BOTTOM','grid_on',7,ctrl],['ORTHO /\nPERSP','3d_rotation',5],['OPPOSITE\nVIEW','swap_horiz',9]].forEach(([t,i,n,m],x)=>shortcut(x,1,t,i,num(n),m,(m?'Ctrl + ':'')+'Numpad '+n));
[['ORBIT\nLEFT',4,'arrow_back'],['ORBIT\nRIGHT',6,'arrow_forward'],['ORBIT\nUP',8,'arrow_upward'],['ORBIT\nDOWN',2,'arrow_downward'],['PAN\nLEFT',4,'arrow_back',ctrl],['PAN\nRIGHT',6,'arrow_forward',ctrl],['PAN\nUP',8,'arrow_upward',ctrl],['PAN\nDOWN',2,'arrow_downward',ctrl]].forEach(([t,n,i,m],x)=>shortcut(x,2,t,i,num(n),m,(m?'Ctrl + ':'')+'Numpad '+n));
shortcut(0,3,'ZOOM\nIN','zoom_in',key('Add',107,4),null,'Numpad +');shortcut(1,3,'ZOOM\nOUT','zoom_out',key('Subtract',109,4),null,'Numpad -');
shortcut(2,3,'EDIT /\nOBJECT','tab',key('Tab',9),null,'Tab');shortcut(3,3,'MOVE','open_with',k('g'),null,'G');shortcut(4,3,'ROTATE','rotate_right',k('r'),null,'R');shortcut(5,3,'SCALE','open_with',k('s'),null,'S');shortcut(6,3,'SEARCH','search',key('F3',114),null,'F3');shortcut(7,3,'ADD\nOBJECT','add',k('a'),shift,'Shift+A');
shortcut(0,4,'UNDO','undo',k('z'),ctrl,'Ctrl+Z');
// Redo is Ctrl+Shift+Z; press V2 accepts a complete simultaneous chord.
button(1,4,'REDO','redo',[{KEY_TYPE:'KEY_PRESS_ACTION_V2',kIEn:true,KEY_DURATION:70,KEY_KEYCODES:[ctrl,shift,k('z')]}],1,'Ctrl+Shift+Z');
shortcut(2,4,'DUPLICATE','content_copy',k('d'),shift,'Shift+D');shortcut(3,4,'SELECT\nALL','select_all',k('a'),null,'A');shortcut(4,4,'HIDE\nSELECTED','hide_source',k('h'),null,'H');shortcut(5,4,'UNHIDE\nALL','visibility',k('h'),alt,'Alt+H');shortcut(6,4,'WIREFRAME','grid_on',k('z'),shift,'Shift+Z');shortcut(7,4,'X-RAY','layers',k('z'),alt,'Alt+Z');
shortcut(0,5,'PLAY /\nPAUSE','play_arrow',key('Space',32),null,'Space');shortcut(1,5,'PREVIOUS\nFRAME','arrow_back',key('Left',37),null,'Left arrow');shortcut(2,5,'NEXT\nFRAME','arrow_forward',key('Right',39),null,'Right arrow');shortcut(3,5,'RENAME','text_fields',key('F2',113),null,'F2');shortcut(4,5,'SIDEBAR','menu',k('n'),null,'N');shortcut(5,5,'TOOLBAR','build',k('t'),null,'T');shortcut(6,5,'CONFIRM','done',key('Return',13),null,'Enter');shortcut(7,5,'CANCEL','close',key('Esc',27),null,'Escape');
const pages={'Blender/Viewpad.tml':page},icons=[];require('./apply-dense-hierarchy.cjs')(pages,icons);require('./apply-page-icons.cjs')(pages,icons);
for(const [file,p] of Object.entries(pages))fs.writeFileSync(path.join(root,'pages',file),JSON.stringify(p,null,2)+'\n');
fs.writeFileSync(path.join(root,'assets/icons/manifest.json'),JSON.stringify(icons,null,2)+'\n');
fs.writeFileSync(path.join(root,'docs/shortcuts.json'),JSON.stringify(mappings,null,2)+'\n');
console.log('Built Blender Viewpad:',serial,'controls');
