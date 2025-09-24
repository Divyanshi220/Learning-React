// for each is a high order function which demand for a function
var a =[];
for(var i=0;i<10;i++){
    a.push(function(){
        setTimeout(function(){
            console.log(i);
        },10000);
    })
}
for(var j=0;j<10;j++){
    a[j]();
    setTimeout(()=>console.log(j),2000);
}
