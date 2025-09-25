import axios from "axios";
import React, { createContext, useContext, useEffect, useReducer } from "react";
import { API } from "../constants/api";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../helpers/firebase";
import { useNavigate } from "react-router-dom";

const initialState = {
  product: [],
  oneProduct: {},
  user: null,
  error: null,
};
const productContext = createContext();
export const useProduct = () => useContext(productContext);
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "POST":
      return { ...state, product: [...state.product, action.payload] };
    case "GET":
      return { ...state, product: action.payload };
    case "DELETE":
      return {
        ...state,
        product: state.product.filter(
          (item, idx) => item.id !== action.payload
        ),
      };
    case "GET_ONE_PRODUCT":
      return { ...state, product: action.payload }; // не закончено

    case "GET_USER":
      return { ...state, user: action.payload };
    case "GET_ERROR":
      return { ...state, error: action.payload };

    default:
      return state;
  }
};
const ProductContext = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  //! authentication

  const googleProvider = new GoogleAuthProvider();

  async function signInWithGoogle() {
    try {
      let result = await signInWithPopup(auth, googleProvider);
      dispatch({
        type: "GET_USER",
        payload: result,
      });
      navigate("/");
    } catch (error) {
      dispatch({
        type: "GET_ERROR",
        payload: error.message,
      });
    }
  }

  const checkUser = () =>
    onAuthStateChanged(auth, (result) =>
      dispatch({ type: "GET_USER", payload: result })
    );

  useEffect(() => {
    checkUser();
  }, []);

  async function register(name, email, password) {
    try {
      await createUserWithEmailAndPassword(auth, email, password).then(
        ({ user }) => {
          updateProfile(user, { displayName: name });
        }
      );
      navigate("/");
    } catch (error) {
      dispatch({
        type: "GET_ERROR",
        payload: error.message,
      });
    }
  }

  async function loginUser(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      dispatch({
        type: "GET_ERROR",
        payload: error.message,
      });
    }
  }

  const logout = () => signOut(auth);

  //! authentication

  async function addProduct(objData) {
    try {
      let { data } = await axios.post(API, objData);
      dispatch({ type: "POST", payload: data.data });
    } catch (error) {
      console.log(error.message);
    }
    getProduct();
  }
  async function getProduct() {
    try {
      let { data } = await axios.get(API);
      dispatch({ type: "GET", payload: data.data });
    } catch (error) {
      console.log(error.message);
    }
  }
  async function deleteProduct(id) {
    try {
      await axios.delete(`${API}/${id}`);
      dispatch({ type: "DELETE", payload: id });
    } catch (error) {
      console.log(error.message);
    }
    getProduct();
  }

  const values = {
    signInWithGoogle,
    error: state.error,
    user: state.user,
    register,
    loginUser,
    logout,
    addProduct,
    data: state.product,
    getProduct,
    deleteProduct,
  };
  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};
export default ProductContext;
