const LINK = 'https://japceibal.github.io/japflix_api/movies-data.json'
const BUSCADOR = document.getElementById('inputBuscar')
let lista = [];


  function search(){
    string = document.getElementById('inputBuscar').value

  li = document.getElementsByName('li')
     // console.log(li)
  for (i = 0; i < li.length; i++) {
    // console.log(li[i])
    if (li[0].getElementsByClassName('hidden')[0].innerHTML.toLowerCase().indexOf(string) > -1 || li[i].getElementsByClassName('fs-5')[0].innerHTML.toLowerCase().indexOf(string) > -1 || li[i].getElementsByClassName('fs-5')[0].innerHTML.toLowerCase('text-muted').indexOf(string) > -1) {

        li[i].style.display = ''

      } else {
        li[i].style.display = 'none'
      }

  }
  }



function stars(rating){
  star_list= [
    `<i class="bi bi-star-fill"></i>`,
    `<i class="bi bi-star-fill"></i>`,
    `<i class="bi bi-star-fill"></i>`,
    `<i class="bi bi-star-fill"></i>`,
    `<i class="bi bi-star-fill"></i>`,        
  ] ;

    //  console.log(star_list ,Math.round(rating/2), rating)
      for (let i = 0; i < Math.round(rating/2); i++ ) { 
          star_list[i] = `<i class="bi bi-star-fill checked"></i>`;
      }


    return star_list.join("")

  }

function listar(){
  let content = '';
  for(movies of lista) {
    let genre = '';
    for ( let name of movies.genres) { genre = name.name }
    let name = movies.title
    let oneliner = movies.tagline
    let overview = movies.overview
    let rating = movies.vote_average
   
    content += `<li name="li" class="list-group-item list-group-item-action list-group-item-dark">
          <div class="hidden">${genre}' '${overview}</div>
          <div class="row align-items-center justify-content-between">
              <div class="col">
                <div class="row fs-5">
                  ${name}
                </div>
                <div class="row text-muted">
                ${oneliner}
                </div>
              </div>
              <div class="col text-end">
                  <div id="stars">
                   ${stars(rating)}
                  </div>
              </div>
          </div>
        </li>`

   

  }

   document.getElementById('lista').innerHTML += content
}



document.addEventListener('DOMContentLoaded', () => {
   
    fetch(LINK).then(response => response.json()).then(object => {
        lista = object;
        listar(lista)
       
    })

     
})

BUSCADOR.addEventListener('keyup', search)