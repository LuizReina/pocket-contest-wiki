// Dynamax da Pokédex do jogo, por juramento: [nome, id da forma de onde vêm foto, tipos e fraquezas].
{const P=window.PCW,ID=new Map(P.pokedex.map(p=>[p.id,p]));let id=90001;
for(const[j,l]of Object.entries({
'Ilimitado':[
['Overlord Rayquaza Dynamax',20353],
['Overlord Diancie Dynamax',21313],
['Ressonância Diancie Dynamax',21314],
['Overlord Pikachu Dynamax',20417],
['Overlord Black Kyurem Dynamax',21064],
['Ressonância Black Kyurem Dynamax',21066],
['Overlord Zacian Dynamax',23502],
['Overlord Melmetal Dynamax',23633],
['Overlord Melmetal Super Dynamax',23634],
['Overlord Corviknight Gigantamax',23944]],
'da Supernova':[
['Overlord Celebi Dynamax',20992],
['Overlord Ho-Oh Dynamax',20053],
['Ressonância Ho-Oh Dynamax',20056],
['Overlord Eternatus Dynamax',23962],
['Overlord Ceruledge Dynamax',23975],
['Ressonância Ceruledge Dynamax',23977]],
'do Meteoro':[
['Overlord Marshadow Dynamax',22542],
['Overlord Thundurus Dynamax',21523],
['Overlord White Kyurem Dynamax',21065],
['Ressonância White Kyurem Dynamax',21067],
['Overlord Victini Dynamax',21542],
['Overlord Zamazenta Dynamax',23602],
['Overlord Urshifu Dynamax (ataque rápido)',23934],
['Overlord Urshifu Super Dynamax (ataque rápido)',23935],
['Overlord Armarouge Dynamax',23974],
['Ressonância Armarouge Dynamax',23976]]}))for(const[name,b]of l){
P.pokedex.push({id,name,types:ID.get(b).types,quality:'Dynamax',res:name.startsWith('Ress'),j:'Juramento '+j,novo:true,bst:null,hp:null,atk:null,spa:null,spe:null,def:null,spd:null});
P.fichas[id]={g:[],f:P.fichas[b].f};P.imagens[id]=P.imagens[b];id++}
// Overlord Dynamax evolui para Ressonância Dynamax; as versões Super ficam no mesmo estágio do Overlord
const v={};for(const p of P.pokedex)if(p.quality==='Dynamax'){const k=p.name.replace(/^\S+ | Super/g,'');(v[k]??=[[],[]])[+p.res].push(p.id)}
P.evolucoes.push(...Object.values(v).map(l=>l.filter(g=>g.length)).filter(l=>l.flat().length>1))}
