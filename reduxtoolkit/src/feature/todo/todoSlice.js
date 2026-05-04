import { createSlice  , nanoid} from "@reduxjs/toolkit";
    const initialState = {
       todos : [{id : 1 ,
        text : 'hello'}]
    }
export const todoSlice = createSlice({
    name : 'todo',
    initialState ,
    reducers : {
        addtodo : (state , action) => {
           const todo = {
                id : nanoid() ,
                text : action.payload
            }
            state.todos.push(todo);
        } ,
        removeTodo : (state , action) => {
            console.log('id is ' ,action.payload)
            state.todos = state.todos.filter( (todo) =>  (todo.id !== action.payload))
        }
    }
})

export const { removeTodo , addtodo} = todoSlice.actions 

export default todoSlice.reducer