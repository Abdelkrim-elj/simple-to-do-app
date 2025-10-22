export function storeElement(key,element){
    if(element){ 
       localStorage.setItem(key,JSON.stringify(element));
    
    }else {
        console.log("sommething missed");
    }
}
export function getElementStored(key){
    return localStorage.getItem(key);

}

