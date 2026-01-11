
 import ArrayDS from "./ArrayDS";
 import readlineSync from "readline-sync";



   function main():void
   {


    const arr = new ArrayDS(7) ;

    arr.FillArray()  ;
  
    arr.PrintElementInArray() ;


    let newItem :number = Number(  readlineSync.question('Enter the new  element to insert to array ? ') ) ;
    let postion :number = Number(  readlineSync.question('What is the position  in array ? ') )  ;

    arr.InsertNewItem(newItem,postion)  ;

    console.log("\n Array  after add new item ")  ;
    arr.PrintElementInArray()  ;
    

    let valueDelete :number = Number(  readlineSync.question('WHat is the number you want to deleted in array ? ') ) ;

    arr.DeleteItem(valueDelete) ;

    console.log("\n Array  after delete  item from array  ")  ;
    arr.PrintElementInArray()  ;

   }



   main()  ;