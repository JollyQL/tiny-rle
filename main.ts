g=require('fs');[i]=g.readdirSync('/input');g.writeFileSync(`/output/${i.slice(0,-2)}out`,`${g.readFileSync('/input/'+i)}`.replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
