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

console.log(animeList);

const animeGrid: HTMLElement | null = document.getElementById("anime-grid");


function renderGrid(item: Anime[]):void {
  const gridElements = item.map((a,i)=>{
   return `<article style="--accent: ${a.accentColor};"><h2>${a.tier}</h2>
<img src=${a.image}>
<h3>${a.title}</h3>   
   
   </article>`
  }).join(' ')

  animeGrid.innerHTML = gridElements;
  console.log(animeGrid)
}

renderGrid(animeList);