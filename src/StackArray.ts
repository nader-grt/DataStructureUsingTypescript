
//import readlineSync from "readline-sync";


export default class StackArray<T>
{


      private _Top:number = -1 ;
      private  _size:number =0 ;
      private _arr! :T[] ;

      constructor( size :number)
      {
        this._size = size ;
        this._arr = new Array<T>(size) ;
        this._Top ;


      }


       public IsEmptyStackArray():boolean
       {
        return this._Top == -1 ;
       }



       public IsFullStackArray():boolean
       {
        return this._Top == (this._size - 1) ;
       }

       public getTopElmentFromStackArray():T
       {
        if (this.IsEmptyStackArray()) {
            throw new Error("Stack is empty");
          }
        return this._arr[this._Top] ;
       }



     public pushToStackArray(value :T)
     {
           if(this.IsFullStackArray())
           {
            console.log("the stack is full ");
            return ;
           }

           this._arr[++this._Top] =value ;
           

     }


     public popToStackArray():T | undefined
     {
        if (this.IsEmptyStackArray()) {
            console.log("the stack is empty can not remove any element");
            return undefined;
          }
      
          return this._arr[this._Top--];  
 
     }



  public sizeOfStack(): number {
    return this._Top + 1;
  }

  public peek(): T {
    return this.getTopElmentFromStackArray();
  }

  private resize(): void {
    const newSize = this._size * 2;
    const newArr = new Array<T>(newSize);

    for (let i = 0; i <= this._Top; i++) {
      newArr[i] = this._arr[i];
    }

    this._arr = newArr;
    this._size = newSize;
  }
} ;