   let a = [3, 5, 10, 2, 8]
   console.log(a);
   let somma = a.reduce((acc, n)=> acc + n)
   console.log(somma);
   let media = somma / a.length
   console.log(media);
   
   let valoriminimo = a.filter(n => n < media);
   console.log(valoriminimo);
   let valorimassimo = a.filter(n => n > media);
   console.log(valorimassimo);
   
   
   
   