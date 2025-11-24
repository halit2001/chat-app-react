import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
    const token = useSelector(state => state.signIn.token);
    const { list: userServers, loading: serversLoading, initialized } = useSelector(state => state.servers);

    const location = useLocation();

    const isAuthenticated = Boolean(token);
    const hasServers = userServers && userServers.length > 0;

    // Eğer kullanıcı login değilse sadece login/signup sayfalarına izin ver
    if (!isAuthenticated) {
        if (location.pathname === "/login" || location.pathname === "/signup") {
            return children;
        }
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Uygulama henüz initialize edilmemişse loading göster
    if (!initialized || serversLoading) {
        return <div>Loading...</div>;
    }

    // Kullanıcı login ama sunucular henüz yoksa onboarding yönlendir
    if (!hasServers && location.pathname.startsWith("/app")) {
        return <Navigate to="/onboarding" replace />;
    }

    // Eğer onboarding sayfasındaysa ve sunucular varsa app’e yönlendir
    if (location.pathname.startsWith("/onboarding") && hasServers) {
        return <Navigate to="/app" replace />;
    }

    // Login, signup veya / kök dizin zaten AppInitializer’da yönetiliyor
    // Diğer durumlarda izin ver
    return children;
};

export default ProtectedRoute;
