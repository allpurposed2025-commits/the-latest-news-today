// CONFIG: Replace with your NewsAPI key
const NEWSAPI_KEY = ""; // paste your key here
const COUNTRY = 'us'; // change to 'ph' for Philippines if needed

const feed = document.getElementById('feed');
const qInput = document.getElementById('q');
const searchBtn = document.getElementById('searchBtn');

const sampleArticles = [
  {
    title: "Sample — Open-source static news site launched",
    description: "This is a fallback article so the site shows content even without an API key.",
    url: "#",
    urlToImage: "",
    source: {name: 'Demo'},
    publishedAt: new Date().toISOString()
  }
];

function timeAgo(iso){
  const d = new Date(iso);
  const diff = Math.floor((Date.now()-d.getTime())/1000);
  if (diff<60) return `${diff}s ago`;
  if (diff<3600) return `${Math.floor(diff/60)}m ago`;
  if (diff<86400) return `${Math.floor(diff/3600)}h ago`;
  return `${Math.floor(diff/86400)}d ago`;
}

function renderArticles(articles){
  feed.innerHTML = '';
  if(!articles || articles.length===0){
    feed.innerHTML = '<div style="grid-column:1/-1;padding:18px;color:var(--muted)">No articles found.</div>';
    return;
  }
  articles.forEach(a=>{
    const card = document.createElement('article');
    card.className = 'card';
    const img = document.createElement('img');
    img.className = 'thumb';
    img.alt = a.title || 'thumbnail';
    img.loading = 'lazy';
    img.src = a.urlToImage || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="100%" height="100%" fill="%23072233"/></svg>';

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = `${a.source?.name || ''} • ${timeAgo(a.publishedAt)}`;

    const h = document.createElement('div');
    h.className = 'headline';
    const link = document.createElement('a');
    link.href = a.url || '#';
    link.textContent = a.title || '(no title)';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.color = 'inherit';
    link.style.textDecoration = 'none';
    h.appendChild(link);

    const desc = document.createElement('div');
    desc.className = 'desc';
    desc.textContent = a.description || '';
    desc.style.color = 'var(--muted)';
    desc.style.fontSize = '13px';

    card.appendChild(img);
    card.appendChild(meta);
    card.appendChild(h);
    card.appendChild(desc);
    feed.appendChild(card);
  })
}

async function fetchTopHeadlines({category, q} = {}){
  if (!NEWSAPI_KEY){
    renderArticles(sampleArticles);
    return;
  }
  try{
    const params = new URLSearchParams({country: COUNTRY, apiKey: NEWSAPI_KEY});
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    const res = await fetch('https://newsapi.org/v2/top-headlines?'+params.toString());
    const json = await res.json();
    if (json.status === 'ok'){
      renderArticles(json.articles);
    } else {
      renderArticles([]);
    }
  } catch (e){
    renderArticles([]);
  }
}

document.getElementById('categories').addEventListener('click', (ev)=>{
  const chip = ev.target.closest('.chip');
  if(!chip) return;
  const cat = chip.dataset.cat;
  fetchTopHeadlines({category: cat});
});

searchBtn.addEventListener('click', ()=>{
  fetchTopHeadlines({q: qInput.value});
});
qInput.addEventListener('keydown',(e)=>{ if(e.key==='Enter') fetchTopHeadlines({q: qInput.value}); });

fetchTopHeadlines();