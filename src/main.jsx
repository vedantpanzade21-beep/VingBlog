import { StrictMode } from 'react'
import {Provider} from 'react-redux'
import { createRoot } from 'react-dom/client'
import {store} from '../store/storell.js'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../pages/home.jsx'
import Login from '../pages/login.jsx'
import Protected from '../components/Protected.jsx'
import Signin from '../pages/signin.jsx'
import Allpost from '../pages/Allpost.jsx'
import Editpost from '../pages/Editpost.jsx'
import PostPage from '../pages/PostPage.jsx'
import AddPost from '../pages/addPost.jsx'
import SavedPost from '../pages/SavedPost.jsx'
import OwnerDashBoard from '../pages/OwnerDashBoard.jsx'
import EditProfile from '../components/USER SETTING INFORMATION/EditProfile/EditProfile.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: '',
        element: <Home/>
      },
      {
        path: '/login',
        element: (
          <Protected authenticated = {false}>
              <Login/>
          </Protected>
        )
      },
       {
        path: '/signin',
        element: (
          <Protected authenticated = {false}>
              <Signin/>
          </Protected>
        )
      },
       {
        path: '/all-posts',
        element: (
          <Protected authenticated = {true}>
              <Allpost />
          </Protected>
        )
      },
       {
        path: '/add-post',
        element: (
          <Protected authenticated = {true}>
              <AddPost/>
          </Protected>
        )
      },
         {
        path: '/edit-post/:slug',
        element: (
          <Protected authenticated = {true}>
              <Editpost />
          </Protected>
        )
      },
      {
        path: '/saved-posts',
        element : (
          <Protected authenticated = {true}>
            <SavedPost />
          </Protected>
        )
      },
       {
        path : '/edit-profile',
        element : (
          <Protected authenticated = {true}>
            <EditProfile />
          </Protected>
        )
       },
       {
        path : '/owner',
        element : (
          <Protected 
          authenticated = {true} 
          ownerOnly= {true}>
            <OwnerDashBoard />
          </Protected>
        )
       },
         {
        path: '/post/:slug',
        element: <PostPage />
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
     <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
