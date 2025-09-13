const LINK = 'https://japceibal.github.io/japflix_api/movies-data.json'
const LISTA = []

document.addEventListener('DOMContentLoaded', () => {
   
    fetch(LINK).then(response => response.json()).then(list => {
       LISTA = list
        for(objects of list){
        console.log(objects)
          movies = objects
           
        }

       
    })

      document.getElementById('lista').innerHTML +="<li class='list-group-item'>"+ movies +"</li>";
})