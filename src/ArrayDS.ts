

import readlineSync from "readline-sync";
export default class ArrayDS
{

    private arr : number[] ;
    private size : number ;
    private length :number ;

    constructor(size :number)
    {
         this.arr = new Array(size) ;
         this.size = size ;
         this.length = 0 ;
    }

    public IsEmpty():boolean
    {
        return this.length === 0 ;
    }

    public IsFullArray():boolean
    {
        return this.length === this.size ;
    }

    public FillArray():void
    {
       
        let count :number = Number(readlineSync.question('Enter how many element to fill to array ? ')) ;

         for (let i = 0; i < count; i++) {
          
           this.arr[i] =  readlineSync.question(`element number  ?  ${i+ 1} \n ` ) ;
           this.length++ ;
         }

    }


    public InsertNewItem(value :number ,pos :number):void
    {
            
                if(this.IsFullArray())
                {
                    console.log(" \n the array  is full")
                    console.clear();
                    return 
                }
      /*    if(pos <0 || pos > this.length || this.size < pos) 
          {
            console.log(" \n the position entred out of range ")  ;
            return ;
          }*/


          if (pos < 0 || pos > this.length) {
            console.log("\nThe position entered is out of range");
            console.clear();
            return;
        }


          for (let i =  this.length; i > pos; i--) {
              this.arr[i]  = this.arr[i - 1]
            
          }
          this.arr[pos]  = value ;
          this.length++
    }


    public DeleteItem(value :number):void
    {
            
                if(this.IsEmpty())
                {
                    console.log(" \n the array  is empty ")
                    console.clear();
                    return ;
                }
                 
             /*   if(this.arr[0]  === value)
                    return ;*/

             let index = -1;
             for (let i = 0; i < this.length; i++) {
                 if (this.arr[i] === value) {
                     index = i;
                     break;
                 }
             }
         
          


          for (let i =  0; i < this.length; i++) {
               if(this.arr[i] === value) {
                    this.arr[i]  = this.arr[i + 1]
                }
            
          }
       
          this.length--
    }


    public PrintElementInArray():void
    {


             console.log(" \n All elment ")
        for (let i = 0; i < this.length; i++) {
          
         
           console.log(this.arr[i] )
       //  console.log(this.arr.slice(0, i).join(" "));
          
          }
    }


}