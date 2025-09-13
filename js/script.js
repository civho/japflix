const LINK = 'https://japceibal.github.io/japflix_api/movies-data.json'
const BUSCADOR = document.getElementById('inputBuscar')
let lista = [];


  function search(){
    string = document.getElementById('inputBuscar').value

  li = document.getElementsByName('li')
      console.log(li[0])
  for (i = 0; i < li.length; i++) {
    // console.log(li[i])
    if (li[i].getElementsByClassName('fs-5')[0].innerHTML.toLowerCase().indexOf(string) > -1 || 
    li[i].getElementsByClassName('text-muted')[0].innerHTML.toLowerCase().indexOf(string) > -1 || 
    li[i].getElementsByClassName('hidden')[0].innerHTML.toLowerCase().indexOf(string) > -1 || 
    li[i].getElementsByClassName('hidden')[0].innerHTML.toLowerCase().indexOf(string) > -1) {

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
    let genre = [];
    console.log(typeof genre)
    for ( let name of movies.genres) { genre.push(name.name)}
    let id = movies.id
    
    let name = movies.title
    let oneliner = movies.tagline
    let overview = movies.overview
    let rating = movies.vote_average
    let budget = movies.budget
    let revenue = movies.revenue
    let runtime = movies.runtime
    let release = new Date(movies.release_date)
   
    content += `<li name="li" class="list-group-item list-group-item-action list-group-item-dark" data-bs-toggle="offcanvas" data-bs-target="#offcanvas${id}" aria-controls="offcanvas${id}">

         <div class="hidden">${genre} ${overview}</div>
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
        </li>
          <div class="offcanvas offcanvas-top" tabindex="-1" id="offcanvas${id}" aria-labelledby="offcanvas${id}">
            <div class="offcanvas-header">
              <h5 id="offcanvas${id}">${name}</h5>
              <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body">
              <div class="data">
              ${overview}
              </div>    
                </div>
                <div class="row align-items-center">
                    <div class="ms-2 data text-muted col">
                      ${genre.join(' - ')}
                    </div>
                    <div class="col text-end ">
                      <div class="dropdown mb-2">
                        <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown">
                          info
                        </button>
                        <ul class="dropdown-menu custom-dropdown" aria-labelledby="dropdownMenuButton">
                          <li class='list-group-item '>Release year: ${release.getFullYear()}</li>
                          <li class='list-group-item '>Runtime: ${runtime} min</li>
                          <li class='list-group-item '>Budget: $${budget}</li>
                          <li class='list-group-item '>Revenue: $${revenue}</li>
                        </ul>
                    </div>
                  </div>
                </div>
            </div>
        `

   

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