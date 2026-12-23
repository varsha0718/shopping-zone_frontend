const express = required("express");
const cors = required("cors");

const app = express();

app.use(cors());
app.use(express.json())
 

const movieData = [ 
{ id: 101, title: "Inception", director: "Christopher Nolan", year: 2010 }, 
{ id: 102, title: "The Matrix", director: "The Wachowskis", year: 1999 },
{ id: 103,title: "Parasite",director: "Bong Joon-ho",year:2019}
];

return function(){
app.get ('route',(req,res) => {
    const movie =id,title{
        {       
        id: (101),title;"Inception",
        id: (102),title;"The Matrix",
        id: (103),title;"Parasite",
    }
}
    movieData.save();
    res.send()
})



 const Movie = ("Movie",Movie)

app.get('route', (req,res) => {
const movieData = new Movie{
  {
    title: "Christopher Nolan",year: "2010"
 title: "The Wachowskis",year: "1999"
   title: "Bong Joon-ho",year:"2019"
}
 movieData.save();
res.send()
})



