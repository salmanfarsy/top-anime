import rawAnime from './assets/anime.json'
import "./style.css"

type Tier = "Peak" |"Great" |"Awesome" | "Honourable";

interface Anime{
  id:number,
  rank:number,
  title:string,
   tier: Tier,
    image:string,
    accentColor:string,
    bgGradient: string,
    favoriteCharacter:string,
    summary:string
}

const animeList : Anime[] = rawAnime as Anime[];
const navButton =document.querySelector<HTMLButtonElement>("header");

navButton?.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-tier]');
  if (!button) return; // Ignore clicks outside the buttons

  const tier = button.dataset.tier; // "Great", "Good", etc.

  renderGrid(animeList.filter((anime) => tier === "All" || anime.tier === tier));
});

function openSpotlight(anime: Anime):void {

const spotlight: HTMLElement | null = document.getElementById("spotlight-body");

console.log(spotlight);
if (spotlight) {
  spotlight.innerHTML = `
    <h2>${anime.title}</h2>
    <img src="${anime.image}" alt="${anime.title}">
    <p>${anime.summary}</p>
    <p>Favorite Character: ${anime.favoriteCharacter}</p>
    <button id="close-btn">Close</button>
  `;
}
spotlight?.style.setProperty("--accent", anime.accentColor);
const closeBtn: HTMLElement | null = document.getElementById("close-btn");
closeBtn?.addEventListener("click", () => {
  spotlightContainer?.classList.add("off");
});
const spotlightContainer: HTMLElement | null = document.getElementById("spotlight");

spotlightContainer?.classList.remove("off");
}
const animeGrid: HTMLElement | null = document.getElementById("anime-grid");


function renderGrid(item: Anime[]):void {
  if (!animeGrid) return;
  const gridElements = item.map((a)=>{
   return `<article style="--accent: ${a.accentColor};" data-id="${a.id}"><h2>${a.tier}</h2>
<img src=${a.image}>
<h3>${a.rank}. ${a.title}</h3>   
   
   </article>`
  }).join(' ')

  animeGrid.innerHTML = gridElements;

}

renderGrid(animeList);
animeGrid?.addEventListener("click", (e: Event) => {
  const target = e.target as HTMLElement;
  const article = target.closest("article");
  if (!article) { return; }
    const id = article.getAttribute("data-id")
    const selectedAnime = animeList.find((a) => a.id === Number(id));

      if (selectedAnime) {openSpotlight(selectedAnime);}
      // You can add more logic here to display the selected anime details
    
  })