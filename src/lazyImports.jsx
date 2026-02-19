import { lazy, memo } from 'react';

//Routes page
export const AdminLayout = lazy(() => import('./layouts/AdminLayout/index'));
export const AuthGuard = lazy(() => import('./Components/Guards/authGaurd'));

//AdminLayout 
export const Navigation = lazy(() => import('./layouts/AdminLayout/Navigation/index'));
export const NavBar = lazy(() => import('./layouts/AdminLayout/NavBar/index'));
export const Breadcrumb = lazy(() => import('./layouts/AdminLayout/Breadcrumb/index'));

//Auth Routes
export const Signin = lazy(() => import('./views/auth/signin/SignIn'));
export const SignUp = lazy(() => import('./views/auth/signup/SignUp'));

// notes Routes
export const NotesPanel = lazy(() => import('./views/notes/index'))
// task Routes
export const TaskPanel = lazy(() => import('./views/task/index'))

// Dashboard
export const Dashboard = lazy(() => import('./views/dashboard/index'));


export const ErrorComponent = lazy(() => import('./views/ErrorComponent/index'));