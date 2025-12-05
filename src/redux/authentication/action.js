import { LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS } from "../../actionType"

export const loginSuccessAction = (payload) => {
    return {type : LOGIN_SUCCESS,payload}
}

export const loginFailureAction = (payload) => {
    return {type : LOGIN_FAILURE,payload}
}

export const loginRequestingAction = (payload) => {
    return {type : LOGIN_REQUEST,payload}
}