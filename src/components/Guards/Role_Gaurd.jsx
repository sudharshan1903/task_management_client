import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const RoleGuard = ({ children }) => {
    const navigate = useNavigate();
    const { isLoggedIn, user } = useSelector((state) => state.auth);
    const currentPath = window.location.pathname;
    const [redirect, setRedirect] = useState(null);
    useEffect(() => {

        if (!isLoggedIn) {
            setRedirect('/auth/signin');
        }

    }, [isLoggedIn, user, currentPath]);

    useEffect(() => {
        if (redirect) {
            navigate(redirect, { replace: true });
            setRedirect(null)
        }
    }, [redirect, currentPath]);


    return children;
};

export default RoleGuard;
