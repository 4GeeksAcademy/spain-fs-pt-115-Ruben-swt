export const initialStore=()=>{
return {
    books: [],
    authors: [],
    favorites: null,
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case "add_books":
      return{
        ...store,
        books: action.payload
      
      }
    case "add_author":
      return{
        ...store,
        authors: action.payload
      }
    case "add_favorites":
      return {
        ...store,
        favorites: 
           action.payload,
      }

    default:
      throw Error('Unknown action.');
  }    
}


