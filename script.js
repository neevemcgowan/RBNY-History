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
    "The MetroStars win their first MLS Eastern Division title.",
    "images/2000-milestone.webp"
  ],
  [
    "2003",
    "A New Badge",
    "The MetroStars replace their original logo with a more traditional football crest.",
    "images/2003-milestone.webp"
  ],
  [
    "2006",
    "A New Era",
    "Red Bull GmbH buys the MetroStars in March 2006, rebranding the club as the New York Red Bulls with a new crest and identity.",
    "images/2006-milestone.webp"
  ],
  [
    "2010",
    "A New Home",
    "The New York Red Bulls move into their new home, Red Bull Arena, in Harrison, New Jersey, and sign football legend Thierry Henry.",
    "images/2010-milestone.webp"
  ],
  [
    "2013",
    "First Silverware",
    "The New York Red Bulls win their first Supporters' Shield and finish the season with the best record in the league.",
    "images/2013-milestone.webp"
  ],
  [
    "2015",
    "Second Shield",
    "The New York Red Bulls win their second Supporters' Shield.",
    "images/2015-milestone.webp"
  ],
  [
    "2018",
    "Breaking Records",
    "The New York Red Bulls win their third Supporters' Shield and set a record for highest points in a single season with 71 points.",
    "images/2018-milestone.webp"
  ],
  [
    "2024",
    "Conference Champions",
    "The New York Red Bulls become MLS Eastern Conference champions and make their first MLS Cup final since 2008.",
    "images/2024-milestone.webp"
  ],
  [
    "2026",
    "30 Years of History",
    "The club celebrates its 30th anniversary and looks forward to the players, supporters and moments that the years to come will bring.",
    "images/2026-milestone.webp"
  ]
];

const extras = {
  "1996": "images/1996-extra.png",
  "2003": "images/2003-extra.png"
};

let selected=0,current=0;const track=document.getElementById('track');const buttons=rows.map((r,i)=>{let b=document.createElement('button');b.className='pin';b.innerHTML='<span class="dot"></span>'+r[0];b.setAttribute('aria-label',r[0]+' '+r[1]);b.addEventListener('click',()=>{selected=i;show(i)});b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();buttons[Math.max(0,Math.min(rows.length-1,i+(e.key==='ArrowRight'?1:-1)))].focus()}});track.append(b);return b});function show(i){current=i;let [y,t,d,img]=rows[i];document.getElementById('year').textContent=y;document.getElementById('title').textContent=t;document.getElementById('desc').textContent=d;document.getElementById('era').textContent=+y<2006?'The MetroStars era':+y<2013?'A changing identity':'Making history';let photo=document.getElementById('photo');photo.src=img;let low=false;document.body.dataset.era=+y<2006?'metro':'redbull';document.body.dataset.year=y;photo.classList.toggle('lowres',low);document.getElementById('assetnote').hidden=!low;let ex=document.getElementById('extra');ex.hidden=!extras[y];if(extras[y])ex.src=extras[y];document.getElementById('visual').classList.toggle('hasextra',!!extras[y]);buttons.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(j===selected))});}show(selected);

// Open on mouse hover and close when leaving the menu or its dropdown.
const clubMenu = document.querySelector('.club-menu');
if (clubMenu) {
  clubMenu.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') clubMenu.open = true;
  });
  clubMenu.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') clubMenu.open = false;
  });
  clubMenu.querySelector('summary').addEventListener('click', event => {
    if (event.detail > 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      event.preventDefault();
      clubMenu.open = true;
    }
  });
  clubMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      clubMenu.open = false;
      clubMenu.querySelector('summary').focus();
    }
  });
  clubMenu.querySelector('a').addEventListener('click', () => { clubMenu.open = false; });
}
