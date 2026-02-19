import React, { Suspense, Fragment, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// project import
import Loader from './components/Loader/Loader';

import AuthGuard from './Components/Guards/authGaurd';
import Role_Gaurd from './Components/Guards/Role_Gaurd';
import { AdminLayout, Dashboard, Signin, SignUp, NotesPanel, TaskPanel } from 'lazyImports';

// ==============================|| ROUTES ||============================== //

const renderRoutes = (routes = []) => (
  <Suspense fallback={<Loader />}>
    <Routes>
      {routes.map((route, i) => {
        const Guard = route.guard || Fragment;
        const Layout = route.layout || Fragment;
        const Element = route.element;

        return (
          <Route
            key={i}
            path={route.path}
            exact={route.exact}
            element={
              <Guard>
                <Layout>{route.routes ? renderRoutes(route.routes) : <Element props={true} />}</Layout>
              </Guard>
            }
          />
        );
      })}
    </Routes>
  </Suspense>
);

export const routes = [
  {
    exact: 'true',
    path: '/auth/signin',
    guard: AuthGuard,
    element: Signin
  },
  {
    exact: 'true',
    path: '/auth/signUp',
    guard: AuthGuard,
    element: SignUp
  },
  {
    path: '*',
    layout: AdminLayout,
    guard: Role_Gaurd,
    routes: [
      {
        exact: 'true',
        path: '/',
        guard: Role_Gaurd,
        element: Dashboard
      },
       {
        exact: 'true',
        path: '/notes/view_notes',
        guard: Role_Gaurd,
        element: NotesPanel
      },
       {
        exact: 'true',
        path: '/task/view_task',
        guard: Role_Gaurd,
        element: TaskPanel
      },
    ]
  },
];

export default renderRoutes;
