const rows = [
  [
    "1996",
    "The Beginning",
    "As one of the ten founding clubs of Major League Soccer, the MetroStars begin their inaugural season at Giants Stadium in East Rutherford, New Jersey.",
    "images/1996-milestone.webp"
  ],
  [
    "2000",
    "First Division Title",
    "The MetroStars win their first Eastern Division title, marking a major milestone in the club's young history.",
    "images/2000-milestone.webp"
  ],
  [
    "2003",
    "A New Badge",
    "The MetroStars replace their original logo with a more traditional football crest, marking the beginning of a new chapter.",
    "images/2003-milestone.webp"
  ],
  [
    "2006",
    "A New Era",
    "Red Bull buys the MetroStars, rebranding the club as the New York Red Bulls with a new crest and identity.",
    "images/2006-milestone.webp"
  ],
  [
    "2010",
    "A New Home",
    "The New York Red Bulls move into their new home, Red Bull Arena, in Harrison, New Jersey, and welcome international football legend Thierry Henry to the club.",
    "images/2010-milestone.webp"
  ],
  [
    "2013",
    "First Silverware",
    "The New York Red Bulls win their first Supporters' Shield, finishing the season with the best record in the league.",
    "images/2013-milestone.webp"
  ],
  [
    "2015",
    "Second Shield",
    "The New York Red Bulls win their second supporters shield",
    "images/2015-milestone.webp"
  ],
  [
    "2018",
    "Breaking Records",
    "The Red Bulls win their third Supporters' Shield and set a new record for highest points in a single season with 71 points.",
    "images/2018-milestone.webp"
  ],
  [
    "2024",
    "Conference Champions",
    "The Red Bulls are crowned Eastern Conference champions, reaching their first MLS Cup final since 2008.",
    "images/2024-milestone.webp"
  ],
  [
    "2026",
    "30 Years of History",
    "From the MetroStars to Red Bull New York, three decades of football, memories and generations of supporters continue to shape our club’s identity.",
    "images/2026-milestone.webp"
  ]
];

const extras = {
  "1996": "images/1996-extra.png",
  "2003": "images/2003-extra.png",
  "2010": "images/2010-extra.webp"
};

let selected=0,current=0;const track=document.getElementById('track');const buttons=rows.map((r,i)=>{let b=document.createElement('button');b.className='pin';b.innerHTML='<span class="dot"></span>'+r[0];b.setAttribute('aria-label',r[0]+' '+r[1]);b.addEventListener('click',()=>{selected=i;show(i)});b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();buttons[Math.max(0,Math.min(rows.length-1,i+(e.key==='ArrowRight'?1:-1)))].focus()}});track.append(b);return b});function show(i){current=i;let [y,t,d,img]=rows[i];document.getElementById('year').textContent=y;document.getElementById('title').textContent=t;document.getElementById('desc').textContent=d;document.getElementById('era').textContent=+y<2006?'The MetroStars era':+y<2013?'A changing identity':'Making history';let photo=document.getElementById('photo');photo.src=img;let low=false;document.body.dataset.era=+y<2006?'metro':'redbull';document.body.dataset.year=y;photo.classList.toggle('lowres',low);document.getElementById('assetnote').hidden=!low;let ex=document.getElementById('extra');ex.hidden=!extras[y];if(extras[y])ex.src=extras[y];document.getElementById('visual').classList.toggle('hasextra',!!extras[y]);buttons.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(j===selected))});}show(selected);
