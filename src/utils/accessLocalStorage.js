

//This is local storage for storing todo and counter data

//Save in data in localStorage
export const saveData = (key,value) => {
    localStorage.setItem(key,JSON.stringify(value));
}

//Get data from localStorage
export const loadData = (key) => {
    let value = JSON.parse(localStorage.getItem(key));
    return value;
}