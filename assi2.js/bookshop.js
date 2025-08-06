class  bookShop {
    constructor(name,id) {
        this.id= id;
        this.name = name;

    }

    getDetails(){
        return `"${this.id}" - ${this.name}`;
    }
}
class user {
    constructor(userName,){
        this.userName = userName;
        this.book1 = [];
    }
   
    buy(book){
       this.book1.push(book);
       console.log(`${this.userName} bought "${this.id}"`);
    }
    
    showBooks() {
        console.log(`${this.userName}'s purchases:`);
        this.books.forEach((book,i)=> {
            console.log(`${i+1}.${book.getDetails()}`);
        });
    }

    

}



