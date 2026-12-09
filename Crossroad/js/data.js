/* Demo data shared by the pages. Replace with real data and real DR content. */
const STATEMENTS=[
 {id:'phones',text:'Phones should be banned in schools.'},
 {id:'vote16',text:'The voting age should be lowered to 16.'},
 {id:'work4',text:'A four-day work week should be the norm in Denmark.'},
 {id:'cash',text:'Shops should be allowed to refuse cash payments.'}
];
// The bot always answers with the opposite of what you swiped. One answer per side, per statement.
const REASONS={
 phones:{yes:"Teachers spend half the lesson policing screens. A clear rule makes it simple for everyone.",
         no:"Schools should teach us to use phones responsibly. A ban just pushes the problem to the break."},
 vote16:{yes:"If you can work and pay tax at 16, you should have a say in what it is spent on.",
         no:"Most 16-year-olds are still forming their views. Waiting two more years is not a big ask."},
 work4:{yes:"I would do the same work in four days. Right now I spend a day on meetings that could be emails.",
        no:"In my job, patients and customers do not stop coming on the fifth day. Someone has to cover."},
 cash:{yes:"Handling cash costs shops money and time. Let them choose how to take payment.",
       no:"Older people and those without a bank card still need cash. Refusing it shuts them out."}
};
// One real DR article per topic, opened from the "Learn more about the topic" button.
const BRIDGE={
 phones:{t:'article',title:'Mobiltelefoner forbydes i landets folkeskoler fra næste skoleår',len:'dr.dk',
   url:'https://www.dr.dk/nyheder/politik/mobiltelefoner-forbydes-i-landets-folkeskoler-fra-naeste-skoleaar'},
 vote16:{t:'article',title:'I Østrig og Tyskland kan 16-årige stemme til EU-valget: Flertal af danske spidskandidater er imod',len:'dr.dk',
   url:'https://www.dr.dk/nyheder/udland/eu/i-oestrig-og-tyskland-kan-16-aarige-stemme-til-eu-valget-flertal-af-danske'},
 work4:{t:'article',title:'Professor: Vi drømmer om en ny balance mellem job og fritid, og svaret kan være en arbejdsuge på fire dage',len:'dr.dk',
   url:'https://www.dr.dk/nyheder/indland/professor-vi-droemmer-om-en-ny-balance-mellem-job-og-fritid-og-svaret-kan-vaere-en'},
 cash:{t:'article',title:'Kontanter er klods om benet for små butikker: Det er bøvlet, dyrt og øger risikoen for indbrud og tyveri',len:'dr.dk',
   url:'https://www.dr.dk/nyheder/regionale/fyn/kontanter-er-klods-om-benet-smaa-butikker-det-er-boevlet-dyrt-og-oeger'}
};
const LABEL={podcast:'Podcast',article:'Article',tv:'DRTV'};
// collective data (demo): base yes %, age effect [15-25,26-35,36-46], region effect [Hovedstaden,Sjælland,Syddanmark,Midtjylland,Nordjylland]
const AGES=['15–25','26–35','36–46'];
const GENDERS=['Woman','Man','Other'];
const REGIONS=['Hovedstaden','Sjælland','Syddanmark','Midtjylland','Nordjylland'];
const AGG={
 phones:{b:61,a:[-14,2,12],r:[-3,4,3,-2,4],g:[4,-4,0]},
 vote16:{b:38,a:[27,-2,-18],r:[6,-4,-3,4,-3],g:[3,-3,8]},
 work4:{b:52,a:[10,6,-12],r:[5,-1,-4,3,-3],g:[2,-2,4]},
 cash:{b:31,a:[12,2,-11],r:[8,-1,-4,2,-5],g:[3,-3,1]}
};
