const fs = require('fs');
let s = fs.readFileSync('public/data/routers.json', 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);
['tp-link-archer-ax73','asus-rt-ac68u','tenda-ax12','linksys-wrt3200acm','xiaomi-mi-router-4a','ubiquiti-edgerouter-x'].forEach(id=>{
  const r = d.find(x=>x.id===id);
  console.log(id, '| ports=', r.ports, '| port_specs=', JSON.stringify(r.port_specs));
});
console.log('总计 port_specs 缺失:', d.filter(r=>!r.port_specs).length);
console.log('总计 wireless_speed_mbps 缺失:', d.filter(r=>r.wireless_speed_mbps===undefined).length);
console.log('总计 antennas_count 缺失:', d.filter(r=>r.antennas_count===undefined).length);
