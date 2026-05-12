const matches = [
  {set:'Parisian Restaurant-style modular', coverage:87, missing:126, cost:'$74', value:'$500+', verdict:'Unlock build packet'},
  {set:'UCS starfighter candidate', coverage:79, missing:211, cost:'$138', value:'$420', verdict:'Needs QA before unlock'},
  {set:'Retired train station', coverage:68, missing:304, cost:'$191', value:'$360', verdict:'Watchlist only'}
];
const root = document.getElementById('matchCards');
root.innerHTML = matches.map(m => `
  <article class="match">
    <header><div><strong>${m.set}</strong><p class="muted">${m.missing} missing pieces • source estimate ${m.cost} • market signal ${m.value}</p></div><b>${m.coverage}%</b></header>
    <div class="bar"><span style="width:${m.coverage}%"></span></div>
    <p>${m.verdict}</p>
  </article>`).join('');
