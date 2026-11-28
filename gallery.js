'use strict';

const imageDimensions={"abstract-face":[1086,1448],"birds-and-lilies":[1086,1448],"blue-jay":[1086,1448],"cranes":[1086,1448],"deer":[1086,1448],"eagle":[1086,1448],"eye-studies":[1086,1448],"fantasy-map":[1448,965],"floating-island-village":[1086,1448],"ganesha":[1086,1448],"geometric-still-life":[1086,1448],"geometric-toucan":[1086,1448],"grapes":[1086,1448],"lamborghini-studies":[1086,1448],"orange-frogs":[1086,1448],"patterned-bird":[1086,1448],"patterned-horse":[1086,1448],"pencil-plant":[1086,1448],"pitcher-and-drapery":[1086,1448],"red-bird":[1086,1448],"red-telephone":[1448,1017],"rocks-and-leaves":[1448,1086],"strawberry-drink":[1086,1448],"tropical-parrot":[1086,1448],"watercolor-jar":[1086,1448]};

// Add future artwork here, with its watermarked image in assets/.
const artworks = [
  ['deer','Colors of the wild','Nature & wildlife','A deer in bold orange, yellow, red, and deep blue painted shapes.'],
  ['geometric-toucan','Tropical geometry','Nature & wildlife','A geometric toucan among green tropical leaves.'],
  ['patterned-horse','A thousand little details','Nature & wildlife','An intricate horse portrait filled with black ink patterns.'],
  ['birds-and-lilies','Among the lilies','Nature & wildlife','Two yellow birds on a branch among lilies and green leaves.'],
  ['abstract-face','A different point of view','Imagination','A colorful abstract face with a blue eye and flowing floral shapes.'],
  ['watercolor-jar','A jar of sunshine','Still life','An orange watercolor preserve jar with citrus slices and leaves.'],
  ['eagle','Quiet strength','Nature & wildlife','A graphite eagle portrait with finely shaded layers of feathers.'],
  ['tropical-parrot','In full bloom','Nature & wildlife','A colorful macaw surrounded by flowers and tropical foliage.'],
  ['floating-island-village','Somewhere above the clouds','Imagination','An ink drawing of a floating village with houses, mushrooms, and tiny creatures.'],
  ['pencil-plant','A quiet corner','Still life','A graphite study of a potted monstera and its cast shadow.'],
  ['cranes','Under a golden sky','Nature & wildlife','Two blue and white cranes among flowers under a golden sunset.'],
  ['orange-frogs','A very sweet gathering','Imagination','Five tiny colorful characters sharing an orange.'],
  ['lamborghini-studies','Built for the imagination','Studies','Front and rear views of an orange Lamborghini, with handwritten design annotations.'],
  ['patterned-bird','Patterns on a branch','Nature & wildlife','A black and gold patterned bird perched on a leafy branch.'],
  ['strawberry-drink','Berry happy','Imagination','A smiling strawberry and chocolate drink with whipped cream and a striped straw.'],
  ['blue-jay','A flash of blue','Nature & wildlife','A blue jay drawn in colored pencil, perched on a branch.'],
  ['ganesha','A radiant beginning','Imagination','An abstract Ganesha composition in orange, yellow, blue, and charcoal.'],
  ['geometric-still-life','Everyday shapes','Still life','A graphite still life with geometric tulips, a faceted vase, and fruit.'],
  ['fantasy-map','Places yet to be discovered','Imagination','A handmade fantasy map of islands, castles, mountains, and mysterious places.'],
  ['red-bird','A bright little visitor','Nature & wildlife','A red bird with dark wings perched on a branch.'],
  ['red-telephone','A call from another time','Still life','A red vintage rotary telephone, drawn in colored pencil.'],
  ['eye-studies','Eighteen ways to see','Studies','Eighteen pencil eye studies arranged in six rows of three.'],
  ['rocks-and-leaves','Life between the stones','Nature & wildlife','Gray rocks with green moss, grasses, and small plants.'],
  ['pitcher-and-drapery','Light, shade & stillness','Still life','A graphite metal pitcher standing on a block draped with cloth.'],
  ['grapes','On the vine','Nature & wildlife','A shaded pencil drawing of a hanging bunch of grapes with leaves.'],
].map(([id,title,category,description],index)=>({id,title,category,description,number:String(index+1).padStart(2,'0')}));

const grid = document.querySelector('#artwork-grid');
const viewer = document.querySelector('#viewer');
const viewerImage = document.querySelector('#viewer-image');
let visibleArtworks = [...artworks];
let currentIndex = 0;
let returnFocus = null;

function renderCollection() {
  grid.replaceChildren(...visibleArtworks.map(art=>{
    const figure=document.createElement('figure');
    figure.className='artwork';
    const button=document.createElement('button');
    button.type='button';
    button.className='artwork-button';
    button.setAttribute('aria-label',`View ${art.title}`);
    button.dataset.open=art.id;
    const mat=document.createElement('span');
    mat.className='artwork-image-wrap';
    const img=document.createElement('img');
    img.src=`assets/${art.id}.jpg`;
    img.alt=art.description;
    img.loading='lazy';
    img.decoding='async';
    const [width,height]=imageDimensions[art.id];
    img.width=width;
    img.height=height;
    const open=document.createElement('span');
    open.className='artwork-open';open.textContent='↗';open.setAttribute('aria-hidden','true');
    mat.append(img);button.append(mat,open);
    const caption=document.createElement('figcaption');caption.className='artwork-caption';
    const text=document.createElement('div');
    const title=document.createElement('h3');title.textContent=art.title;
    const category=document.createElement('p');category.className='artwork-category';category.textContent=art.category;
    const number=document.createElement('span');number.className='artwork-number';number.textContent=art.number;
    text.append(title,category);caption.append(text,number);figure.append(button,caption);
    return figure;
  }));
  document.querySelector('#result-count').textContent=`${visibleArtworks.length} artworks`;
}

function showArtwork(index) {
  currentIndex=(index+visibleArtworks.length)%visibleArtworks.length;
  const art=visibleArtworks[currentIndex];
  viewerImage.src=`assets/${art.id}.jpg`;
  viewerImage.alt=art.description;
  document.querySelector('#viewer-title').textContent=art.title;
  document.querySelector('#viewer-category').textContent=art.category;
  document.querySelector('#viewer-position').textContent=`${String(currentIndex+1).padStart(2,'0')} / ${String(visibleArtworks.length).padStart(2,'0')}`;
}

document.addEventListener('click',event=>{
  const opener=event.target.closest('[data-open]');
  if(!opener)return;
  returnFocus=opener;
  let index=visibleArtworks.findIndex(art=>art.id===opener.dataset.open);
  // The featured artwork remains available when the collection is filtered.
  if(index===-1){visibleArtworks=[...artworks];document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));renderCollection();index=visibleArtworks.findIndex(art=>art.id===opener.dataset.open);}
  showArtwork(index);viewer.showModal();document.body.classList.add('viewer-is-open');
});

document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  visibleArtworks=artworks.filter(art=>button.dataset.filter==='all'||art.category===button.dataset.filter);
  renderCollection();
}));
document.querySelector('#close-viewer').addEventListener('click',()=>viewer.close());
document.querySelector('#previous-art').addEventListener('click',()=>showArtwork(currentIndex-1));
document.querySelector('#next-art').addEventListener('click',()=>showArtwork(currentIndex+1));
viewer.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();showArtwork(currentIndex+1);}if(event.key==='ArrowLeft'){event.preventDefault();showArtwork(currentIndex-1);}});
viewer.addEventListener('close',()=>{document.body.classList.remove('viewer-is-open');returnFocus?.focus({preventScroll:true});});
renderCollection();
