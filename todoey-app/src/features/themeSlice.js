import {createSlice} from 'react-redux'

const initialState = {
    theme : "light"
}
export const themeSlice = createSlice({
    name : theme,
    initialTheme,
    reducer:{
        darkTheme: (state,action)=>{

        },
        lightTheme:(state,action)=>{}
    }
 
})

export const {darkTheme,lightTheme} = themeSlice.actions 


export  default themeSlice.reducer