import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BottomTabBar } from '../components/BottomTabBar';
import { Skeleton } from '../components/Skeleton';
import { useAuth } from '../hooks/useAuth';

const RadarPage = lazy(() => import('../pages/RadarPage'));
const ChatsPage = lazy(() => import('../pages/ChatsPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));

function PageLoader() {
    return (
        <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
            <Skeleton className="w-16 h-16 rounded-full" />
            <Skeleton className="w-48 h-4" />
            <Skeleton className="w-32 h-3" />
        </div>
    );
}

function ProtectedLayout() {
    const { user, loading } = useAuth();

    if (loading) return <PageLoader />;
    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className="h-full flex flex-col">
            <main className="flex-1 overflow-y-auto pb-20">
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        <Route path="/radar" element={<RadarPage />} />
                        <Route path="/chats" element={<ChatsPage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="*" element={<Navigate to="/radar" replace />} />
                    </Routes>
                </Suspense>
            </main>
            <BottomTabBar />
        </div>
    );
}

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={
                        <Suspense fallback={<PageLoader />}>
                            <LoginPage />
                        </Suspense>
                    }
                />
                <Route path="/*" element={<ProtectedLayout />} />
            </Routes>
        </BrowserRouter>
    );
}
